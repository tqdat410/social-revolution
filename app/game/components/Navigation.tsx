"use client";

interface NavigationProps {
  currentPage: number;
  totalPages: number;
  onNavigate: (page: number) => void;
  filledPages: Set<number>; // Set of page indices that have been filled
}

export function Navigation({
  currentPage,
  totalPages,
  onNavigate,
  filledPages,
}: NavigationProps) {
  return (
    <div className="chapter-navigation-vertical">
      {Array.from({ length: totalPages }, (_, i) => i).map((pageNum) => {
        const isFilled = filledPages.has(pageNum);
        const isCurrent = pageNum === currentPage;

        return (
          <button
            key={pageNum}
            className={`nav-page-button ${isFilled ? "filled" : "empty"} ${
              isCurrent ? "current" : ""
            }`}
            onClick={() => onNavigate(pageNum)}
            style={{ fontFamily: "AstroCity" }}
          >
            {pageNum}
          </button>
        );
      })}
    </div>
  );
}
