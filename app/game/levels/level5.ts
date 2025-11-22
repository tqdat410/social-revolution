import { LevelData } from "../levelData";

export const LEVEL_5_DATA: LevelData = {
  levelNumber: 5,
  metadata: {
    FoP: 999,
    RoP: 999,
    rounds: 50,
    minSuccessRate: 0,
    chapterNumber: 5,
    chapterName: "Cộng Sản Chủ Nghĩa",
    maxRerolls: 99,
    minContradictionToWin: 0,
  },

  cardSets: [
    {
      id: "set-ultimate",
      spawnRate: 100,
      cards: [
        {
          id: "page-1",
          name: "Tết Mùa Xuân Không Còn Thi Cử",
          description:
            "Tết đến, mọi người nghỉ ngơi, học tập vì đam mê chứ không còn áp lực thi cử, điểm số.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817165/chap5_1_chjarz.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-2",
          name: "Hội Đồng Khu Phố Luân Phiên",
          description:
            "Cư dân trong khu phố thay nhau tham gia hội đồng, cùng bàn bạc và quyết định mọi việc chung.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817166/chap5_2_t2kbq0.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-3",
          name: "Đài Tưởng Niệm Không Chức Danh",
          description:
            "Tượng đài vinh danh những người đã cống hiến, không phân biệt chức vụ hay địa vị xã hội.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817162/chap5_3_lguhl8.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-4",
          name: "Từ Khu Ổ Chuột Đến Cộng Đồng Văn Minh",
          description:
            "Bức tranh đối chiếu giữa khu ổ chuột xưa và khu cộng đồng hiện đại, sạch đẹp, công bằng ngày nay.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817132/chap5_4_nyr085.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-5",
          name: "Bảo Tàng Xã Hội Giai Cấp",
          description:
            "Nơi trưng bày hiện vật về xã hội giai cấp cũ để nhắc nhở mọi người không lặp lại bất công xưa.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817134/chap5_5_sxn025.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-6",
          name: "Khu Phức Hợp Thông Minh Của Cộng Đồng",
          description:
            "Khu nhà ở, làm việc, giải trí do cộng đồng cùng sở hữu, vận hành bằng công nghệ hiện đại.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817135/chap5_6_lrhfqt.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-7",
          name: "Quyết Định Toàn Cầu Về Công Năng Nhà Máy",
          description:
            "Người lao động từ nhiều nơi cùng tham gia bỏ phiếu, quyết định nhà máy được dùng để phục vụ nhu cầu chung.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817136/chap5_7_yeub4g.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-8",
          name: "Nhà Ở In 3D Cho Cộng Đồng",
          description:
            "Những căn nhà được in 3D nhanh chóng, bền vững, phân phối theo nhu cầu chứ không mua bán để đầu cơ.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817137/chap5_8_irm7kc.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-9",
          name: "Chuyển Đổi Nhà Máy Thành Trung Tâm Sáng Tạo",
          description:
            "Nhà máy cũ được cải tạo thành không gian sáng tạo mở cho công nhân, kỹ sư và học sinh cùng thử nghiệm ý tưởng.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817132/chap5_9_gjjht5.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-10",
          name: "Tiếp Cận Tài Nguyên Chung, Không Phải Của Cải Riêng",
          description:
            "Mọi người dùng chung kho tài nguyên xã hội thay vì chạy theo tích lũy tài sản cá nhân.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817132/chap5_10_snb09y.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-11",
          name: "Nông Nghiệp Robot Siêu Năng Suất",
          description:
            "Hệ thống robot canh tác giúp sản xuất dư thừa lương thực, con người bớt lao động nặng nhọc.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817135/chap5_11_vocema.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-12",
          name: "Xưởng Chế Tạo Linh Hoạt",
          description:
            "Xưởng sản xuất có thể nhanh chóng chuyển đổi dây chuyền để làm ra nhiều sản phẩm phục vụ cộng đồng.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817138/chap5_12_aayii4.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-13",
          name: "Mạng Lưới Năng Lượng Sạch Dồi Dào",
          description:
            "Nguồn năng lượng tái tạo phong phú cung cấp miễn phí cho cư dân và cơ sở hạ tầng chung.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817138/chap5_13_zecsy1.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-14",
          name: "Tháp Tri Thức – Siêu Máy Tính Cộng Đồng",
          description:
            "Hệ thống siêu máy tính mở, lưu giữ và xử lý kho tri thức chung của nhân loại, ai cũng được tiếp cận.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817139/chap5_14_n3yy21.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-15",
          name: "Thành Phố Tự Động Hóa, Con Người Tự Do Sáng Tạo",
          description:
            "Máy móc lo việc nặng và lặp lại, con người tập trung vào nghiên cứu, nghệ thuật và chăm sóc lẫn nhau.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817140/chap5_15_yhzd6t.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-16",
          name: "Làm Theo Năng Lực: Bảng Đóng Góp Cộng Đồng",
          description:
            "Bảng thông tin ghi nhận những việc mỗi người có thể đóng góp, ai làm theo khả năng, được tôn trọng như nhau.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817140/chap5_16_lnpif6.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-17",
          name: "Trung Tâm Phân Phối Theo Nhu Cầu",
          description:
            "Người dân nhận hàng hóa dựa trên nhu cầu thực tế, không phải dựa vào tiền bạc hay địa vị.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817142/chap5_17_zkxt91.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-18",
          name: "Định Hướng Nghề Nghiệp Phi Tiền Tệ",
          description:
            "Người trẻ chọn nghề dựa trên đam mê và năng lực, không phải mức lương hay cơ hội làm giàu.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817143/chap5_18_byvevl.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-19",
          name: "Nhà Ở Theo Nhu Cầu",
          description:
            "Mỗi gia đình được bố trí chỗ ở phù hợp hoàn cảnh, không có cảnh đầu cơ nhà đất hay vô gia cư.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817144/chap5_19_pgcsjp.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-20",
          name: "Bảo Trợ Xã Hội Cho Chăm Sóc Và Nghệ Thuật",
          description:
            "Những người làm công việc chăm sóc và nghệ sĩ được xã hội bảo trợ, không lo thiếu thốn khi cống hiến.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817144/chap5_20_rx2oko.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-21",
          name: "Xưởng Sáng Tạo Cộng Đồng",
          description:
            "Không gian mở nơi mọi người có thể thử nghiệm, chế tác và chia sẻ ý tưởng sáng tạo.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817145/chap5_21_ifrwz7.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-22",
          name: "Dự Án Cầu Nối Kỹ Sư – Nghệ Sĩ",
          description:
            "Kỹ sư và nghệ sĩ cùng hợp tác, tạo ra công trình vừa đẹp vừa hữu ích cho cộng đồng.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817146/chap5_22_fnytzh.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-23",
          name: "Người Lao Động Là Đồng Nhà Phát Minh",
          description:
            "Công nhân trực tiếp góp ý, cải tiến máy móc, được ghi nhận là đồng tác giả sáng chế.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817146/chap5_23_vwuypm.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-24",
          name: "Triển Lãm Sáng Kiến Tuần Của Cộng Đồng",
          description:
            "Mỗi tuần, khu dân cư trưng bày những cải tiến nhỏ mà mọi người cùng nhau thực hiện.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817147/chap5_24_bzlfzn.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-25",
          name: "Ngày Nghỉ Để Sáng Tạo",
          description:
            "Một ngày nghỉ định kỳ để mọi người chỉ tập trung vào học hỏi, sáng tác và thử nghiệm ý tưởng mới.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817148/chap5_25_ke6tza.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-26",
          name: "Từ Lao Động Tha Hóa Đến Phòng Thí Nghiệm Ý Nghĩa",
          description:
            "Nơi làm việc không còn là chỗ bị ép buộc, mà trở thành phòng thí nghiệm để cùng tìm ra giải pháp tốt hơn cho xã hội.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817149/chap5_26_qfg5qj.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-27",
          name: "Tự Quản Lao Động Thay Vì Bị Giám Sát",
          description:
            "Tập thể công nhân tự đặt quy tắc và kiểm tra chéo, thay cho hệ thống camera và quản lý áp chế trước đây.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817150/chap5_27_woqgze.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-28",
          name: "Chữa Lành Những Vết Thương Tâm Lý",
          description:
            "Trung tâm hỗ trợ tâm lý giúp mọi người vượt qua chấn thương do bất công và chiến tranh trong quá khứ.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817151/chap5_28_xohm7e.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-29",
          name: "Phiên Tòa Bóc Lột Ở Bảo Tàng",
          description:
            "Triển lãm mô phỏng phiên tòa lịch sử xét xử các hình thức bóc lột để giáo dục thế hệ sau.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817151/chap5_29_mnwfw5.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-30",
          name: "Quyết Định Công Trình Dựa Trên Bình Đẳng",
          description:
            "Mỗi công trình xây dựng đều được dân cư cùng thảo luận, biểu quyết, không còn các nhóm lợi ích chi phối.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817153/chap5_30_gtxtro.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-31",
          name: "Trung Tâm Phẩm Giá Và Đối Xử Công Bằng",
          description:
            "Nơi tiếp nhận và giải quyết mọi khiếu nại về bất công, đảm bảo ai cũng được tôn trọng.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817153/chap5_31_tugmpn.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-32",
          name: "Bản Đồ Kết Hợp Thành Thị – Nông Thôn",
          description:
            "Mạng lưới giao thông và hạ tầng kết nối, giúp thành phố và nông thôn hỗ trợ lẫn nhau thay vì phát triển lệch.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817153/chap5_32_hikz4r.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-33",
          name: "Ngôi Trường Giữa Đồng Ruộng Và Thành Phố",
          description:
            "Học sinh vừa học kiến thức hiện đại, vừa trải nghiệm lao động sản xuất ngay bên cạnh cánh đồng.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817155/chap5_33_hyed9q.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-34",
          name: "Câu Chuyện Của Gia Đình Từng Bị Gọi Là 'Nông Dân'",
          description:
            "Một gia đình kể lại hành trình từ thân phận bị coi thường đến làm chủ cuộc sống trong xã hội mới.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817156/chap5_34_xakhjn.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-35",
          name: "Lễ Hội Mùa Gặt Chung",
          description:
            "Người dân thành thị và nông thôn cùng ăn mừng mùa vụ, tôn vinh lao động sản xuất.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817156/chap5_35_artnyx.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-36",
          name: "Người Vừa Là Công Nhân Vừa Là Thầy Cô",
          description:
            "Những người lao động giàu kinh nghiệm tham gia giảng dạy, chia sẻ kỹ năng thực tế cho thế hệ trẻ.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817157/chap5_36_m8ywa9.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-37",
          name: "Trí Thức Ra Đồng Làm Việc",
          description:
            "Những nhà nghiên cứu, giảng viên cùng tham gia lao động chân tay để hiểu sâu hơn về đời sống sản xuất.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817158/chap5_37_fir5yj.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-38",
          name: "Nhà Phát Minh Xuất Thân Từ Thợ Lành Nghề",
          description:
            "Những người thợ giỏi trực tiếp cải tiến công cụ, trở thành nhà phát minh nhờ kinh nghiệm thực tế.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817158/chap5_38_rg46ae.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-39",
          name: "Giáo Dục Toàn Diện, Kết Hợp Lý Thuyết Và Thực Hành",
          description:
            "Học sinh được rèn luyện cả trí tuệ, thể chất và kỹ năng lao động, không tách rời nhà trường với đời sống.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817159/chap5_39_d22t8t.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-40",
          name: "Trung Tâm Văn Hóa – Khoa Học Phát Triển Con Người Toàn Diện",
          description:
            "Không gian kết hợp thư viện, nhà hát, phòng thí nghiệm mở cho mọi lứa tuổi.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817161/chap5_40_pka8na.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-41",
          name: "Chung Tay Nâng Đỡ Một Nghệ Sĩ Trẻ",
          description:
            "Cộng đồng dành thời gian và nguồn lực giúp một bạn trẻ theo đuổi đam mê nghệ thuật.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817161/chap5_41_fcifxv.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-42",
          name: "Quán Cà Phê Trò Chuyện Triết Học",
          description:
            "Mọi người tụ họp, trao đổi về triết học, lịch sử và tương lai xã hội trong không khí cởi mở.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817161/chap5_42_tmktwd.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-43",
          name: "Hội Đồng Giáo Dục Thanh Niên Toàn Cầu",
          description:
            "Thanh niên từ nhiều quốc gia cùng thảo luận, đề xuất chính sách giáo dục tiến bộ cho thế giới.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817164/chap5_43_gsivw4.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-44",
          name: "Đài Tưởng Niệm Vai Trò Lịch Sử Của Giai Cấp Công Nhân",
          description:
            "Công trình vinh danh những thế hệ công nhân đã đấu tranh, xây dựng nên xã hội mới.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817164/chap5_44_os7j5c.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-45",
          name: "Lịch Sử Đấu Tranh Công Nhân Đa Chiều",
          description:
            "Trải nghiệm tương tác giúp người xem sống lại các cuộc đấu tranh của giai cấp công nhân trong quá khứ.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817164/chap5_45_jq5jsm.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-46",
          name: "Bảo Tàng Số Về Những Người Lao Động Bình Thường Mà Anh Hùng",
          description:
            "Kho tư liệu trực tuyến ghi lại câu chuyện của những người lao động bình dị nhưng có đóng góp lớn.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817169/chap5_46_qizzwv.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-47",
          name: "Lễ Kỷ Niệm Xã Hội Lao Động Chuyển Mình",
          description:
            "Sự kiện tri ân chặng đường lịch sử chuyển từ xã hội bóc lột sang xã hội giải phóng lao động.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817167/chap5_47_i3uh4w.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-48",
          name: "Mâu Thuẫn Không Đối Kháng: Xây Công Viên Hay Bảo Tồn Môi Trường",
          description:
            "Người dân cùng tranh luận, tìm giải pháp dung hòa giữa nhu cầu vui chơi và bảo vệ hệ sinh thái.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817167/chap5_48_hueele.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-49",
          name: "Trao Đổi Hợp Tác Giữa Các Vùng",
          description:
            "Các khu vực chia sẻ sản phẩm, công nghệ và kinh nghiệm thay vì cạnh tranh gay gắt.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817168/chap5_49_fv18rt.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
        {
          id: "page-50",
          name: "Hội Nghị Toàn Cầu Về Chung Sống Văn Hóa",
          description:
            "Đại diện nhiều nền văn hóa gặp gỡ, bàn cách cùng tồn tại, tôn trọng và làm giàu lẫn nhau.",
          imageUrl:
            "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817172/chap5_50_ykwenx.webp",
          effects: [
            { type: "FoP", operation: "+", value: 99 },
            { type: "RoP", operation: "+", value: 99 },
          ],
          specialText: "+100% nếu có đủ 50 trang khác nhau",
        },
      ],
    },
  ],

  chapterSlots: [
    {
      position: 1,
      isFixed: true,
      page: {
        id: "page-start-5",
        name: "Khởi đầu Chương 5",
        description: "Cách mạng công nghiệp bắt đầu",
        imageUrl:
          "https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_600,q_auto:low,f_auto/v1763817174/chap5_khoidau_mx6hb9.webp",
        effects: [],
        specialText: "Cộng Sản Chủ Nghĩa",
      },
    },
    { position: 2, page: null, isFixed: false },
    { position: 3, page: null, isFixed: false },
    { position: 4, page: null, isFixed: false },
    { position: 5, page: null, isFixed: false },
    { position: 6, page: null, isFixed: false },
    { position: 7, page: null, isFixed: false },
    { position: 8, page: null, isFixed: false },
    { position: 9, page: null, isFixed: false },
    { position: 10, page: null, isFixed: false },
    { position: 11, page: null, isFixed: false },
    { position: 12, page: null, isFixed: false },
    { position: 13, page: null, isFixed: false },
    { position: 14, page: null, isFixed: false },
    { position: 15, page: null, isFixed: false },
    { position: 16, page: null, isFixed: false },
    { position: 17, page: null, isFixed: false },
    { position: 18, page: null, isFixed: false },
    { position: 19, page: null, isFixed: false },
    { position: 20, page: null, isFixed: false },
    { position: 21, page: null, isFixed: false },
    { position: 22, page: null, isFixed: false },
    { position: 23, page: null, isFixed: false },
    { position: 24, page: null, isFixed: false },
    { position: 25, page: null, isFixed: false },
    { position: 26, page: null, isFixed: false },
    { position: 27, page: null, isFixed: false },
    { position: 28, page: null, isFixed: false },
    { position: 29, page: null, isFixed: false },
    { position: 30, page: null, isFixed: false },
    { position: 31, page: null, isFixed: false },
    { position: 32, page: null, isFixed: false },
    { position: 33, page: null, isFixed: false },
    { position: 34, page: null, isFixed: false },
    { position: 35, page: null, isFixed: false },
    { position: 36, page: null, isFixed: false },
    { position: 37, page: null, isFixed: false },
    { position: 38, page: null, isFixed: false },
    { position: 39, page: null, isFixed: false },
    { position: 40, page: null, isFixed: false },
    { position: 41, page: null, isFixed: false },
    { position: 42, page: null, isFixed: false },
    { position: 43, page: null, isFixed: false },
    { position: 44, page: null, isFixed: false },
    { position: 45, page: null, isFixed: false },
    { position: 46, page: null, isFixed: false },
    { position: 47, page: null, isFixed: false },
    { position: 48, page: null, isFixed: false },
    { position: 49, page: null, isFixed: false },
    { position: 50, page: null, isFixed: false },
    { position: 51, page: null, isFixed: false },
  ],

  correctOrder: [],
  specialEffects: [
    {
      id: "ultimate-completion",
      name: "Hoàn thành 50 thẻ",
      description:
        "Khi có đủ cả 50 thẻ trong submit, nhận +100% tỉ lệ thành công",
      condition: {
        type: "set-present",
        requiredCards: [
          "page-1",
          "page-2",
          "page-3",
          "page-4",
          "page-5",
          "page-6",
          "page-7",
          "page-8",
          "page-9",
          "page-10",
          "page-11",
          "page-12",
          "page-13",
          "page-14",
          "page-15",
          "page-16",
          "page-17",
          "page-18",
          "page-19",
          "page-20",
          "page-21",
          "page-22",
          "page-23",
          "page-24",
          "page-25",
          "page-26",
          "page-27",
          "page-28",
          "page-29",
          "page-30",
          "page-31",
          "page-32",
          "page-33",
          "page-34",
          "page-35",
          "page-36",
          "page-37",
          "page-38",
          "page-39",
          "page-40",
          "page-41",
          "page-42",
          "page-43",
          "page-44",
          "page-45",
          "page-46",
          "page-47",
          "page-48",
          "page-49",
          "page-50",
        ],
      },
      affectsSuccessRate: true,
      successRateChange: 100,
      isPositive: true,
    },
  ],
};
