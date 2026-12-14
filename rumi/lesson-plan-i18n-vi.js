// 루미(Rumi) 언플러그드 15차시 예시 교안 — 베트남어(VI) 번역 데이터
window.LP_UI_VI = {
  backBtn: "← Quay lại chương trình",
  prevBtn: "◀ Bài trước",
  nextBtn: "Bài tiếp ▶",
  printBtn: "🖨️ In / Lưu PDF",
  subLabel: "🌐 Phụ đề:",
  fullLabel: "🗣️ Chuyển toàn bộ:",
  stageBadge: "🟢 Giáo án mẫu Hoạt động cơ bản (Giai đoạn 1)",
  subtitlePrefix: "Hoạt động cốt lõi Giai đoạn 1:",
  subtitleSuffix: "— Kế hoạch bài dạy chuẩn cho giáo viên (40 phút)",
  sec1: "📋 1. Tổng quan bài học (Lesson Overview)",
  sec1Tag: "Giáo án chuẩn",
  thLesson: "Bài học",
  thMode: "Chế độ áp dụng",
  thTarget: "Độ tuổi",
  thDuration: "Thời lượng",
  thConcepts: "Khái niệm cốt lõi",
  thLink: "Liên môn",
  hwFeedback: "🔔 Phản hồi chọn chế độ & phần cứng (Firmware mới nhất):",
  goalsTitle: "🎯 Mục tiêu bài học (Objectives)",
  materialsTitle: "🎒 Chuẩn bị (Materials)",
  matTeacher: "[Giáo viên]",
  matStudent: "[Học sinh·Nhóm]",
  sec2: "⏱️ 2. Tiến trình dạy học (40 phút)",
  sec2Tag: "Khởi động → Khám phá → Hoạt động 1 → Tổng kết",
  thPhase: "Hoạt động (Thời gian)",
  thActivity: "Hoạt động của Giáo viên (T) & Học sinh (S)",
  thNote: "Lưu ý (▲) & Học liệu (※)",
  pIntro: "Khởi động", pIntroTime: "5 phút",
  pExplore: "Khám phá", pExploreTime: "10 phút",
  pCore: "Thực hành<br>Giai đoạn 1", pCoreTime: "20 phút",
  pWrap: "Tổng kết", pWrapTime: "5 phút",
  coreHeading: "▣ Hoạt động cốt lõi Giai đoạn 1:",
  coreNote: "▲ Chia nhóm 2~3 học sinh, luân phiên vai trò để tất cả đều được trực tiếp thao tác.<br>※ Mỗi nhóm 1 Rumi, phiếu học tập",
  sec3: "🟢 3. Hướng dẫn tổ chức Hoạt động 1 & Gỡ lỗi (Debugging)",
  sec3Tag: "Trò chơi hợp tác nhóm",
  stepBadge: "Quy trình 4 bước",
  rolesTitle: "👥 Phân công vai trò nhóm (2~3 HS, đổi vai mỗi lượt):",
  debugTitle: "🛠️ Gợi ý câu hỏi gỡ lỗi (Debugging) trên lớp:",
  sec4: "📝 4. Phiếu học tập mini (Mẫu in cho học sinh)",
  sec4Tag: "Phiếu ghi chép",
  wsMeta: "Lớp: _______ &nbsp;|&nbsp; Họ tên (Nhóm): ______________",
  sec5: "📊 5. Phân hóa đối tượng & Tiêu chí đánh giá quan sát",
  sec5Tag: "Hỗ trợ·Mở rộng · Rubric",
  diffSupport: "🌱 Hỗ trợ học sinh cần giúp đỡ (Scaffolding)",
  diffExtend: "🚀 Thử thách nâng cao (Kết nối Giai đoạn 2)",
  thLevel: "Mức độ",
  thCriteria: "Tiêu chí đánh giá quan sát (Trọng tâm Giai đoạn 1)",
  footer: "Giáo án mẫu Rumi Unplugged cho giáo viên · Theo firmware mới nhất (lumi261210) · Tối ưu in khổ giấy A4.",
  lessonUnitPrefix: "."
};

