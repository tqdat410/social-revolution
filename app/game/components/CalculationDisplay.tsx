"use client";

import { useEffect, useRef, useState } from "react";

interface CalculationDisplayProps {
  currentStats: {
    FoP: number;
    RoP: number;
    Contradiction: number;
    SuccessRate: number;
  };
  calculationLog: Array<{
    title: string;
    effects: Array<{ label: string; value: string; isPositive: boolean }>;
    type: "initial" | "card" | "bonus" | "penalty";
  }>;
  onEvaluate?: () => void;
  showEvaluateButton: boolean;
  evaluationResult?: { won: boolean; message: string } | null;
  minContradictionToWin: number;
  onGoHome: () => void;
  onPlayAgain: () => void;
  chapterId: number;
  onNextLevel: () => void;
}

export function CalculationDisplay({
  currentStats,
  calculationLog,
  onEvaluate,
  showEvaluateButton,
  evaluationResult,
  minContradictionToWin,
  onGoHome,
  onPlayAgain,
  chapterId,
  onNextLevel,
}: CalculationDisplayProps) {
  const logEndRef = useRef<HTMLDivElement>(null);
  const [showTransition, setShowTransition] = useState(false);
  const [showResultPopup, setShowResultPopup] = useState(false);
  const [buttonHover, setButtonHover] = useState(false);

  // Auto-scroll to bottom when new log items are added
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [calculationLog]);

  const handleEvaluateClick = async () => {
    if (onEvaluate) {
      // 1. Trigger calculation immediately to get the result
      onEvaluate();

      // 2. Start Tension Phase
      setShowTransition(true);

      // 3. Wait for tension (3s)
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // 4. Transition ends, Result Popup appears (handled by useEffect or simple state switch)
      // We'll keep transition true for a moment to show the "Pop" (Firework/Smoke) then switch

      // Let the "Pop" animation play for 1s before showing the modal
      setTimeout(() => {
        setShowTransition(false);
        setShowResultPopup(true);
      }, 1500);
    }
  };

  const mtNotEnough = currentStats.Contradiction < minContradictionToWin;

  return (
    <div className="w-full h-full flex flex-col relative">
      {/* Main Panel */}
      <div className="comic-panel flex flex-col h-full bg-white p-2 md:p-4 relative overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        {/* Header */}
        <div className="flex justify-between items-start mb-2 border-b-4 border-black pb-2 shrink-0">
          <div className="flex flex-col">
            <div className="bg-black text-white px-2 py-0.5 text-[10px] font-bold uppercase inline-block transform -skew-x-10 w-fit mb-1">
              Báo Cáo
            </div>
            <h2 className="text-2xl md:text-3xl font-[Obelix] uppercase leading-none text-black">
              Đánh Giá <br /> Kết Quả
            </h2>
          </div>
          <div className="hidden md:block">
            <div className="w-12 h-12 border-4 border-black rounded-full flex items-center justify-center bg-yellow-400 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <span className="text-2xl font-bold font-[Obelix]">!</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2 shrink-0">
          {[
            {
              label: "LLSX",
              value: currentStats.FoP.toFixed(1),
              color: "bg-blue-100",
            },
            {
              label: "QHSX",
              value: currentStats.RoP.toFixed(1),
              color: "bg-green-100",
            },
            {
              label: "Mâu Thuẫn",
              value: currentStats.Contradiction.toFixed(1),
              color: "bg-red-100",
            },
            {
              label: "Tỉ Lệ thành công",
              value: `${currentStats.SuccessRate.toFixed(1)}%`,
              color: "bg-yellow-100",
            },
          ].map((stat, idx) => (
            <div
              key={idx}
              className={`border-2 border-black p-1 flex flex-col items-center justify-center ${stat.color} shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1`}
            >
              <span className="text-[10px] font-bold uppercase mb-0.5">
                {stat.label}
              </span>
              <span className="text-lg md:text-xl font-[AstroCity] font-bold">
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* Log Area */}
        <div className="flex-1 flex flex-col min-h-0 border-4 border-black bg-gray-50 relative mb-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
          <div className="bg-black text-white px-3 py-1 text-xs font-bold uppercase border-b-4 border-black flex justify-between items-center shrink-0">
            <span>Đánh giá từng trang</span>
            <span className="text-[10px]">
              LOG_ID_#{Math.floor(Math.random() * 1000)}
            </span>
          </div>
          <div className="flex-1 overflow-y-auto p-2 custom-scrollbar space-y-2">
            {calculationLog.map((log, index) => (
              <div
                key={index}
                className="border-b-2 border-dashed border-gray-300 pb-1 last:border-0"
              >
                <div className="font-bold text-xs uppercase mb-0.5 font-[AstroCity] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-black rounded-full inline-block"></span>
                  {log.title}
                </div>
                <div className="flex flex-wrap gap-1 pl-3">
                  {log.effects.map((effect, i) => (
                    <span
                      key={i}
                      className={`text-[10px] px-1.5 py-0.5 border border-black font-bold ${
                        effect.isPositive ? "bg-green-200" : "bg-red-200"
                      }`}
                    >
                      {effect.label}: {effect.value}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <div ref={logEndRef} />
          </div>
        </div>

        {/* Action Area - Reserved Space */}
        <div className="mt-auto h-[140px] shrink-0 flex items-end justify-center pb-2 w-full z-10">
          {showEvaluateButton && !evaluationResult ? (
            mtNotEnough ? (
              <div className="text-center w-full">
                <div className="bg-red-100 border-2 border-red-500 p-2 mb-3 text-red-600 font-bold text-sm uppercase">
                  Mâu thuẫn chưa đủ để kích hoạt Cách Mạng Xã Hội!
                </div>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={onGoHome}
                    className="comic-button px-6 py-2 border-2 border-black hover:bg-gray-200 text-black bg-white font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                  >
                    Về Trang Chủ
                  </button>
                  <button
                    onClick={onPlayAgain}
                    className="comic-button px-6 py-2 border-2 border-black bg-black text-white hover:bg-gray-800 font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                  >
                    Chơi Lại
                  </button>
                </div>
              </div>
            ) : (
              <div className="w-full flex flex-col items-center gap-2">
                <div className="text-sm font-bold uppercase text-green-600 animate-pulse bg-green-100 px-2 py-1 border border-green-600">
                  Đủ điều kiện xuất bản! Đủ mâu thuẫn để tiến hành CMXH!
                </div>
                <button
                  className="comic-button text-xl md:text-2xl px-8 py-3 border-4 border-black bg-yellow-400 hover:bg-yellow-300 hover:scale-105 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-full md:w-auto font-[Obelix] uppercase tracking-wider"
                  onClick={handleEvaluateClick}
                  onMouseEnter={() => setButtonHover(true)}
                  onMouseLeave={() => setButtonHover(false)}
                >
                  {buttonHover ? "TIẾN HÀNH CMXH" : "XUẤT BẢN NGAY"}
                </button>
              </div>
            )
          ) : null}
        </div>
      </div>

      {/* Transition Effect Overlay (FIFA Style) */}
      {showTransition && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm overflow-hidden">
          {/* TENSION PHASE: Shaking & Glowing */}
          <div
            className={`relative flex flex-col items-center justify-center ${
              !evaluationResult ? "animate-pulse" : ""
            }`}
          >
            {/* Central Icon/Card being "Forged" */}
            <div className="relative">
              <div
                className={`w-32 h-44 bg-white border-4 border-black shadow-[0_0_30px_rgba(251,191,36,0.6)] flex items-center justify-center transform transition-all duration-100 ${
                  !showResultPopup
                    ? "animate-[shake_0.5s_ease-in-out_infinite]"
                    : ""
                }`}
              >
                <span className="text-6xl">?</span>
              </div>

              {/* Sparks/Particles during tension */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-full h-full absolute animate-[spin_3s_linear_infinite] border-4 border-dashed border-yellow-400 rounded-full opacity-50 scale-150"></div>
              </div>
            </div>

            <h2 className="text-white font-[Obelix] text-2xl mt-8 animate-bounce tracking-widest">
              ĐANG TIẾN HÀNH...
            </h2>
          </div>

          {/* RESULT REVEAL PHASE (Overlay on top of tension right before popup) */}
          {/* This part will be handled by the ResultPopup appearing, but we can add a one-shot effect here if needed. 
              For now, the "Pop" happens when this overlay disappears and the ResultPopup appears. 
              BUT to make it seamless like FIFA, we should show the explosion HERE before closing this overlay.
          */}

          {/* We can use a timeout inside the render or just CSS animations that trigger at the end? 
              Actually, simpler: The "Fireworks" or "Smoke" should be part of the ResultPopup background or a separate layer 
              that triggers exactly when showResultPopup becomes true.
          */}
        </div>
      )}

      {/* Result Popup Overlay with EFFECTS */}
      {showResultPopup && evaluationResult && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-hidden">
          {/* WIN EFFECT: FIREWORKS */}
          {evaluationResult.won && (
            <div className="absolute inset-0 pointer-events-none">
              {/* CSS Fireworks - Simple implementation with multiple divs */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 rounded-full animate-[firework_1s_ease-out_forwards]"
                    style={
                      {
                        top: "50%",
                        left: "50%",
                        backgroundColor: [
                          "#ef4444",
                          "#3b82f6",
                          "#fbbf24",
                          "#10b981",
                          "#a855f7",
                        ][i % 5],
                        transform: `rotate(${i * 18}deg) translate(0, 0)`,
                        "--tw-translate-x": `${
                          Math.cos((i * 18 * Math.PI) / 180) * 300
                        }px`,
                        "--tw-translate-y": `${
                          Math.sin((i * 18 * Math.PI) / 180) * 300
                        }px`,
                      } as any
                    }
                  />
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/20 to-transparent animate-pulse"></div>
            </div>
          )}

          {/* LOSE EFFECT: SMOKE/GREY */}
          {!evaluationResult.won && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 bg-gray-900/80"></div>
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className="absolute bg-gray-600 rounded-full opacity-0 animate-[smoke_2s_ease-out_forwards]"
                  style={{
                    bottom: "0",
                    left: `${10 + Math.random() * 80}%`,
                    width: `${50 + Math.random() * 100}px`,
                    height: `${50 + Math.random() * 100}px`,
                    animationDelay: `${Math.random() * 0.5}s`,
                  }}
                />
              ))}
            </div>
          )}

          <div
            className={`comic-panel bg-white p-6 max-w-md w-full shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-center border-4 border-black relative z-10 transform transition-all duration-500 ${
              evaluationResult.won ? "scale-110 rotate-1" : "scale-90 grayscale"
            }`}
          >
            <div
              className={`absolute -top-4 -left-4 border-2 border-black px-3 py-1 font-bold uppercase transform -rotate-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                evaluationResult.won ? "bg-yellow-400" : "bg-gray-400"
              }`}
            >
              KẾT QUẢ
            </div>
            <h2
              className={`text-4xl font-[Obelix] mb-4 uppercase ${
                evaluationResult.won
                  ? "text-green-600 drop-shadow-md"
                  : "text-gray-600"
              }`}
            >
              {evaluationResult.won ? "THÀNH CÔNG!" : "THẤT BẠI..."}
            </h2>
            <div className="bg-gray-100 border-2 border-black p-4 mb-6">
              <p className="text-lg font-bold font-[AstroCity]">
                {evaluationResult.message}
              </p>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={onGoHome}
                className="comic-button px-4 py-2 border-2 border-black bg-white text-black hover:bg-gray-100 font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                Trang Chủ
              </button>
              <button
                onClick={
                  evaluationResult.won
                    ? chapterId >= 5
                      ? onGoHome
                      : onNextLevel
                    : onPlayAgain
                }
                className={`comic-button px-4 py-2 border-2 border-black text-white font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all ${
                  evaluationResult.won
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-gray-600 hover:bg-gray-500"
                }`}
              >
                {evaluationResult.won
                  ? chapterId >= 5
                    ? "Hoàn Thành"
                    : "Màn Tiếp Theo →"
                  : "Chơi Lại"}
              </button>
            </div>
          </div>

          <style jsx>{`
            @keyframes shake {
              0%,
              100% {
                transform: translate(0, 0) rotate(0deg);
              }
              25% {
                transform: translate(-5px, 5px) rotate(-5deg);
              }
              50% {
                transform: translate(5px, -5px) rotate(5deg);
              }
              75% {
                transform: translate(-5px, -5px) rotate(-5deg);
              }
            }
            @keyframes firework {
              0% {
                transform: translate(0, 0) scale(1);
                opacity: 1;
              }
              100% {
                transform: translate(
                    var(--tw-translate-x),
                    var(--tw-translate-y)
                  )
                  scale(0);
                opacity: 0;
              }
            }
            @keyframes smoke {
              0% {
                transform: translateY(0) scale(1);
                opacity: 0.5;
              }
              100% {
                transform: translateY(-200px) scale(2);
                opacity: 0;
              }
            }
          `}</style>
        </div>
      )}
    </div>
  );
}
