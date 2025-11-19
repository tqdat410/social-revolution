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
      // Show transition effect
      setShowTransition(true);

      // Wait for a few seconds
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // Hide transition and call evaluate
      setShowTransition(false);
      onEvaluate();

      // Show result popup after evaluation
      setTimeout(() => {
        setShowResultPopup(true);
      }, 500);
    }
  };

  const mtNotEnough = currentStats.Contradiction < minContradictionToWin;

  return (
    <>
      <div className="calculation-display">
        <h3 style={{ fontFamily: "Obelix" }}>Đánh giá</h3>

        {/* Stats Display - Horizontal Layout */}
        <div>
          <div className="stats-display">
            <div className="stat-item">
              <span style={{ fontFamily: "AstroCity" }}>LLSX</span>
              <span style={{ fontFamily: "AstroCity" }}>
                {currentStats.FoP.toFixed(1)}
              </span>
            </div>
            <div className="stat-item">
              <span style={{ fontFamily: "AstroCity" }}>QHSX</span>
              <span style={{ fontFamily: "AstroCity" }}>
                {currentStats.RoP.toFixed(1)}
              </span>
            </div>
            <div className="stat-item">
              <span style={{ fontFamily: "AstroCity" }}>Mâu thuẫn</span>
              <span style={{ fontFamily: "AstroCity" }}>
                {currentStats.Contradiction.toFixed(1)}
              </span>
            </div>
          </div>
          <div className="success-rate-display">
            <span style={{ fontFamily: "AstroCity" }}>TL.thành công</span>
            <br />
            <span style={{ fontFamily: "AstroCity" }}>
              {currentStats.SuccessRate.toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Calculation Log - Scrollable */}
        <div className="calculation-log">
          {calculationLog.map((log, index) => (
            <div key={index} className={`calculation-log-item ${log.type}`}>
              <div
                className="log-item-title"
                style={{ fontFamily: "AstroCity" }}
              >
                {log.title}
              </div>
              <div
                className="log-item-effects"
                style={{ fontFamily: "AstroCity" }}
              >
                {log.effects.map((effect, i) => (
                  <span
                    key={i}
                    className={`log-item-effect ${
                      effect.isPositive ? "positive" : "negative"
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

        {/* Evaluate Button or Result */}
        {showEvaluateButton && !evaluationResult ? (
          mtNotEnough ? (
            <div className="mt-not-enough">
              <p style={{ fontFamily: "AstroCity" }} className="mt-message">
                Mâu Thuẫn chưa đủ để CMXH! <br />
                <span className="text-sm">(Chưa đủ điều kiện để xuất bản)</span>
              </p>
              <div className="action-buttons">
                <button
                  className="action-button"
                  onClick={onGoHome}
                  style={{ fontFamily: "AstroCity" }}
                >
                  Về trang chủ
                </button>
                <button
                  className="action-button"
                  onClick={onPlayAgain}
                  style={{ fontFamily: "AstroCity" }}
                >
                  Chơi lại
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-enough">
              <span
                style={{ fontFamily: "AstroCity" }}
                className="mt-enough-text"
              >
                Đủ điều kiện đề xuất bản!
                <br />
                <span className="text-sm">
                  (Mâu thuẫn đủ cao để tiến hành CMXH)
                </span>
              </span>
              <div className="comic-brutal-button-container">
                <button
                  className="comic-brutal-button"
                  onClick={handleEvaluateClick}
                  onMouseEnter={() => setButtonHover(true)}
                  onMouseLeave={() => setButtonHover(false)}
                >
                  <div className="button-inner">
                    <span
                      className="button-text"
                      style={{ fontFamily: "AstroCity" }}
                    >
                      {buttonHover ? "C.M.X.H" : "Xuất bản"}
                    </span>
                    <div className="halftone-overlay"></div>
                    <div className="ink-splatter"></div>
                  </div>
                  <div className="button-shadow"></div>
                  <div className="button-frame"></div>
                </button>
              </div>
            </div>
          )
        ) : null}
      </div>

      {/* Transition Effect */}
      {showTransition && (
        <div className="revolution-transition">
          <div className="transition-content">
            <h1 style={{ fontFamily: "Obelix" }}>CÁCH MẠNG XÃ HỘI!</h1>
            <div className="transition-animation"></div>
          </div>
        </div>
      )}

      {/* Result Popup */}
      {showResultPopup && evaluationResult && (
        <div className="result-popup-overlay">
          <div className="result-popup">
            <h2
              style={{ fontFamily: "Obelix" }}
              className={evaluationResult.won ? "success" : "failure"}
            >
              {evaluationResult.won ? "✓ THÀNH CÔNG!" : "✗ THẤT BẠI"}
            </h2>
            <p style={{ fontFamily: "AstroCity" }}>
              {evaluationResult.message}
            </p>
            <div className="popup-buttons">
              <button
                className="popup-button"
                onClick={onGoHome}
                style={{ fontFamily: "AstroCity" }}
              >
                Về trang chủ
              </button>
              <button
                className="popup-button primary"
                onClick={onPlayAgain}
                style={{ fontFamily: "AstroCity" }}
              >
                {evaluationResult.won ? "Tiếp tục" : "Chơi lại"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