window.LP_PLANS_VI = {
  1: {
    unit: "Chương 1. Làm quen với Rumi & Đánh thức giác quan",
    modeText: "Chế độ 1 (SELECT 1 lần)",
    modeFeedback: "🔘 Nhấn SELECT 1 lần ➔ 🔴 LED Đỏ + 🎵 Nốt 'Đô' ➔ Nhấn START chạy (đang chạy bấm SELECT sẽ dừng ngay)",
    title: "Ánh mắt diệu kỳ, Bắt giữ cảm xúc!",
    stage1Title: "Trò chơi dừng đúng màu cô giáo gọi tên",
    target: "Mầm non (4~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Đầu vào(Input)", "Đầu ra(Output)", "Cảm biến hồng ngoại", "Biểu đạt cảm xúc"],
    curriculumLink: "Mầm non [Tình cảm·Thẩm mỹ] / Tiểu học diễn đạt cảm xúc",
    goals: [
      "Giải thích được mối quan hệ nhân quả: đưa tay vào cảm biến trước (Đầu vào) làm đèn LED mắt (Đầu ra) dừng lại.",
      "Canh đúng khoảnh khắc màu mục tiêu xuất hiện để bắt màu và diễn tả cảm xúc tương ứng."
    ],
    teacherMaterials: "1 Rumi (làm mẫu), 6 thẻ màu cảm xúc, bảng trắng",
    studentMaterials: "Mỗi nhóm 2~3 HS 1 Rumi, phiếu ghi chép bắt màu, bút màu",
    intro: {
      title: "Gây hứng thú: Robot có cảm xúc không nhỉ?",
      t: "“Các con ơi, khi vui hoặc khi giận khuôn mặt chúng ta thay đổi thế nào? Bạn robot Rumi hôm nay sẽ thể hiện cảm xúc bằng màu ánh mắt đấy!”",
      s: "“Con cười ạ!”, “Màu đỏ giống đang tức giận!”, “Màu vàng là đang vui!”",
      note: "▲ Bật ánh sáng cầu vồng thực tế của Rumi để thu hút sự chú ý ngay lập tức."
    },
    explore: {
      title: "Khám phá nút bấm & cảm biến Rumi (Chế độ 1)",
      t: "“Chúng mình bấm nút SELECT đúng 1 lần nhé! Đèn sáng màu gì và kêu tiếng gì nào? Bây giờ bấm START và đưa tay nhẹ trước mắt Rumi xem!”",
      s: "“Đèn đỏ và tiếng 'Đô' ạ!”, “Con đưa tay vào thì màu mắt dừng lại luôn!”",
      note: "▲ Nhắc HS cần rút tay ra rồi mới đưa lại lần nữa để đèn tiếp tục đổi màu cầu vồng."
    },
    stage1Steps: [
      "Mỗi nhóm đặt Rumi ở giữa bàn và bật Chế độ 1 (đèn mắt chuyển màu cầu vồng liên tục).",
      "Giáo viên hô to màu mục tiêu và cảm xúc, ví dụ: “Hôm nay là màu xanh dương như biển cả!”.",
      "Học sinh đến lượt canh đúng lúc mắt Rumi chuyển sang màu xanh dương rồi đưa tay bắt màu.",
      "Cả nhóm kiểm tra màu vừa bắt, tô màu vào phiếu học tập rồi chuyển lượt cho bạn kế tiếp."
    ],
    roles: ["🖐️ Người bắt màu (Đưa tay dừng LED)", "👀 Trọng tài (Kiểm tra đúng màu)", "🖍️ Thư ký (Tô màu phiếu & cổ vũ)"],
    debugging: "Nếu đèn không dừng hoặc toàn dừng sai màu? ➔ “Con đã đưa tay thẳng trước mũi Rumi (cảm biến trước) cách 3~5cm chưa? Cầu vồng xoay 1 vòng mất 5 giây nên hãy chuẩn bị tay ngay trước màu mình muốn nhé!”",
    wrapUp: {
      title: "Tổng kết bài học & Chia sẻ cảm xúc",
      t: "“Hôm nay cái gì là ‘Đầu vào’ làm mắt Rumi dừng lại, còn cái gì là ‘Đầu ra’ thay đổi nhỉ?”",
      s: "“Bàn tay của con là Đầu vào, màu đèn mắt Rumi là Đầu ra ạ!”",
      note: "▲ Củng cố cặp khái niệm Đầu vào (tay) → Đầu ra (LED) bằng ngôn ngữ gần gũi."
    },
    worksheet: {
      title: "🌈 Phiếu bắt màu cảm xúc Rumi (Giai đoạn 1)",
      guide: "Nếu bắt đúng màu cô giáo hô thì khoanh tròn (○) và vẽ khuôn mặt cảm xúc tương ứng nhé!",
      headers: ["Lượt", "Màu mục tiêu", "Kết quả", "Vẽ khuôn mặt cảm xúc"],
      rows: [
        ["Lượt 1", "❤️ Đỏ", "○ / △", ""],
        ["Lượt 2", "💛 Vàng", "○ / △", ""],
        ["Lượt 3", "💙 Xanh dương", "○ / △", ""],
        ["Lượt 4", "💚 Xanh lá", "○ / △", ""]
      ]
    },
    support: "Với trẻ nhỏ thấy cầu vồng đổi nhanh, có thể mở rộng thành nhóm ‘màu nóng (đỏ·cam·vàng) / màu lạnh (xanh lá·xanh dương·tím)’.",
    extend: "Bé diễn tả biểu cảm và động tác của màu vừa bắt trong 3 giây để cả lớp đoán cảm xúc.",
    rubric: [
      ["Rất tốt", "Tự bấm SELECT 1 lần·START, bắt đúng màu mục tiêu và giải thích được Đầu vào–Đầu ra."],
      ["Tốt", "Thực hiện Chế độ 1 theo hướng dẫn, bắt đúng màu từ 2 lần trở lên và liên hệ cảm xúc."],
      ["Cần cố gắng", "Cần hỗ trợ xác định vị trí cảm biến, cùng bạn quan sát sự thay đổi màu sắc."]
    ]
  },
  2: {
    unit: "Chương 1. Làm quen với Rumi & Đánh thức giác quan",
    modeText: "Chế độ 2 (SELECT 2 lần)",
    modeFeedback: "🔘 Nhấn SELECT 2 lần ➔ 🟠 LED Cam + 🎵 Nốt 'Rê' ➔ START (Gặp vật cản bật LED tím hồng + phanh dừng 3 giây)",
    title: "Biệt đội thám hiểm ngẫu nhiên, Bắt lấy Rumi!",
    stage1Title: "Bảo vệ vùng an toàn (Ốc đảo)",
    target: "Mầm non (4~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Ngẫu nhiên(Random)", "Câu lệnh điều kiện(If-Then)", "Phát hiện vật cản", "Phanh 3 giây"],
    curriculumLink: "Mầm non [Thể chất·An toàn] An toàn giao thông",
    goals: [
      "Quan sát được đặc điểm di chuyển ngẫu nhiên xen kẽ tiến/lùi và rẽ của robot.",
      "Hiểu và diễn đạt được câu lệnh điều kiện: ‘Nếu phía trước có vật cản thì phanh dừng 3 giây’."
    ],
    teacherMaterials: "1 Rumi, băng dính giấy dán vùng an toàn, biển báo dừng bằng giấy",
    studentMaterials: "Mỗi nhóm 1 Rumi, giấy A4 (làm biển báo dừng), bút màu, sticker điểm",
    intro: {
      title: "Gây hứng thú: Chú robot tinh nghịch chạy lung tung!",
      t: "“Nếu cún con chạy chơi trong công viên mà sắp lao ra đường xe cộ, chúng ta phải làm gì để giữ an toàn? Hôm nay hãy dùng biển báo chặn Rumi dừng lại thật an toàn nhé!”",
      s: "“Hô dừng lại ạ!”, “Dùng biển báo chắn trước mặt robot!”",
      note: "▲ Dán sẵn vòng tròn vùng an toàn (ốc đảo) trên sàn bằng băng dính giấy."
    },
    explore: {
      title: "Thử Chế độ 2 & Đếm phanh dừng 3 giây",
      t: "“Bấm SELECT 2 lần sẽ sáng đèn cam và kêu ‘Rê’! Bấm START rồi giơ tờ giấy chắn trước mặt Rumi, cả lớp cùng đếm 3 giây nào: một, hai, ba!”",
      s: "“Xe chạy lung tung mọi hướng!”, “Chắn lại thì đèn tím hồng sáng lên và dừng đúng 3 giây ạ!”",
      note: "▲ Theo firmware mới nhất, thời gian dừng là 3 giây (LED tím hồng + âm thanh máy bay)."
    },
    stage1Steps: [
      "Dán băng dính giấy tạo vòng tròn ‘Vùng an toàn (Ốc đảo)’ đường kính khoảng 1m trên sàn.",
      "Đặt Rumi vào trong vòng tròn và bật Chế độ 2 để xe chạy thám hiểm ngẫu nhiên.",
      "Ngay khi Rumi sắp vượt ra khỏi vạch, học sinh thủ môn giơ biển báo giấy chắn trước mũi để kích hoạt phanh 3 giây.",
      "Mỗi lần chặn dừng 3 giây thành công được 1 điểm; thử thách kỷ lục của nhóm trong 1 phút."
    ],
    roles: ["🛑 Thủ môn biển báo (Chắn dừng xe)", "⏱️ Người đếm 3 giây (Một-hai-ba)", "⭐ Thư ký điểm (Tô sao thành tích)"],
    debugging: "Rumi không dừng khi giơ biển báo? ➔ “Giấy màu đen hoặc tối hấp thụ ánh sáng nên cảm biến khó thấy. Hãy dùng mặt giấy trắng sáng đặt vuông góc ngay trước mũi Rumi nhé!”",
    wrapUp: {
      title: "Tổng kết câu lệnh điều kiện ‘Nếu… thì…’",
      t: "“Trong đầu Rumi có quy tắc gì nhỉ? ‘Nếu phía trước có (   ), thì dừng lại (   ) giây!’ Các con điền vào chỗ trống nhé!”",
      s: "“Nếu có vật cản thì dừng lại 3 giây ạ!”",
      note: "▲ Liên hệ với cửa tự động và cảm biến an toàn trong đời sống."
    },
    worksheet: {
      title: "🛑 Phiếu ghi điểm bảo vệ Ốc đảo an toàn (Giai đoạn 1)",
      guide: "Mỗi lần chặn Rumi dừng 3 giây thành công, hãy tô màu 1 ngôi sao (★) nhé!",
      headers: ["Vòng chơi", "Tên thủ môn", "Số lần dừng 3 giây", "Chiến thuật nhóm"],
      rows: [
        ["Vòng 1 (1 phút)", "", "★ ★ ★ ★ ★", ""],
        ["Vòng 2 (1 phút)", "", "★ ★ ★ ★ ★", ""],
        ["Vòng 3 (1 phút)", "", "★ ★ ★ ★ ★", ""]
      ]
    },
    support: "Mở rộng vòng tròn thành 1.5m cho trẻ có phản xạ chậm hơn để có thêm thời gian chuẩn bị biển báo.",
    extend: "Kết hợp trò chơi vận động ‘Đèn xanh đèn đỏ’: khi Rumi phanh 3 giây, cả nhóm cũng đứng bất động như tượng!",
    rubric: [
      ["Rất tốt", "Phán đoán hướng ngẫu nhiên, chắn dừng 3 giây chính xác và tự diễn đạt câu lệnh điều kiện."],
      ["Tốt", "Dùng biển báo dừng Rumi thành công từ 2 lần trở lên và đếm đúng 3 giây."],
      ["Cần cố gắng", "Cùng bạn quan sát chuyển động và tập đưa biển báo trước cảm biến."]
    ]
  },
  3: {
    unit: "Chương 1. Làm quen với Rumi & Đánh thức giác quan",
    modeText: "Tay cầm không dây (2.4GHz RC)",
    modeFeedback: "🔗 Giữ SELECT lâu (LED xanh dương nhấp nháy) ➔ Giữ L1 trên tay cầm rồi bật nguồn ➔ Ghép nối xong lái ngay!",
    title: "Bí mật tay cầm không dây & Ghép nối đầu tiên!",
    stage1Title: "Phù thủy ghép nối 1:1",
    target: "Mầm non (4~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Sóng không dây 2.4GHz", "Ghép nối 1:1(Pairing)", "4 hướng không gian", "Điều khiển thời gian thực"],
    curriculumLink: "Mầm non [Khám phá] Định hướng không gian / Toán lớp 1 [Vị trí]",
    goals: [
      "Hiểu ý nghĩa của ‘ghép nối (Pairing)’ để tay cầm của mình chỉ điều khiển đúng robot của mình.",
      "Sử dụng chính xác 4 phím hướng (Lên·Xuống·Trái·Phải) để lái Rumi theo ý muốn."
    ],
    teacherMaterials: "1 Rumi, 1 tay cầm 2.4GHz, 4 thẻ mũi tên lớn (↑↓←→)",
    studentMaterials: "Mỗi nhóm 1 Rumi + 1 tay cầm, sticker hướng, 3 cốc giấy chướng ngại vật",
    intro: {
      title: "Gây hứng thú: Không có dây sao robot vẫn chạy được?",
      t: "“Nếu trong lớp có nhiều Rumi mà mình bấm tay cầm lại làm robot của bạn chạy thì sao nhỉ? Hôm nay hãy học ‘phép thuật ghép nối’ để kết đôi 1:1 nhé!”",
      s: "“Sẽ bị loạn hết ạ!”, “Phải kết đôi riêng để robot chỉ nghe lời mình!”",
      note: "▲ Ví von ghép nối như ‘đặt mật khẩu riêng giữa hai người bạn thân’."
    },
    explore: {
      title: "Khởi động ‘Người làm Robot’ 4 hướng",
      t: "“Trước khi cầm tay cầm, chúng mình làm robot nhé! Cô giơ thẻ ↑ thì bước lên 1 bước, giơ ← thì quay sang trái!”",
      s: "“Tiến lên một bước!”, “Bên tay trái của con là rẽ trái!”",
      note: "▲ Kỹ thuật chuẩn Bee-Bot/Cubetto giúp trẻ phân biệt trái/phải trước khi bấm nút."
    },
    stage1Steps: [
      "Bật nguồn Rumi, nhấn giữ nút SELECT đến khi kêu ‘bíp dài’ và đèn xanh dương nhấp nháy.",
      "Giữ nút L1 (trên bên trái tay cầm) đồng thời bật công tắc nguồn tay cầm.",
      "Đèn xanh dương hết nhấp nháy là ghép nối thành công! (Chỉ cần làm 1 lần, máy sẽ nhớ vĩnh viễn.)",
      "Bấm 4 phím hướng bên trái (↑↓←→) để cho Rumi nhảy múa xoay tròn và chạy tiến/lùi."
    ],
    roles: ["🔗 Phù thủy ghép nối (Bấm nút kết đôi)", "🎮 Tài xế (Lái bằng phím hướng)", "🧭 Hoa tiêu (Đọc to hướng Tiến/Lùi/Trái/Phải)"],
    debugging: "Bấm tay cầm mà Rumi không chạy? ➔ “1) Cả Rumi và tay cầm đã bật nguồn chưa? 2) Nếu nhiều nhóm ghép nối cùng lúc có thể lẫn sóng, hãy chờ 5 giây rồi ghép nối từng nhóm nhé!”",
    wrapUp: {
      title: "Tổng kết ghép nối & 4 hướng",
      t: "“Tại sao chúng ta cần ghép nối 1:1? Muốn Rumi xoay sang trái con bấm nút nào?”",
      s: "“Để tay cầm chỉ điều khiển đúng Rumi của mình ạ!”, “Bấm mũi tên sang trái!”",
      note: "▲ Nhắc học sinh ghép nối này sẽ dùng tiếp cho các bài học sau."
    },
    worksheet: {
      title: "🎮 Chứng nhận Phù thủy ghép nối 1:1 (Giai đoạn 1)",
      guide: "Hoàn thành ghép nối và vượt qua bài lái thử 4 hướng rồi đánh dấu (✔) nhé!",
      headers: ["Nhiệm vụ", "Cách thao tác", "Hoàn thành"],
      rows: [
        ["1. Ghép nối 1:1", "Giữ SELECT Rumi + Giữ L1 bật tay cầm", "☐ Xong"],
        ["2. Tiến thẳng", "Bấm nút Lên (↑)", "☐ Xong"],
        ["3. Lùi cẩn thận", "Bấm nút Xuống (↓)", "☐ Xong"],
        ["4. Xoay tròn nhảy múa", "Bấm nút Trái(←) / Phải(→)", "☐ Xong"]
      ]
    },
    support: "Dán sticker xanh (Trái) và đỏ (Phải) lên phím tay cầm cho trẻ còn nhầm lẫn hướng.",
    extend: "Xếp 3 cốc giấy thành hàng dọc và lái zíc-zắc (hình chữ S) không làm đổ cốc.",
    rubric: [
      ["Rất tốt", "Tự thực hiện ghép nối 1:1 và lái chính xác cả 4 hướng đến vị trí mong muốn."],
      ["Tốt", "Ghép nối với sự hỗ trợ của GV và điều khiển được các hướng cơ bản."],
      ["Cần cố gắng", "Đang làm quen chức năng nút hướng, tập điều khiển tiến và lùi."]
    ]
  },
  4: {
    unit: "Chương 2. Rumi thông minh giao tiếp bằng cảm biến",
    modeText: "Chế độ 3 (SELECT 3 lần)",
    modeFeedback: "🔘 Nhấn SELECT 3 lần ➔ 🟡 LED Vàng + 🎵 Nốt 'Mi' ➔ START (Đi thẳng trắng / Tường trái vàng / Tường phải tím hồng / Trước·Kẹt góc đỏ)",
    title: "Rumi tránh vật cản, Thoát khỏi mê cung!",
    stage1Title: "Lùa đàn cừu Rumi vào chuồng",
    target: "Mầm non (4~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Rẽ nhánh điều kiện(If-Else If)", "Cảm biến IR kép", "Tránh vật cản", "Thoát kẹt góc"],
    curriculumLink: "Mầm non [Khám phá] Giải quyết vấn đề / Khoa học tự nhiên",
    goals: [
      "Quan sát được quy tắc rẽ nhánh: chắn bên trái thì tránh sang phải, chắn bên phải thì tránh sang trái.",
      "Không chạm vào thân robot, chỉ dùng tay hoặc sách dẫn hướng đưa Rumi vào khung thành."
    ],
    teacherMaterials: "1 Rumi, 2 quyển sách làm vách chắn, băng dính tạo chuồng",
    studentMaterials: "Mỗi nhóm 1 Rumi, 2 quyển sách (hoặc bìa A4), băng dính",
    intro: {
      title: "Gây hứng thú: Lùa cừu vào chuồng mà không cần chạm tay!",
      t: "“Nếu người chăn cừu muốn đưa chú cừu vào chuồng mà không bế lên, khi chắn bên trái chú cừu sẽ chạy về phía nào nhỉ?”",
      s: "“Chạy sang bên phải ạ!”, “Chạy về chỗ trống không bị chắn!”",
      note: "▲ Chỉ 2 cảm biến hồng ngoại chéo phía trước và ví như ‘đôi mắt của Rumi’."
    },
    explore: {
      title: "Quan sát rẽ trái/phải/trước & Màu LED Chế độ 3",
      t: "“Bật Chế độ 3 rồi đặt sách trước mắt trái Rumi xem đèn sáng màu gì và xe rẽ đâu? Còn chắn cả hai mắt thì sao?”",
      s: "“Chắn trái sáng vàng rồi rẽ phải!”, “Chắn phải sáng tím hồng!”, “Chắn cả hai sáng đỏ rồi lùi lại!”",
      note: "▲ Firmware mới: nếu kẹt góc 4 lần liên tiếp, Rumi bật LED đỏ và tự quay đầu lớn (U-turn) thoát ra."
    },
    stage1Steps: [
      "Dùng băng dính hoặc sách tạo ‘Chuồng cừu (Khung thành)’ ở một đầu sàn lớp.",
      "Đặt Rumi tại vạch xuất phát và bật Chế độ 3.",
      "Học sinh tuyệt đối không chạm vào robot, chỉ dùng sách/bàn tay luân phiên chắn bên trái hoặc phải để điều hướng.",
      "Cả nhóm phối hợp đưa Rumi vào gọn trong chuồng là chiến thắng!"
    ],
    roles: ["🛡️ Hướng dẫn trái (Chắn trái để rẽ phải)", "🛡️ Hướng dẫn phải (Chắn phải để rẽ trái)", "🏁 Trọng tài khung thành (Xác nhận ghi bàn)"],
    debugging: "Rumi cứ bật đèn đỏ và lùi mãi? ➔ “Do con chắn cả hai mắt quá sát cùng lúc! Hãy dùng 1 quyển sách chắn nhẹ một bên mắt thôi để xe rẽ mượt mà nhé.”",
    wrapUp: {
      title: "Tổng kết quy tắc rẽ nhánh điều kiện",
      t: "“Muốn Rumi rẽ sang phải ta phải chắn bên nào? Việc phân biệt trái–phải để hành động khác nhau gọi là ‘rẽ nhánh điều kiện’ đấy!”",
      s: "“Chắn trái thì rẽ phải, chắn phải thì rẽ trái ạ!”",
      note: "▲ Liên hệ với nguyên lý tránh tường của robot hút bụi thông minh."
    },
    worksheet: {
      title: "🐑 Phiếu quan sát lùa cừu Rumi (Giai đoạn 1)",
      guide: "Ghi lại màu đèn LED và hướng tránh của Rumi khi bị chắn nhé!",
      headers: ["Vị trí chắn", "Màu LED mắt Rumi", "Hướng Rumi di chuyển"],
      rows: [
        ["Chắn mắt trái", "🟡 Vàng", "Lùi lại rồi ➔ rẽ (     )"],
        ["Chắn mắt phải", "🟣 Tím hồng (Magenta)", "Lùi lại rồi ➔ rẽ (     )"],
        ["Chắn cả hai mắt", "🔴 Đỏ", "Lùi lại rồi quay hướng lớn!"]
      ]
    },
    support: "Đặt khoảng cách xuất phát đến khung thành ngắn (dưới 1m) để trẻ tập điều hướng thẳng trước.",
    extend: "Xếp sách và hộp bút tạo mê cung chữ L, chữ U và bấm giờ xem Rumi tự thoát mê cung nhanh cỡ nào.",
    rubric: [
      ["Rất tốt", "Hiểu rõ quy tắc tránh trái/phải/trước cùng màu LED và lùa Rumi vào chuồng không cần chạm tay."],
      ["Tốt", "Biết chắn một bên cảm biến để xoay Rumi về hướng mong muốn."],
      ["Cần cố gắng", "Hứng thú với phản ứng cảm biến và cùng GV quan sát động tác tránh vật cản."]
    ]
  },
  5: {
    unit: "Chương 2. Rumi thông minh giao tiếp bằng cảm biến",
    modeText: "Chế độ 4 (SELECT 4 lần)",
    modeFeedback: "🔘 Nhấn SELECT 4 lần ➔ 🟢 LED Xanh lá + 🎵 Nốt 'Pha' ➔ START (Chờ trắng / Tiến xanh dương / Lùi đỏ / Giữ khoảng cách xanh lá)",
    title: "Bậc thầy giữ khoảng cách, Dắt thú cưng đi dạo",
    stage1Title: "Dắt cún dạo phố bằng dây xích vô hình",
    target: "Mầm non (4~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Điều khiển phản hồi(P-Control)", "Giữ khoảng cách", "Lực hút·đẩy", "Phản xạ ánh sáng"],
    curriculumLink: "Mầm non [Khám phá] Yêu thương vật nuôi / Tự nhiên xã hội",
    goals: [
      "Quan sát được điều khiển phản hồi: xa thì chạy theo (xanh dương), gần quá thì lùi lại (đỏ), vừa đủ thì dừng (xanh lá).",
      "Giữ khoảng cách đều với tờ giấy trắng (dây xích vô hình) để dắt Rumi đi dạo quanh lớp."
    ],
    teacherMaterials: "1 Rumi, tờ giấy trắng A4, 4 cốc giấy làm cột quay đầu",
    studentMaterials: "Mỗi nhóm 1 Rumi, giấy trắng A4 (có thể vẽ thêm đồ ăn cho cún)",
    intro: {
      title: "Gây hứng thú: Dắt chú cún Rumi đi dạo công viên!",
      t: "“Khi dắt cún đi dạo, nếu mình chạy nhanh quá cún sẽ bị lạc, còn áp sát quá cún sẽ giật mình đúng không? Hôm nay hãy thử dắt Rumi bằng ‘dây xích vô hình’ nhé!”",
      s: "“Giống cún con thật quá!”, “Con vẽ khúc xương lên giấy cho Rumi chạy theo!”",
      note: "▲ Cho trẻ vẽ thêm khúc xương/đồ ăn lên giấy trắng giúp tăng hứng thú kể chuyện."
    },
    explore: {
      title: "Thí nghiệm 4 màu LED (Trắng·Xanh dương·Xanh lá·Đỏ)",
      t: "“Bật Chế độ 4 và giơ giấy trắng trước mũi Rumi. Kéo ra xa chút thì màu gì (xanh dương)? Đưa sát vào thì màu gì (đỏ)? Đứng đúng khoảng cách đẹp thì màu gì (xanh lá)?”",
      s: "“Xa là xanh dương chạy theo!”, “Gần quá là đỏ lùi lại!”, “Vừa đẹp là xanh lá đứng yên!”",
      note: "▲ Giúp trẻ hiểu trực quan điều khiển tỷ lệ (P-Control) và vùng dừng ổn định qua màu sắc."
    },
    stage1Steps: [
      "Đặt 2~3 cốc giấy trên sàn làm cột mốc quay đầu (cây trong công viên).",
      "Bật Chế độ 4 và giữ tờ giấy trắng dựng đứng cách mũi Rumi khoảng 5~8cm.",
      "Đi lùi thật chậm sao cho đèn xanh dương luôn sáng, tìm tốc độ vừa vặn để Rumi không bị lạc hay giật mình.",
      "Dắt Rumi vòng qua cột mốc về lại vạch xuất phát rồi chuyển giấy cho bạn tiếp theo."
    ],
    roles: ["🦮 Người dắt thú cưng (Cầm giấy dẫn Rumi)", "🚦 Quan sát viên LED (Đọc to màu đèn)", "🛡️ Bảo vệ an toàn (Nhắc vật cản phía sau khi đi lùi)"],
    debugging: "Rumi sáng đèn trắng rồi đứng im không chạy theo? ➔ “Do tờ giấy kéo ra quá xa tầm nhìn của Rumi rồi! Hãy đưa giấy lại gần mũi để đèn xanh dương sáng lên rồi đi chậm hơn chút nhé.”",
    wrapUp: {
      title: "Tổng kết điều khiển phản hồi (Feedback)",
      t: "“Tại sao gần quá Rumi lại lùi còn xa thì chạy tới? Việc tự kiểm tra và điều chỉnh khoảng cách liên tục gọi là ‘điều khiển phản hồi’ đấy!”",
      s: "“Để không đụng vào mình mà vẫn giữ khoảng cách đẹp ạ!”",
      note: "▲ Khen ngợi nhóm tuân thủ tốt an toàn khi đi lùi."
    },
    worksheet: {
      title: "🐾 Nhật ký dắt thú cưng bằng dây xích vô hình (Giai đoạn 1)",
      guide: "Kiểm tra hành động của Rumi ứng với từng màu đèn LED và đánh dấu nhé!",
      headers: ["Màu LED mắt", "Khoảng cách giấy", "Hành động của Rumi", "Kiểm tra"],
      rows: [
        ["⚪ Trắng", "Quá xa (không thấy)", "Đứng yên chờ đợi", "☐ Đã thấy"],
        ["🔵 Xanh dương", "Hơi xa", "Chạy theo (Tiến)", "☐ Đã thấy"],
        ["🟢 Xanh lá", "Khoảng cách chuẩn!", "Dừng lại ngoan ngoãn", "☐ Đã thấy"],
        ["🔴 Đỏ", "Quá gần!", "Giật mình lùi lại", "☐ Đã thấy"]
      ]
    },
    support: "Trẻ chưa vững khi đi lùi có thể ngồi trên sàn và chỉ dùng tay kéo tờ giấy lùi từ từ để cảm nhận khoảng cách.",
    extend: "Dắt Rumi đi theo đường số 8 vòng quanh 2 cốc giấy mà không làm đứt ‘dây xích vô hình’.",
    rubric: [
      ["Rất tốt", "Hiểu 4 trạng thái LED và điều chỉnh khoảng cách giấy mượt mà, dắt Rumi đi trọn vòng."],
      ["Tốt", "Dùng giấy dẫn Rumi chạy theo và giải thích được vì sao đưa gần thì xe lùi."],
      ["Cần cố gắng", "Trải nghiệm khoảng cách phản ứng của Rumi khi đưa giấy lại gần."]
    ]
  },
  6: {
    unit: "Chương 2. Rumi thông minh giao tiếp bằng cảm biến",
    modeText: "Chế độ 5 (SELECT 5 lần)",
    modeFeedback: "🔘 Nhấn SELECT 5 lần ➔ 🔵 LED Xanh dương + 🎵 Nốt 'Sol' ➔ START (Lùi thẳng xanh lá / Trái mạnh xanh dương / Phải mạnh cam / Chờ trắng)",
    title: "Đẩy Rumi đi! Cân bằng cảm biến đẩy lùi",
    stage1Title: "Bãi đỗ xe lùi siêu chính xác",
    target: "Mầm non (4~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Phản hồi nghịch(Lực đẩy)", "Cân bằng trái/phải", "Tốc độ tỷ lệ", "Lái hướng"],
    curriculumLink: "Mầm non [Khám phá] Tính chất nam châm / Khoa học [Nam châm]",
    goals: [
      "Hiểu nguyên lý lực đẩy tỷ lệ: càng đưa tay/bảng lại gần, Rumi càng lùi nhanh như hai cực nam châm cùng tên.",
      "Giữ bảng cân bằng hai tay để duy trì LED xanh lá và đẩy Rumi lùi thẳng vào bãi đỗ xe hẹp."
    ],
    teacherMaterials: "1 Rumi, bìa cứng A4, 2 quyển sách làm tường bãi đỗ xe",
    studentMaterials: "Mỗi nhóm 1 Rumi, bìa A4, 2 quyển sách",
    intro: {
      title: "Gây hứng thú: Đỗ xe bằng phép thuật nam châm!",
      t: "“Hai cực cùng tên của nam châm đưa lại gần nhau thì sao nhỉ? Chúng đẩy nhau ra! Hôm nay ta sẽ không chạm tay mà dùng ‘lực đẩy nam châm’ lùi Rumi vào bãi đỗ xe hẹp nhé!”",
      s: "“Nó tự lùi lại như nam châm!”, “Phải giữ thật thẳng kẻo bị lệch!”",
      note: "▲ So sánh Chế độ 4 (hút+đẩy) với Chế độ 5 (chỉ đẩy lùi) để trẻ phân biệt rõ."
    },
    explore: {
      title: "Tìm LED cân bằng (Xanh lá·Xanh dương·Cam)",
      t: "“Bật Chế độ 5 rồi giữ bìa thẳng trước mặt Rumi. Đèn xanh lá sáng là xe lùi thẳng tắp! Nếu nghiêng bìa sang trái thì sáng màu gì (xanh dương)?”",
      s: "“Xanh lá đi thẳng ạ!”, “Nghiêng sang là đổi màu xanh dương, cam rồi rẽ lệch!”",
      note: "▲ Firmware mới: càng gần lùi càng nhanh; cân bằng=xanh lá, trái mạnh=xanh dương, phải mạnh=cam."
    },
    stage1Steps: [
      "Xếp 2 quyển sách song song tạo ‘Bãi đỗ xe lùi’ rộng hơn thân Rumi một chút.",
      "Đặt Rumi quay đuôi về phía bãi đỗ cách 40cm và bật Chế độ 5.",
      "Cầm bìa A4 thật ngang bằng hai tay để bật LED xanh lá, đẩy Rumi lùi thẳng từ từ vào ô đỗ.",
      "Nếu thấy LED xanh dương hoặc cam, nhẹ nhàng chỉnh lại góc bìa để đưa xe gọn vào bãi."
    ],
    roles: ["🚗 Tài xế đỗ xe (Giữ bìa đẩy cân bằng)", "🔦 Huấn luyện viên LED (Nhắc giữ xanh lá)", "🏁 Nhân viên bãi xe (Kiểm tra vạch đỗ)"],
    debugging: "Rumi cứ rẽ ngang đụng vào sách? ➔ “Do tấm bìa hơi nghiêng một bên làm bật đèn xanh dương hoặc cam! Hãy khép hai khuỷu tay sát người, giữ bìa song song với mắt Rumi để hiện đèn xanh lá nhé.”",
    wrapUp: {
      title: "Tổng kết cân bằng và điều hướng",
      t: "“Để Rumi lùi thẳng tắp thì hai cảm biến phải nhận tín hiệu thế nào? Vì sao nghiêng một bên xe lại rẽ?”",
      s: "“Hai bên đều nhau thì đèn xanh lá sáng và xe lùi thẳng ạ!”",
      note: "▲ Liên hệ sự chênh lệch tốc độ hai bánh tạo nên góc rẽ."
    },
    worksheet: {
      title: "🅿️ Bài thi lấy bằng đỗ xe lùi siêu chuẩn (Giai đoạn 1)",
      guide: "Thử thách đỗ xe từ rộng đến hẹp và ghi lại màu LED xuất hiện nhiều nhất nhé!",
      headers: ["Cấp độ", "Độ rộng bãi đỗ", "Kết quả", "Màu LED chính"],
      rows: [
        ["Mức 1 (Rộng)", "Khoảng cách 20cm", "☐ Thành công / ☐ Thử lại", "🟢 / 🔵 / 🟠"],
        ["Mức 2 (Vừa)", "Khoảng cách 15cm", "☐ Thành công / ☐ Thử lại", "🟢 / 🔵 / 🟠"],
        ["Mức 3 (Hẹp)", "Khoảng cách 12cm", "☐ Thành công / ☐ Thử lại", "🟢 / 🔵 / 🟠"]
      ]
    },
    support: "Mở rộng cửa bãi đỗ 25cm và dán 1 đường băng dính thẳng dưới sàn làm đường dẫn.",
    extend: "Thử thách lùi đường cong chữ S vào bãi hoặc dùng đuôi Rumi đẩy bóng bàn ghi bàn vào khung thành.",
    rubric: [
      ["Rất tốt", "Dựa vào LED xanh lá/xanh dương/cam tự chỉnh góc bìa và đỗ xe thẳng vào ô hẹp."],
      ["Tốt", "Giữ bìa cân bằng đẩy Rumi lùi thẳng vào bãi đỗ xe."],
      ["Cần cố gắng", "Trải nghiệm lực đẩy cảm biến và tập cầm bìa bằng hai tay."]
    ]
  },
  7: {
    unit: "Chương 3. Xe tự hành dò theo vạch kẻ",
    modeText: "Chế độ 6 (SELECT 6 lần)",
    modeFeedback: "🔘 Nhấn SELECT 6 lần ➔ 🔷 LED Xanh ngọc + 🎵 Nốt 'La' ➔ START (Lưu vĩnh viễn chuẩn đen/trắng vào bộ nhớ EEPROM)",
    title: "Tự ghi nhớ mặt sàn, Auto-Sensing!",
    stage1Title: "Bậc thầy giao tiếp ánh mắt với mặt sàn",
    target: "Mầm non (4~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Hiệu chuẩn(Calibration)", "Phản xạ sáng(Đen/Trắng)", "Bộ nhớ EEPROM", "Thích nghi môi trường"],
    curriculumLink: "Mầm non [Khám phá] Ánh sáng & màu sắc / Khoa học [Phản xạ ánh sáng]",
    goals: [
      "Hiểu đơn giản rằng nền trắng phản xạ nhiều ánh sáng còn vạch đen hấp thụ ánh sáng.",
      "Biết đặt Rumi đúng vạch đen để chạy Chế độ 6 lưu chuẩn cảm biến vào bộ nhớ EEPROM."
    ],
    teacherMaterials: "1 Rumi, tờ giấy trắng dán vạch băng dính đen, huy hiệu/sticker hoàn thành",
    studentMaterials: "Mỗi nhóm 1 Rumi, giấy A4 có vạch đen, phiếu học tập",
    intro: {
      title: "Gây hứng thú: Mắt chúng ta thay đổi thế nào khi vào phòng tối?",
      t: "“Từ ngoài nắng bước vào rạp chiếu phim tối, ban đầu hơi khó nhìn nhưng lát sau mắt sẽ quen dần đúng không? Rumi cũng cần ‘nhìn làm quen’ với mặt sàn để phân biệt đen và trắng đấy!”",
      s: "“Mắt con tự quen dần ạ!”, “Rumi cũng nhìn sàn để ghi nhớ!”",
      note: "▲ Lưu ý firmware mới: Chế độ 7·8·14 đã có tự quét khi xuất phát, còn Chế độ 6 dùng để lưu vĩnh viễn vào EEPROM và phục vụ lập trình Entry."
    },
    explore: {
      title: "Tìm ‘đôi mắt dưới bụng’ của Rumi",
      t: "“Nhẹ nhàng lật bụng Rumi lên xem nào! Có 2 mắt cảm biến nhỏ xíu đúng không? Hãy bật Chế độ 6 để giúp đôi mắt này làm quen với vạch đen nhé!”",
      s: "“Có 2 mắt dưới gầm xe ạ!”, “Rumi tự xoay để quét mặt sàn!”",
      note: "▲ Cần đặt cảm biến đáy nằm đúng trên vạch đen trước khi nhấn START."
    },
    stage1Steps: [
      "Chuẩn bị tờ giấy trắng có một đường thẳng màu đen (băng dính điện hoặc bút dạ to).",
      "Đặt phần cảm biến đáy của Rumi nằm chính giữa vạch đen, chọn Chế độ 6 (LED xanh ngọc, nốt ‘La’).",
      "Nhấn START và chờ Rumi tự xoay quét màu đen/trắng đến khi phát tín hiệu hoàn tất.",
      "Học sinh hoàn thành được dán huy hiệu ‘Bậc thầy Auto-Sensing’ và so sánh khi thử ở chỗ sáng với chỗ râm."
    ],
    roles: ["🎯 Người đặt xe (Đặt đúng giữa vạch đen)", "🔍 Quan sát viên (Theo dõi quét & LED)", "🏅 Trọng tài (Xác nhận & dán sticker)"],
    debugging: "Rumi không nhận được vạch đen? ➔ “Nếu đặt xe ở chỗ toàn màu trắng, Rumi sẽ không thấy vạch đen để so sánh! Hãy đặt ngay lên trên vạch đen rồi bấm START nhé.”",
    wrapUp: {
      title: "Tổng kết hiệu chuẩn (Calibration)",
      t: "“Hôm nay Rumi đã ghi nhớ điều gì sau khi quét mặt sàn? Tại sao ánh sáng lớp học thay đổi ta lại cần hiệu chuẩn?”",
      s: "“Ghi nhớ sự khác nhau giữa màu đen và màu trắng để không chạy chệch vạch ạ!”",
      note: "▲ Tạo hứng thú cho bài học tiếp theo: tự vẽ đường đua cho Rumi chạy."
    },
    worksheet: {
      title: "👁️ Chứng nhận Bậc thầy Auto-Sensing (Giai đoạn 1)",
      guide: "Thử hiệu chuẩn ở các vị trí ánh sáng khác nhau và đánh dấu thành công nhé!",
      headers: ["Vị trí thử", "Mặt sàn", "Kết quả", "Điều em phát hiện"],
      rows: [
        ["1. Trên bàn (sáng)", "Giấy A4 + vạch đen", "☐ Thành công", ""],
        ["2. Trên thảm sàn", "Giấy lớn + băng dính đen", "☐ Thành công", ""],
        ["3. Góc râm mát", "Ánh sáng dịu hơn", "☐ Thành công", ""]
      ]
    },
    support: "Vẽ sẵn hình dấu chân/khung đặt xe ngay trên vạch đen để trẻ đặt đúng vị trí cảm biến.",
    extend: "Thử so sánh phản ứng của Rumi trên băng dính màu xanh, vàng, xám để khám phá độ phản xạ ánh sáng.",
    rubric: [
      ["Rất tốt", "Tự đặt đúng vị trí vạch đen, hoàn thành Chế độ 6 và giải thích được độ phản xạ sáng đen/trắng."],
      ["Tốt", "Thực hiện được Chế độ 6 theo hướng dẫn để lưu chuẩn cảm biến."],
      ["Cần cố gắng", "Tìm được vị trí cảm biến đáy và quan sát quá trình tự quét."]
    ]
  },
  8: {
    unit: "Chương 3. Xe tự hành dò theo vạch kẻ",
    modeText: "Chế độ 7 (SELECT 7 lần)",
    modeFeedback: "🔘 Nhấn SELECT 7 lần ➔ 🟣 LED Tím + 🎵 Nốt 'Si' ➔ START (Tự lắc đầu quét sàn ngay khi xuất phát rồi dò vạch 5mm!)",
    title: "Xe dò đường thông minh trên vạch mảnh 5mm!",
    stage1Title: "Con đường phép thuật do em tự vẽ",
    target: "Mầm non (4~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Dò đường(Line Tracing)", "Tự quét lắc đầu", "Động cơ vi sai", "Đi qua ngã tư"],
    curriculumLink: "Mầm non [Mỹ thuật] Vẽ đường đi / Tiểu học vẽ bản đồ khu phố",
    goals: [
      "Quan sát Rumi tự lắc trái/phải quét mặt sàn ngay khi xuất phát rồi bám sát vạch đen 5mm.",
      "Biết điều kiện vẽ vạch chuẩn (độ dày 5mm, góc cong mềm) để vẽ đường và nối thành đường đua chung của nhóm."
    ],
    teacherMaterials: "1 Rumi, giấy khổ lớn, bút dạ đen đầu to (5mm)",
    studentMaterials: "Mỗi nhóm 1 Rumi, mỗi HS 1 tờ A4, bút dạ đen 5mm, băng dính trong",
    intro: {
      title: "Gây hứng thú: Chiếc xe chạy theo đúng nét vẽ của em!",
      t: "“Nếu các con vẽ một con đường bằng bút dạ đen lên giấy, Rumi sẽ tự động chạy theo đúng nét vẽ đó đấy! Khi ghép tranh của cả lớp lại sẽ thành đại lộ khổng lồ luôn!”",
      s: "“Con sẽ vẽ đường tàu lượn cong cong!”, “Con vẽ đường về nhà!”",
      note: "▲ Ứng dụng bài học chuẩn của Ozobot: nhắc trước góc nhọn chữ V hoặc nét đứt sẽ làm xe trệch vạch."
    },
    explore: {
      title: "Quan sát động tác tự quét lắc đầu Chế độ 7",
      t: "“Bấm Chế độ 7 và nhấn START nhé! Trước khi chạy Rumi bật đèn xanh ngọc và lắc đầu trái–phải đúng không? Đó là Rumi tự đo mặt sàn đấy, xong bật đèn xanh dương là chạy ngay!”",
      s: "“Lắc đầu dễ thương quá!”, “Đến ngã tư chữ thập xe dừng 0.5 giây rồi đi thẳng qua!”",
      note: "▲ Firmware mới: không cần chạy Chế độ 6 trước, Rumi tự quét (`quick_scan_line`) ngay khi xuất phát."
    },
    stage1Steps: [
      "Mỗi học sinh dùng bút dạ đen 5mm vẽ 1 con đường nối từ mép trái sang mép phải tờ giấy A4.",
      "Chạy thử Chế độ 7 trên giấy của mình; nếu xe trệch vạch thì tô đậm hoặc uốn cong lại (Debugging).",
      "Dùng băng dính ghép nối 3~4 tờ giấy của cả nhóm thành ‘Đại lộ phép thuật’ dài liên tục.",
      "Chạy Chế độ 7 và cùng reo hò cổ vũ Rumi vượt qua toàn bộ đoạn đường của nhóm."
    ],
    roles: ["🎨 Kỹ sư thiết kế đường (Vẽ đoạn đường)", "🔧 Thợ sửa đường (Tô đậm·làm mượt cua)", "📣 Đội cổ vũ (Theo dõi xuất phát·về đích)"],
    debugging: "Rumi bị văng khỏi vạch ở đoạn cua? ➔ “1) Nét vẽ có bị mảnh hay nhạt quá không? Tô đậm đủ 5mm nhé. 2) Góc cua nhọn chữ V hãy sửa thành đường cong tròn chữ U nào!”",
    wrapUp: {
      title: "Tổng kết dò đường & sửa lỗi (Debugging)",
      t: "“Con đường Rumi chạy mượt và con đường làm xe trượt khác nhau ở điểm nào? Khi sửa xong và xe chạy hết đường con thấy thế nào?”",
      s: "“Đường đậm 5mm và cua tròn thì chạy mượt lắm ạ!”, “Sửa được rồi con rất vui!”",
      note: "▲ Khen ngợi tinh thần hợp tác khi căn chỉnh khớp nối giữa các tờ giấy."
    },
    worksheet: {
      title: "✏️ Bảng kiểm tra Con đường phép thuật (Giai đoạn 1)",
      guide: "Kiểm tra xem đường vẽ của em đã đạt chuẩn cho Rumi chạy chưa nhé!",
      headers: ["Tiêu chí", "Chuẩn thiết kế", "Thử lần 1", "Sau khi sửa"],
      rows: [
        ["Độ dày vạch", "Khoảng 5mm", "☐ Đạt / ☐ Sửa", "☐ Thành công"],
        ["Độ đậm nét", "Đen đậm, không đứt đoạn", "☐ Đạt / ☐ Sửa", "☐ Thành công"],
        ["Độ cong cua", "Cong tròn, không góc nhọn", "☐ Đạt / ☐ Sửa", "☐ Thành công"],
        ["Khớp nối giấy", "Đầu vạch khớp liền với bạn", "☐ Đạt / ☐ Sửa", "☐ Thành công"]
      ]
    },
    support: "Phát giấy có nét chấm mờ sẵn để trẻ nhỏ tô đè bằng bút dạ đen 5mm.",
    extend: "Vẽ thêm ngã tư chữ thập (+) để Rumi dừng 0.5 giây rồi đi qua như ‘ngã tư đèn giao thông’.",
    rubric: [
      ["Rất tốt", "Vẽ đúng chuẩn 5mm và độ cong, tự sửa lỗi đoạn trượt để Rumi chạy trọn đại lộ của nhóm."],
      ["Tốt", "Vẽ được đường cho Rumi bám theo và biết ghép nối giấy cùng bạn."],
      ["Cần cố gắng", "Cần hỗ trợ tô đậm/sửa góc cua, quan sát thích thú khi Rumi bám vạch."]
    ]
  },
  9: {
    unit: "Chương 3. Xe tự hành dò theo vạch kẻ",
    modeText: "Chế độ 8 (SELECT 8 lần)",
    modeFeedback: "🔘 Nhấn SELECT 8 lần ➔ ⚪ LED Trắng + 🎵 Nốt 'Đô cao' ➔ START (Tự quét góc rộng 2cm + Cruise Control tỷ lệ)",
    title: "Đoàn tàu Rumi trên đường 2cm & Cruise Control!",
    stage1Title: "Trò chơi đoàn tàu cao tốc Rumi KTX",
    target: "Mầm non (4~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Vạch rộng 2cm", "Cruise Control(ACC)", "Khoảng cách an toàn", "Chạy theo đoàn"],
    curriculumLink: "Mầm non [Xã hội] Phương tiện & luật giao thông",
    goals: [
      "Hiểu nguyên lý Cruise Control: đường thoáng (trắng), gặp xe trước giảm tốc mượt (vàng), khoảng cách an toàn dừng hẳn (đỏ).",
      "Trải nghiệm nhiều Rumi chạy nối đuôi nhau như đoàn tàu mà không va chạm."
    ],
    teacherMaterials: "3~4 Rumi, băng dính điện đen 2cm, đường đua hình bầu dục trên sàn",
    studentMaterials: "Mỗi nhóm 1 Rumi, băng dính đen 2cm, biển báo nhà ga",
    intro: {
      title: "Gây hứng thú: Đoàn tàu biết tự phanh không bao giờ đụng nhau!",
      t: "“Trên đường cao tốc, nếu xe phía trước dừng đột ngột thì xe sau phải làm gì? Xe tự hành thông minh có thể tự giảm tốc rồi dừng lại đấy! Hôm nay hãy làm đoàn tàu Rumi KTX nhé!”",
      s: "“Phải đạp phanh ạ!”, “Tự dừng được thì không bị tai nạn!”",
      note: "▲ Dán sẵn đường đua bầu dục rộng 2cm bằng băng dính điện đen giữa lớp."
    },
    explore: {
      title: "Thử 3 mức tốc độ Chế độ 8 (Trắng→Vàng→Đỏ)",
      t: "“Bật Chế độ 8, Rumi quét góc rộng cho đường 2cm rồi chạy đèn trắng! Các con thử đưa tay từ từ lại gần trước mũi Rumi xem đèn đổi màu thế nào nhé!”",
      s: "“Gần chút chuyển sang vàng và chạy chậm lại!”, “Gần nữa bật đỏ rồi dừng hẳn ạ!”",
      note: "▲ Firmware mới: tốc độ 70 (trắng) → giảm mượt 70→25 (vàng) → dừng hẳn (đỏ)."
    },
    stage1Steps: [
      "Đặt 3~4 Rumi nối đuôi nhau cách đều 30cm trên đường đua bầu dục 2cm.",
      "Cùng bật Chế độ 8 để tạo thành đoàn tàu Rumi KTX chạy vòng quanh đường ray.",
      "Học sinh đóng vai ‘Trưởng ga’ giơ biển báo nhà ga chặn chiếc Rumi dẫn đầu dừng lại.",
      "Quan sát các Rumi phía sau chuyển đèn vàng giảm tốc rồi lần lượt bật đèn đỏ dừng an toàn, nhấc biển báo ra cả đoàn lại tiếp tục chạy."
    ],
    roles: ["🚉 Trưởng ga (Chặn dừng·cho chạy tàu đầu)", "🚂 Lái tàu (Đặt xe & bật Chế độ 8)", "🚦 Quan sát viên (Ghi nhận Trắng→Vàng→Đỏ)"],
    debugging: "Xe sau hơi chạm nhẹ vào xe trước? ➔ “Dán thêm một miếng giấy trắng (biển số xe) phía sau đuôi Rumi đi trước giúp cảm biến phản xạ mạnh hơn và giữ khoảng cách chuẩn 100%!”",
    wrapUp: {
      title: "Tổng kết kiểm soát hành trình (ACC)",
      t: "“Vì sao đoàn tàu Rumi không đụng vào nhau? Ba màu đèn trắng, vàng, đỏ báo hiệu điều gì nhỉ?”",
      s: "“Trắng là chạy nhanh, vàng là giảm tốc, đỏ là dừng an toàn ạ!”",
      note: "▲ Liên hệ công nghệ kiểm soát hành trình thích ứng (ACC) trên ô tô hiện đại."
    },
    worksheet: {
      title: "🚄 Phiếu quan sát Đoàn tàu Rumi KTX (Giai đoạn 1)",
      guide: "Ghi lại màu đèn và tốc độ của Rumi đi sau khi tàu đầu dừng tại nhà ga nhé!",
      headers: ["Tình huống", "Màu LED mắt", "Tốc độ xe", "Có va chạm không?"],
      rows: [
        ["Đường phía trước thoáng", "⚪ Trắng", "Chạy nhanh đều", "—"],
        ["Tiến gần xe phía trước", "🟡 Vàng", "Giảm tốc từ từ", "☐ Không va chạm"],
        ["Xe trước dừng hẳn", "🔴 Đỏ", "Dừng hẳn an toàn!", "☐ Không va chạm"]
      ]
    },
    support: "Bắt đầu với 2 Rumi (1 đầu máy + 1 toa) trước khi ghép thành đoàn 3~4 xe.",
    extend: "Thêm ‘barie đường ngang’ trên đường ray: khi có người qua đường, cả đoàn tàu dừng chờ rồi cùng khởi hành.",
    rubric: [
      ["Rất tốt", "Giải thích được 3 mức đèn Trắng·Vàng·Đỏ và vận hành đoàn tàu nhiều Rumi không va chạm."],
      ["Tốt", "Chạy được Chế độ 8 và mô tả hiện tượng giảm tốc·dừng trước xe/biển báo."],
      ["Cần cố gắng", "Tham gia trò chơi đoàn tàu và quan sát phản ứng dừng an toàn."]
    ]
  },
  10: {
    unit: "Chương 3. Xe tự hành dò theo vạch kẻ",
    modeText: "Chế độ 9 (SELECT 9 lần)",
    modeFeedback: "🔘 Nhấn SELECT 9 lần ➔ 🔴 LED Đỏ (nhấp nháy) + 🎵 Nốt 'Đô cao' ➔ START (Đếm ngược 3 giây rồi bắt đầu Sumo!)",
    title: "Tìm mục tiêu! Robot Sumo truy đuổi",
    stage1Title: "Chiến dịch dọn rác căn phòng của em",
    target: "Mầm non (4~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Thuật toán kết hợp", "Tránh viền đen", "Truy đuổi mục tiêu", "Đếm ngược 3 giây"],
    curriculumLink: "Mầm non [Thể chất] Giữ gìn vệ sinh / Tiểu học [Sắp xếp gọn gàng]",
    goals: [
      "Hiểu thuật toán kết hợp hai cảm biến: đáy tránh viền đen và phía trước phát hiện vật để đẩy ra ngoài.",
      "Biết rút tay ra trong 3 giây đếm ngược để robot tự đo chuẩn cảm biến chính xác."
    ],
    teacherMaterials: "1 Rumi, sàn Sumo tròn màu trắng viền đen (60~80cm), 5 viên giấy trắng vo tròn",
    studentMaterials: "Mỗi nhóm 1 Rumi, sàn Sumo, 5 viên giấy rác, đồng hồ bấm giờ",
    intro: {
      title: "Gây hứng thú: Robot dọn sạch rác mà không rơi khỏi sàn!",
      t: "“Trên sàn phòng có rất nhiều viên giấy rác! Liệu Rumi có thể vừa không bước qua viền đen, vừa tìm từng viên rác đẩy sạch ra ngoài không nhỉ?”",
      s: "“Robot dọn phòng siêu quá!”, “Chạm viền đen là phải lùi lại ngay!”",
      note: "▲ Kể chuyện ‘Dọn rác căn phòng’ nhẹ nhàng, an toàn và mang tính giáo dục cao cho lứa tuổi nhỏ."
    },
    explore: {
      title: "Đếm ngược 3 giây & Hai cảm biến Chế độ 9",
      t: "“Khi bấm START ở Chế độ 9, đèn vàng nhấp nháy 3 lần rồi mới chạy! Đó là thời gian để chúng mình rút tay ra đấy! Đèn đỏ bật sáng là bắt đầu!”",
      s: "“3, 2, 1! Đèn đỏ sáng và chạy rồi!”, “Thấy viên giấy là bật đỏ lao tới đẩy ra luôn!”",
      note: "▲ Firmware mới: ngay sau 3 giây đếm ngược, Rumi tự đo chuẩn mặt sàn và phía trước nên bắt buộc phải rút tay ra!"
    },
    stage1Steps: [
      "Rải 5 viên giấy trắng vo tròn (hoặc cốc giấy nhẹ) bên trong sàn tròn viền đen.",
      "Đặt Rumi giữa sàn, chọn Chế độ 9 (LED đỏ nhấp nháy, ‘Đô cao’) rồi nhấn START.",
      "Trong 3 giây đếm ngược (đèn vàng 3 lần), rút tay ra và hô to “3, 2, 1, Dọn phòng thôi!”.",
      "Bấm giờ xem Rumi đẩy sạch 5 viên rác ra ngoài mà không rơi khỏi sàn trong bao lâu."
    ],
    roles: ["⏱️ Bấm giờ (Đo thời gian dọn xong)", "🧹 Trọng tài (Đếm số rác ra khỏi sàn)", "🤖 Đặt xe (Rút tay đúng lúc đếm ngược)"],
    debugging: "Rumi đi lướt qua không thấy viên giấy? ➔ “Viên giấy nhỏ hoặc tối màu quá cảm biến khó thấy. Hãy vo viên giấy trắng to bằng nắm tay hoặc đặt úp cốc giấy trắng nhẹ nhé!”",
    wrapUp: {
      title: "Tổng kết thuật toán kết hợp",
      t: "“Trong đầu Rumi có hai quy tắc chạy cùng lúc: 1) Chạm viền đen thì sao? 2) Thấy rác phía trước thì sao?”",
      s: "“Chạm viền đen thì lùi tránh, thấy rác thì lao tới đẩy ra ạ!”",
      note: "▲ Giải thích nhẹ khái niệm độ ưu tiên (tránh rơi viền đen luôn ưu tiên số 1)."
    },
    worksheet: {
      title: "🧹 Phiếu kỷ lục Chiến dịch dọn rác (Giai đoạn 1)",
      guide: "Ghi lại số rác Rumi đẩy ra khỏi sàn và thời gian hoàn thành sau 3 giây đếm ngược nhé!",
      headers: ["Lần thử", "Tổng số rác", "Số rác đã đẩy ra", "Thời gian"],
      rows: [
        ["Lần 1", "5 viên", "     / 5", "     giây"],
        ["Lần 2", "5 viên", "     / 5", "     giây"],
        ["Kỷ lục nhóm", "5 viên", "5 / 5", "     giây"]
      ]
    },
    support: "Thay viên giấy nhỏ bằng 3 cốc giấy trắng nhẹ giúp cảm biến dễ nhận diện và tạo thành công ngay.",
    extend: "Tổ chức ‘Giải Sumo giao hữu’ với 2 Rumi cùng lên sàn đẩy nhau (có thể trang trí khiên bằng cốc giấy).",
    rubric: [
      ["Rất tốt", "Hiểu lý do rút tay trong 3 giây đếm ngược và giải thích được thuật toán kết hợp tránh viền + đẩy vật."],
      ["Tốt", "Chạy Chế độ 9 hoàn thành dọn rác và phân biệt được vai trò hai cảm biến."],
      ["Cần cố gắng", "Thực hiện theo đếm ngược và quan sát robot đẩy vật, lùi tại viền đen."]
    ]
  },
  11: {
    unit: "Chương 4. Nghệ sĩ Rumi (Âm thanh & Ánh sáng)",
    modeText: "Chế độ 10 (SELECT 10 lần)",
    modeFeedback: "🔘 Nhấn SELECT 10 lần ➔ 🟠 LED Cam (nhấp nháy) + 🎵 Nốt 'Rê cao' ➔ START chơi đàn 8 phím (L1: Quãng 4 / Mặc định: Quãng 5 / R1: Quãng 6)",
    title: "Hòa tấu cầu vồng bằng tay cầm!",
    stage1Title: "Buổi hòa nhạc ban nhạc Rumi",
    target: "Mầm non (4~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Ánh xạ dữ liệu(Phím→Âm·Màu)", "Truyền không dây", "3 Quãng tám", "Hòa tấu nhóm"],
    curriculumLink: "Mầm non [Âm nhạc] Chơi nhạc cụ / Tiểu học [Âm nhạc] Cao độ & nhịp điệu",
    goals: [
      "Hiểu mỗi nút bấm trên tay cầm gửi tín hiệu không dây chuyển thành nốt nhạc và màu đèn LED cầu vồng tương ứng.",
      "Phối hợp chia vai nốt nhạc trong nhóm để đàn trọn 1 bài hát thiếu nhi đúng nhịp."
    ],
    teacherMaterials: "1 Rumi, 1 tay cầm, bản nhạc màu khổ lớn (<Máy bay>, <Con bướm>)",
    studentMaterials: "Mỗi nhóm 1 Rumi + 1 tay cầm, sticker nốt nhạc màu, bản nhạc màu",
    intro: {
      title: "Gây hứng thú: Robot biến thành cây đàn piano!",
      t: "“Robot chỉ biết chạy thôi sao? Không đâu! Hôm nay tay cầm sẽ biến thành phím đàn piano còn Rumi sẽ hát và phát sáng cầu vồng trong ‘Ban nhạc Rumi’ đấy!”",
      s: "“Ôi robot biết hát ạ?”, “Chúng mình đàn bài gì thế cô?”",
      note: "▲ Dán sẵn sticker màu nốt nhạc (Đô·Rê·Mi·Pha·Sol·La·Si·Đô) lên 8 phím tay cầm."
    },
    explore: {
      title: "Khám phá 8 nốt nhạc & Đổi 3 quãng tám bằng L1/R1",
      t: "“Bật Chế độ 10 rồi bấm thử từng nút nhé! Đô-Rê-Mi-Pha-Sol-La-Si-Đô và màu mắt đổi theo đúng không? Giờ giữ L1 rồi bấm (giọng trầm ấm!), giữ R1 rồi bấm (giọng chim hót cao vút!)”",
      s: "“Giữ L1 nghe trầm hẳn!”, “Giữ R1 nghe cao và trong lắm ạ!”",
      note: "▲ Firmware mới: mặc định quãng 5, giữ L1=quãng 4, giữ R1=quãng 6 (chơi đủ 3 quãng tám)."
    },
    stage1Steps: [
      "Nhóm 2~4 học sinh chia vai nốt nhạc trên tay cầm (VD: bạn A bấm Đô·Rê·Mi, bạn B bấm Pha·Sol·La).",
      "Nhìn bản nhạc màu tập chậm câu đầu bài <Máy bay> (Mi-Rê-Đô-Rê-Mi-Mi-Mi).",
      "Bạn ‘Nhạc trưởng’ bắt nhịp “Một, hai, ba, bốn!” để cả nhóm đàn nối tiếp không bị ngắt quãng.",
      "Tổ chức buổi biểu diễn mini trước lớp và thử chơi thêm phiên bản quãng cao (giữ R1)."
    ],
    roles: ["🎹 Nhạc công 1 (Nốt Đô·Rê·Mi)", "🎹 Nhạc công 2 (Nốt Pha·Sol·La·Si)", "🎼 Nhạc trưởng (Bắt nhịp & chỉ nốt)"],
    debugging: "Bấm nút mà không nghe tiếng đàn? ➔ “1) Đã bấm START ở Chế độ 10 (LED cam nhấp nháy + Rê cao) chưa? 2) Kiểm tra nguồn tay cầm và kết nối ghép nối nhé.”",
    wrapUp: {
      title: "Tổng kết chuyển đổi dữ liệu (Mapping)",
      t: "“Mỗi lần bấm nút tay cầm, Rumi nhận tín hiệu không dây và biến nó thành hai thứ gì nhỉ?”",
      s: "“Thành tiếng nhạc (nốt) và ánh sáng màu mắt (LED) ạ!”",
      note: "▲ Dành tràng pháo tay cổ vũ buổi hòa nhạc của các nhóm."
    },
    worksheet: {
      title: "🎵 Bản nhạc màu & Phiếu hòa tấu Ban nhạc Rumi (Giai đoạn 1)",
      guide: "Nhìn màu nốt nhạc để hòa tấu bài hát cùng nhóm và đánh dấu hoàn thành nhé!",
      headers: ["Tên bài hát", "Bản nhạc màu", "Mặc định (Quãng 5)", "Quãng cao (R1·Quãng 6)"],
      rows: [
        ["✈️ Máy bay (Câu 1)", "🟡Mi 🟠Rê 🔴Đô 🟠Rê 🟡Mi 🟡Mi 🟡Mi", "☐ Thành công", "☐ Thử thách"],
        ["✈️ Máy bay (Câu 2)", "🟠Rê 🟠Rê 🟠Rê / 🟡Mi 🔵Sol 🔵Sol", "☐ Thành công", "☐ Thử thách"],
        ["🦋 Con bướm (Câu 1)", "🔵Sol 🟡Mi 🟡Mi / 🟢Pha 🟠Rê 🟠Rê", "☐ Thành công", "☐ Thử thách"]
      ]
    },
    support: "Trẻ mầm non bắt đầu với câu 1 chỉ dùng 3 nốt (Đô·Rê·Mi), GV dùng ngón tay chỉ từng nốt theo nhịp.",
    extend: "Hai nhóm cùng hòa tấu: nhóm 1 giữ L1 (quãng 4 trầm), nhóm 2 giữ R1 (quãng 6 cao) tạo dàn hợp âm.",
    rubric: [
      ["Rất tốt", "Hiểu 8 phím nốt và đổi quãng L1/R1, phối hợp nhóm đàn trọn 1 bài đúng nhịp."],
      ["Tốt", "Nhìn bản nhạc bấm đúng nốt được giao tham gia hòa tấu."],
      ["Cần cố gắng", "Khám phá âm thanh và màu đèn thay đổi khi bấm từng nút."]
    ]
  },
  12: {
    unit: "Chương 4. Nghệ sĩ Rumi (Âm thanh & Ánh sáng)",
    modeText: "Chế độ 11 (SELECT 11 lần)",
    modeFeedback: "🔘 Nhấn SELECT 11 lần ➔ 🟡 LED Vàng (nhấp nháy) + 🎵 Nốt 'Mi cao' ➔ START (300~3500Hz liên tục + Chuyển màu Xanh lá↔Đỏ)",
    title: "Âm thanh vũ trụ, Nhạc cụ cảm biến Theremin!",
    stage1Title: "Đếm ngược phóng tàu vũ trụ",
    target: "Mầm non (4~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Dữ liệu liên tục(Analog)", "Tần số(Cao độ)", "Chuyển sắc Gradient", "Không chạm"],
    curriculumLink: "Mầm non [Âm nhạc] Khám phá âm thanh / Khoa học [Âm thanh]",
    goals: [
      "Hiểu khái niệm dữ liệu liên tục (Analog): khoảng cách tay thay đổi mượt mà làm cao độ âm thanh và màu LED đổi theo.",
      "Điều khiển độ cao bàn tay trên không để diễn xuất hiệu ứng âm thanh phóng và hạ cánh tàu vũ trụ."
    ],
    teacherMaterials: "1 Rumi, hình tàu vũ trụ, thước đo khoảng cách",
    studentMaterials: "Mỗi nhóm 1 Rumi, tên lửa giấy nhỏ, phiếu học tập",
    intro: {
      title: "Gây hứng thú: Nhạc cụ thần kỳ chơi trên không không cần chạm!",
      t: "“Trên thế giới có nhạc cụ vũ trụ tên là ‘Theremin’ không có phím cũng không có dây, chỉ vẫy tay trên không là phát nhạc! Hôm nay hãy biến Rumi thành đàn Theremin phóng tên lửa nhé!”",
      s: "“Không chạm mà vẫn có tiếng ạ?”, “Giống tiếng tàu vũ trụ bay lên trời!”",
      note: "▲ So sánh nhẹ: Bài trước (Chế độ 10: từng bậc rời như cầu thang = Số/Digital) vs Bài này (trượt mượt như cầu trượt = Liên tục/Analog)."
    },
    explore: {
      title: "Khám phá tần số & Chuyển màu Xanh lá↔Đỏ",
      t: "“Bật Chế độ 11 rồi đưa tay từ xa lại gần thật chậm nhé! Âm thanh và màu mắt đổi từ màu gì sang màu gì? Khi rút tay ra thì sao?”",
      s: "“Xa là xanh lá tiếng trầm, càng gần chuyển vàng→đỏ và tiếng cao vút!”, “Rút tay ra là im lặng và tắt đèn!”",
      note: "▲ Firmware mới: 300Hz (xanh lá) ~ 3500Hz (đỏ) luyến liên tục, không có tay tự tắt tiếng và đèn."
    },
    stage1Steps: [
      "Đặt Rumi trên bàn thoáng và bật Chế độ 11 (LED vàng nhấp nháy, ‘Mi cao’).",
      "Cầm tên lửa giấy giữ cách mũi Rumi 15cm (đèn xanh lá, tiếng trầm ù ù chuẩn bị).",
      "Cả nhóm hô “3, 2, 1, Phóng!”, người chơi đưa tay lại gần từ từ tạo tiếng động cơ cao dần (xanh lá→vàng→đỏ).",
      "Thử chiều ngược lại cho tàu hạ cánh (đỏ tiếng cao → xanh lá tiếng trầm → rút tay hạ cánh an toàn!)."
    ],
    roles: ["🚀 Đạo diễn âm thanh (Di chuyển tay chơi Theremin)", "📣 Trạm kiểm soát (Đếm ngược 3-2-1)", "🎨 Quan sát ánh sáng (Theo dõi Xanh→Vàng→Đỏ)"],
    debugging: "Không đưa tay mà Rumi vẫn kêu? ➔ “Trước mặt Rumi có hộp bút hay tường ở gần không? Hãy đặt chỗ thoáng rồi bấm START để máy lấy chuẩn không gian trống nhé.”",
    wrapUp: {
      title: "Tổng kết dữ liệu liên tục (Analog)",
      t: "“Đàn Theremin hôm nay đổi âm thanh mượt như cầu trượt đúng không? Khi tay lại gần thì tiếng cao lên hay trầm xuống?”",
      s: "“Lại gần thì đèn đỏ tiếng cao, ra xa thì đèn xanh lá tiếng trầm ạ!”",
      note: "▲ Liên hệ tiếng còi xe cứu thương, tiếng gió thổi trong tự nhiên."
    },
    worksheet: {
      title: "🚀 Phiếu diễn xuất âm thanh Tàu vũ trụ Theremin (Giai đoạn 1)",
      guide: "Thực hiện các hiệu ứng âm thanh bằng khoảng cách bàn tay và đánh dấu thành công nhé!",
      headers: ["Hiệu ứng", "Hướng di chuyển tay", "Đổi màu LED", "Kết quả"],
      rows: [
        ["1. Phóng tên lửa!", "Xa ➔ Gần", "🟢Xanh lá ➔ 🟡Vàng ➔ 🔴Đỏ", "☐ Thành công"],
        ["2. Hạ cánh an toàn!", "Gần ➔ Xa ➔ Rút tay", "🔴Đỏ ➔ 🟢Xanh lá ➔ Tắt", "☐ Thành công"],
        ["3. Còi người ngoài hành tinh!", "Gần↔Xa liên tục", "🔴↔🟢 Nhấp nháy!", "☐ Thành công"]
      ]
    },
    support: "Kẻ sẵn các vạch 5cm, 10cm, 15cm trên mặt bàn để trẻ dễ di chuyển tay cảm nhận cao độ.",
    extend: "Nhắm mắt nghe bạn tạo âm thanh Theremin rồi đoán xem tàu đang ‘phóng lên’ hay ‘hạ cánh’.",
    rubric: [
      ["Rất tốt", "Điều chỉnh mượt khoảng cách tay tạo hiệu ứng phóng·hạ cánh và hiểu mối liên hệ tần số–màu LED."],
      ["Tốt", "Di chuyển tay gần/xa để đổi cao độ, màu sắc và mô tả lại được."],
      ["Cần cố gắng", "Khám phá thích thú hiện tượng phát âm thanh không chạm."]
    ]
  },
  13: {
    unit: "Chương 5. Bậc thầy lập trình! Đảo ngược & Bộ nhớ",
    modeText: "Chế độ 12 (SELECT 12 lần)",
    modeFeedback: "🔘 Nhấn SELECT 12 lần ➔ 🟢 LED Xanh lá (nhấp nháy) + 🎵 Nốt 'Pha cao' ➔ START (LED Mạng sống: Xanh dương 3 → Vàng 2 → Đỏ 1 → 0 Dừng)",
    title: "Thế giới đảo ngược! Đại chiến bắt đuôi Rumi",
    stage1Title: "Thi bằng lái xe chú ếch bướng bỉnh",
    target: "Mầm non (5~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Ánh xạ đảo ngược(Reverse Mapping)", "Biến số(Mạng sống)", "Tư duy không gian", "Điều kiện dừng"],
    curriculumLink: "Mầm non [Thể chất] Định hướng không gian / Toán [Quy luật]",
    goals: [
      "Thích nghi với điều khiển đảo ngược (bấm tiến thành lùi) để lái vượt qua 3 chướng ngại vật.",
      "Hiểu nguyên lý Biến số (mạng sống) giảm dần 3→2→1→0 cùng màu đèn LED mỗi khi bị chạm đuôi."
    ],
    teacherMaterials: "1 Rumi, 1 tay cầm, 3 cốc giấy chướng ngại vật, nơ giấy làm đuôi",
    studentMaterials: "Mỗi nhóm 1 Rumi + 1 tay cầm, 3 cốc giấy, băng dính vạch đích",
    intro: {
      title: "Gây hứng thú: Rumi lạc vào thế giới chú ếch làm ngược!",
      t: "“Chú ếch bướng bỉnh trong truyện hễ mẹ bảo tiến lên lại nhảy lùi về sau! Hôm nay Rumi cũng chạy ngược và phải bảo vệ 3 mạng sống ở chiếc đuôi đấy!”",
      s: "“Chạy ngược chắc dễ nhầm lắm ạ!”, “Mất hết 3 mạng là Game Over sao cô?”",
      note: "▲ Nên cho trẻ luyện tập ‘lái xe chú ếch’ ở Giai đoạn 1 trước khi thi đấu đối kháng."
    },
    explore: {
      title: "Thử đảo ngược & Biến số Mạng sống (3→2→1→0)",
      t: "“Bật Chế độ 12 đèn xanh dương sáng là có 3 mạng! Chạm thử vào đuôi (cảm biến trước) nhé: Rumi rung lên nghỉ 3 giây rồi chuyển màu vàng (2 mạng)! Chạm tiếp ra đỏ (1 mạng), lần 3 kêu ‘Sol-Mi-Đô’ và dừng hẳn!”",
      s: "“Xanh dương→Vàng→Đỏ rồi lần 3 kêu nhạc thua và dừng luôn ạ!”",
      note: "▲ Firmware mới: mỗi lần bị chạm sẽ rung 6 nhịp + 3 giây bất tử → Xanh dương(3)→Vàng(2)→Đỏ(1)→Game Over(0)."
    },
    stage1Steps: [
      "Xếp 3 cốc giấy thành hàng thẳng cách nhau 40cm làm sân thi bằng lái.",
      "Bật Chế độ 12 (đèn xanh dương·3 mạng), tập làm quen bấm Lên(↑) là lùi, Xuống(↓) là tiến.",
      "Lái zíc-zắc (hình chữ S) qua 3 cốc giấy về đích không làm đổ cốc để nhận ‘Bằng lái chú ếch’!",
      "Sau khi quen tay, chơi mini-game 30 giây né tay bạn để bảo vệ đuôi giữ mạng sống."
    ],
    roles: ["🐸 Tài xế chú ếch (Lái đảo ngược)", "🚧 Trọng tài sân thi (Kiểm tra đổ cốc)", "❤️ Thư ký mạng sống (Theo dõi Xanh3/Vàng2/Đỏ1)"],
    debugging: "Cứ nhầm hướng đụng đổ cốc? ➔ “Đặt đuôi Rumi (phía cảm biến trước) quay về sau, khi đó nút Xuống(↓) sẽ giúp xe chạy về phía trước nên dễ thích nghi hơn nhiều!”",
    wrapUp: {
      title: "Tổng kết Biến số (Variable) & Đảo ngược",
      t: "“Giống như ‘mạng sống’ giảm từ 3→2→1→0, chiếc hộp lưu con số thay đổi trong lập trình gọi là ‘Biến số’. Khi biến số về 0 chuyện gì xảy ra?”",
      s: "“Phát nhạc Game Over, tắt đèn và xe dừng lại ạ!”",
      note: "▲ Liên hệ điểm số, thời gian trong trò chơi đều là ‘Biến số’."
    },
    worksheet: {
      title: "🐸 Phiếu thi Bằng lái chú ếch bướng bỉnh (Giai đoạn 1)",
      guide: "Vượt qua bài lái đảo ngược và theo dõi màu đèn LED mạng sống nhé!",
      headers: ["Mạng sống (Biến)", "Màu LED mắt", "Bài thi lái xe", "Đạt"],
      rows: [
        ["3 mạng (Bắt đầu)", "🔵 Xanh dương", "Bài 1: Tập lùi(↑) & tiến(↓) thẳng", "☐ Đạt"],
        ["2 mạng (Chạm 1 lần)", "🟡 Vàng", "Bài 2: Lái zíc-zắc qua 3 cốc giấy", "☐ Đạt"],
        ["1 mạng (Chạm 2 lần)", "🔴 Đỏ", "Bài 3: Bảo vệ đuôi sống sót 30 giây!", "☐ Đạt"]
      ]
    },
    support: "Cho trẻ xoay ngược tay cầm 180 độ tập trước, khi quen rồi mới cầm lại chiều bình thường.",
    extend: "Tổ chức ‘Giải đấu bắt đuôi’ giữa 2 Rumi trong sàn đấu xem ai giữ được mạng sống lâu hơn.",
    rubric: [
      ["Rất tốt", "Thích nghi lái đảo ngược vượt 3 cốc không va chạm và giải thích được biến số mạng sống."],
      ["Tốt", "Điều khiển được Rumi theo hướng đảo ngược và nhận biết màu LED theo số mạng."],
      ["Cần cố gắng", "Làm quen cảm giác điều khiển ngược với hai hướng tiến/lùi."]
    ]
  },
  14: {
    unit: "Chương 5. Bậc thầy lập trình! Đảo ngược & Bộ nhớ",
    modeText: "Chế độ 13 (SELECT 13 lần)",
    modeFeedback: "🔘 Nhấn SELECT 13 lần ➔ 🔵 LED Xanh dương (nhấp nháy) + 🎵 Nốt 'Sol cao' ➔ START lưu tối đa 99 bước ➔ R_UP chạy! (Xóa: R_LEFT+R_RIGHT)",
    title: "Lập trình lộ trình theo bước thời gian!",
    stage1Title: "Đo bước chân 0.4 giây hạ cánh lên Mặt Trăng",
    target: "Mầm non (5~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Điều khiển vòng hở theo thời gian", "Lưu bộ nhớ", "Đo lường·Dự đoán", "Gỡ lỗi(Debugging)"],
    curriculumLink: "Mầm non [Khám phá] Đo độ dài / Toán lớp 2 [Đo độ dài·Phép nhân]",
    goals: [
      "Biết lưu chuỗi lệnh tiến (0.4 giây) và xoay/lùi (0.2 giây) vào bộ nhớ rồi chạy một lượt bằng nút R_UP mà không cần vạch đen.",
      "Đo được độ dài 1 bước (0.4 giây) bằng thước để tính toán, dự đoán số lần bấm và gỡ lỗi hạ cánh đúng đích."
    ],
    teacherMaterials: "1 Rumi, 1 tay cầm, thước 30cm, tờ giấy bãi đáp Mặt Trăng",
    studentMaterials: "Mỗi nhóm 1 Rumi + 1 tay cầm, thước kẻ, băng dính, phiếu đo",
    intro: {
      title: "Gây hứng thú: Hạ cánh lên Mặt Trăng không có vạch đen!",
      t: "“Trên Mặt Trăng không có vạch đen và không lái trực tiếp được! Ta phải nhập sẵn ‘Tiến 1 bước, 2 bước, 3 bước!’ vào bộ nhớ rồi phóng đi. Vậy 1 bước (0.4 giây) của Rumi dài bao nhiêu cm nhỉ?”",
      s: "“Dùng thước đo thử là biết ngay ạ!”, “Xong mình tính xem cần bấm mấy lần!”",
      note: "▲ Áp dụng bài học đo bước chuẩn của Bee-Bot theo đúng thông số firmware mới (tiến 0.4s, xoay/lùi 0.2s)."
    },
    explore: {
      title: "Quy tắc Lưu · Chạy · Xóa bộ nhớ Chế độ 13",
      t: "“Ở Chế độ 13, bấm ↑ 1 lần nghe ‘bíp’ là lưu vào bộ nhớ (chưa chạy nhé!). Bấm R_UP đèn xanh dương sáng lên và xe tiến 0.4 giây đúng 1 bước! Muốn xóa bấm cùng lúc R_LEFT+R_RIGHT!”",
      s: "“Bấm lưu trước rồi R_UP mới chạy!”, “Rẽ trái xanh lá, rẽ phải vàng, lùi đỏ ạ!”",
      note: "▲ Firmware mới: tiến 0.4s (xanh dương), trái 0.2s (xanh lá), phải 0.2s (vàng), lùi 0.2s (đỏ), nghỉ 0.2s giữa các bước, tối đa 99 bước."
    },
    stage1Steps: [
      "Đặt Rumi tại vạch xuất phát, lưu 1 lần ↑ rồi bấm R_UP, dùng thước đo quãng đường 1 bước (0.4 giây).",
      "Dán ‘Bãi đáp Mặt Trăng’ cách vạch xuất phát 30cm (hoặc 50cm).",
      "Dựa vào độ dài 1 bước, cả nhóm thảo luận dự đoán cần bấm ↑ mấy lần và ghi vào phiếu.",
      "Bấm lưu đúng số lần rồi nhấn R_UP phóng xe! Nếu thiếu hoặc quá đích, chỉnh lại số lần (Debugging) để đáp chuẩn."
    ],
    roles: ["📏 Kỹ sư đo đạc (Đo 1 bước bằng thước)", "💻 Lập trình viên (Bấm lưu & chạy R_UP)", "📝 Thư ký (Ghi dự đoán vs kết quả)"],
    debugging: "Xe chạy quá xa vì còn dính lệnh cũ? ➔ “Nếu đang nhập bị nhầm, hãy bấm đồng thời nút R_LEFT+R_RIGHT bên phải để nghe tiếng xóa sạch bộ nhớ rồi nhập lại từ đầu nhé!”",
    wrapUp: {
      title: "Tổng kết Dự đoán · Thực thi · Gỡ lỗi",
      t: "“Khi dự đoán ban đầu bị lệch đích các con đã làm thế nào? Việc tìm sai sót và chỉnh lại số lần bấm gọi là ‘Debugging (Gỡ lỗi)’ đấy!”",
      s: "“Hơi thiếu nên con bấm thêm 1 lần là đáp trúng ngay ạ!”",
      note: "▲ Giải thích nhẹ rằng độ dài bước có thể hơi khác tùy pin và độ trơn của mặt sàn."
    },
    worksheet: {
      title: "🌕 Phiếu đo bước 0.4 giây & Hạ cánh Mặt Trăng (Giai đoạn 1)",
      guide: "Đo độ dài 1 bước (0.4 giây) và tính số lần bấm cần thiết để đáp trúng bãi đáp nhé!",
      headers: ["Khoảng cách đích", "1 bước (0.4 giây)", "Dự đoán số lần", "Kết quả", "Số lần sau khi sửa"],
      rows: [
        ["Mức 1: 30cm", "Khoảng (   ) cm", "(   ) lần", "Thiếu / Trúng / Quá", "(   ) lần"],
        ["Mức 2: 50cm", "Khoảng (   ) cm", "(   ) lần", "Thiếu / Trúng / Quá", "(   ) lần"],
        ["Mức 3: Rẽ đáp", "Tiến+Xoay(0.2s)", "Tiến( ) Xoay( )", "Thành công / Thử lại", ""]
      ]
    },
    support: "Trẻ chưa thạo phép chia có thể cắt dải giấy dài đúng bằng 1 bước Rumi rồi đặt nối tiếp lên sàn để đếm số lần.",
    extend: "Kết hợp tiến (0.4s) và xoay (0.2s) để rẽ góc vuông 90 độ cập bến ‘Trạm vũ trụ chữ L’.",
    rubric: [
      ["Rất tốt", "Đo chính xác bước 0.4s, dự đoán logic số lần bấm và gỡ lỗi hạ cánh đúng mục tiêu."],
      ["Tốt", "Thao tác đúng lưu·chạy·xóa Chế độ 13 và đến đích sau 2~3 lần thử."],
      ["Cần cố gắng", "Trải nghiệm nguyên lý chạy tuần tự tương ứng với số lần bấm nút."]
    ]
  },
  15: {
    unit: "Chương 5. Bậc thầy lập trình! Đảo ngược & Bộ nhớ",
    modeText: "Chế độ 14 (SELECT 14 lần)",
    modeFeedback: "🔘 Nhấn SELECT 14 lần ➔ 🔷 LED Xanh ngọc (nhấp nháy) + 🎵 Nốt 'La cao' ➔ START tự quét sàn (LED xanh lá sẵn sàng) ➔ Lưu tối đa 99 bước ➔ R_UP chạy!",
    title: "Lập trình bộ nhớ đầu tiên & Kiến trúc sư mê cung!",
    stage1Title: "Đấu trường tìm kho báu mê cung ngã tư",
    target: "Mầm non (5~6 tuổi) · Tiểu học (Lớp 1~3)",
    duration: "40 phút (Khởi động 5 · Khám phá 10 · Hoạt động 1: 20 · Tổng kết 5)",
    concepts: ["Lập trình tuần tự(Sequence)", "Bộ nhớ lưới ngã tư", "Tư duy tính ngược", "Thiết kế thuật toán"],
    curriculumLink: "Mầm non [Khám phá] Tìm đường / Tin học tiểu học [Thuật toán tuần tự]",
    goals: [
      "Thiết kế được thuật toán đường đi từ điểm xuất phát đến kho báu bằng thẻ mũi tên giấy trước khi nhập lệnh.",
      "Lưu chuỗi lệnh vào bộ nhớ Chế độ 14 và nhấn R_UP để Rumi tự hành chính xác qua các ngã tư tới kho báu."
    ],
    teacherMaterials: "1 Rumi, 1 tay cầm, bản đồ lưới ngã tư 3×3 (4×4), thẻ mũi tên (↑←→), kho báu (kẹo/sticker)",
    studentMaterials: "Mỗi nhóm 1 Rumi + 1 tay cầm, bản đồ lưới ngã tư, bộ thẻ mũi tên giấy, phiếu thiết kế",
    intro: {
      title: "Gây hứng thú: Nhập mật mã bản đồ kho báu trong một lần!",
      t: "“Nhiệm vụ cuối cùng của bài 15! Kho báu đang giấu ở cuối mê cung ngã tư. Hãy giúp Rumi ghi nhớ cả hành trình rồi bấm nút chạy đúng 1 lần để tới thẳng kho báu nhé!”",
      s: "“Giống lập trình viên thật sự quá!”, “Xếp thẻ mũi tên ra giấy trước sẽ không bị nhầm!”",
      note: "▲ Quy trình 3 bước chuẩn Bee-Bot/Cubetto: [1] Xếp thẻ mũi tên giấy → [2] Nhập vào tay cầm → [3] Chạy & Gỡ lỗi!"
    },
    explore: {
      title: "Tự quét sàn Chế độ 14 & Thử 1 ô trực tiếp bằng L1",
      t: "“Đặt tại vạch xuất phát bấm START, Rumi tự quét sàn rồi bật đèn xanh lá sẵn sàng! Giữ L1+↑ có thể thử đi 1 ô, sau đó thả L1 ra nhập chuỗi thẻ mũi tên rồi nhấn R_UP nhé!”",
      s: "“Đến mỗi ngã tư xe tự rẽ đúng 90 độ luôn!”, “Dừng ngay trước kho báu rồi!”",
      note: "▲ Firmware mới: tự quét khi vào chế độ, L1+phím hướng thử đi 1 ô, R1+R_DN quét lại thủ công, R_LEFT+R_RIGHT xóa nhớ."
    },
    stage1Steps: [
      "Đặt Rumi ở ô xuất phát trên bản đồ lưới 3×3 và đặt kho báu cách đó 3~4 ngã tư.",
      "Trước khi bấm tay cầm, xếp các thẻ mũi tên giấy (↑ đi thẳng, ← rẽ trái, → rẽ phải) theo thứ tự trên bàn.",
      "Chờ Chế độ 14 tự quét xong (LED xanh lá), bấm nhập các nút hướng đúng theo thứ tự thẻ đã xếp.",
      "Nhấn R_UP để xe tự hành! Dừng đúng kho báu là chiến thắng; nếu sai ô nào hãy sửa thẻ (Debugging) và chạy lại."
    ],
    roles: ["🗺️ Kiến trúc sư (Xếp thẻ mũi tên)", "⌨️ Lập trình viên (Nhìn thẻ bấm tay cầm)", "🔍 Người gỡ lỗi (Theo dõi đường chạy & tìm lỗi)"],
    debugging: "Rumi rẽ xong đứng yên không đi sang ô tiếp theo? ➔ “Lệnh rẽ trái(←) hay rẽ phải(→) chỉ xoay 90 độ ngay tại ngã tư đó thôi! Xoay xong muốn đi tiếp phải thêm 1 thẻ đi thẳng(↑) nữa nhé.”",
    wrapUp: {
      title: "Tổng kết chặng Unplugged & Kết nối Entry",
      t: "“Hôm nay chúng ta đã tự lập kế hoạch bằng thẻ mũi tên, lưu vào bộ nhớ và chạy tự động — đó chính là ‘Lập trình’! Từ giờ các con đã sẵn sàng lập trình khối trên máy tính (Entry) rồi đấy!”",
      s: "“Rumi chạy đúng y như con lập trình và tìm thấy kho báu thích quá ạ!”",
      note: "▲ Chúc mừng hoàn thành trọn bộ 15 bài Unplugged và giới thiệu chặng tiếp theo (Entry)."
    },
    worksheet: {
      title: "💎 Phiếu thiết kế mã bộ nhớ tìm kho báu (Giai đoạn 1)",
      guide: "Vẽ mũi tên (↑, ←, →) vào từng ô để thiết kế đường đi trước khi bấm tay cầm nhé!",
      headers: ["Thứ tự", "Bước 1", "Bước 2", "Bước 3", "Bước 4", "Bước 5", "Bước 6"],
      rows: [
        ["Mã thiết kế của em", "", "", "", "", "", ""],
        ["Mã sau khi gỡ lỗi", "", "", "", "", "", ""]
      ]
    },
    support: "Bắt đầu với lộ trình chỉ có 1 lần rẽ (Thẳng 2 → Rẽ phải → Thẳng 1), cho trẻ đi ngón tay trên bản đồ trước khi xếp thẻ.",
    extend: "Đặt thêm 2 ô ‘nham thạch (cấm đi qua)’ và thi xem nhóm nào tìm ra đường đến kho báu ít lệnh nhất (tối ưu hóa).",
    rubric: [
      ["Rất tốt", "Phân biệt rõ lệnh rẽ và tiến, thiết kế–nhập đúng toàn bộ lộ trình và tự gỡ lỗi bước sai."],
      ["Tốt", "Hợp tác nhóm lưu 3~5 bước vào bộ nhớ và chạy R_UP đến được kho báu."],
      ["Cần cố gắng", "Cùng GV xếp từng thẻ mũi tên và trải nghiệm nguyên lý thực thi tuần tự."]
    ]
  }
};
