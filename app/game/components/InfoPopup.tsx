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
          <h3 style={{ fontFamily: "AstroCity" }}>Thông tin chương:</h3>
          <p>
            <strong>Chương {metadata.chapterNumber}:</strong>{" "}
            {metadata.chapterName}
          </p>

          <h3 style={{ fontFamily: "AstroCity" }}>Thông số màn chơi:</h3>
          <ul>
            <li>
              <strong>Lực lượng sản xuất (FoP) khởi đầu:</strong>{" "}
              {metadata.FoP.toFixed(2)}
            </li>
            <li>
              <strong>Quan hệ sản xuất (RoP) khởi đầu:</strong>{" "}
              {metadata.RoP.toFixed(2)}
            </li>
            <li>
              <strong>Mâu thuẫn (MT) khởi đầu:</strong>{" "}
              {(metadata.FoP - metadata.RoP).toFixed(2)}
            </li>
            <li>
              <strong>Số vòng chơi:</strong> {metadata.rounds}
            </li>
            <li>
              <strong>Tỉ lệ thành công khởi đầu:</strong>{" "}
              {metadata.minSuccessRate}%
            </li>
            <li>
              <strong>Mâu thuẫn tối thiểu để Cách Mạng:</strong>{" "}
              {metadata.minContradictionToWin.toFixed(2)}
            </li>
          </ul>

          <h3 style={{ fontFamily: "AstroCity" }}>Cách chơi:</h3>
          <p>
            Chọn các trang truyện ở phía dưới và đặt vào các vị trí trống bên
            phải để hoàn thành câu chuyện theo đúng thứ tự.
          </p>
        </div>
      </div>
    </>
  );
}
