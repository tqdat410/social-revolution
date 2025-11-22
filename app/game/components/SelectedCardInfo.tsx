"use client";

import { StoryPage } from "../levelData";

interface SelectedCardInfoProps {
  page: StoryPage;
}

export function SelectedCardInfo({ page }: SelectedCardInfoProps) {
  return (
    <div className="comic-panel max-h-60 bg-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] h-full flex flex-col gap-4 overflow-y-auto custom-scrollbar">
      <p
        className="text-lg leading-relaxed"
        style={{ fontFamily: "CCDigitalDelivery" }}
      >
        <span className="font-[Obelix] text-xl uppercase mr-2">
          {page.name}:
        </span>
        {page.description}
      </p>

      {/* Display Effects */}
      {page.effects && page.effects.length > 0 && (
        <div
          className="flex flex-wrap gap-2"
          style={{ fontFamily: "CCDigitalDelivery" }}
        >
          {page.effects.map((effect, idx) => {
            const statLabel =
              effect.type === "FoP"
                ? "LLSX "
                : effect.type === "RoP"
                ? "QHSX "
                : "MT ";
            const operation =
              effect.operation === "*"
                ? `×${effect.value}`
                : effect.operation === "/"
                ? `÷${effect.value}`
                : `${effect.operation}${effect.value.toFixed(1)}`;
            const isPositive =
              effect.operation === "+" || effect.operation === "*";

            return (
              <span
                key={idx}
                className={`px-2 py-1 border-2 border-black font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                  isPositive
                    ? "bg-green-200 text-green-900"
                    : "bg-red-200 text-red-900"
                }`}
              >
                {statLabel}
                {operation}
              </span>
            );
          })}
        </div>
      )}

      {/* Display Special Text */}
      {page.specialText && (
        <div
          className="mt-auto pt-4 border-t-2 border-dashed border-black"
          style={{ fontFamily: "CCDigitalDelivery" }}
        >
          <span className="font-[Obelix] text-sm uppercase mr-2 bg-yellow-400 px-2 py-0.5 border-2 border-black">
            Hiệu ứng
          </span>
          <span className="font-bold">{page.specialText}</span>
        </div>
      )}
    </div>
  );
}
