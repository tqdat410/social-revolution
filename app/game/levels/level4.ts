import { LevelData } from "../levelData";

export const LEVEL_4_DATA: LevelData = {
  levelNumber: 4,
  metadata: {
    FoP: 200.0, // Bắt đầu cao hơn Level 3
    RoP: 300.0,
    rounds: 20,
    minSuccessRate: 50, // Cao hơn Level 3
    chapterNumber: 4,
    chapterName: "Tư Bản Chủ Nghĩa",
    maxRerolls: 3,
    minContradictionToWin: 120.0, // Yêu cầu cao hơn Level 3
  },
  cardSets: [
    {
      id: "set-1",
      spawnRate: 45, // 45% spawn rate
      cards: [
        {
          id: "page-1-1",
          name: "Động cơ hơi nước xuất hiện",
          description: "Công nghệ mới báo hiệu thời đại mới",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710241/chap4_hoinuoc_zinlbd.webp",
          effects: [
            { type: "FoP", operation: "+", value: 50.0 },
            { type: "RoP", operation: "+", value: 15.0 },
          ],
          specialText:
            "+15% với mỗi thứ tự cải tiến công nghệ hợp lý! • +12% nếu 'Động cơ hơi nước xuất hiện' ➜ 'Máy móc cơ khí thay thế lao cơ bản'",
        },
        {
          id: "page-1-2",
          name: "Máy móc cơ khí thay thế lao cơ bản",
          description: "Sự khởi đầu của cách mạng công nghiệp",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710244/chap4_maymocthaythe1_zpe0yj.webp",
          effects: [
            { type: "FoP", operation: "+", value: 45.0 },
            { type: "RoP", operation: "+", value: 20.0 },
            { type: "Contradiction", operation: "+", value: 15.0 },
          ],
          specialText:
            "+12% nếu 'Động cơ hơi nước xuất hiện' ➜ 'Máy móc cơ khí thay thế lao cơ bản'",
        },
        {
          id: "page-1-3",
          name: "Điện được phát minh",
          description: "Nguồn năng lượng mới thay đổi thế giới",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710240/chap4_dien_bacwpa.webp",
          effects: [
            { type: "FoP", operation: "+", value: 60.0 },
            { type: "RoP", operation: "+", value: 25.0 },
          ],
          specialText:
            "+15% với mỗi thứ tự cải tiến công nghệ hợp lý! • +13% nếu 'Điện được phát minh' ➜ 'Dây chuyền sản xuất hàng loạt xuất hiện'",
        },
        {
          id: "page-1-4",
          name: "Dây chuyền sản xuất hàng loạt xuất hiện",
          description: "Sản xuất quy mô lớn với chi phí thấp",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710238/chap4_daychuyen_wdzrzb.webp",
          effects: [
            { type: "FoP", operation: "+", value: 55.0 },
            { type: "RoP", operation: "+", value: 30.0 },
          ],
          specialText:
            "+13% nếu 'Điện được phát minh' ➜ 'Dây chuyền sản xuất hàng loạt xuất hiện'",
        },
        {
          id: "page-1-5",
          name: "Máy tính điện tử trở nên phổ biến",
          description: "Kỷ nguyên số hóa bắt đầu",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763829679/chap4_maytinh_sbc7xi.png",
          effects: [
            { type: "FoP", operation: "+", value: 70.0 },
            { type: "RoP", operation: "+", value: 35.0 },
          ],
          specialText:
            "+15% với mỗi thứ tự cải tiến công nghệ hợp lý! • +14% nếu 'Máy tính điện tử trở nên phổ biến' ➜ 'Tự động hóa'",
        },
        {
          id: "page-1-6",
          name: "Tự động hóa",
          description: "Máy móc hoạt động tự động không cần con người",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710257/chap4_tudonghoa_ub2l4d.webp",
          effects: [
            { type: "FoP", operation: "+", value: 65.0 },
            { type: "RoP", operation: "+", value: 25.0 },
            { type: "Contradiction", operation: "+", value: 20.0 },
          ],
          specialText:
            "+14% nếu 'Máy tính điện tử trở nên phổ biến' ➜ 'Tự động hóa'",
        },
        {
          id: "page-1-7",
          name: "Máy móc thay thế lao động chân tay",
          description: "Công nhân mất việc hàng loạt",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710244/chap4_maymocthaythe2_tcsm8u.webp",
          effects: [
            { type: "FoP", operation: "+", value: 50.0 },
            { type: "Contradiction", operation: "+", value: 30.0 },
          ],
          specialText: "+10% khi xuất hiện trong chương",
        },
        {
          id: "page-1-8",
          name: "IoT phát triển mạnh",
          description: "Vạn vật kết nối internet",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710242/chap4_iot_so0rqk.webp",
          effects: [
            { type: "FoP", operation: "+", value: 55.0 },
            { type: "RoP", operation: "+", value: 30.0 },
          ],
          specialText:
            "+18% nếu 'IoT phát triển mạnh', 'Big Data', 'Cơn sốt AI' và 'Robot thông minh' cùng xuất hiện",
        },
        {
          id: "page-1-9",
          name: "Big Data",
          description: "Dữ liệu khổng lồ thay đổi cách kinh doanh",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710249/chap4_bigdata_hzgzbx.webp",
          effects: [
            { type: "FoP", operation: "+", value: 60.0 },
            { type: "RoP", operation: "+", value: 35.0 },
          ],
          specialText:
            "+18% nếu 'IoT phát triển mạnh', 'Big Data', 'Cơn sốt AI' và 'Robot thông minh' cùng xuất hiện",
        },
        {
          id: "page-1-10",
          name: "Cơn sốt AI",
          description: "Trí tuệ nhân tạo bùng nổ",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710252/chap4_ai_f0mhnx.jpg",
          effects: [
            { type: "FoP", operation: "+", value: 75.0 },
            { type: "RoP", operation: "+", value: 40.0 },
          ],
          specialText:
            "+16% nếu 'Cơn sốt AI' ➜ 'AI thay thế lao động tri thức' • +18% nếu 'IoT phát triển mạnh', 'Big Data', 'Cơn sốt AI' và 'Robot thông minh' cùng xuất hiện",
        },
        {
          id: "page-1-11",
          name: "Robot thông minh",
          description: "Robot có khả năng tư duy và học hỏi",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710258/chap4_robot_nlfksv.webp",
          effects: [
            { type: "FoP", operation: "+", value: 70.0 },
            { type: "RoP", operation: "+", value: 30.0 },
            { type: "Contradiction", operation: "+", value: 25.0 },
          ],
          specialText:
            "+18% nếu 'IoT phát triển mạnh', 'Big Data', 'Cơn sốt AI' và 'Robot thông minh' cùng xuất hiện",
        },
        {
          id: "page-1-12",
          name: "AI thay thế lao động tri thức",
          description: "Cả công việc trí óc cũng bị thay thế",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710236/chap4_aithaythe_lpombw.webp",
          effects: [
            { type: "FoP", operation: "+", value: 65.0 },
            { type: "Contradiction", operation: "+", value: 35.0 },
          ],
          specialText:
            "+16% nếu 'Cơn sốt AI' ➜ 'AI thay thế lao động tri thức'",
        },
        {
          id: "page-1-13",
          name: "Hàng không vũ trụ đạt bước tiến lớn",
          description: "Con người chinh phục vũ trụ",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710257/chap4_vutru_ry2kjb.webp",
          effects: [
            { type: "FoP", operation: "+", value: 80.0 },
            { type: "RoP", operation: "+", value: 45.0 },
          ],
          specialText: "+12% khi xuất hiện trong chương",
        },
        {
          id: "page-1-14",
          name: "Thương nghiệp trở thành ngành độc lập",
          description: "Phân công lao động III",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763829691/chap4_pcld3_ayb7ey.png",
          effects: [
            { type: "FoP", operation: "+", value: 40.0 },
            { type: "RoP", operation: "+", value: 35.0 },
          ],
          specialText: "+11% khi xuất hiện trong chương",
        },
      ],
    },
    {
      id: "set-2",
      spawnRate: 30, // 30% spawn rate
      cards: [
        {
          id: "page-2-1",
          name: "Bóc lột giá trị thặng dư trở thành quy luật phổ biến",
          description: "Nhà tư bản chiếm đoạt lao động người công nhân",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710263/chap4_thangdu_nw1pfl.webp",
          effects: [
            { type: "RoP", operation: "+", value: 64.0 },
            { type: "Contradiction", operation: "*", value: 1.25 },
          ],
          specialText:
            "+15% nếu 'Bóc lột giá trị thặng dư' ➜ 'Công nhân đấu tranh giành quyền lợi'",
        },
        {
          id: "page-2-2",
          name: "Cạnh tranh gay gắt giữa các nhà tư bản",
          description: "Tranh giành thị trường và lợi nhuận",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710251/chap4_canhtranh_kqmxg0.webp",
          effects: [
            { type: "FoP", operation: "+", value: 35.0 },
            { type: "Contradiction", operation: "+", value: 25.0 },
          ],
          specialText:
            "+14% nếu 'Cạnh tranh gay gắt giữa các nhà tư bản' ➜ 'Khủng hoảng kinh tế' • +13% nếu 'Cạnh tranh gay gắt giữa các nhà tư bản' ➜ 'Các công ty thương mại độc quyền xuất hiện'",
        },
        {
          id: "page-2-3",
          name: "Tư bản tài chính xuất hiện thao túng toàn bộ nền kinh tế",
          description: "Ngân hàng và tài chính chi phối mọi ngành",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710257/chap4_tbtc_aacg14.webp",
          effects: [
            { type: "RoP", operation: "+", value: 50.0 },
            { type: "Contradiction", operation: "+", value: 30.0 },
          ],
          specialText:
            "+15% nếu 'Các công ty thương mại độc quyền xuất hiện' ➜ 'Tư bản tài chính xuất hiện thao túng toàn bộ nền kinh tế'",
        },
        {
          id: "page-2-4",
          name: "Tư bản độc quyền liên minh với bộ máy nhà nước",
          description: "Quyền lực kinh tế và chính trị hợp nhất",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710241/chap4_dqnn_pbt1ln.webp",
          effects: [
            { type: "RoP", operation: "+", value: 55.0 },
            { type: "Contradiction", operation: "+", value: 35.0 },
          ],
          specialText:
            "+16% nếu 'Các công ty thương mại độc quyền xuất hiện' ➜ 'Tư bản độc quyền liên minh với bộ máy nhà nước'",
        },
        {
          id: "page-2-5",
          name: "Các công ty thương mại độc quyền phương Tây xuất hiện",
          description: "Tập đoàn khổng lồ thống trị thị trường",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710240/chap4_docquyen_roxorh.webp",
          effects: [
            { type: "FoP", operation: "+", value: 60.0 },
            { type: "RoP", operation: "+", value: 45.0 },
          ],
          specialText:
            "+13% nếu 'Cạnh tranh gay gắt giữa các nhà tư bản' ➜ 'Các công ty thương mại độc quyền xuất hiện' • +16% nếu 'Các công ty thương mại độc quyền xuất hiện' ➜ 'Tư bản độc quyền liên minh với bộ máy nhà nước' • +15% nếu 'Các công ty thương mại độc quyền xuất hiện' ➜ 'Tư bản tài chính xuất hiện thao túng toàn bộ nền kinh tế'",
        },
        {
          id: "page-2-6",
          name: "Nhà nước liên tục điều tiết/cải cách xã hội",
          description: "Chính phủ can thiệp để duy trì ổn định",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710236/chap4_caicach_zrodpq.webp",
          effects: [
            { type: "RoP", operation: "+", value: 48.0 },
            { type: "Contradiction", operation: "*", value: 0.95 },
          ],
          specialText: "+10% khi xuất hiện trong chương",
        },
      ],
    },
    {
      id: "set-3",
      spawnRate: 22, // 20% spawn rate
      cards: [
        {
          id: "page-3-1",
          name: "Khủng hoảng kinh tế",
          description: "Suy thoái kinh tế toàn diện",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710243/chap4_khunghoang_ly4elw.webp",
          effects: [
            { type: "FoP", operation: "-", value: 40.0 },
            { type: "Contradiction", operation: "*", value: 1.4 },
          ],
          specialText:
            "+14% nếu 'Cạnh tranh gay gắt giữa các nhà tư bản' ➜ 'Khủng hoảng kinh tế'",
        },
        {
          id: "page-3-2",
          name: "Lạm phát",
          description: "Giá cả tăng vọt, đồng tiền mất giá",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710243/chap4_lamphat_od5vdp.webp",
          effects: [
            { type: "FoP", operation: "-", value: 25.0 },
            { type: "RoP", operation: "-", value: 15.0 },
          ],
          specialText: "+9% khi xuất hiện trong chương",
        },
        {
          id: "page-3-3",
          name: "Công nhân đấu tranh giành quyền lợi",
          description: "Phong trào công nhân bùng nổ",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710246/chap4_noiday_xf9hvo.webp",
          effects: [
            { type: "FoP", operation: "+", value: 32.0 },
            { type: "Contradiction", operation: "*", value: 1.3 },
          ],
          specialText:
            "+15% nếu 'Bóc lột giá trị thặng dư' ➜ 'Công nhân đấu tranh giành quyền lợi'",
        },
        {
          id: "page-3-4",
          name: "Ô nhiễm môi trường/cạn kiệt tài nguyên",
          description: "Hệ quả của sản xuất công nghiệp quá mức",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710246/chap4_onhiem_chzixu.webp",
          effects: [
            { type: "FoP", operation: "-", value: 35.0 },
            { type: "RoP", operation: "-", value: 20.0 },
          ],
          specialText: "+11% khi xuất hiện trong chương",
        },
        {
          id: "page-3-5",
          name: "Đại dịch toàn cầu (Covid-19)",
          description: "Đại dịch làm tê liệt nền kinh tế thế giới",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710238/chap4_daidich_x53ddt.webp",
          effects: [
            { type: "FoP", operation: "-", value: 40.0 },
            { type: "RoP", operation: "-", value: 25.0 },
          ],
          specialText: "+12% khi xuất hiện trong chương",
        },
      ],
    },
    {
      id: "set-4",
      spawnRate: 3, // 10% spawn rate - Rare cards
      cards: [
        {
          id: "page-4-1",
          name: "Thế chiến I",
          description: "Cuộc chiến tranh toàn cầu lần đầu tiên",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710256/chap4_thechien1_t4kd6p.webp",
          effects: [
            { type: "FoP", operation: "+", value: 48.0 },
            { type: "Contradiction", operation: "*", value: 1.5 },
          ],
          specialText: "+17% nếu 'Thế chiến I' ➜ 'Thế chiến II'",
        },
        {
          id: "page-4-2",
          name: "Thế chiến II",
          description: "Chiến tranh thế giới lần hai khốc liệt hơn",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710257/chap4_thechien2_wtm2r7.jpg",
          effects: [
            { type: "FoP", operation: "+", value: 80.0 },
            { type: "Contradiction", operation: "*", value: 1.6 },
          ],
          specialText: "+17% nếu 'Thế chiến I' ➜ 'Thế chiến II'",
        },
        {
          id: "page-4-3",
          name: "Chia phe liên minh thế giới",
          description: "Thế giới chia thành hai진영 đối lập",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710235/chap4_chiaphe_lktde9.webp",
          effects: [
            { type: "RoP", operation: "+", value: 40.0 },
            { type: "Contradiction", operation: "+", value: 40.0 },
          ],
          specialText: "+13% khi xuất hiện trong chương",
        },
        {
          id: "page-4-4",
          name: "Chạy đua vũ trang (Vũ khí hạt nhân) gay gắt",
          description: "Các cường quốc tích trữ vũ khí hủy diệt",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710238/chap4_chayduavutrang_lxurzy.webp",
          effects: [
            { type: "RoP", operation: "+", value: 45.0 },
            { type: "Contradiction", operation: "+", value: 45.0 },
          ],
          specialText: "+14% khi xuất hiện trong chương",
        },
        {
          id: "page-4-5",
          name: "Chiến tranh thương mại giữa các cường quốc",
          description: "Tranh giành thị trường toàn cầu",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710237/chap4_ctthuongmai_pn9pe3.webp",
          effects: [
            { type: "FoP", operation: "+", value: 40.0 },
            { type: "Contradiction", operation: "+", value: 35.0 },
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
        id: "page-start-4",
        name: "Khởi đầu Chương 4",
        description: "Cách mạng công nghiệp bắt đầu",
        imageUrl:
          "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763710242/chap4_khoidau_jko2ze.webp",
        effects: [],
        specialText: "Từ phong kiến đến tư bản",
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
    { position: 14, isFixed: false, page: null },
    { position: 15, isFixed: false, page: null },
    { position: 16, isFixed: false, page: null },
    { position: 17, isFixed: false, page: null },
    { position: 18, isFixed: false, page: null },
    { position: 19, isFixed: false, page: null },
    { position: 20, isFixed: false, page: null },
    { position: 21, isFixed: false, page: null },
  ],
  correctOrder: [], // Không có thứ tự cố định cho Level 4
  specialEffects: [
    // === SEQUENCE RULES - TECH EVOLUTION ===
    // RULE 1: Tech Evolution Sequence (tương tự Level 1)
    {
      id: "tech-evolution",
      name: "Tiến hóa Công nghệ",
      description:
        "Động cơ hơi nước ➜ Điện ➜ Máy tính điện tử theo thứ tự (+15% mỗi bước)",
      condition: {
        type: "sequence-with-bonus",
        requiredCards: ["page-1-1", "page-1-3", "page-1-5"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      customCalculation: true,
    },

    // RULE 2: Hơi nước → Máy móc cơ khí
    {
      id: "steam-to-machinery",
      name: "Cơ khí hóa Sản xuất",
      description:
        "Động cơ hơi nước xuất hiện ➜ Máy móc cơ khí thay thế lao cơ bản",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-1", "page-1-2"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 12,
    },

    // RULE 3: Điện → Dây chuyền
    {
      id: "electric-to-assembly",
      name: "Sản xuất Hàng loạt",
      description:
        "Điện được phát minh ➜ Dây chuyền sản xuất hàng loạt xuất hiện",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-3", "page-1-4"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 13,
    },

    // RULE 4: Máy tính → Tự động hóa
    {
      id: "computer-to-automation",
      name: "Tự động hóa Sản xuất",
      description: "Máy tính điện tử trở nên phổ biến ➜ Tự động hóa",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-5", "page-1-6"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 14,
    },

    // RULE 5: AI → AI thay thế lao động
    {
      id: "ai-to-replacement",
      name: "AI thay thế Con người",
      description: "Cơn sốt AI ➜ AI thay thế lao động tri thức",
      condition: {
        type: "sequence",
        requiredCards: ["page-1-10", "page-1-12"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 16,
    },

    // RULE 6: Cạnh tranh → Khủng hoảng
    {
      id: "competition-to-crisis",
      name: "Cạnh tranh dẫn đến Khủng hoảng",
      description:
        "Cạnh tranh gay gắt giữa các nhà tư bản ➜ Khủng hoảng kinh tế",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-2", "page-3-1"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 14,
    },

    // RULE 7: Bóc lột → Đấu tranh
    {
      id: "exploitation-to-struggle",
      name: "Áp bức sinh Kháng chiến",
      description:
        "Bóc lột giá trị thặng dư ➜ Công nhân đấu tranh giành quyền lợi",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-1", "page-3-3"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 15,
    },

    // RULE 8: Công ty độc quyền → Liên minh nhà nước
    {
      id: "monopoly-to-state",
      name: "Độc quyền Nhà nước",
      description:
        "Các công ty thương mại độc quyền xuất hiện ➜ Tư bản độc quyền liên minh với bộ máy nhà nước",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-5", "page-2-4"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 16,
    },

    // RULE 9: Thế chiến I → Thế chiến II
    {
      id: "ww1-to-ww2",
      name: "Chiến tranh Thế giới",
      description: "Thế chiến I ➜ Thế chiến II",
      condition: {
        type: "sequence",
        requiredCards: ["page-4-1", "page-4-2"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 17,
    },

    // RULE 10: Cạnh tranh → Công ty độc quyền
    {
      id: "competition-to-monopoly",
      name: "Cạnh tranh tạo Độc quyền",
      description:
        "Cạnh tranh gay gắt giữa các nhà tư bản ➜ Các công ty thương mại độc quyền xuất hiện",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-2", "page-2-5"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 13,
    },

    // RULE 11: Công ty độc quyền → Tư bản tài chính
    {
      id: "monopoly-to-finance",
      name: "Tư bản Tài chính",
      description:
        "Các công ty thương mại độc quyền xuất hiện ➜ Tư bản tài chính xuất hiện thao túng toàn bộ nền kinh tế",
      condition: {
        type: "sequence",
        requiredCards: ["page-2-5", "page-2-3"],
        correctOrder: true,
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 15,
    },

    // === NON-SEQUENCE RULES (SET-PRESENT) ===
    // RULE 12: Industry 4.0 Combo (IoT + Big Data + AI + Robot)
    {
      id: "industry-4-combo",
      name: "Cách mạng Công nghiệp 4.0",
      description:
        "IoT phát triển mạnh, Big Data, Cơn sốt AI và Robot thông minh",
      condition: {
        type: "set-present",
        requiredCards: ["page-1-8", "page-1-9", "page-1-10", "page-1-11"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 18,
    },

    // RULE 13: Chạy đua vũ trang
    {
      id: "arms-race",
      name: "Chạy đua Vũ trang",
      description: "Chạy đua vũ trang (Vũ khí hạt nhân) gay gắt",
      condition: {
        type: "set-present",
        requiredCards: ["page-4-4"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 14,
    },

    // RULE 14: Chiến tranh thương mại
    {
      id: "trade-war",
      name: "Chiến tranh Thương mại",
      description: "Chiến tranh thương mại giữa các cường quốc",
      condition: {
        type: "set-present",
        requiredCards: ["page-4-5"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 12,
    },

    // RULE 15: Chia phe liên minh
    {
      id: "cold-war",
      name: "Chiến tranh Lạnh",
      description: "Chia phe liên minh thế giới",
      condition: {
        type: "set-present",
        requiredCards: ["page-4-3"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 13,
    },

    // RULE 16: Máy móc thay thế lao động chân tay
    {
      id: "machinery-replacement",
      name: "Thất nghiệp Công nghệ",
      description: "Máy móc thay thế lao động chân tay",
      condition: {
        type: "set-present",
        requiredCards: ["page-1-7"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 10,
    },

    // RULE 17: Hàng không vũ trụ
    {
      id: "space-exploration",
      name: "Khám phá Vũ trụ",
      description: "Hàng không vũ trụ đạt bước tiến lớn",
      condition: {
        type: "set-present",
        requiredCards: ["page-1-13"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 12,
    },

    // RULE 18: Thương nghiệp độc lập
    {
      id: "commerce-independent",
      name: "Phân công Lao động II",
      description: "Thương nghiệp trở thành ngành độc lập",
      condition: {
        type: "set-present",
        requiredCards: ["page-1-14"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 11,
    },

    // RULE 19: Nhà nước điều tiết
    {
      id: "state-regulation",
      name: "Can thiệp Nhà nước",
      description: "Nhà nước liên tục điều tiết/cải cách xã hội",
      condition: {
        type: "set-present",
        requiredCards: ["page-2-6"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 10,
    },

    // RULE 20: Lạm phát
    {
      id: "inflation",
      name: "Khủng hoảng Lạm phát",
      description: "Lạm phát",
      condition: {
        type: "set-present",
        requiredCards: ["page-3-2"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 9,
    },

    // RULE 21: Ô nhiễm môi trường
    {
      id: "pollution",
      name: "Khủng hoảng Môi trường",
      description: "Ô nhiễm môi trường/cạn kiệt tài nguyên",
      condition: {
        type: "set-present",
        requiredCards: ["page-3-4"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 11,
    },

    // RULE 22: Đại dịch
    {
      id: "pandemic",
      name: "Đại dịch Toàn cầu",
      description: "Đại dịch toàn cầu (Covid-19)",
      condition: {
        type: "set-present",
        requiredCards: ["page-3-5"],
      },
      isPositive: true,
      affectsSuccessRate: true,
      successRateChange: 12,
    },
  ],
};
