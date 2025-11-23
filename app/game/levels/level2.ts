import { LevelData } from "../levelData";

export const LEVEL_2_DATA: LevelData = {
  levelNumber: 2,
  metadata: {
    FoP: 50.0, // Bắt đầu cao hơn Level 1
    RoP: 80.0,
    rounds: 12,
    minSuccessRate: 15, // Cao hơn Level 1
    chapterNumber: 2,
    chapterName: "Chiếm Hữu Nô Lệ",
    maxRerolls: 5,
    minContradictionToWin: 60.0, // Yêu cầu cao hơn Level 1
  },
  cardSets: [
    {
      id: "set-1",
      spawnRate: 45, // 45% spawn rate
      cards: [
        {
          id: "page-1-1",
          name: "Thủ công nghiệp phát triển",
          description: "Kỹ năng sản xuất thủ công ngày càng tinh xảo",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647741/chap2_tcn_oxgc1o.webp",
          effects: [
            { type: "FoP", operation: "+", value: 15.0 },
            { type: "RoP", operation: "+", value: 5.0 },
          ],
          specialText:
            "+10% nếu 'Thủ công nghiệp phát triển' ➜ 'Xưởng thủ công xuất hiện' • +12% nếu 'Thủ công nghiệp phát triển' ➜ 'Thủ công nghiệp tách ra khỏi nông nghiệp'",
        },
        {
          id: "page-1-2",
          name: "Xây dựng – kiến trúc phát triển",
          description: "Công trình đá và gỗ quy mô lớn xuất hiện",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647740/chap2_kientruc_py8ybz.webp",
          effects: [
            { type: "FoP", operation: "+", value: 12.0 },
            { type: "RoP", operation: "+", value: 8.0 },
          ],
        },
        {
          id: "page-1-3",
          name: "Tách rời lao động trí óc và chân tay",
          description: "Giai cấp tri thức và lao động chân tay phân chia",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647743/chap2_trithuc_nflvp7.webp",
          effects: [
            { type: "RoP", operation: "+", value: 20.0 },
            { type: "Contradiction", operation: "+", value: 8.0 },
          ],
          specialText:
            "+8% nếu 'Chữ viết tượng hình/Ký tự' ➜ 'Tách rời lao động trí óc và chân tay'",
        },
        {
          id: "page-1-4",
          name: "Chữ viết tượng hình/Ký tự",
          description: "Hệ thống chữ viết đầu tiên ra đời",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647746/chap2_chuviet_qnaewq.webp",
          effects: [
            { type: "RoP", operation: "+", value: 15.0 },
            { type: "FoP", operation: "+", value: 5.0 },
          ],
          specialText:
            "+8% nếu 'Chữ viết tượng hình/Ký tự' ➜ 'Tách rời lao động trí óc và chân tay'",
        },
        {
          id: "page-1-5",
          name: "Tài sản dư thừa dẫn đến tích lũy của cải",
          description: "Sản phẩm dư thừa tạo ra tích lũy ban đầu",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647743/chap2_tichluy_jdb4rd.webp",
          effects: [
            { type: "FoP", operation: "+", value: 10.0 },
            { type: "RoP", operation: "+", value: 12.0 },
            { type: "Contradiction", operation: "+", value: 5.0 },
          ],
          specialText:
            "+10% nếu 'Tài sản dư thừa dẫn đến tích lũy của cải' ➜ 'Hình thành giai cấp chủ nô và nô lệ'",
        },
      ],
    },
    {
      id: "set-2",
      spawnRate: 30, // 30% spawn rate
      cards: [
        {
          id: "page-2-1",
          name: "Kỹ thuật luyện kim phát triển",
          description: "Rèn đúc kim loại ngày càng tinh vi",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647740/chap2_luyenkim_yvelxm.webp",
          effects: [
            { type: "FoP", operation: "+", value: 20.0 },
            { type: "RoP", operation: "+", value: 6.0 },
          ],
          specialText: "+7% khi xuất hiện trong chương",
        },
        {
          id: "page-2-2",
          name: "Thuyền buồm xuất hiện",
          description: "Giao thương đường biển bắt đầu phát triển",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647742/chap2_thuyen_kxdbdp.webp",
          effects: [
            { type: "FoP", operation: "+", value: 12.0 },
            { type: "RoP", operation: "+", value: 8.0 },
          ],
          specialText:
            "+9% nếu 'Thuyền buồm xuất hiện' và 'Bánh xe được phát minh' cùng xuất hiện",
        },
        {
          id: "page-2-3",
          name: "Bánh xe được phát minh",
          description: "Vận chuyển đường bộ trở nên hiệu quả",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647738/chap2_banhxe_pxs1xg.webp",
          effects: [
            { type: "FoP", operation: "+", value: 18.0 },
            { type: "RoP", operation: "+", value: 5.0 },
          ],
          specialText:
            "+9% nếu 'Thuyền buồm xuất hiện' và 'Bánh xe được phát minh' cùng xuất hiện",
        },
        {
          id: "page-2-4",
          name: "Xưởng thủ công xuất hiện",
          description: "Sản xuất tập trung quy mô nhỏ",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647744/chap2_xtc_ywyd49.webp",
          effects: [
            { type: "FoP", operation: "+", value: 22.0 },
            { type: "RoP", operation: "+", value: 10.0 },
          ],
          specialText:
            "+10% nếu 'Thủ công nghiệp phát triển' ➜ 'Xưởng thủ công xuất hiện' • +14% nếu 'Xưởng thủ công xuất hiện' ➜ 'Thủ công nghiệp tách ra khỏi nông nghiệp'",
        },
        {
          id: "page-2-5",
          name: "Hình thành giai cấp chủ nô và nô lệ",
          description: "Phân chia giai cấp rõ rệt xuất hiện",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647738/chap2_giaicap_jw44qj.webp",
          effects: [
            { type: "RoP", operation: "+", value: 25.0 },
            { type: "Contradiction", operation: "+", value: 15.0 },
          ],
          specialText:
            "+10% nếu 'Tài sản dư thừa dẫn đến tích lũy của cải' ➜ 'Hình thành giai cấp chủ nô và nô lệ' • +12% nếu 'Hình thành giai cấp chủ nô và nô lệ' ➜ 'Nhà nước chủ nô ra đời'",
        },
        {
          id: "page-2-6",
          name: "Dịch hạch",
          description: "Đại dịch tàn phá dân số và kinh tế",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647738/chap_2dichhach_q8lgj1.webp",
          effects: [
            { type: "FoP", operation: "-", value: 15.0 },
            { type: "RoP", operation: "-", value: 10.0 },
          ],
          specialText:
            "+6% khi xuất hiện • +11% nếu 'Dịch hạch' ➜ 'Kitô giáo trỗi dậy'",
        },
      ],
    },
    {
      id: "set-3",
      spawnRate: 22, // 20% spawn rate
      cards: [
        {
          id: "page-3-1",
          name: "Chinh phạt bắt nô lệ",
          description: "Chiến tranh để bắt nô lệ trở thành phổ biến",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647738/chap2_chinhphat_h8gklr.webp",
          effects: [
            { type: "FoP", operation: "+", value: 10.0 },
            { type: "Contradiction", operation: "*", value: 1.1 },
          ],
          specialText:
            "+13% nếu 'Chinh phạt bắt nô lệ' ➜ 'Mua bán nô lệ trở thành phổ biến' • +10% nếu 'Chinh phạt bắt nô lệ' ➜ 'Nô lệ nổi dậy chống chủ nô'",
        },
        {
          id: "page-3-2",
          name: "Nhà nước chủ nô ra đời",
          description: "Bộ máy nhà nước tổ chức và duy trì chế độ nô lệ",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647740/chap2_nhanuoc_ct4goz.webp",
          effects: [
            { type: "RoP", operation: "+", value: 30.0 },
            { type: "Contradiction", operation: "+", value: 12.0 },
          ],
          specialText:
            "+12% nếu 'Hình thành giai cấp chủ nô và nô lệ' ➜ 'Nhà nước chủ nô ra đời'",
        },
        {
          id: "page-3-3",
          name: "Mua bán nô lệ trở thành phổ biến",
          description: "Nô lệ trở thành hàng hóa có thể mua bán",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647740/chap2_muaban_oq0ceb.webp",
          effects: [
            { type: "FoP", operation: "+", value: 18.0 },
            { type: "RoP", operation: "+", value: 15.0 },
            { type: "Contradiction", operation: "+", value: 10.0 },
          ],
          specialText:
            "+13% nếu 'Chinh phạt bắt nô lệ' ➜ 'Mua bán nô lệ trở thành phổ biến' • +15% nếu 'Mua bán nô lệ trở thành phổ biến' ➜ 'Nô lệ nổi dậy chống chủ nô'",
        },
        {
          id: "page-3-4",
          name: "Thủ công nghiệp tách ra khỏi nông nghiệp",
          description: "Phân công lao động xã hội II",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647741/chap2_pcld2_jh2msv.webp",
          effects: [
            { type: "FoP", operation: "+", value: 25.0 },
            { type: "RoP", operation: "+", value: 12.0 },
          ],
          specialText:
            "+14% nếu 'Xưởng thủ công xuất hiện' ➜ 'Thủ công nghiệp tách ra khỏi nông nghiệp' • +12% nếu 'Thủ công nghiệp phát triển' ➜ 'Thủ công nghiệp tách ra khỏi nông nghiệp'",
        },
        {
          id: "page-3-5",
          name: "Kitô giáo trỗi dậy",
          description: "Tôn giáo mới lan rộng trong xã hội",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647738/chap2_kito_htnwlh.webp",
          effects: [
            { type: "RoP", operation: "+", value: 20.0 },
            { type: "Contradiction", operation: "+", value: 8.0 },
          ],
          specialText: "+11% nếu 'Dịch hạch' ➜ 'Kitô giáo trỗi dậy'",
        },
      ],
    },
    {
      id: "set-4",
      spawnRate: 3, // 10% spawn rate - Rare cards
      cards: [
        {
          id: "page-4-1",
          name: "Nô lệ nổi dậy chống chủ nô",
          description: "Cuộc khởi nghĩa lớn của nô lệ",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647740/chap2_noiday_hi080t.webp",
          effects: [
            { type: "FoP", operation: "+", value: 10.0 },
            { type: "Contradiction", operation: "*", value: 1.4 },
          ],
          specialText:
            "+10% nếu 'Chinh phạt bắt nô lệ' ➜ 'Nô lệ nổi dậy chống chủ nô' • +15% nếu 'Mua bán nô lệ trở thành phổ biến' ➜ 'Nô lệ nổi dậy chống chủ nô'",
        },
        {
          id: "page-4-2",
          name: "Quý tộc tranh giành quyền lực",
          description: "Nội chiến giữa các nhóm quý tộc",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647743/chap2_tranhchap_ujawu6.webp",
          effects: [
            { type: "RoP", operation: "+", value: 16.0 },
            { type: "Contradiction", operation: "*", value: 1.15 },
          ],
          specialText: "+8% khi xuất hiện trong chương",
        },
        {
          id: "page-4-3",
          name: "Ruộng đất tư hữu mở rộng",
          description: "Tư hữu ruộng đất ngày càng phổ biến",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647743/chap2_ruongdat_xfszhv.webp",
          effects: [
            { type: "FoP", operation: "+", value: 20.0 },
            { type: "RoP", operation: "+", value: 18.0 },
            { type: "Contradiction", operation: "+", value: 10.0 },
          ],
          specialText: "+9% khi xuất hiện trong chương",
        },
      ],
    },
  ],
  chapterSlots: [
    {
      position: 1,
      isFixed: true,
      page: {
        id: "page-start-2",
        name: "Khởi đầu Chương 2",
        description: "Xã hội chủ nô bắt đầu hình thành",
        imageUrl:
          "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763647739/chap2_khoidau_afinz2.webp",
        effects: [],
        specialText: "Từ công xã nguyên thủy đến xã hội chủ nô",
      },
    },
    { position: 2, isFixed: false, page: null },
    { position: 3, isFixed: false, page: null },
    { position: 4, isFixed: false, page: null },
    { position: 5, isFixed: false, page: null },
    { position: 6, isFixed: false, page: null },
    { position: 7, isFixed: false, page: null },
    { position: 8, isFixed: false, page: null },
    { position: 9, isFixed: false, page: null },
    { position: 10, isFixed: false, page: null },
    { position: 11, isFixed: false, page: null },
    { position: 12, isFixed: false, page: null },
    { position: 13, isFixed: false, page: null },
  ],
  correctOrder: [], // Không có thứ tự cố định cho Level 2
  specialEffects: [
    // === RULE 1: Tài sản → Giai cấp ===
    {
      id: "wealth-to-class",
      name: "Tích lũy tạo Giai cấp",
      description:
        "Tài sản dư thừa dẫn đến tích lũy của cải ➜ Hình thành giai cấp chủ nô và nô lệ",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-5", "page-2-5"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 10,
    },

    // === RULE 2: Dịch hạch → Kitô giáo ===
    {
      id: "plague-to-christianity",
      name: "Khủng hoảng sinh Tôn giáo",
      description: "Dịch hạch ➜ Kitô giáo trỗi dậy",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-6", "page-3-5"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 11,
    },

    // === RULE 3: Thủ công nghiệp → Xưởng ===
    {
      id: "handicraft-to-workshop",
      name: "Từ Thủ công đến Xưởng",
      description: "Thủ công nghiệp phát triển ➜ Xưởng thủ công xuất hiện",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-1", "page-2-4"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 10,
    },

    // === RULE 4: Xưởng → Tách biệt ===
    {
      id: "workshop-to-separation",
      name: "Phân công Lao động II",
      description:
        "Xưởng thủ công xuất hiện ➜ Thủ công nghiệp tách ra khỏi nông nghiệp",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-4", "page-3-4"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 14,
    },

    // === RULE 5: Thủ công → Tách biệt (Alternative) ===
    {
      id: "handicraft-to-separation",
      name: "Chuyên môn hóa Sản xuất",
      description:
        "Thủ công nghiệp phát triển ➜ Thủ công nghiệp tách ra khỏi nông nghiệp",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-1", "page-3-4"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 12,
    },

    // === RULE 6: Giai cấp → Nhà nước ===
    {
      id: "class-to-state",
      name: "Giai cấp sinh Nhà nước",
      description:
        "Hình thành giai cấp chủ nô và nô lệ ➜ Nhà nước chủ nô ra đời",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-5", "page-3-2"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 12,
    },

    // === RULE 7: Chinh phạt → Mua bán ===
    {
      id: "conquest-to-trade",
      name: "Nô lệ trở thành Hàng hóa",
      description: "Chinh phạt bắt nô lệ ➜ Mua bán nô lệ trở thành phổ biến",
      condition: {
        type: "sequence",
        requiredCards: ["page-3-1", "page-3-3"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 13,
    },

    // === RULE 8: Mua bán → Nổi dậy ===
    {
      id: "trade-to-uprising",
      name: "Áp bức sinh Khởi nghĩa",
      description:
        "Mua bán nô lệ trở thành phổ biến ➜ Nô lệ nổi dậy chống chủ nô",
      condition: {
        type: "sequence",
        requiredCards: ["page-3-3", "page-4-1"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 15,
    },

    // === RULE 9: Chinh phạt → Nổi dậy (Alternative) ===
    {
      id: "conquest-to-uprising",
      name: "Chiến tranh tạo Mâu thuẫn",
      description: "Chinh phạt bắt nô lệ ➜ Nô lệ nổi dậy chống chủ nô",
      condition: {
        type: "sequence",
        requiredCards: ["page-3-1", "page-4-1"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 10,
    },

    // === RULE 10: Chữ viết → Tách biệt trí óc/chân tay ===
    {
      id: "writing-to-intellectual-division",
      name: "Chữ viết tạo Phân chia",
      description:
        "Chữ viết tượng hình/Ký tự ➜ Tách rời lao động trí óc và chân tay",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-4", "page-1-3"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 8,
    },

    // === BONUS: Không cần thứ tự ===
    // Thuyền + Bánh xe
    {
      id: "transport-revolution",
      name: "Cách mạng Giao thông",
      description: "Thuyền buồm và Bánh xe cùng xuất hiện",
      condition: {
        type: "set-present",
        requiredCards: ["page-2-2", "page-2-3"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 9,
    },

    // Kỹ thuật luyện kim
    {
      id: "metallurgy-bonus",
      name: "Đột phá Luyện kim",
      description: "Kỹ thuật luyện kim phát triển",
      condition: {
        type: "set-present",
        requiredCards: ["page-2-1"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 7,
    },

    // Quý tộc tranh quyền
    {
      id: "noble-conflict",
      name: "Nội chiến Quý tộc",
      description: "Quý tộc tranh giành quyền lực",
      condition: {
        type: "set-present",
        requiredCards: ["page-4-2"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 8,
    },

    // Dịch hạch
    {
      id: "plague-appears",
      name: "Thảm họa Dịch bệnh",
      description: "Dịch hạch xuất hiện",
      condition: {
        type: "set-present",
        requiredCards: ["page-2-6"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 6,
    },

    // Ruộng đất tư hữu
    {
      id: "private-land",
      name: "Tư hữu Ruộng đất",
      description: "Ruộng đất tư hữu mở rộng",
      condition: {
        type: "set-present",
        requiredCards: ["page-4-3"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 9,
    },
  ],
};
