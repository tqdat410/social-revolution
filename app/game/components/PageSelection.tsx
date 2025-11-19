"use client";

import { StoryPage, CardSet } from "../levelData";

interface PageSelectionProps {
  availablePages: StoryPage[];
  selectedPage: StoryPage | null;
  onSelectPage: (page: StoryPage) => void;
  cardSets: CardSet[];
}

export function PageSelection({
  availablePages,
  selectedPage,
  onSelectPage,
  cardSets,
}: PageSelectionProps) {
  // Helper function to get card set class
  const getCardSetClass = (pageId: string): string => {
    for (const set of cardSets) {
      if (set.cards.some((card) => card.id === pageId)) {
        return set.id;
      }
    }
    return "";
  };

  return (
    <div className="page-selection-container">
      <div className="page-selection-wrapper">
        {availablePages.map((page) => (
          <div
            key={page.id}
            className={`story-page-card ${getCardSetClass(page.id)} ${
              selectedPage?.id === page.id ? "selected" : ""
            }`}
            onClick={() => onSelectPage(page)}
          >
            <div
              className="page-image-vertical"
              style={{ backgroundImage: `url(${page.imageUrl})` }}
            />
            <h3
              style={{ fontFamily: "CCDigitalDelivery" }}
              className="page-title"
            >
              {page.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
