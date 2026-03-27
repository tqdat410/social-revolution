"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, useRef, Suspense } from "react";
import "./game.css";
import {
  StoryPage,
  ChapterSlot,
  LevelData,
  PageEffect,
  CardSet,
  SpecialEffect,
} from "./levelData";
import {
  LoadingScreen,
  type LoadingResource,
} from "./components/LoadingScreen";

import { CalculationDisplay } from "./components/CalculationDisplay";
import { PageSelection } from "./components/PageSelection";
import { Navigation } from "./components/Navigation";
import { InfoPopup } from "./components/InfoPopup";
import { SelectedCardInfo } from "./components/SelectedCardInfo";
import { unlockLevel } from "@/lib/level-progress";

// Helper function to randomly select 3 unique cards from card sets
function selectRandomCards(cardSets: CardSet[]): StoryPage[] {
  const selected: StoryPage[] = [];
  const usedCardIds = new Set<string>();

  while (selected.length < 3) {
    // Select a random card set based on spawn rate
    const totalWeight = cardSets.reduce((sum, set) => sum + set.spawnRate, 0);
    let random = Math.random() * totalWeight;

    let selectedSet: CardSet | null = null;
    for (const set of cardSets) {
      random -= set.spawnRate;
      if (random <= 0) {
        selectedSet = set;
        break;
      }
    }

    if (!selectedSet) continue;

    // Select a random card from the set that hasn't been used
    const availableCards = selectedSet.cards.filter(
      (card) => !usedCardIds.has(card.id)
    );

    if (availableCards.length === 0) continue;

    const randomCard =
      availableCards[Math.floor(Math.random() * availableCards.length)];
    selected.push(randomCard);
    usedCardIds.add(randomCard.id);
  }

  return selected;
}

function buildChapterLoadingResources(data: LevelData): LoadingResource[] {
  const resources = new Map<string, LoadingResource>();

  data.cardSets.forEach((set) => {
    set.cards.forEach((card) => {
      if (resources.has(card.imageUrl)) {
        return;
      }

      resources.set(card.imageUrl, {
        id: `image:${card.imageUrl}`,
        src: card.imageUrl,
        type: "image",
      });
    });
  });

  return Array.from(resources.values());
}

// Apply a single effect to stats
function applyEffect(
  stats: { FoP: number; RoP: number; Contradiction: number },
  effect: PageEffect
): { FoP: number; RoP: number; Contradiction: number } {
  const newStats = { ...stats };
  const targetStat = effect.type;

  switch (effect.operation) {
    case "+":
      newStats[targetStat] += effect.value;
      break;
    case "-":
      newStats[targetStat] -= effect.value;
      break;
    case "*":
      newStats[targetStat] *= effect.value;
      break;
    case "/":
      if (effect.value !== 0) {
        newStats[targetStat] /= effect.value;
      }
      break;
  }

  return newStats;
}

// Check if special effect condition is met
function checkSpecialEffectCondition(
  condition: SpecialEffect["condition"],
  allSlots: ChapterSlot[]
): boolean {
  const pages = allSlots
    .map((s) => s.page)
    .filter((p) => p !== null) as StoryPage[];
  const pageIds = pages.map((p) => p.id);

  if (condition.type === "set-present" && condition.requiredCards) {
    // Check if all required cards are present (any order)
    return condition.requiredCards.every((cardId) => pageIds.includes(cardId));
  }

  if (condition.type === "sequence" && condition.requiredCards) {
    // Check if cards appear in correct order (not necessarily adjacent)
    if (condition.requiredCards.length < 2) return false;

    const indices = condition.requiredCards.map((id) => pageIds.indexOf(id));

    // Check if all cards are present
    if (indices.some((idx) => idx === -1)) return false;

    // Check if they appear in the correct order
    for (let i = 1; i < indices.length; i++) {
      if (indices[i] <= indices[i - 1]) {
        return false; // Wrong order
      }
    }

    return true; // Correct order
  }

  if (condition.type === "adjacent-cards" && condition.requiredCards) {
    // Check if cards are adjacent
    if (condition.requiredCards.length === 1) {
      // Special case: just check if card exists (for cave painting, food sharing)
      return pageIds.includes(condition.requiredCards[0]);
    }

    // Check if cards appear in adjacent positions
    for (let i = 0; i < pageIds.length - 1; i++) {
      if (
        pageIds[i] === condition.requiredCards[0] &&
        pageIds[i + 1] === condition.requiredCards[1]
      ) {
        return true;
      }
    }
    return false;
  }

  if (condition.type === "sequence-with-bonus" && condition.requiredCards) {
    // For tech sequence - just check if at least first card exists
    return pageIds.includes(condition.requiredCards[0]);
  }

  if (condition.type === "fire-average" && condition.requiredCards) {
    // Check if fire card exists
    return pageIds.includes(condition.requiredCards[0]);
  }

  return false;
}

