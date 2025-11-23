import { LevelData } from "../levelData";

export const LEVEL_3_DATA: LevelData = {
  levelNumber: 3,
  metadata: {
    FoP: 100.0, // Bắt đầu cao hơn Level 2
    RoP: 150.0,
    rounds: 12,
    minSuccessRate: 50, // Cao hơn Level 2
    chapterNumber: 3,
    chapterName: "Phong Kiến",
    maxRerolls: 3,
    minContradictionToWin: 80.0, // Yêu cầu cao hơn Level 2
  },
  cardSets: [
    {
      id: "set-1",
      spawnRate: 45, // 45% spawn rate
      cards: [
        {
          id: "page-1-1",
          name: "Nhà nước Phong kiến",
          description: "Bộ máy nhà nước phong kiến được thiết lập",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697141/chap3_nhanuoc_bmbzsf.webp",
          effects: [
            { type: "RoP", operation: "+", value: 35.0 },
            { type: "Contradiction", operation: "+", value: 15.0 },
          ],
          specialText:
            "+12% nếu 'Nhà nước Phong kiến' ➜ 'Sưu cao thuế nặng' • +10% nếu 'Nhà nước Phong kiến' ➜ 'Luật lệ phong kiến được ban hành'",
        },
        {
          id: "page-1-2",
          name: "Giai cấp Lãnh chúa và Nông nô",
          description: "Phân chia giai cấp phong kiến rõ rệt",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697144/chap3_giaicap_abj4ci.webp",
          effects: [
            { type: "RoP", operation: "+", value: 30.0 },
            { type: "Contradiction", operation: "+", value: 18.0 },
          ],
          specialText:
            "+11% nếu 'Giai cấp Lãnh chúa và Nông nô' ➜ 'Đồn điền – thái ấp hình thành'",
        },
        {
          id: "page-1-3",
          name: "Luật lệ phong kiến được ban hành",
          description: "Hệ thống luật pháp phong kiến ra đời",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697147/chap3_luat_nxhet8.webp",
          effects: [
            { type: "RoP", operation: "+", value: 25.0 },
            { type: "FoP", operation: "+", value: 8.0 },
          ],
          specialText:
            "+10% nếu 'Nhà nước Phong kiến' ➜ 'Luật lệ phong kiến được ban hành' • +9% nếu 'Luật lệ phong kiến được ban hành' và 'Quan lại tham nhũng, áp bức' cùng xuất hiện",
        },
        {
          id: "page-1-4",
          name: "Đồn điền – thái ấp hình thành",
          description: "Đơn vị sản xuất nông nghiệp cơ bản",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697143/chap3_dondien_ow25wp.webp",
          effects: [
            { type: "FoP", operation: "+", value: 22.0 },
            { type: "RoP", operation: "+", value: 15.0 },
          ],
          specialText:
            "+11% nếu 'Giai cấp Lãnh chúa và Nông nô' ➜ 'Đồn điền – thái ấp hình thành'",
        },
        {
          id: "page-1-5",
          name: "Chợ phiên xuất hiện dày đặc",
          description: "Hoạt động buôn bán địa phương phát triển",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697141/chap3_chophien_fnxahx.webp",
          effects: [
            { type: "FoP", operation: "+", value: 18.0 },
            { type: "RoP", operation: "+", value: 12.0 },
          ],
          specialText:
            "+10% nếu 'Tiền xu phong kiến được đúc' ➜ 'Chợ phiên xuất hiện dày đặc' • +8% nếu 'Năng suất nông nghiệp tăng' ➜ 'Chợ phiên xuất hiện dày đặc'",
        },
        {
          id: "page-1-6",
          name: "Tiền xu phong kiến được đúc",
          description: "Đồng tiền kim loại làm phương tiện trao đổi",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697147/chap3_tienxu_r2jyhw.webp",
          effects: [
            { type: "FoP", operation: "+", value: 15.0 },
            { type: "RoP", operation: "+", value: 20.0 },
          ],
          specialText:
            "+10% nếu 'Tiền xu phong kiến được đúc' ➜ 'Chợ phiên xuất hiện dày đặc'",
        },
        {
          id: "page-1-7",
          name: "Mất mùa",
          description: "Hạn hán hoặc lũ lụt gây thiệt hại nặng nề",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697147/chap3_matmua_hfmz7u.webp",
          effects: [{ type: "FoP", operation: "-", value: 20.0 }],
          specialText:
            "+7% khi xuất hiện • +10% nếu 'Mất mùa' và 'Dịch bệnh lan rộng' cùng xuất hiện",
        },
      ],
    },
    {
      id: "set-2",
      spawnRate: 30, // 30% spawn rate
      cards: [
        {
          id: "page-2-1",
          name: "Làng nghề thủ công truyền thống xuất hiện",
          description: "Làng nghề chuyên môn hóa phát triển",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697147/chap3_langnghe_doxcpv.webp",
          effects: [
            { type: "FoP", operation: "+", value: 28.0 },
            { type: "RoP", operation: "+", value: 10.0 },
          ],
          specialText:
            "+13% nếu 'Làng nghề thủ công truyền thống xuất hiện' ➜ 'Công trường thủ công'",
        },
        {
          id: "page-2-2",
          name: "Năng suất nông nghiệp tăng",
          description: "Kỹ thuật canh tác cải tiến đáng kể",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697148/chap3_nangsuat_beppzd.webp",
          effects: [
            { type: "FoP", operation: "+", value: 25.0 },
            { type: "RoP", operation: "+", value: 8.0 },
          ],
          specialText:
            "+9% nếu 'Hệ thống thuỷ lợi mở rộng' ➜ 'Năng suất nông nghiệp tăng' • +8% nếu 'Năng suất nông nghiệp tăng' ➜ 'Chợ phiên xuất hiện dày đặc'",
        },
        {
          id: "page-2-3",
          name: "Hệ thống thuỷ lợi mở rộng",
          description: "Kênh mương và đập nước quy mô lớn",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697146/chap3_thuyloi_j7y7dy.webp",
          effects: [
            { type: "FoP", operation: "+", value: 30.0 },
            { type: "RoP", operation: "+", value: 12.0 },
          ],
          specialText:
            "+9% nếu 'Hệ thống thuỷ lợi mở rộng' ➜ 'Năng suất nông nghiệp tăng'",
        },
        {
          id: "page-2-4",
          name: "Thương cảng hình thành",
          description: "Cảng biển trở thành trung tâm giao thương",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697144/chap3_thuongcang_rjwneg.webp",
          effects: [
            { type: "FoP", operation: "+", value: 32.0 },
            { type: "RoP", operation: "+", value: 18.0 },
          ],
          specialText:
            "+11% nếu 'Con đường thương mại lục địa phát triển' và 'Thương cảng hình thành' cùng xuất hiện",
        },
        {
          id: "page-2-5",
          name: "Sưu cao thuế nặng",
          description: "Gánh nặng thuế khóa đè lên nông dân",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697154/chap3_suuthue_iizavy.webp",
          effects: [
            { type: "RoP", operation: "+", value: 32.0 },
            { type: "Contradiction", operation: "*", value: 1.2 },
          ],
          specialText:
            "+12% nếu 'Nhà nước Phong kiến' ➜ 'Sưu cao thuế nặng' • +14% nếu 'Sưu cao thuế nặng' ➜ 'Nổi loạn nông dân lẻ tẻ ở các vùng'",
        },
        {
          id: "page-2-6",
          name: "Quý tộc tranh chấp quyền lực",
          description: "Xung đột giữa các tập đoàn quý tộc",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697143/chap3_drama_ejdkpm.webp",
          effects: [
            { type: "RoP", operation: "+", value: 32.0 },
            { type: "Contradiction", operation: "*", value: 1.15 },
          ],
          specialText: "+9% khi xuất hiện trong chương",
        },
      ],
    },
    {
      id: "set-3",
      spawnRate: 22, // 20% spawn rate
      cards: [
        {
          id: "page-3-1",
          name: "Công trường thủ công",
          description: "Sản xuất thủ công quy mô lớn hơn",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697142/chap3_congtruong_zjl62h.webp",
          effects: [
            { type: "FoP", operation: "+", value: 35.0 },
            { type: "RoP", operation: "+", value: 15.0 },
          ],
          specialText:
            "+13% nếu 'Làng nghề thủ công truyền thống xuất hiện' ➜ 'Công trường thủ công'",
        },
        {
          id: "page-3-2",
          name: "Quan lại tham nhũng, áp bức",
          description: "Tham ô và bóc lột dân chúng trầm trọng",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697144/chap3_thamnhung_pitise.webp",
          effects: [
            { type: "RoP", operation: "+", value: 15.0 },
            { type: "Contradiction", operation: "+", value: 20.0 },
          ],
          specialText:
            "+9% nếu 'Luật lệ phong kiến được ban hành' và 'Quan lại tham nhũng, áp bức' cùng xuất hiện",
        },
        {
          id: "page-3-3",
          name: "Con đường thương mại lục địa phát triển",
          description: "Tuyến đường thương mại xuyên lục địa",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697146/chap3_thuongmai_zypgiy.webp",
          effects: [
            { type: "FoP", operation: "+", value: 28.0 },
            { type: "RoP", operation: "+", value: 22.0 },
          ],
          specialText:
            "+11% nếu 'Con đường thương mại lục địa phát triển' và 'Thương cảng hình thành' cùng xuất hiện",
        },
        {
          id: "page-3-4",
          name: "Nổi loạn nông dân lẻ tẻ ở các vùng",
          description: "Khởi nghĩa nông dân bùng phát khắp nơi",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697142/chap3_noiday_iy0lz6.webp",
          effects: [
            { type: "FoP", operation: "+", value: 20.0 },
            { type: "Contradiction", operation: "*", value: 1.3 },
          ],
          specialText:
            "+14% nếu 'Sưu cao thuế nặng' ➜ 'Nổi loạn nông dân lẻ tẻ ở các vùng'",
        },
        {
          id: "page-3-5",
          name: "Dịch bệnh lan rộng",
          description: "Dịch bệnh hoành hành gây chết chóc",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697143/chap3_dichbenh_hdljno.webp",
          effects: [
            { type: "FoP", operation: "-", value: 18.0 },
            { type: "RoP", operation: "-", value: 12.0 },
          ],
          specialText:
            "+10% nếu 'Mất mùa' và 'Dịch bệnh lan rộng' cùng xuất hiện",
        },
        {
          id: "page-3-6",
          name: "Lãnh chúa giao chiến vì lãnh thổ",
          description: "Chiến tranh giữa các lãnh chúa liên miên",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697141/chap3_chientranh_glcnmm.webp",
          effects: [
            { type: "FoP", operation: "+", value: 24.0 },
            { type: "Contradiction", operation: "*", value: 1.25 },
          ],
          specialText: "+8% khi xuất hiện trong chương",
        },
      ],
    },
    {
      id: "set-4",
      spawnRate: 3, // 10% spawn rate - Rare card
      cards: [
        {
          id: "page-4-1",
          name: "Động cơ hơi nước xuất hiện",
          description: "Công nghệ mới báo hiệu thời đại mới",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697145/chap3_hoinuoc_s5la1g.webp",
          effects: [
            { type: "FoP", operation: "+", value: 40.0 },
            { type: "RoP", operation: "+", value: 10.0 },
            { type: "Contradiction", operation: "+", value: 15.0 },
          ],
          specialText: "+12% khi xuất hiện trong chương",
        },
      ],
    },
  ],
  chapterSlots: [
    {
      position: 1,
      isFixed: true,
      page: {
        id: "page-start-3",
        name: "Khởi đầu Chương 3",
        description: "Chế độ phong kiến bắt đầu",
        imageUrl:
          "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763697145/chap3_khoidau_s85lqy.webp",
        effects: [],
        specialText: "Từ chủ nô đến phong kiến",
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
  correctOrder: [], // Không có thứ tự cố định cho Level 3
  specialEffects: [
    // === SEQUENCE RULES ===
    // RULE 1: Tiền xu → Chợ phiên
    {
      id: "coin-to-market",
      name: "Tiền tệ phát triển Thương mại",
      description: "Tiền xu phong kiến được đúc ➜ Chợ phiên xuất hiện dày đặc",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-6", "page-1-5"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 10,
    },

    // RULE 2: Sưu cao thuế nặng → Nổi loạn
    {
      id: "tax-to-uprising",
      name: "Thuế cao sinh Nổi loạn",
      description: "Sưu cao thuế nặng ➜ Nổi loạn nông dân lẻ tẻ ở các vùng",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-5", "page-3-4"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 14,
    },

    // RULE 3: Nhà nước → Sưu cao thuế
    {
      id: "state-to-tax",
      name: "Nhà nước thu Thuế",
      description: "Nhà nước Phong kiến ➜ Sưu cao thuế nặng",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-1", "page-2-5"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 12,
    },

    // RULE 4: Nhà nước → Luật lệ
    {
      id: "state-to-law",
      name: "Nhà nước ban hành Luật",
      description: "Nhà nước Phong kiến ➜ Luật lệ phong kiến được ban hành",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-1", "page-1-3"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 10,
    },

    // RULE 5: Giai cấp → Đồn điền
    {
      id: "class-to-manor",
      name: "Giai cấp tạo Đồn điền",
      description:
        "Giai cấp Lãnh chúa và Nông nô ➜ Đồn điền – thái ấp hình thành",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-2", "page-1-4"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 11,
    },

    // RULE 6: Năng suất → Chợ phiên
    {
      id: "productivity-to-market",
      name: "Nông nghiệp thúc đẩy Chợ",
      description: "Năng suất nông nghiệp tăng ➜ Chợ phiên xuất hiện dày đặc",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-2", "page-1-5"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 8,
    },

    // RULE 7: Thuỷ lợi → Năng suất
    {
      id: "irrigation-to-productivity",
      name: "Thuỷ lợi tăng Năng suất",
      description: "Hệ thống thuỷ lợi mở rộng ➜ Năng suất nông nghiệp tăng",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-3", "page-2-2"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 9,
    },

    // RULE 8: Làng nghề → Công trường
    {
      id: "village-to-workshop",
      name: "Phân công Lao động III",
      description:
        "Làng nghề thủ công truyền thống xuất hiện ➜ Công trường thủ công",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-1", "page-3-1"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 13,
    },

    // === NON-SEQUENCE RULES (SET-PRESENT) ===
    // RULE 9: Con đường + Thương cảng
    {
      id: "trade-network",
      name: "Mạng lưới Thương mại",
      description:
        "Con đường thương mại lục địa phát triển và Thương cảng hình thành",
      condition: {
        type: "set-present",
        requiredCards: ["page-3-3", "page-2-4"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 11,
    },

    // RULE 10: Luật lệ + Quan lại tham nhũng
    {
      id: "law-and-corruption",
      name: "Luật và Tham nhũng",
      description: "Luật lệ phong kiến được ban hành và Quan lại tham nhũng",
      condition: {
        type: "set-present",
        requiredCards: ["page-1-3", "page-3-2"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 9,
    },

    // RULE 11: Mất mùa + Dịch bệnh
    {
      id: "disaster-combo",
      name: "Thảm họa kép",
      description: "Mất mùa và Dịch bệnh lan rộng",
      condition: {
        type: "set-present",
        requiredCards: ["page-1-7", "page-3-5"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 10,
    },

    // RULE 12: Động cơ hơi nước
    {
      id: "steam-engine",
      name: "Cách mạng Công nghệ",
      description: "Động cơ hơi nước xuất hiện",
      condition: {
        type: "set-present",
        requiredCards: ["page-4-1"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 12,
    },

    // RULE 13: Quý tộc tranh chấp
    {
      id: "noble-conflict-3",
      name: "Nội chiến Quý tộc",
      description: "Quý tộc tranh chấp quyền lực",
      condition: {
        type: "set-present",
        requiredCards: ["page-2-6"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 9,
    },

    // RULE 14: Mất mùa
    {
      id: "crop-failure",
      name: "Thiên tai Nông nghiệp",
      description: "Mất mùa xuất hiện",
      condition: {
        type: "set-present",
        requiredCards: ["page-1-7"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 7,
    },

    // RULE 15: Lãnh chúa giao chiến
    {
      id: "feudal-war",
      name: "Chiến tranh Lãnh địa",
      description: "Lãnh chúa giao chiến vì lãnh thổ",
      condition: {
        type: "set-present",
        requiredCards: ["page-3-6"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 8,
    },
  ],
};
