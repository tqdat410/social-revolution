"use client";

import { LevelMetadata } from "../levelData";

interface InfoPopupProps {
  isOpen: boolean;
  onClose: () => void;
  metadata: LevelMetadata;
}

export function InfoPopup({ isOpen, onClose, metadata }: InfoPopupProps) {
  if (!isOpen) return null;

  return (
    <>
      <div className="popup-overlay" onClick={onClose} />
      <div className="info-popup">
        <button className="popup-close" onClick={onClose}>
          ×
        </button>
        <h2 style={{ fontFamily: "Obelix" }}>Hướng Dẫn Màn Chơi</h2>
        <div className="popup-content">
          <h3 style={{ fontFamily: "AstroCity" }}>Cách Chơi:</h3>
          <p>
            Lựa chọn các trang truyện để xem thông tin và bổ sung vào các trang
            trống bên phần 'Bản thảo' để hoàn thiện chương truyện.
          </p>

          <h3 style={{ fontFamily: "AstroCity" }}>Thông tin Chương:</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li>
              <strong>Chương {metadata.chapterNumber}:</strong>{" "}
              {metadata.chapterName}
            </li>
            <li>
              <strong>Số trang trống:</strong> {metadata.rounds}
            </li>
            <li>
              <strong>LLSX khởi đầu:</strong> {metadata.FoP.toFixed(1)}
            </li>
            <li>
              <strong>QHSX khởi đầu:</strong> {metadata.RoP.toFixed(1)}
            </li>
            <li>
              <strong>TL.Thành công khởi đầu:</strong> {metadata.minSuccessRate}%
            </li>
            <li>
              <strong>Mâu Thuẫn tối thiểu cần thiết:</strong>{" "}
              {metadata.minContradictionToWin.toFixed(1)}
            </li>
          </ul>

          <ul style={{ listStyle: "none", padding: 0 }}>
            <li
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <circle cx="12" cy="12" r="1"></circle>
                <circle cx="8" cy="8" r="1"></circle>
                <circle cx="16" cy="16" r="1"></circle>
                <circle cx="8" cy="16" r="1"></circle>
                <circle cx="16" cy="8" r="1"></circle>
              </svg>
              : {metadata.maxRerolls} lượt làm mới trang truyện
            </li>
            <li style={{ marginTop: "0.5rem" }}>
              <strong>Tỉ lệ xuất hiện của trang truyện:</strong> {" "}
                <span style={{ color: "#ffffff", fontWeight: "bold", backgroundColor: "#4ade80", padding: "0.2rem" }}>
                  40%
                </span> {" "}
                <span style={{ color: "#ffffff", fontWeight: "bold", backgroundColor: "#3b82f6", padding: "0.2rem" }}>
                  30%
                </span> {" "}
                <span style={{ color: "#ffffff", fontWeight: "bold", backgroundColor: "#a855f7", padding: "0.2rem" }}>
                  25%
                </span> {" "}
                <span style={{ color: "#ffffff", fontWeight: "bold", backgroundColor: "#fbbf24", padding: "0.2rem" }}>
                  05%
                </span>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