// Check if cards exist but in wrong order (for penalty)
function checkWrongOrderPenalty(
  requiredCards: string[],
  allSlots: ChapterSlot[]
): boolean {
  const pages = allSlots
    .map((s) => s.page)
    .filter((p) => p !== null) as StoryPage[];
  const pageIds = pages.map((p) => p.id);

  if (requiredCards.length < 2) return false;

  const indices = requiredCards.map((id) => pageIds.indexOf(id));

  // Check if all cards are present
  if (indices.some((idx) => idx === -1)) return false;

  // Check if they appear in wrong order
  for (let i = 1; i < indices.length; i++) {
    if (indices[i] <= indices[i - 1]) {
      return true; // Wrong order found
    }
  }

  return false; // All in correct order (no penalty)
}

// Calculate special effect for tech sequence (Đá → Đá2.0 → Đồng → Sắt)
function calculateTechSequenceBonus(allSlots: ChapterSlot[]): {
  successRateChange: number;
  description: string;
} {
  const pages = allSlots
    .map((s) => s.page)
    .filter((p) => p !== null) as StoryPage[];
  const pageIds = pages.map((p) => p.id);

  const techCards = ["page-1-1", "page-2-5", "page-3-4", "page-4-1"];
  const indices = techCards.map((id) => pageIds.indexOf(id));

  // Check if starts with first card
  if (indices[0] === -1) return { successRateChange: 0, description: "" };

  // Count correct sequence from start
  let correctSequence = 1; // First card exists
  let hasWrongOrder = false;

  for (let i = 1; i < techCards.length; i++) {
    if (indices[i] === -1) {
      break; // Card not present
    }

    // Check if this card comes after the previous one
    if (indices[i] > indices[i - 1]) {
      correctSequence++;
    } else {
      hasWrongOrder = true;
      break;
    }
  }

  // Penalty for wrong order
  if (hasWrongOrder) {
    return { successRateChange: -15, description: "Công nghệ sai thứ tự" };
  }

  // Bonus based on sequence length
  const bonus = correctSequence * 10;
  return {
    successRateChange: bonus,
    description: `Chuỗi công nghệ ${correctSequence} card đúng`,
  };
}

// Calculate fire discovery bonus
function calculateFireBonus(allSlots: ChapterSlot[]): {
  FoPChange: number;
  description: string;
} {
  const pages = allSlots
    .map((s) => s.page)
    .filter((p) => p !== null) as StoryPage[];
  const fireIndex = pages.findIndex((p) => p?.id === "page-3-1");

  if (fireIndex === -1) return { FoPChange: 0, description: "" };

  // Calculate average FoP before and after fire
  let beforeSum = 0,
    beforeCount = 0;
  let afterSum = 0,
    afterCount = 0;

  for (let i = 0; i < pages.length; i++) {
    if (!pages[i]) continue;

    const fopEffect = pages[i].effects.find((e) => e.type === "FoP");
    const fopValue = fopEffect
      ? fopEffect.value * (fopEffect.operation === "-" ? -1 : 1)
      : 0;

    if (i < fireIndex) {
      beforeSum += fopValue;
      beforeCount++;
    } else if (i > fireIndex) {
      afterSum += fopValue;
      afterCount++;
    }
  }

  const beforeAvg = beforeCount > 0 ? beforeSum / beforeCount : 0;
  const afterAvg = afterCount > 0 ? afterSum / afterCount : 0;
  const bonus = afterAvg - beforeAvg;

  return {
    FoPChange: bonus,
    description: `Lửa: TB sau (${afterAvg.toFixed(
      1
    )}) - TB trước (${beforeAvg.toFixed(1)})`,
  };
}

// Calculate adjacent card bonus (x2 FoP of adjacent card)
function calculateAdjacentMultiplier(
  allSlots: ChapterSlot[],
  targetCardId: string,
  direction: "before" | "after"
): { FoPChange: number; description: string } {
  const pages = allSlots
    .map((s) => s.page)
    .filter((p) => p !== null) as StoryPage[];
  const targetIndex = pages.findIndex((p) => p?.id === targetCardId);

  if (targetIndex === -1) return { FoPChange: 0, description: "" };

  const adjacentIndex =
    direction === "before" ? targetIndex - 1 : targetIndex + 1;
  if (
    adjacentIndex < 0 ||
    adjacentIndex >= pages.length ||
    !pages[adjacentIndex]
  ) {
    return { FoPChange: 0, description: "" };
  }

  const adjacentCard = pages[adjacentIndex];
  const fopEffect = adjacentCard.effects.find((e) => e.type === "FoP");
  const fopValue = fopEffect
    ? fopEffect.value * (fopEffect.operation === "-" ? -1 : 1)
    : 0;
  const bonus = fopValue * 1.5;

  return {
    FoPChange: bonus,
    description: `x1.5 LLSX của "${adjacentCard.name}" (${fopValue.toFixed(
      1
    )} → ${bonus.toFixed(1)})`,
  };
}

