"use client";

interface NavigationProps {
  currentPage: number;
  totalPages: number;
  onNavigate: (page: number) => void;
  filledPages: Set<number>;
}

export function Navigation({
  currentPage,
  totalPages,
  onNavigate,
  filledPages,
}: NavigationProps) {
  return (
    <div className="flex flex-col gap-2 items-center justify-center h-full py-4 z-20">
      <div className="flex flex-col gap-2 overflow-y-auto custom-scrollbar px-2 py-2 max-h-[80%]">
        {Array.from({ length: totalPages }, (_, i) => i).map((pageNum) => {
          const isFilled = pageNum === 0 ? false : filledPages.has(pageNum);
          const isCurrent = pageNum === currentPage;
          const isChapterPage = pageNum === 0;

          return (
            <button
              key={pageNum}
              className={`
                w-8 h-8 flex items-center justify-center
                border-2 border-black font-bold text-xs rounded-full
                transition-all duration-200
                ${
                  isChapterPage
                    ? "bg-blue-300 text-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                    : isFilled
                    ? "bg-green-400 text-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                    : "bg-white text-gray-400 shadow-[1px_1px_0px_0px_rgba(0,0,0,0.3)]"
                }
                ${
                  isCurrent
                    ? "scale-110 ring-2 ring-yellow-400 ring-offset-1 z-10"
                    : "hover:scale-105"
                }
              `}
              onClick={() => onNavigate(pageNum)}
              style={{ fontFamily: "CCDigitalDelivery" }}
              title={
                isChapterPage
                  ? "Trang Chương"
                  : `Trang ${pageNum}${isFilled ? " (Đã đặt)" : " (Trống)"}`
              }
            >
              {pageNum}
            </button>
          );
        })}
      </div>
    </div>
  );
}
