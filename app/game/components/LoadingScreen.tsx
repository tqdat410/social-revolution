"use client";

import { useEffect, useState } from "react";

export interface LoadingResource {
  id: string;
  src: string;
  type: "image";
}

interface LoadingScreenProps {
  resources: LoadingResource[];
  chapterNumber: number;
  chapterTitle: string;
  onComplete: () => void;
}

function loadResource(resource: LoadingResource) {
  switch (resource.type) {
    case "image":
      return new Promise<void>((resolve) => {
        const image = new Image();
        image.onload = () => resolve();
        image.onerror = () => resolve();
        image.src = resource.src;
      });
  }
}

export function LoadingScreen({
  resources,
  chapterNumber,
  chapterTitle,
  onComplete,
}: LoadingScreenProps) {
  const [loadedCount, setLoadedCount] = useState(0);
  const totalResources = resources.length;
  const displayedSegmentCount = Math.max(totalResources, 1);

  useEffect(() => {
    if (totalResources === 0) {
      const emptyStateTimeout = window.setTimeout(() => {
        onComplete();
      }, 150);

      return () => {
        window.clearTimeout(emptyStateTimeout);
      };
    }

    let isMounted = true;
    let completedCount = 0;
    let completionTimeoutId: number | null = null;

    const preloadResources = async () => {
      await Promise.all(
        resources.map(async (resource) => {
          await loadResource(resource);

          if (!isMounted) {
            return;
          }

          completedCount += 1;
          setLoadedCount(completedCount);
        })
      );

      if (!isMounted) {
        return;
      }

      completionTimeoutId = window.setTimeout(() => {
        onComplete();
      }, 300);
    };

    preloadResources();

    return () => {
      isMounted = false;
      if (completionTimeoutId !== null) {
        window.clearTimeout(completionTimeoutId);
      }
    };
  }, [onComplete, resources, totalResources]);

  return (
    <div className="comic-dots-background fixed inset-0 z-[9999] flex items-center justify-center p-6">
      <div className="flex w-full max-w-5xl flex-col items-center gap-6 sm:gap-7">
        <div className="comic-panel bg-white px-5 py-3 -rotate-1 sm:px-6 sm:py-4">
          <div className="flex flex-col items-center text-center uppercase">
            <span className="text-xs font-bold tracking-[0.2em] text-black sm:text-sm">
              Chương {chapterNumber}
            </span>
            <span className="mt-2 text-xl leading-tight font-[Obelix] text-black sm:text-2xl md:text-4xl">
              {chapterTitle}
            </span>
          </div>
        </div>

        <div className="w-full border-[3px] border-black bg-white p-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:p-2.5">
          <div
            className="grid h-10 w-full gap-1 sm:h-11"
            style={{
              gridTemplateColumns: `repeat(${displayedSegmentCount}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: displayedSegmentCount }, (_, index) => (
              <div
                key={`segment-${index}`}
                className={`min-w-0 ${
                  index < loadedCount ? "bg-black" : "bg-white"
                }`}
                style={{
                  clipPath: "polygon(14% 0, 100% 0, 86% 100%, 0 100%)",
                  border:
                    index < loadedCount ? "1.5px solid #000000" : "none",
                }}
              />
            ))}
          </div>
        </div>

        <p className="text-center text-sm font-bold uppercase tracking-[0.28em] text-black sm:text-base">
          Loading...
        </p>
      </div>
    </div>
  );
}