function GamePageContent() {
  const searchParams = useSearchParams();
  const playerName = searchParams.get("name") || "Player";
  const chapterId = parseInt(searchParams.get("chapter") || "1");

  const [levelData, setLevelData] = useState<LevelData | null>(null);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [loadingResources, setLoadingResources] = useState<LoadingResource[]>(
    []
  );
  const [showLoadingScreen, setShowLoadingScreen] = useState(true);

  // Game State
  const [availablePages, setAvailablePages] = useState<StoryPage[]>([]);
  const [chapterSlots, setChapterSlots] = useState<ChapterSlot[]>([]);
  const [selectedPage, setSelectedPage] = useState<StoryPage | null>(null);
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [currentChapterPage, setCurrentChapterPage] = useState(0);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [rerollsLeft, setRerollsLeft] = useState(0);
  const [isCalculating, setIsCalculating] = useState(false);
  const [calculationStep, setCalculationStep] = useState(0);



  // Load Level Data Dynamically
  useEffect(() => {
    const loadData = async () => {
      setShowLoadingScreen(true);
      setIsLoadingData(true);
      setLevelData(null);
      setLoadingResources([]);

      try {
        let data: LevelData;
        switch (chapterId) {
          case 1:
            data = (await import("./levels/level1")).LEVEL_1_DATA;
            break;
          case 2:
            data = (await import("./levels/level2")).LEVEL_2_DATA;
            break;
          case 3:
            data = (await import("./levels/level3")).LEVEL_3_DATA;
            break;
          case 4:
            data = (await import("./levels/level4")).LEVEL_4_DATA;
            break;
          case 5:
            data = (await import("./levels/level5")).LEVEL_5_DATA;
            break;
          default:
            data = (await import("./levels/level1")).LEVEL_1_DATA;
            break;
        }

        const chapterResources = buildChapterLoadingResources(data);

        setLevelData(data);
        setLoadingResources(chapterResources);
        setShowLoadingScreen(chapterResources.length > 0);

        // Initialize New Game
        initializeNewGame(data);
        setIsInfoOpen(true);
      } catch (error) {
        console.error("Failed to load level data:", error);
      } finally {
        setIsLoadingData(false);
      }
    };

    loadData();
  }, [chapterId]);

  const initializeNewGame = (data: LevelData) => {
    setAvailablePages(selectRandomCards(data.cardSets));
    setChapterSlots(data.chapterSlots);
    setRound(1);
    setRerollsLeft(data.metadata.maxRerolls);
  };

  // Stats State
  const [currentStats, setCurrentStats] = useState({
    FoP: 0,
    RoP: 0,
    Contradiction: 0,
    SuccessRate: 0,
  });

  // Update stats when levelData or slots change (to keep UI in sync on reload)
  useEffect(() => {
    if (!levelData) return;

    // Calculate current stats based on filled slots
    const fop = levelData.metadata.FoP;
    const rop = levelData.metadata.RoP;
    const contradiction = fop - rop;
    const successRate = levelData.metadata.minSuccessRate;

    // This is a simplified calculation for display purposes during gameplay
    // The full calculation happens in handlePublish
    // We can add a helper to calculate current stats if needed

    setCurrentStats({
      FoP: fop,
      RoP: rop,
      Contradiction: contradiction,
      SuccessRate: successRate,
    });
  }, [levelData, chapterSlots]);

  const [calculationLog, setCalculationLog] = useState<
    Array<{
      title: string;
      effects: Array<{ label: string; value: string; isPositive: boolean }>;
      type: "initial" | "card" | "bonus" | "penalty";
    }>
  >([]);
  const [showEvaluateButton, setShowEvaluateButton] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<{
    won: boolean;
    message: string;
  } | null>(null);
  const [hasStartedCalculation, setHasStartedCalculation] = useState(false);
  const [gameResult, setGameResult] = useState<{
    won: boolean;
    finalStats: {
      FoP: number;
      RoP: number;
      Contradiction: number;
      SuccessRate: number;
    };
    successRate: number;
  } | null>(null);
  const chapterInfoRef = useRef<HTMLDivElement>(null);
  const chapterSlotsRef = useRef<HTMLDivElement>(null);
  const gameRightScrollRef = useRef<HTMLDivElement>(null);

  // Update current page based on scroll position
  useEffect(() => {
    const gameRight = gameRightScrollRef.current;
    if (!gameRight) return;

    const handleScroll = () => {
      const chapterInfoPage = chapterInfoRef.current;
      const slotsContainer = chapterSlotsRef.current;

      if (!chapterInfoPage || !slotsContainer) return;

      const scrollTop = gameRight.scrollTop;
      const chapterInfoHeight = chapterInfoPage.offsetHeight;
      const containerRect = gameRight.getBoundingClientRect();

      // Check if we're viewing the chapter info page (page 0)
      if (scrollTop < chapterInfoHeight - 100) {
        setCurrentChapterPage(0);
        return;
      }

      // Check which slot is currently in view
      const slots = Array.from(slotsContainer.children);
      for (let i = 0; i < slots.length; i++) {
        const slot = slots[i] as HTMLElement;
        const rect = slot.getBoundingClientRect();

        // Check if slot is in the viewport (centered or near center)
        if (
          rect.top < containerRect.top + containerRect.height / 2 &&
          rect.bottom > containerRect.top + containerRect.height / 2
        ) {
          setCurrentChapterPage(i + 1); // +1 because chapter info is page 0, slots start at 1
          break;
        }
      }
    };

    // Initial check
    handleScroll();

    gameRight.addEventListener("scroll", handleScroll);
    return () => gameRight.removeEventListener("scroll", handleScroll);
  }, [isLoadingData, showLoadingScreen]);

  if (!levelData) {
    return <div className="comic-dots-background h-screen w-screen" />;
  }

  if (showLoadingScreen && loadingResources.length > 0) {
    return (
      <LoadingScreen
        resources={loadingResources}
        chapterNumber={levelData.metadata.chapterNumber}
        chapterTitle={levelData.metadata.chapterName}
        onComplete={() => setShowLoadingScreen(false)}
      />
    );
  }

  const maxRounds = chapterSlots.filter((slot) => !slot.isFixed).length;

  // Scroll to specific chapter page
  const handleNavigateToPage = (pageIndex: number) => {
    setCurrentChapterPage(pageIndex);

    if (pageIndex === 0) {
      // Scroll to chapter info page
      if (chapterInfoRef.current) {
        chapterInfoRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    } else {
      // Scroll to corresponding slot (pageIndex - 1 because slots are 1-indexed but array is 0-indexed)
      if (chapterSlotsRef.current) {
        const slots = chapterSlotsRef.current.children;
        const slotIndex = pageIndex - 1;
        if (slots[slotIndex]) {
          slots[slotIndex].scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    }
  };

  // Chọn trang từ game-left
  const handleSelectPage = (page: StoryPage) => {
    setSelectedPage(page);
  };

  // Reroll cards
  const handleReroll = () => {
    if (rerollsLeft > 0 && levelData) {
      setRerollsLeft(rerollsLeft - 1);
      setAvailablePages(selectRandomCards(levelData.cardSets));
      setSelectedPage(null);
    }
  };

  // Đặt trang vào slot trống
  const handlePlaceInSlot = (position: number) => {
    if (!selectedPage) return;

    const slot = chapterSlots.find((s) => s.position === position);
    if (!slot || slot.isFixed || slot.page) return;

    // Cập nhật chapterSlots
    const newChapterSlots = chapterSlots.map((s) =>
      s.position === position ? { ...s, page: selectedPage } : s
    );
    setChapterSlots(newChapterSlots);

    // Reset selected page
    setSelectedPage(null);

    // Tăng round trước khi kiểm tra
    const nextRound = round + 1;
    setRound(nextRound);

    // Tạo 3 card mới nếu chưa hết vòng
    if (nextRound <= maxRounds && levelData) {
      setAvailablePages(selectRandomCards(levelData.cardSets));
      // Không reset rerolls - dùng cho toàn bộ ván
    } else {
      // Đã đủ cards, không tính điểm ngay
      setAvailablePages([]);
    }
  };

  // Calculate final score with step-by-step animation
  const handlePublish = async () => {
    setIsCalculating(true);
    setHasStartedCalculation(true);
    setCalculationStep(0);
    setCalculationLog([]);
    setShowEvaluateButton(false);
    setEvaluationResult(null);
    setGameCompleted(false);

    let FoP = levelData.metadata.FoP;
    let RoP = levelData.metadata.RoP;
    let Contradiction = FoP - RoP;
    let SuccessRate = levelData.metadata.minSuccessRate;

    const newLog: typeof calculationLog = [];

    // Process each card's effects
    for (let i = 0; i < chapterSlots.length; i++) {
      const slot = chapterSlots[i];
      if (!slot.page) continue;

      setCalculationStep(i + 1);

      const effects: Array<{
        label: string;
        value: string;
        isPositive: boolean;
      }> = [];

      // Add initial stats for the first card
      if (i === 0) {
        effects.push(
          { label: "LLSX", value: `${FoP.toFixed(1)}`, isPositive: true },
          { label: "QHSX", value: `${RoP.toFixed(1)}`, isPositive: true },
          {
            label: "MT",
            value: `${Contradiction.toFixed(1)}`,
            isPositive: true,
          },
          {
            label: "%",
            value: `${SuccessRate.toFixed(1)}%`,
            isPositive: true,
          }
        );
      }

      const oldFoP = FoP;
      const oldRoP = RoP;
      const oldContradiction = Contradiction;

      // Apply card effects
      for (const effect of slot.page.effects) {
        switch (effect.operation) {
          case "+":
            if (effect.type === "FoP") FoP += effect.value;
            else if (effect.type === "RoP") RoP += effect.value;
            else if (effect.type === "Contradiction")
              Contradiction += effect.value;
            break;
          case "-":
            if (effect.type === "FoP") FoP -= effect.value;
            else if (effect.type === "RoP") RoP -= effect.value;
            else if (effect.type === "Contradiction")
              Contradiction -= effect.value;
            break;
          case "*":
            if (effect.type === "FoP") FoP *= effect.value;
            else if (effect.type === "RoP") RoP *= effect.value;
            else if (effect.type === "Contradiction")
              Contradiction *= effect.value;
            break;
          case "/":
            if (effect.value !== 0) {
              if (effect.type === "FoP") FoP /= effect.value;
              else if (effect.type === "RoP") RoP /= effect.value;
              else if (effect.type === "Contradiction")
                Contradiction /= effect.value;
            }
            break;
        }

        // Update MT based on FoP/RoP changes
        if (effect.type === "FoP") {
          Contradiction += FoP - oldFoP;
        } else if (effect.type === "RoP") {
          Contradiction -= RoP - oldRoP;
        }
      }

      // Build effect log
      if (FoP !== oldFoP) {
        const change = FoP - oldFoP;
        effects.push({
          label: "LLSX",
          value: `${change > 0 ? "+" : ""}${change.toFixed(1)}`,
          isPositive: change > 0,
        });
      }
      if (RoP !== oldRoP) {
        const change = RoP - oldRoP;
        effects.push({
          label: "QHSX",
          value: `${change > 0 ? "+" : ""}${change.toFixed(1)}`,
          isPositive: change > 0,
        });
      }
      const mtChange = Contradiction - oldContradiction;
      if (mtChange !== 0) {
        effects.push({
          label: "MT",
          value: `${mtChange > 0 ? "+" : ""}${mtChange.toFixed(1)}`,
          isPositive: mtChange > 0,
        });
      }

      newLog.push({
        title: `Trang ${i + 1}: ${slot.page.name}`,
        effects,
        type: i === 0 ? "initial" : "card",
      });

      setCalculationLog([...newLog]);
      setCurrentStats({ FoP, RoP, Contradiction, SuccessRate });
      await new Promise((resolve) => setTimeout(resolve, 800));
    }

    // Apply Special Effects - BONUSES FIRST, THEN PENALTIES
    setCalculationStep(chapterSlots.length + 2);

    // Phase 1: Apply all BONUSES
    for (const specialEffect of levelData.specialEffects) {
      if (!specialEffect.isPositive) continue; // Skip penalties in this phase

      const conditionMet = checkSpecialEffectCondition(
        specialEffect.condition,
        chapterSlots
      );

      if (!conditionMet) continue;

      const effects: Array<{
        label: string;
        value: string;
        isPositive: boolean;
      }> = [];
      const oldFoP = FoP;
      const oldRoP = RoP;
      const oldContradiction = Contradiction;
      const oldSuccessRate = SuccessRate;

      // Handle custom calculations
      if (specialEffect.customCalculation) {
        if (specialEffect.id === "tech-sequence") {
          const result = calculateTechSequenceBonus(chapterSlots);
          if (result.successRateChange > 0) {
            SuccessRate += result.successRateChange;
            effects.push({
              label: "Tỉ lệ",
              value: `+${result.successRateChange.toFixed(1)}%`,
              isPositive: true,
            });
          }
        } else if (specialEffect.id === "fire-discovery") {
          const result = calculateFireBonus(chapterSlots);
          if (result.FoPChange !== 0) {
            FoP += result.FoPChange;
            Contradiction += result.FoPChange;
            effects.push({
              label: "LLSX",
              value: `${
                result.FoPChange > 0 ? "+" : ""
              }${result.FoPChange.toFixed(1)}`,
              isPositive: result.FoPChange > 0,
            });
            effects.push({
              label: "MT",
              value: `${
                result.FoPChange > 0 ? "+" : ""
              }${result.FoPChange.toFixed(1)}`,
              isPositive: result.FoPChange > 0,
            });
          }
        } else if (specialEffect.id === "cave-painting") {
          const result = calculateAdjacentMultiplier(
            chapterSlots,
            "page-1-4",
            "before"
          );
          if (result.FoPChange !== 0) {
            FoP += result.FoPChange;
            Contradiction += result.FoPChange;
            effects.push({
              label: "LLSX",
              value: `${
                result.FoPChange > 0 ? "+" : ""
              }${result.FoPChange.toFixed(1)}`,
              isPositive: result.FoPChange > 0,
            });
            effects.push({
              label: "MT",
              value: `${
                result.FoPChange > 0 ? "+" : ""
              }${result.FoPChange.toFixed(1)}`,
              isPositive: result.FoPChange > 0,
            });
          }
        } else if (specialEffect.id === "food-sharing") {
          const result = calculateAdjacentMultiplier(
            chapterSlots,
            "page-1-5",
            "after"
          );
          if (result.FoPChange !== 0) {
            FoP += result.FoPChange;
            Contradiction += result.FoPChange;
            effects.push({
              label: "LLSX",
              value: `${
                result.FoPChange > 0 ? "+" : ""
              }${result.FoPChange.toFixed(1)}`,
              isPositive: result.FoPChange > 0,
            });
            effects.push({
              label: "MT",
              value: `${
                result.FoPChange > 0 ? "+" : ""
              }${result.FoPChange.toFixed(1)}`,
              isPositive: result.FoPChange > 0,
            });
          }
        }
      } else {
        // Simple success rate change
        if (
          specialEffect.affectsSuccessRate &&
          specialEffect.successRateChange
        ) {
          SuccessRate += specialEffect.successRateChange;
        }
      }

      // Build effect log
      if (FoP !== oldFoP) {
        const change = FoP - oldFoP;
        if (!effects.some((e) => e.label === "LLSX")) {
          effects.push({
            label: "LLSX",
            value: `${change > 0 ? "+" : ""}${change.toFixed(1)}`,
            isPositive: change > 0,
          });
        }
      }
      if (RoP !== oldRoP) {
        const change = RoP - oldRoP;
        effects.push({
          label: "QHSX",
          value: `${change > 0 ? "+" : ""}${change.toFixed(1)}`,
          isPositive: change > 0,
        });
      }
      const mtChange = Contradiction - oldContradiction;
      if (mtChange !== 0) {
        if (!effects.some((e) => e.label === "MT")) {
          effects.push({
            label: "MT",
            value: `${mtChange > 0 ? "+" : ""}${mtChange.toFixed(1)}`,
            isPositive: mtChange > 0,
          });
        }
      }
      if (SuccessRate !== oldSuccessRate) {
        const change = SuccessRate - oldSuccessRate;
        if (!effects.some((e) => e.label === "Tỉ lệ")) {
          effects.push({
            label: "Tỉ lệ",
            value: `${change > 0 ? "+" : ""}${change.toFixed(1)}%`,
            isPositive: change > 0,
          });
        }
      }

      // Only add log if there are effects
      if (effects.length > 0) {
        newLog.push({
          title: `Bonus: ${specialEffect.name}`,
          effects,
          type: "bonus",
        });

        setCalculationLog([...newLog]);
        setCurrentStats({ FoP, RoP, Contradiction, SuccessRate });
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }

    // Phase 2: Apply all PENALTIES (check for wrong order)
    for (const specialEffect of levelData.specialEffects) {
      // Skip non-sequence effects and effects without wrong order penalty
      if (specialEffect.condition.type !== "sequence") continue;
      if (!specialEffect.condition.requiredCards) continue;

      // First check if all cards exist
      const pages = chapterSlots
        .map((s) => s.page)
        .filter((p) => p !== null) as StoryPage[];
      const pageIds = pages.map((p) => p.id);
      const allCardsExist = specialEffect.condition.requiredCards.every((id) =>
        pageIds.includes(id)
      );

      if (!allCardsExist) continue; // Skip if not all cards are present

      // Check if cards exist but in wrong order
      const hasWrongOrder = checkWrongOrderPenalty(
        specialEffect.condition.requiredCards,
        chapterSlots
      );

      if (!hasWrongOrder) continue; // Skip if order is correct

      const effects: Array<{
        label: string;
        value: string;
        isPositive: boolean;
      }> = [];
      const oldSuccessRate = SuccessRate;

      // Apply negative version of the bonus
      if (specialEffect.successRateChange) {
        SuccessRate -= specialEffect.successRateChange;
        effects.push({
          label: "Tỉ lệ",
          value: `-${specialEffect.successRateChange.toFixed(1)}%`,
          isPositive: false,
        });
      }

      // Only add log if there are effects
      if (effects.length > 0) {
        const reversedDesc = specialEffect.condition.requiredCards
          .slice()
          .reverse()
          .map((id) => {
            const card = levelData.cardSets
              .flatMap((set) => set.cards)
              .find((c) => c.id === id);
            return card?.name || id;
          })
          .join(" → ");

        newLog.push({
          title: `Penalty: Sai thứ tự ${specialEffect.name}`,
          effects,
          type: "penalty",
        });

        setCalculationLog([...newLog]);
        setCurrentStats({ FoP, RoP, Contradiction, SuccessRate });
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }

    // Check for duplicate cards penalty (-10% per duplicate)
    const pages = chapterSlots
      .map((s) => s.page)
      .filter((p) => p !== null) as StoryPage[];
    const pageIds = pages.map((p) => p.id);
    const cardCounts = new Map<string, number>();

    // Count occurrences of each card
    pageIds.forEach((id) => {
      cardCounts.set(id, (cardCounts.get(id) || 0) + 1);
    });

    // Calculate penalty for duplicates
    let duplicateCount = 0;
    cardCounts.forEach((count, cardId) => {
      if (count > 1) {
        duplicateCount += count - 1; // Number of extra copies
      }
    });

    if (duplicateCount > 0 && levelData.levelNumber !== 5) {
      const penalty = duplicateCount * 10; // -10% per duplicate
      SuccessRate -= penalty;

      newLog.push({
        title: `Penalty: Trang trùng lặp`,
        effects: [
          {
            label: "Tỉ lệ",
            value: `-${penalty.toFixed(1)}%`,
            isPositive: false,
          },
          {
            label: "Số trang trùng",
            value: `${duplicateCount}`,
            isPositive: false,
          },
        ],
        type: "penalty",
      });

      setCalculationLog([...newLog]);
      setCurrentStats({ FoP, RoP, Contradiction, SuccessRate });
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    // Handle tech sequence penalty separately (wrong order)
    const techCards = ["page-1-1", "page-2-5", "page-3-4", "page-4-1"];
    const techIndices = techCards.map((id) => pageIds.indexOf(id));

    // Check for tech sequence wrong order penalty
    if (techIndices[0] !== -1) {
      const result = calculateTechSequenceBonus(chapterSlots);
      if (result.successRateChange < 0) {
        SuccessRate += result.successRateChange;

        newLog.push({
          title: `Penalty: Công nghệ Lạc hậu`,
          effects: [
            {
              label: "Tỉ lệ",
              value: `${result.successRateChange.toFixed(1)}%`,
              isPositive: false,
            },
          ],
          type: "penalty",
        });

        setCalculationLog([...newLog]);
        setCurrentStats({ FoP, RoP, Contradiction, SuccessRate });
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }

    // Final update
    setCurrentStats({ FoP, RoP, Contradiction, SuccessRate });

    // Always show evaluate button after calculation
    setShowEvaluateButton(true);
    setIsCalculating(false);
  };

  // Handle final evaluation (random roll)
  const handleEvaluate = async () => {
    setShowEvaluateButton(false);

    const finalSuccessRate = Math.max(
      0,
      Math.min(100, currentStats.SuccessRate)
    );
    const randomRoll = Math.random() * 100;
    const won = randomRoll <= finalSuccessRate;

    // Unlock next level if won
    if (won && chapterId < 5) {
      unlockLevel(chapterId + 1);
    }

    setEvaluationResult({
      won,
      message: won
        ? `Thành công! (${randomRoll.toFixed(1)} ≤ ${finalSuccessRate.toFixed(
            1
          )}%)`
        : `Thất bại! (${randomRoll.toFixed(1)} > ${finalSuccessRate.toFixed(
            1
          )}%)`,
    });

    // Don't set showEvaluateButton back to true after evaluation
  };

  // Handle next level navigation
  const handleNextLevel = () => {
    if (chapterId >= 5) {
      // Level 5 is the last level, go home
      window.location.href = "/";
    } else {
      // Go to next level
      const nextChapter = chapterId + 1;
      window.location.href = `/game?name=${encodeURIComponent(
        playerName
      )}&chapter=${nextChapter}`;
    }
  };

  // Check if all slots are filled
  const allSlotsFilled = chapterSlots.every((slot) => slot.page !== null);

  return (
    <div className="h-screen w-screen flex items-center justify-center overflow-hidden p-2 md:p-4">
      <div className="w-full max-w-[1450px] h-full md:h-[98vh] flex flex-row gap-2">
        {/* Left section - Workspace */}
        <div className="flex flex-col flex-1 h-full relative bg-[url('/image/halftone.png')] bg-repeat">
          <div className="absolute inset-0 pointer-events-none"></div>

          <div className="relative z-10 flex flex-col h-full">
            {/* Header Bar */}
            <div className="game-header-bar flex justify-between items-center p-4">
              <div className="game-header-left flex flex-col">
                <h1
                  style={{ fontFamily: "Obelix" }}
                  className="text-3xl md:text-4xl leading-none uppercase text-black drop-shadow-[2px_2px_0px_rgba(0,0,0,0.2)]"
                >
                  Cách Mạng
                  <br />
                  Xã Hội
                </h1>
                <div className="flex items-center gap-2 mt-2">
                  <span className="bg-black text-white px-2 py-0.5 text-xs font-bold uppercase -rotate-2">
                    Tác giả
                  </span>
                  <p
                    style={{ fontFamily: "CCDigitalDelivery" }}
                    className="text-lg font-bold uppercase"
                  >
                    {playerName}
                  </p>
                </div>
              </div>

              <div className="game-header-center hidden md:block">
                <div className="comic-panel px-4 py-2 bg-white -rotate-1">
                  <p
                    style={{ fontFamily: "CCDigitalDelivery" }}
                    className="text-center font-bold uppercase text-sm"
                  >
                    Chương {levelData.metadata.chapterNumber}
                    <br />
                    <span className="text-xl text-red-600">
                      {levelData.metadata.chapterName}
                    </span>
                  </p>
                </div>
              </div>

              <div className="game-header-right flex flex-col items-end gap-2">
                <div className="flex items-center gap-2">
                  <button
                    className="comic-button w-10 h-10 flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                    onClick={() => setIsInfoOpen(true)}
                  >
                    <span className="text-2xl font-bold">?</span>
                  </button>
                  <button
                    className="comic-button w-10 h-10 flex items-center justify-center border-[3px] border-black hover:bg-black hover:text-white transition-colors relative"
                    onClick={handleReroll}
                    disabled={rerollsLeft === 0 || gameCompleted}
                    title={`Reroll (${rerollsLeft} left)`}
                  >
                    <span className="text-xl">🎲</span>
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full border-2 border-black font-bold">
                      {rerollsLeft}
                    </span>
                  </button>
                </div>
                <div className="bg-black text-white px-3 py-1 text-xs font-bold uppercase skew-x-[-10deg]">
                  Trang {round - 1}/{maxRounds}
                </div>
              </div>
            </div>

            {/* Main Workspace Area */}
            <div className="game-main-area flex-1 overflow-y-auto p-4 relative">
              {hasStartedCalculation ? (
                <CalculationDisplay
                  currentStats={currentStats}
                  calculationLog={calculationLog}
                  onEvaluate={handleEvaluate}
                  showEvaluateButton={showEvaluateButton}
                  evaluationResult={evaluationResult}
                  minContradictionToWin={
                    levelData.metadata.minContradictionToWin
                  }
                  onGoHome={() => (window.location.href = "/")}
                  onPlayAgain={() => window.location.reload()}
                  chapterId={chapterId}
                  onNextLevel={handleNextLevel}
                />
              ) : selectedPage ? (
                <SelectedCardInfo page={selectedPage} />
              ) : !allSlotsFilled ? (
                <div className="h-full flex flex-col items-center justify-center border-[3px] border-dashed border-gray-300 m-10 rounded-lg bg-white/50">
                  <p
                    style={{ fontFamily: "AstroCity" }}
                    className="text-2xl text-gray-400 uppercase"
                  >
                    Chọn trang truyện bên dưới
                  </p>
                  <p className="text-gray-400 font-bold mt-2">
                    để xem chi tiết
                  </p>
                  <p className="text-xl text-gray-400 font-bold mt-2">
                    và đặt vào trang trống ở bản thảo
                  </p>
                </div>
              ) : allSlotsFilled ? (
                <div className="h-full flex items-center justify-center">
                  <button
                    className="comic-button text-2xl px-8 py-4 border-[3px] border-black bg-yellow-400 hover:bg-yellow-300 hover:scale-105 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                    onClick={handlePublish}
                  >
                    XEM ĐÁNH GIÁ
                  </button>
                </div>
              ) : null}
            </div>

            {/* Card Selection Area */}
            {!hasStartedCalculation && !allSlotsFilled && (
              <div className="p-4 max-h-[60vh] overflow-y-auto">
                <PageSelection
                  availablePages={availablePages}
                  selectedPage={selectedPage}
                  onSelectPage={handleSelectPage}
                  cardSets={levelData.cardSets}
                />
              </div>
            )}
          </div>
        </div>

        {/* Middle section - Navigation */}
        <Navigation
          currentPage={currentChapterPage}
          totalPages={chapterSlots.length + 1}
          onNavigate={(pageIndex) => handleNavigateToPage(pageIndex)}
          filledPages={
            new Set(
              chapterSlots.filter((s) => s.page !== null).map((s) => s.position)
            )
          }
        />

        {/* Right section - Comic Page Preview */}
        <div className="w-[35%] h-full">
          <div className="comic-page w-full h-full flex flex-col overflow-hidden bg-white relative">
            <div
              ref={gameRightScrollRef}
              className="w-full h-full bg-white overflow-y-auto relative custom-scrollbar flex flex-col"
            >
              <div className="sticky top-0 z-30 bg-white border-b-[3px] border-black p-4 text-center shadow-md">
                <h2
                  style={{ fontFamily: "Obelix" }}
                  className="text-2xl uppercase"
                >
                  Bản Thảo
                </h2>
              </div>

              <div className="p-6 flex flex-col gap-6 min-h-0">
                {/* Chapter Info Page - trang đầu tiên */}
                <div
                  className="comic-panel p-6 flex flex-col items-center justify-center text-center aspect-[3/4] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                  ref={chapterInfoRef}
                >
                  <span className="text-sm font-bold uppercase mb-2 border-b-2 border-black pb-1">
                    Chương: {levelData.metadata.chapterNumber}
                  </span>
                  <h2
                    style={{ fontFamily: "Obelix" }}
                    className="text-3xl leading-tight mb-4"
                  >
                    {levelData.metadata.chapterName}
                  </h2>
                </div>

                <div
                  className="chapter-slots flex flex-col gap-6"
                  ref={chapterSlotsRef}
                >
                  {chapterSlots.map((slot) => (
                    <div
                      key={slot.position}
                      className={`comic-panel aspect-[9/16] relative transition-all duration-300 
                        ${
                          slot.isFixed
                            ? "bg-gray-100"
                            : slot.page
                            ? "bg-white"
                            : "bg-gray-50 border-dashed"
                        }
                        ${
                          selectedPage && !slot.isFixed && !slot.page
                            ? "ring-4 ring-yellow-400 cursor-pointer hover:scale-[1.02]"
                            : ""
                        }
                        ${
                          !slot.isFixed && !slot.page
                            ? "hover:border-dashed"
                            : ""
                        }
                      `}
                      onClick={() =>
                        !slot.isFixed && handlePlaceInSlot(slot.position)
                      }
                    >
                      <div className="absolute top-2 left-2 w-6 h-6 bg-black text-white flex items-center justify-center text-xs font-bold rounded-full z-20">
                        {slot.position}
                      </div>

                      {slot.page ? (
                        <div className="w-full h-full relative overflow-hidden">
                          <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                              backgroundImage: `url(${slot.page.imageUrl})`,
                            }}
                          />
                        </div>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center opacity-50">
                          <span className="text-4xl mb-2">+</span>
                          <p
                            style={{ fontFamily: "AstroCity" }}
                            className="uppercase"
                          >
                            {selectedPage
                              ? "Đặt trang truyện vào đây"
                              : slot.isFixed
                              ? "Trang cố định"
                              : "Trang trống"}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <InfoPopup
          isOpen={isInfoOpen}
          onClose={() => setIsInfoOpen(false)}
          metadata={levelData.metadata}
        />
      </div>
    </div>
  );
}

export default function GamePage() {
  return (
    <Suspense
      fallback={
        <div className="comic-dots-background h-screen w-screen" />
      }
    >
      <GamePageContent />
    </Suspense>
  );
}
