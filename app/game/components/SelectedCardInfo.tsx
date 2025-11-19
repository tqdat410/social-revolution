"use client";

import { StoryPage } from "../levelData";

interface SelectedCardInfoProps {
  page: StoryPage;
}

export function SelectedCardInfo({ page }: SelectedCardInfoProps) {
  return (
    <div className="selected-card-info">
      <p
        className="selected-card-description"
        style={{ fontFamily: "CCDigitalDelivery" }}
      >
        <span className="selected-card-title">{page.name}</span>:{" "}
        {page.description}
      </p>

      {/* Display Effects */}
      {page.effects && page.effects.length > 0 && (
        <div
          className="selected-card-effects"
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
                className={`effect-inline ${
                  isPositive ? "positive" : "negative"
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
          className="selected-card-special"
          style={{ fontFamily: "CCDigitalDelivery" }}
        >
          <span className="selected-card-special-title">Hiệu ứng</span>:{" "}
          {page.specialText}
        </div>
      )}
    </div>
  );
}
