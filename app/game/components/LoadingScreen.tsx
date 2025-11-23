"use client";

import { useEffect, useState } from "react";

interface LoadingScreenProps {
  imageUrls: string[];
  onComplete: () => void;
}

export function LoadingScreen({ imageUrls, onComplete }: LoadingScreenProps) {
  const [loadedCount, setLoadedCount] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (imageUrls.length === 0) {
      onComplete();
      return;
    }

    let mounted = true;
    let count = 0;

    const loadImage = (url: string) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.src = url;
        img.onload = () => resolve();
        img.onerror = () => resolve(); // Resolve even on error to not block
      });
    };

    const loadAll = async () => {
      const uniqueUrls = Array.from(new Set(imageUrls));
      const total = uniqueUrls.length;

      // Parallel loading with progress tracking
      await Promise.all(
        uniqueUrls.map(async (url) => {
          await loadImage(url);
          if (mounted) {
            count++;
            setLoadedCount(count);
            setProgress(Math.round((count / total) * 100));
          }
        })
      );

      if (mounted) {
        // Small delay to show 100%
        setTimeout(onComplete, 500);
      }
    };

    loadAll();

    return () => {
      mounted = false;
    };
  }, [imageUrls, onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#f2e5c4] p-4">
      <div className="w-full max-w-xl border-4 border-black bg-white p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        {/* Halftone pattern overlay */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
            backgroundSize: '10px 10px'
          }}
        />
        
        <div className="relative z-10 flex flex-col items-center text-center gap-6">
          <div className="border-2 border-black bg-white px-4 py-1 -rotate-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <span className="font-bold uppercase tracking-widest text-xs">Loading...</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-[Obelix] text-[#dc2626] leading-tight" style={{ WebkitTextStroke: "1.5px black" }}>
            Đang tải<br/>dữ liệu...
          </h2>
          
          <div className="w-full h-8 border-4 border-black bg-white p-1 relative">
            <div
              className="h-full bg-[#fbbf24] transition-all duration-300 ease-out border-r-2 border-black"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <p className="font-[AstroCity] text-xl font-bold">
            {loadedCount} / {new Set(imageUrls).size} Tài Nguyên
          </p>
        </div>
      </div>
    </div>
  );
}
