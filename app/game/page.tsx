"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import "./game.css";
import {
  StoryPage,
  ChapterSlot,
  LevelMetadata,
  LevelData,
  LEVEL_1_DATA,
  PageEffect,
  CardSet,
  SpecialEffect,
} from "./levelData";
import { CalculationDisplay } from "./components/CalculationDisplay";
import { PageSelection } from "./components/PageSelection";
import { Navigation } from "./components/Navigation";
import { InfoPopup } from "./components/InfoPopup";
import { SelectedCardInfo } from "./components/SelectedCardInfo";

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

export default function GamePage() {
  const searchParams = useSearchParams();
  const playerName = searchParams.get("name") || "Player";

  const [levelData] = useState<LevelData>(LEVEL_1_DATA);
  const [availablePages, setAvailablePages] = useState<StoryPage[]>(() =>
    selectRandomCards(LEVEL_1_DATA.cardSets)
  );
  const [chapterSlots, setChapterSlots] = useState<ChapterSlot[]>(
    LEVEL_1_DATA.chapterSlots
  );
  const [selectedPage, setSelectedPage] = useState<StoryPage | null>(null);
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [currentChapterPage, setCurrentChapterPage] = useState(0);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [rerollsLeft, setRerollsLeft] = useState(levelData.metadata.maxRerolls);
  const [isCalculating, setIsCalculating] = useState(false);
  const [calculationStep, setCalculationStep] = useState(0);
  const [currentStats, setCurrentStats] = useState({
    FoP: levelData.metadata.FoP,
    RoP: levelData.metadata.RoP,
    Contradiction: levelData.metadata.FoP - levelData.metadata.RoP,
    SuccessRate: levelData.metadata.minSuccessRate,
  });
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

  const maxRounds = chapterSlots.filter((slot) => !slot.isFixed).length;

  // Update current page based on scroll position
  useEffect(() => {
    const gameRight = document.querySelector(".game-right");
    if (!gameRight) return;

    const handleScroll = () => {
      const chapterInfoPage = chapterInfoRef.current;
      const slotsContainer = chapterSlotsRef.current;

      if (!chapterInfoPage || !slotsContainer) return;

      const scrollTop = gameRight.scrollTop;
      const chapterInfoHeight = chapterInfoPage.offsetHeight;

      // Check if we're viewing the chapter info page (page 0)
      if (scrollTop < chapterInfoHeight / 2) {
        setCurrentChapterPage(0);
        return;
      }

      // Check which slot is currently in view
      const slots = Array.from(slotsContainer.children);
      for (let i = 0; i < slots.length; i++) {
        const slot = slots[i] as HTMLElement;
        const rect = slot.getBoundingClientRect();
        const containerRect = gameRight.getBoundingClientRect();

        // Check if slot is in the viewport (at least 50% visible)
        if (
          rect.top < containerRect.top + containerRect.height / 2 &&
          rect.bottom > containerRect.top + containerRect.height / 2
        ) {
          setCurrentChapterPage(i + 1); // +1 because chapter info is page 0, slots start at 1
          break;
        }
      }
    };

    gameRight.addEventListener("scroll", handleScroll);
    return () => gameRight.removeEventListener("scroll", handleScroll);
  }, [chapterInfoRef, chapterSlotsRef]);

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
    if (rerollsLeft > 0) {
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
    if (nextRound <= maxRounds) {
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

    if (duplicateCount > 0) {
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

    setEvaluationResult({
      won,
      message: won
        ? `Thành công! (Tung: ${randomRoll.toFixed(
            1
          )} ≤ ${finalSuccessRate.toFixed(1)}%)`
        : `Thất bại! (Tung: ${randomRoll.toFixed(
            1
          )} > ${finalSuccessRate.toFixed(1)}%)`,
    });

    // Don't set showEvaluateButton back to true after evaluation
  };

  // Check if all slots are filled
  const allSlotsFilled = chapterSlots.every((slot) => slot.page !== null);

  return (
    <div className="game-container">
      {/* Left section - 2/3 width */}
      <div className="game-left">
        <button
          className="reroll-button"
          onClick={handleReroll}
          disabled={rerollsLeft === 0 || gameCompleted}
          title={`Reroll (${rerollsLeft} left)`}
        >
          <svg
            fill="#000000"
            viewBox="0 0 1920 1920"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              <path
                d="M320.006 962.032c0 352.866 287.052 639.974 640.026 639.974 173.767 0 334.093-69.757 451.938-188.072l-211.928-211.912h480.019v479.981l-155.046-155.114C1377.649 1674.883 1177.24 1762 960.032 1762 518.814 1762 160 1403.134 160 962.032ZM959.968 162C1401.186 162 1760 520.866 1760 961.968h-160.006c0-352.866-287.052-639.974-640.026-639.974-173.767 0-334.093 69.757-451.938 188.072l211.928 211.912H239.94V241.997L394.985 397.03C542.351 249.117 742.76 162 959.968 162Z"
                fillRule="evenodd"
              ></path>
            </g>
          </svg>
          <span style={{ fontFamily: "AstroCity" }} className="reroll-count">
            {rerollsLeft}
          </span>
        </button>

        <Navigation
          currentPage={currentChapterPage}
          totalPages={chapterSlots.length + 1}
          onNavigate={handleNavigateToPage}
          filledPages={
            new Set(
              chapterSlots
                .map((slot, idx) => (slot.page ? idx + 1 : -1))
                .filter((idx) => idx !== -1)
                .concat([0]) // Page 0 (chapter info) is always filled
            )
          }
        />

        <div className="game-header-bar">
          <div className="game-header-left">
            <h1 style={{ fontFamily: "Obelix" }} className="game-main-title">
              Cách Mạng
              <br />
              Xã Hội
            </h1>
            <p
              style={{ fontFamily: "CCDigitalDelivery" }}
              className="game-author"
            >
              Tác giả: {playerName}
            </p>
          </div>

          <div className="game-header-center">
            <p
              style={{ fontFamily: "CCDigitalDelivery" }}
              className="chapter-info"
            >
              Chương {levelData.metadata.chapterNumber}:<br />
              {levelData.metadata.chapterName}
            </p>
          </div>

          <div className="game-header-right">
            <button className="info-button" onClick={() => setIsInfoOpen(true)}>
              <svg
                width="256px"
                height="256px"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    d="M10.75 2.44995C11.45 1.85995 12.58 1.85995 13.26 2.44995L14.84 3.79995C15.14 4.04995 15.71 4.25995 16.11 4.25995H17.81C18.87 4.25995 19.74 5.12995 19.74 6.18995V7.88995C19.74 8.28995 19.95 8.84995 20.2 9.14995L21.55 10.7299C22.14 11.4299 22.14 12.5599 21.55 13.2399L20.2 14.8199C19.95 15.1199 19.74 15.6799 19.74 16.0799V17.7799C19.74 18.8399 18.87 19.7099 17.81 19.7099H16.11C15.71 19.7099 15.15 19.9199 14.85 20.1699L13.27 21.5199C12.57 22.1099 11.44 22.1099 10.76 21.5199L9.18001 20.1699C8.88001 19.9199 8.31 19.7099 7.92 19.7099H6.17C5.11 19.7099 4.24 18.8399 4.24 17.7799V16.0699C4.24 15.6799 4.04 15.1099 3.79 14.8199L2.44 13.2299C1.86 12.5399 1.86 11.4199 2.44 10.7299L3.79 9.13995C4.04 8.83995 4.24 8.27995 4.24 7.88995V6.19995C4.24 5.13995 5.11 4.26995 6.17 4.26995H7.9C8.3 4.26995 8.86 4.05995 9.16 3.80995L10.75 2.44995Z"
                    stroke="#ff0000"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>{" "}
                  <path
                    d="M12 8.13V12.96"
                    stroke="#ff0000"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>{" "}
                  <path
                    d="M11.9945 16H12.0035"
                    stroke="#ff0000"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>{" "}
                </g>
              </svg>
            </button>
            <p
              style={{ fontFamily: "CCDigitalDelivery" }}
              className="round-progress text-end"
            >
              Hoàn thành <br /> {round - 1}/{maxRounds} Trang
            </p>
          </div>
        </div>

        <>
          <div className="game-main-area">
            {hasStartedCalculation ? (
              <CalculationDisplay
                currentStats={currentStats}
                calculationLog={calculationLog}
                onEvaluate={handleEvaluate}
                showEvaluateButton={showEvaluateButton}
                evaluationResult={evaluationResult}
                minContradictionToWin={levelData.metadata.minContradictionToWin}
                onGoHome={() => (window.location.href = "/")}
                onPlayAgain={() => window.location.reload()}
              />
            ) : selectedPage ? (
              <SelectedCardInfo page={selectedPage} />
            ) : !allSlotsFilled ? (
              <div className="no-card-selected-placeholder">
                <p style={{ fontFamily: "AstroCity" }}>Chọn trang truyện để xem chi tiết...</p>
              </div>
            ) : allSlotsFilled ? (
              <div
                className="comic-brutal-button-container"
                style={{ margin: "auto" }}
              >
                <button className="comic-brutal-button" onClick={handlePublish}>
                  <div className="button-inner">
                    <span
                      className="button-text"
                      style={{ fontFamily: "AstroCity" }}
                    >
                      Xem Đánh Giá
                    </span>
                    <div className="halftone-overlay"></div>
                    <div className="ink-splatter"></div>
                  </div>
                  <div className="button-shadow"></div>
                  <div className="button-frame"></div>
                </button>
              </div>
            ) : null}
          </div>

          {!hasStartedCalculation && !allSlotsFilled ? (
            <PageSelection
              availablePages={availablePages}
              selectedPage={selectedPage}
              onSelectPage={handleSelectPage}
              cardSets={levelData.cardSets}
            />
          ) : null}
        </>
      </div>

      {/* Right section - 1/3 width with bg.jpg background */}
      <div className="game-right">
        <div className="game-right-content">
          {/* Chapter Info Page - trang đầu tiên */}
          <div className="chapter-info-page" ref={chapterInfoRef}>
            <h2
              style={{ fontFamily: "Obelix" }}
              className="chapter-display-title"
            >
              Chương {levelData.metadata.chapterNumber}:<br />
              {levelData.metadata.chapterName}
            </h2>
          </div>

          <div className="chapter-slots" ref={chapterSlotsRef}>
            {chapterSlots.map((slot) => (
              <div
                key={slot.position}
                className={`chapter-slot ${
                  slot.isFixed ? "fixed" : slot.page ? "filled" : "empty"
                } ${
                  selectedPage && !slot.isFixed && !slot.page ? "can-place" : ""
                }`}
                onClick={() =>
                  !slot.isFixed && handlePlaceInSlot(slot.position)
                }
              >
                <div className="slot-number">{slot.position}</div>
                {slot.page ? (
                  <>
                    <div
                      className="slot-image"
                      style={{ backgroundImage: `url(${slot.page.imageUrl})` }}
                    />
                    <div className="slot-info">
                      <h4 style={{ fontFamily: "AstroCity" }}>
                        {slot.page.name}
                      </h4>
                      <p>{slot.page.description}</p>
                    </div>
                  </>
                ) : (
                  <div className="empty-slot-placeholder">
                    <p style={{ fontFamily: "AstroCity" }}>Trang trống</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <InfoPopup
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
        metadata={levelData.metadata}
      />
    </div>
  );
}
