import { LevelData } from "../levelData";

export const LEVEL_1_DATA: LevelData = {
  levelNumber: 1,
  metadata: {
    FoP: 10.0,
    RoP: 20.0,
    rounds: 12,
    minSuccessRate: 50,
    chapterNumber: 1,
    chapterName: "Công Xã Nguyên Thủy",
    maxRerolls: 5,
    minContradictionToWin: 40.0,
  },
  cardSets: [
    {
      id: "set-1",
      spawnRate: 40,
      cards: [
        {
          id: "page-1-1",
          name: "Công cụ đá",
          description: "Công cụ đá sơ khai xuất hiện lần đầu tiên!",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1764506121/chap1_doda1_2_mfrbmy.webp",
          effects: [
            { type: "FoP", operation: "+", value: 5.0 },
            { type: "RoP", operation: "+", value: 1.0 },
          ],
          specialText: "+ 10% với mỗi thứ tự cải tiến công cụ hợp lý!",
        },
        {
          id: "page-1-2",
          name: "Hợp tác săn bắt",
          description: "Cùng nhau săn bắn động vật lớn",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139566/chap1_sanbat_uouorg.webp",
          effects: [
            { type: "FoP", operation: "+", value: 1.0 },
            { type: "RoP", operation: "+", value: 2.0 },
          ],
          specialText: "+6% nếu 'Hái lượm tự nhiên' ➜ 'Hợp tác săn bắt'",
        },
        {
          id: "page-1-3",
          name: "Hái lượm tự nhiên",
          description: "Hái lượm và thu thập thực vật tự nhiên",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1764506123/chap1_hailuom_2_vvpolf.webp",
          effects: [
            { type: "FoP", operation: "+", value: 0.6 },
            { type: "RoP", operation: "+", value: 0.5 },
          ],
          specialText: "+6% nếu 'Hái lượm tự nhiên' ➜ 'Hợp tác săn bắt'",
        },
        {
          id: "page-1-4",
          name: "Họa sử thời tiền sĩ",
          description: "Vẽ tranh bên trong hang động",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139569/chap1_vehinh_qacnx6.webp",
          effects: [{ type: "RoP", operation: "+", value: 2.0 }],
          specialText: "x1.5 LLSX của hoạt động liền trước nó",
        },
        {
          id: "page-1-5",
          name: "Chia sẻ thức ăn",
          description: "Thức ăn được chia sẻ công bằng trong cộng đồng",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763873478/chap1_chiase_ehemv5.png",
          effects: [
            { type: "RoP", operation: "+", value: 1.5 },
            { type: "FoP", operation: "+", value: 0.5 },
          ],
          specialText: "+6% nếu 'Chia sẻ thức ăn' ➜ 'Xuất hiện thủ lĩnh'",
        },
        {
          id: "page-1-6",
          name: "Di cư theo mùa",
          description: "Di chuyển theo nguồn thức ăn",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139553/chap1_dicu_ljz8dx.webp",
          effects: [
            { type: "FoP", operation: "+", value: 0.8 },
            { type: "RoP", operation: "+", value: 0.3 },
          ],
          specialText: "+8% nếu 'Di cư theo mùa' ➜ 'Trồng trọt cơ bản'",
        },
      ],
    },
    {
      id: "set-3",
      spawnRate: 25,
      cards: [
        {
          id: "page-3-1",
          name: "Tìm ra lửa",
          description: "Phát hiện và sử dụng lửa lần đầu",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139558/chap1_lua_lgims4.webp",
          effects: [
            { type: "FoP", operation: "+", value: 10.0 },
            { type: "RoP", operation: "+", value: 3.0 },
          ],
          specialText: "LLSX = TB.LLSX sau - TB.LLSX trước",
        },
        {
          id: "page-3-2",
          name: "Drama Bộ Lạc",
          description: "Mâu thuẫn nội bộ gia tăng",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139561/chap1_drama_ggwmo0.webp",
          effects: [{ type: "Contradiction", operation: "*", value: 1.2 }],
          specialText:
            "+7% nếu 'Xuất hiện thủ lĩnh' ➜ 'Drama Bộ Lạc' • +10% nếu 'Drama Bộ Lạc' ➜ 'Chiến tranh bộ lạc'",
        },
        {
          id: "page-3-3",
          name: "Chiến tranh bộ lạc",
          description: "Xung đột với bộ lạc láng giềng",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139563/chap1_chientranh_cy5wxq.webp",
          effects: [
            { type: "FoP", operation: "+", value: 1.5 },
            { type: "Contradiction", operation: "*", value: 1.3 },
          ],
          specialText:
            "+10% nếu 'Drama Bộ Lạc' ➜ 'Chiến tranh bộ lạc' • +12% nếu 'Chiến tranh bộ lạc' ➜ 'Nô lệ tù binh'",
        },
        {
          id: "page-3-4",
          name: "Công cụ Đồng",
          description: "Chế tác công cụ từ đồng thau",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139554/chap1_dodong_eofehz.webp",
          effects: [
            { type: "FoP", operation: "+", value: 15.0 },
            { type: "RoP", operation: "+", value: 3.0 },
          ],
          specialText: "+ 10% với mỗi thứ tự cải tiến công cụ hợp lý!",
        },
      ],
    },
    {
      id: "set-4",
      spawnRate: 5,
      cards: [
        {
          id: "page-4-1",
          name: "Công cụ sắt",
          description: "Rèn công cụ từ sắt, mạnh hơn đồng",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1764506122/chap1_dosat_2_fhqfho.webp",
          effects: [
            { type: "FoP", operation: "+", value: 20.0 },
            { type: "RoP", operation: "+", value: 5.0 },
          ],
          specialText: "+ 10% với mỗi thứ tự cải tiến công cụ hợp lý!",
        },
        {
          id: "page-4-2",
          name: "Chăn nuôi tách khỏi trồng trọt",
          description: "Phân công lao động chuyên môn hóa",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139564/chap1_pcld1_gfsuyy.webp",
          effects: [
            { type: "FoP", operation: "+", value: 15.0 },
            { type: "RoP", operation: "+", value: 2.0 },
          ],
          specialText:
            "+15% nếu 'Trồng trọt cơ bản' ➜ 'Chăn nuôi tách khỏi trồng trọt'",
        },
        {
          id: "page-4-3",
          name: "Nô lệ tù binh",
          description: "Biến tù nhân chiến tranh thành nô lệ",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139561/chap1_nole_zyvmcj.webp",
          effects: [
            { type: "FoP", operation: "+", value: 5.0 },
            { type: "Contradiction", operation: "*", value: 1.5 },
          ],
          specialText: "+12% nếu 'Chiến tranh bộ lạc' ➜ 'Nô lệ tù binh'",
        },
      ],
    },
    {
      id: "set-2",
      spawnRate: 30,
      cards: [
        {
          id: "page-2-1",
          name: "Xuất hiện thủ lĩnh",
          description: "Người đứng đầu bắt đầu nắm giữ quyền lực",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763873487/chap1_thulinh_wr34iy.png",
          effects: [
            { type: "RoP", operation: "+", value: 8.0 },
            { type: "Contradiction", operation: "+", value: 3.0 },
          ],
          specialText:
            "+6% nếu 'Chia sẻ thức ăn' ➜ 'Xuất hiện thủ lĩnh' • +7% nếu 'Xuất hiện thủ lĩnh' ➜ 'Drama Bộ Lạc'",
        },
        {
          id: "page-2-2",
          name: "Thuần hóa động vật đầu tiên",
          description: "Chăn nuôi thay vì săn bắn",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139567/chap1_thuanhoa_m7hqbx.webp",
          effects: [
            { type: "FoP", operation: "+", value: 3.0 },
            { type: "RoP", operation: "+", value: 1.0 },
          ],
          specialText:
            "+10% nếu 'Thuần hóa động vật đầu tiên' ➜ 'Trồng trọt cơ bản'",
        },
        {
          id: "page-2-3",
          name: "Trồng trọt cơ bản",
          description: "Canh tác và thu hoạch cây trồng",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139564/chap1_trongtrot_qv84q7.webp",
          effects: [
            { type: "FoP", operation: "+", value: 3.5 },
            { type: "RoP", operation: "+", value: 1.5 },
          ],
          specialText:
            "+8% nếu 'Di cư theo mùa' ➜ 'Trồng trọt cơ bản' • +10% nếu 'Thuần hóa động vật đầu tiên' ➜ 'Trồng trọt cơ bản' • +15% nếu 'Trồng trọt cơ bản' ➜ 'Chăn nuôi tách khỏi trồng trọt'",
        },
        {
          id: "page-2-4",
          name: "Thiên tai",
          description: "Hạn hán và lũ lụt tàn phá hủy mọi thứ",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139562/chap1_thientai_butxef.webp",
          effects: [{ type: "FoP", operation: "-", value: 5.0 }],
          specialText: "+5% khi xuất hiện trong chương",
        },
        {
          id: "page-2-5",
          name: "Đồ đá 2.0",
          description: "Mài nhẵn đá để công cụ sắc bén hơn",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1764506122/chap1_doda2_2_vob4lk.webp",
          effects: [
            { type: "FoP", operation: "+", value: 12.0 },
            { type: "RoP", operation: "+", value: 4.0 },
          ],
          specialText: "+ 10% với mỗi thứ tự cải tiến công cụ hợp lý!",
        },
      ],
    },
  ],
  chapterSlots: [
    {
      position: 1,
      isFixed: true,
      page: {
        id: "page-start",
        name: "Khởi đầu",
        description: "Công xã nguyên thủy bắt đầu hình thành",
        imageUrl:
          "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763139559/chap1_modau_lk1pup.webp",
        effects: [],
        specialText: "Điểm khởi đầu của nền văn minh",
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
  correctOrder: [
    "page-start",
    "page-1-1",
    "page-1-2",
    "page-1-3",
    "page-1-4",
    "page-1-5",
    "page-1-6",
    "page-2-1",
    "page-2-2",
    "page-3-1",
    "page-3-2",
    "page-3-3",
    "page-4-1",
  ],
  specialEffects: [
    {
      id: "tech-sequence",
      name: "Tiến hóa Công nghệ",
      description: "Công cụ đá ➤ Đá 2.0 ➤ Đồng ➤ Sắt theo thứ tự",
      condition: {
        type: "sequence-with-bonus",
        requiredCards: ["page-1-1", "page-2-5", "page-3-4", "page-4-1"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      customCalculation: true,
    },
    {
      id: "gathering-to-hunting",
      name: "Từ Hái lượm đến Săn bắt",
      description: "Hái lượm tự nhiên ➤ Hợp tác săn bắt",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-3", "page-1-2"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 6,
      customCalculation: false,
    },
    {
      id: "migration-to-farming",
      name: "Từ Du mục đến Định cư",
      description: "Di cư theo mùa ➤ Trồng trọt cơ bản",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-6", "page-2-3"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 8,
      customCalculation: false,
    },
    {
      id: "domestication-to-farming",
      name: "Nông nghiệp Hoàn chỉnh",
      description: "Thuần hóa động vật ➤ Trồng trọt cơ bản",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-2", "page-2-3"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 10,
      customCalculation: false,
    },
    {
      id: "farming-to-specialization",
      name: "Phân công Lao động I",
      description: "Trồng trọt cơ bản ➤ Chăn nuôi tách khỏi trồng trọt",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-3", "page-4-2"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 15,
      customCalculation: false,
    },
    {
      id: "sharing-to-leadership",
      name: "Từ Bình đẳng đến Phân cấp",
      description: "Chia sẻ thức ăn ➤ Xuất hiện thủ lĩnh",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-5", "page-2-1"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 6,
      customCalculation: false,
    },
    {
      id: "leadership-to-drama",
      name: "Quyền lực gây Mâu thuẫn",
      description: "Xuất hiện thủ lĩnh ➤ Drama Bộ Lạc",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-1", "page-3-2"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 7,
      customCalculation: false,
    },
    {
      id: "war-to-slavery",
      name: "Chiến tranh tạo Nô lệ",
      description: "Chiến tranh bộ lạc ➤ Nô lệ tù binh",
      condition: {
        type: "sequence",
        requiredCards: ["page-3-3", "page-4-3"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 12,
      customCalculation: false,
    },
    {
      id: "drama-to-war",
      name: "Xung đột leo thang",
      description: "Drama Bộ Lạc ➤ Chiến tranh bộ lạc",
      condition: {
        type: "sequence",
        requiredCards: ["page-3-2", "page-3-3"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 10,
      customCalculation: false,
    },
    {
      id: "fire-discovery",
      name: "Đùa với Lửa",
      description: "LLSX = TB.LLSX sau - TB.LLSX trước",
      condition: {
        type: "fire-average",
        requiredCards: ["page-3-1"],
      },
      isPositive: true,
      customCalculation: true,
    },
    {
      id: "natural-disaster",
      name: "Cơ hội sau Thiên tai",
      description: "Thiên tai xuất hiện",
      condition: {
        type: "set-present",
        requiredCards: ["page-2-4"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 5,
      customCalculation: false,
    },
    {
      id: "cave-painting",
      name: "Nghệ thuật cổ đại",
      description: "Vẽ trên hang đá: x1.5 LLSX card trước nó",
      condition: {
        type: "adjacent-cards",
        requiredCards: ["page-1-4"],
      },
      isPositive: true,
      customCalculation: true,
    },
    {
      id: "food-sharing",
      name: "Bình đẳng trong Cộng đồng",
      description: "Chia sẻ: x1.5 LLSX card sau nó",
      condition: {
        type: "adjacent-cards",
        requiredCards: ["page-1-5"],
      },
      isPositive: true,
      customCalculation: true,
    },
  ],
};
