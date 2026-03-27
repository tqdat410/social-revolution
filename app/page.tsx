"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";

const CHAPTERS = [
  { id: 1, name: "Công xã nguyên thủy" },
  { id: 2, name: "Chiếm hữu nô lệ" },
  { id: 3, name: "Phong kiến" },
  { id: 4, name: "Tư bản chủ nghĩa" },
  { id: 5, name: "Cộng sản chủ nghĩa" },
];

const LEVEL_PROGRESS_STORAGE_KEY = "SOCIAL_REVOLUTION_PROGRESS";
const DEFAULT_PROGRESS_SNAPSHOT = JSON.stringify({ unlockedLevels: [1] });
const DOTS_PATTERN_SIZE = 22;
const DOTS_POINTER_SPEED = 18;
const DOTS_CENTER_DEAD_ZONE = 0.08;
const DOTS_EASING_PER_MS = 0.012;
const MAX_FRAME_DELTA_MS = 40;
const MIN_DOTS_SPEED_TO_ANIMATE = 0.15;
const NAME_ERROR_DURATION_MS = 1400;

function subscribeToLevelProgress(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handleStorageChange = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key === LEVEL_PROGRESS_STORAGE_KEY
    ) {
      onStoreChange();
    }
  };

  window.addEventListener("storage", handleStorageChange);
  return () => window.removeEventListener("storage", handleStorageChange);
}

function getLevelProgressSnapshot() {
  if (typeof window === "undefined") {
    return DEFAULT_PROGRESS_SNAPSHOT;
  }

  return (
    localStorage.getItem(LEVEL_PROGRESS_STORAGE_KEY) ??
    DEFAULT_PROGRESS_SNAPSHOT
  );
}

function getServerLevelProgressSnapshot() {
  return DEFAULT_PROGRESS_SNAPSHOT;
}

