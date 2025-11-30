"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getLevelProgress, isLevelUnlocked } from "@/lib/level-progress";

const CHAPTERS = [
  { id: 1, name: "Công xã nguyên thủy" },
  { id: 2, name: "Chiếm hữu nô lệ" },
  { id: 3, name: "Phong kiến" },
  { id: 4, name: "Tư bản chủ nghĩa" },
  { id: 5, name: "Cộng sản chủ nghĩa" },
];

export default function Home() {
  const [playerName, setPlayerName] = useState("");
  const [selectedChapterId, setSelectedChapterId] = useState(1);
  const [shake, setShake] = useState(false);
  const [unlockedLevels, setUnlockedLevels] = useState<number[]>([1]);
  const router = useRouter();
  
  // Load progress on mount
  useEffect(() => {
    const progress = getLevelProgress();
    setUnlockedLevels(progress.unlockedLevels);
    // Set initial selection to the first unlocked level
    if (progress.unlockedLevels.length > 0) {
      setSelectedChapterId(progress.unlockedLevels[0]);
    }
  }, []);
  
  // Flashlight state for Title Panel
  const [titleMousePos, setTitleMousePos] = useState({ x: 0, y: 0 });
  const [isHoveringTitle, setIsHoveringTitle] = useState(false);

  const handleTitleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTitleMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsHoveringTitle(true);
  };

  const handleTitleMouseLeave = () => {
    setIsHoveringTitle(false);
  };

  const handleStart = () => {
    if (playerName.trim().length >= 2 && playerName.trim().length <= 20) {
      router.push(
        `/game?name=${encodeURIComponent(
          playerName.trim()
        )}&chapter=${selectedChapterId}`
      );
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 relative overflow-hidden bg-[url('/image/halftone.png')]">
      {/* Main Comic Page Container */}
      <div className="comic-page w-full max-w-4xl aspect-[3/4] md:aspect-[4/3] flex flex-col p-4 gap-4 relative overflow-hidden bg-white shadow-2xl">
        {/* Top Row: Title and Input */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-grow-[2]">
          {/* Title Panel with Flashlight Effect */}
          <div 
            className="comic-panel md:col-span-2 flex flex-col items-center justify-center p-6 relative overflow-hidden bg-yellow-400"
            onMouseMove={handleTitleMouseMove}
            onMouseLeave={handleTitleMouseLeave}
          >
            {/* Base Content (Black Text) */}
            <div className="halftone-bg absolute inset-0 pointer-events-none opacity-20 z-0"></div>
            <div className="absolute top-2 left-2 border-2 border-black px-2 py-1 text-xs font-bold bg-white rotate-[-2deg] shadow-sm z-10">
              MLN #111
            </div>
            <h1 className="comic-title text-5xl md:text-7xl text-center leading-tight z-10 text-black drop-shadow-md">
              Cách Mạng
              <br />
              Xã Hội
            </h1>
            <p className="mt-2 font-bold text-xl italic z-10 text-black">
              "Vẽ nên các hình thái kinh tế - xã hội"
            </p>

            {/* Gradient Overlay Content (Revealed by Flashlight) */}
            <div 
              className={`absolute inset-0 z-20 flex flex-col items-center justify-center p-6 pointer-events-none transition-opacity duration-200 ${isHoveringTitle ? 'opacity-100' : 'opacity-0'}`}
              style={{
                maskImage: `radial-gradient(circle 120px at ${titleMousePos.x}px ${titleMousePos.y}px, black 0%, transparent 100%)`,
                WebkitMaskImage: `radial-gradient(circle 120px at ${titleMousePos.x}px ${titleMousePos.y}px, black 0%, transparent 100%)`,
              }}
            >
              <h1 className="comic-title text-5xl md:text-7xl text-center leading-tight text-transparent bg-clip-text bg-gradient-to-br from-yellow-600 via-orange-500 to-red-600 drop-shadow-none">
                Cách Mạng
                <br />
                Xã Hội
              </h1>
              <p className="mt-2 font-bold text-xl italic text-transparent bg-clip-text bg-gradient-to-br from-yellow-600 via-orange-500 to-red-600 drop-shadow-none">
                "Vẽ nên các hình thái kinh tế - xã hội"
              </p>
            </div>
          </div>

          {/* Input Panel */}
          <div className="comic-panel flex flex-col justify-center p-4 relative">
            <div className="flex items-center mb-1">
              <h3 className="text-xs font-bold uppercase text-start">
                Tác giả:
              </h3>
              {shake && (
                <p className="text-red-600 text-[10px] font-bold animate-pulse">
                   * Tên phải từ 2-15 ký tự! *
                </p>
              )}
            </div>
            <div className="absolute top-0 left-4 -translate-y-1/2 bg-white border-2 border-black px-3 py-1 font-bold z-20 text-xs">
              NHẬP DANH TÍNH
            </div>

            <div
              className={`w-full transition-transform`}
            >
              <input
                type="text"
                placeholder="Tên của bạn..."
                className="comic-input w-full p-2 text-lg text-center uppercase mb-2"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value.toUpperCase())}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleStart();
                }}
                maxLength={15}
              />
            </div>
          </div>
        </div>

        {/* Middle Row: 5 Skewed Chapter Panels */}
        <div className="flex gap-2 flex-grow-[3] overflow-hidden px-4 py-2">
          {CHAPTERS.map((chapter, index) => {
            const isUnlocked = unlockedLevels.includes(chapter.id);
            const isSelected = selectedChapterId === chapter.id;
            
            return (
              <div
                key={chapter.id}
                onClick={() => isUnlocked && setSelectedChapterId(chapter.id)}
                className={`relative flex-1 transition-all duration-300 ease-in-out group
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
                  className="w-full h-full flex flex-col items-center justify-center p-2 text-center"
                  style={{
                    transform:
                      index === 0 || index === 4 ? "none" : "skewX(10deg)",
                  }}
                >
                  <span className="text-xs font-bold uppercase mb-1">Chương</span>
                  <span className="text-4xl font-[Obelix]">{chapter.id}</span>
                  <span className="text-[10px] leading-tight mt-2 font-bold uppercase hidden md:block">
                    {chapter.name}
                  </span>
                </div>
                
                {/* Lock Overlay */}
                {!isUnlocked && (
                  <div 
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    style={{
                      transform:
                        index === 0 || index === 4 ? "none" : "skewX(10deg)",
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-12 h-12 text-gray-700 drop-shadow-md"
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

        {/* Bottom Row: Start Button / Info */}
        <div className="grid grid-cols-1 gap-4 flex-grow-[1]">
          <div
            className="comic-panel comic-panel-hover cursor-pointer flex items-center justify-between px-8 py-4 group"
            onClick={handleStart}
          >
            <div className="flex flex-col">
              <span className="text-sm font-bold uppercase text-gray-500 group-hover:text-black transition-colors mb-2">
                Chương {selectedChapterId}:
              </span>
              <span className="text-3xl md:text-4xl font-[Obelix] group-hover:underline decoration-4 underline-offset-4">
                {CHAPTERS.find((c) => c.id === selectedChapterId)?.name}
              </span>
            </div>

            <div className="h-12 w-12 rounded-full border-4 border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={3}
                stroke="currentColor"
                className="w-6 h-6"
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

        {/* Footer */}
        <div className="absolute bottom-1 right-2 text-[10px] font-bold bg-white px-1">
          by tranquocdat.com - v1.0.0
        </div>
      </div>
    </div>
  );
}