function parseUnlockedLevels(progressSnapshot: string) {
  try {
    const parsed = JSON.parse(progressSnapshot) as {
      unlockedLevels?: unknown;
    };

    if (Array.isArray(parsed.unlockedLevels)) {
      const unlockedLevels = parsed.unlockedLevels.filter(
        (level): level is number =>
          typeof level === "number" &&
          Number.isInteger(level) &&
          level >= 1 &&
          level <= CHAPTERS.length
      );

      if (unlockedLevels.length > 0) {
        return unlockedLevels;
      }
    }
  } catch {
    return [1];
  }

  return [1];
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function wrapRepeatedOffset(offset: number) {
  return offset % DOTS_PATTERN_SIZE;
}

export default function Home() {
  const [playerName, setPlayerName] = useState("");
  const [selectedChapterId, setSelectedChapterId] = useState(1);
  const [shake, setShake] = useState(false);
  const homepageBackgroundRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const previousFrameTimeRef = useRef<number | null>(null);
  const shakeTimeoutRef = useRef<number | null>(null);
  const startAnimationLoopRef = useRef<() => void>(() => undefined);
  const backgroundOffsetRef = useRef({
    x: 0,
    y: 0,
  });
  const currentDotsVelocityRef = useRef({
    x: 0,
    y: 0,
  });
  const targetDotsVelocityRef = useRef({
    x: 0,
    y: 0,
  });
  const shouldAnimateDotsRef = useRef(false);
  const canUsePointerInfluenceRef = useRef(false);
  const progressSnapshot = useSyncExternalStore(
    subscribeToLevelProgress,
    getLevelProgressSnapshot,
    getServerLevelProgressSnapshot
  );
  const unlockedLevels = parseUnlockedLevels(progressSnapshot);
  const activeChapterId = unlockedLevels.includes(selectedChapterId)
    ? selectedChapterId
    : (unlockedLevels[0] ?? 1);
  const selectedChapterName = CHAPTERS.find(
    (chapter) => chapter.id === activeChapterId
  )?.name;
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: fine)");

    const applyDotsPosition = (x: number, y: number) => {
      const homepageBackground = homepageBackgroundRef.current;
      if (!homepageBackground) {
        return;
      }

      homepageBackground.style.backgroundPosition = `${x}px ${y}px`;
    };

    const stopAnimationLoop = () => {
      if (animationFrameRef.current === null) {
        previousFrameTimeRef.current = null;
      } else {
        window.cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
        previousFrameTimeRef.current = null;
      }
    };

    const animateDots = (timestamp: number) => {
      if (!shouldAnimateDotsRef.current) {
        stopAnimationLoop();
        return;
      }

      if (previousFrameTimeRef.current === null) {
        previousFrameTimeRef.current = timestamp;
      }

      const deltaMs = Math.min(
        timestamp - previousFrameTimeRef.current,
        MAX_FRAME_DELTA_MS
      );
      previousFrameTimeRef.current = timestamp;

      const currentVelocity = currentDotsVelocityRef.current;
      const targetVelocity = targetDotsVelocityRef.current;
      const easingFactor = 1 - Math.exp(-DOTS_EASING_PER_MS * deltaMs);
      const nextX =
        currentVelocity.x +
        (targetVelocity.x - currentVelocity.x) * easingFactor;
      const nextY =
        currentVelocity.y +
        (targetVelocity.y - currentVelocity.y) * easingFactor;
      const shouldStopAnimation =
        Math.abs(nextX) < MIN_DOTS_SPEED_TO_ANIMATE &&
        Math.abs(nextY) < MIN_DOTS_SPEED_TO_ANIMATE &&
        Math.abs(targetVelocity.x) < MIN_DOTS_SPEED_TO_ANIMATE &&
        Math.abs(targetVelocity.y) < MIN_DOTS_SPEED_TO_ANIMATE;
      const resolvedX = shouldStopAnimation ? 0 : nextX;
      const resolvedY = shouldStopAnimation ? 0 : nextY;

      currentDotsVelocityRef.current = {
        x: resolvedX,
        y: resolvedY,
      };

      const backgroundOffset = backgroundOffsetRef.current;
      const deltaSeconds = deltaMs / 1000;
      const nextOffsetX = wrapRepeatedOffset(
        backgroundOffset.x + resolvedX * deltaSeconds
      );
      const nextOffsetY = wrapRepeatedOffset(
        backgroundOffset.y + resolvedY * deltaSeconds
      );

      backgroundOffsetRef.current = {
        x: nextOffsetX,
        y: nextOffsetY,
      };
      applyDotsPosition(nextOffsetX, nextOffsetY);

      if (shouldStopAnimation) {
        stopAnimationLoop();
        return;
      }

      animationFrameRef.current = window.requestAnimationFrame(animateDots);
    };

    const startAnimationLoop = () => {
      if (
        animationFrameRef.current !== null ||
        !shouldAnimateDotsRef.current
      ) {
        return;
      }

      previousFrameTimeRef.current = null;
      animationFrameRef.current = window.requestAnimationFrame(animateDots);
    };

    startAnimationLoopRef.current = startAnimationLoop;

    const syncMotionPreferences = () => {
      shouldAnimateDotsRef.current =
        pointerQuery.matches && !motionQuery.matches;
      canUsePointerInfluenceRef.current = shouldAnimateDotsRef.current;
      backgroundOffsetRef.current = { x: 0, y: 0 };
      currentDotsVelocityRef.current = { x: 0, y: 0 };
      targetDotsVelocityRef.current = { x: 0, y: 0 };
      applyDotsPosition(0, 0);

      stopAnimationLoop();
    };

    syncMotionPreferences();
    motionQuery.addEventListener("change", syncMotionPreferences);
    pointerQuery.addEventListener("change", syncMotionPreferences);

    return () => {
      startAnimationLoopRef.current = () => undefined;
      motionQuery.removeEventListener("change", syncMotionPreferences);
      pointerQuery.removeEventListener("change", syncMotionPreferences);
      stopAnimationLoop();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (shakeTimeoutRef.current !== null) {
        window.clearTimeout(shakeTimeoutRef.current);
      }
    };
  }, []);

  const handleHomepagePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (
      !canUsePointerInfluenceRef.current ||
      event.pointerType !== "mouse"
    ) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const normalizedX = clamp(
      ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2,
      -1,
      1
    );
    const normalizedY = clamp(
      ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2,
      -1,
      1
    );
    const distanceFromCenter = Math.hypot(normalizedX, normalizedY);

    if (distanceFromCenter <= DOTS_CENTER_DEAD_ZONE) {
      targetDotsVelocityRef.current = { x: 0, y: 0 };
      startAnimationLoopRef.current();
      return;
    }

    targetDotsVelocityRef.current = {
      x: -(normalizedX / distanceFromCenter) * DOTS_POINTER_SPEED,
      y: -(normalizedY / distanceFromCenter) * DOTS_POINTER_SPEED,
    };
    startAnimationLoopRef.current();
  };

  const handleHomepagePointerLeave = () => {
    targetDotsVelocityRef.current = { x: 0, y: 0 };
    startAnimationLoopRef.current();
  };

  const handleStart = () => {
    const trimmedName = playerName.trim();

    if (trimmedName.length >= 2 && trimmedName.length <= 15) {
      router.push(
        `/game?name=${encodeURIComponent(
          trimmedName
        )}&chapter=${activeChapterId}`
      );
      return;
    }

    setShake(true);
    if (shakeTimeoutRef.current !== null) {
      window.clearTimeout(shakeTimeoutRef.current);
    }
    shakeTimeoutRef.current = window.setTimeout(() => {
      setShake(false);
      shakeTimeoutRef.current = null;
    }, NAME_ERROR_DURATION_MS);
  };

  return (
    <div
      ref={homepageBackgroundRef}
      className="comic-dots-background homepage-animated-dots relative flex min-h-screen items-start justify-center overflow-x-hidden p-3 sm:p-4 md:p-6 lg:items-center lg:p-8"
      onPointerMove={handleHomepagePointerMove}
      onPointerLeave={handleHomepagePointerLeave}
    >
      <div className="comic-page relative flex w-full max-w-4xl flex-col gap-3 overflow-visible bg-white p-3 shadow-2xl min-[380px]:p-4 lg:max-h-[calc(100vh-4rem)] lg:gap-4 lg:overflow-hidden lg:aspect-[4/3]">
        <div className="grid grid-cols-1 gap-3 flex-grow-[2] md:grid-cols-3 md:gap-4">
          <div className="comic-panel relative flex min-h-[14rem] flex-col items-center justify-center overflow-hidden bg-yellow-400 p-5 md:col-span-2 md:min-h-0 md:p-6">
            <div className="halftone-bg pointer-events-none absolute inset-0 z-0 opacity-20" />
            <div className="absolute top-2 left-2 z-10 rotate-[-2deg] border-2 border-black bg-white px-2 py-1 text-xs font-bold shadow-sm">
              MLN #111
            </div>
            <h1 className="comic-title z-10 text-center text-4xl leading-tight text-black drop-shadow-md sm:text-5xl md:text-6xl lg:text-7xl">
              Cách Mạng
              <br />
              Xã Hội
            </h1>
            <p className="mt-2 z-10 text-center text-base font-bold italic text-black sm:text-lg md:text-xl">
              &ldquo;Vẽ nên các hình thái kinh tế - xã hội&rdquo;
            </p>
          </div>

          <div className="comic-panel relative flex min-h-[11rem] flex-col justify-center p-4 md:min-h-0">
            <div className="mb-1 flex flex-wrap items-center gap-1">
              <h3 className="text-start text-xs font-bold uppercase">Tác giả:</h3>
              {shake && (
                <p className="animate-pulse text-[10px] font-bold text-red-600">
                  * Tên phải từ 2-15 ký tự! *
                </p>
              )}
            </div>
            <div className="absolute top-0 left-4 z-20 -translate-y-1/2 border-2 border-black bg-white px-3 py-1 text-xs font-bold">
              NHẬP DANH TÍNH
            </div>

            <div className="w-full transition-transform">
              <input
                type="text"
                placeholder="Tên của bạn..."
                className="comic-input mb-2 w-full p-2 text-base text-center uppercase sm:p-3 sm:text-lg"
                value={playerName}
                onChange={(event) =>
                  setPlayerName(event.target.value.toUpperCase())
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleStart();
                  }
                }}
                maxLength={15}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-1.5 overflow-hidden px-1 py-2 flex-grow-[3] sm:gap-2 sm:px-2 md:px-4">
          {CHAPTERS.map((chapter, index) => {
            const isUnlocked = unlockedLevels.includes(chapter.id);
            const isSelected = activeChapterId === chapter.id;

            return (
              <div
                key={chapter.id}
                onClick={() => isUnlocked && setSelectedChapterId(chapter.id)}
                className={`relative flex-1 min-w-0 transition-all duration-300 ease-in-out group
                  ${
                    isUnlocked
                      ? "cursor-pointer hover:bg-black hover:text-white"
                      : "cursor-not-allowed opacity-50 grayscale"
                  }
                  ${
                    isSelected && isUnlocked
                      ? "bg-black text-white flex-[1.5]"
                      : "bg-white text-black"
                  }
                `}
                style={{
                  transform:
                    index === 0 || index === 4 ? "none" : "skewX(-10deg)",
                  clipPath:
                    index === 0
                      ? "polygon(0 0, 100% 0, 85% 100%, 0% 100%)"
                      : index === 4
                        ? "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)"
                        : "none",
                }}
              >
                <div
                  className="flex h-full min-h-[8.25rem] flex-col items-center justify-center p-1 text-center sm:min-h-[9.5rem] sm:p-2 md:min-h-0"
                  style={{
                    transform:
                      index === 0 || index === 4 ? "none" : "skewX(10deg)",
                  }}
                >
                  <span className="mb-1 text-[10px] font-bold uppercase sm:text-xs">
                    Chương
                  </span>
                  <span className="text-3xl font-[Obelix] sm:text-4xl">
                    {chapter.id}
                  </span>
                  <span className="mt-1.5 hidden text-[10px] leading-tight font-bold uppercase md:block">
                    {chapter.name}
                  </span>
                </div>

                {!isUnlocked && (
                  <div
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    style={{
                      transform:
                        index === 0 || index === 4 ? "none" : "skewX(10deg)",
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-8 w-8 text-gray-700 drop-shadow-md sm:h-10 sm:w-10 md:h-12 md:w-12"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3 flex-grow-[1] md:gap-4">
          <div
            className="comic-panel comic-panel-hover group flex cursor-pointer items-center justify-between gap-3 px-4 py-4 sm:px-6 md:px-8"
            onClick={handleStart}
          >
            <div className="flex min-w-0 flex-col">
              <span className="mb-2 text-xs font-bold uppercase text-gray-500 transition-colors group-hover:text-black sm:text-sm">
                Chương {activeChapterId}:
              </span>
              <span className="text-xl font-[Obelix] sm:text-2xl md:text-4xl">
                {selectedChapterName}
              </span>
            </div>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-black transition-colors group-hover:bg-black group-hover:text-white sm:h-12 sm:w-12">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={3}
                stroke="currentColor"
                className="h-5 w-5 sm:h-6 sm:w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="self-end bg-white px-1 text-[10px] font-bold md:absolute md:right-2 md:bottom-1">
          by tranquocdat.com - v1.0.0
        </div>
      </div>
    </div>
  );
}
