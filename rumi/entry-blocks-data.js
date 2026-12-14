// 루미(Rumi) 엔트리 블록코딩 — 실제 엔트리 블록 이미지 & 다국어(한/몽/베) 가이드 데이터
// 댕코봇(라인코딩) 공통 블록 중 루미 펌웨어(entry.h) 지원 기능만 선별 (미로/벽주행·서보 제외)
window.RUMI_ENTRY_CATEGORIES = [
  {
    id: "motor",
    icon: "⚙️",
    accent: "#2563eb",
    bg: "#eff6ff",
    title: {
      ko: "2. 모터 제어 블록 (이동 · 속도 · 직진 보정)",
      mn: "2. Мотор удирдлагын блокууд (Хөдөлгөөн · Хурд · Тэнцвэр)",
      vi: "2. Khối điều khiển động cơ (Di chuyển · Tốc độ · Cân chỉnh)"
    },
    sub: {
      ko: "루미의 좌/우 바퀴 속도와 이동 시간을 제어하는 기본 블록들입니다.",
      mn: "Румигийн зүүн ба баруун дугуйны хурд, хугацааг удирдах үндсэн блокууд.",
      vi: "Các khối cơ bản điều khiển tốc độ bánh trái/phải và thời gian di chuyển của Rumi."
    },
    blocks: [
      {
        imgs: ["image/entry/wheel.png"],
        name: { ko: "wheel(L, R)", mn: "wheel(L, R)", vi: "wheel(L, R)" },
        ko: "좌/우 모터 속도를 개별 설정합니다. 정지 명령(<code>wheel(0, 0)</code>) 전까지 계속 회전합니다. (-20 ~ +20)",
        mn: "Зүүн/баруун моторын хурдыг тусад нь тохируулна. <code>wheel(0, 0)</code> ирэх хүртэл тасралтгүй эргэнэ.",
        vi: "Đặt tốc độ riêng cho động cơ trái/phải (-20 ~ +20). Chạy liên tục cho đến khi có lệnh dừng <code>wheel(0, 0)</code>."
      },
      {
        imgs: ["image/entry/motor.png"],
        name: { ko: "motor(L, R, ms)", mn: "motor(L, R, ms)", vi: "motor(L, R, ms)" },
        ko: "설정한 좌/우 속도로 지정 시간(ms, 1000=1초) 동안 움직인 뒤 자동으로 정지하는 일체형 블록입니다.",
        mn: "Тохируулсан хурдаар заасан хугацаанд (1000=1 сек) яваад автоматаар зогсох нэгдсэн блок.",
        vi: "Di chuyển với tốc độ trái/phải trong thời gian chỉ định (1000ms = 1 giây) rồi tự động dừng."
      },
      {
        imgs: ["image/entry/easy_motor.png"],
        name: { ko: "쉬운 4방향 이동", mn: "Хялбар 4 чиглэлийн хөдөлгөөн", vi: "Di chuyển 4 hướng đơn giản" },
        ko: "양쪽 모터를 같은 속도로 4방향(직진·좌회전·우회전·후진) 중 선택해 설정 시간(ms) 동안 이동합니다.",
        mn: "4 чиглэлээс (урагш·зүүн·баруун·ухрах) сонгон заасан хугацаанд хялбар хөдөлнө.",
        vi: "Chọn nhanh 1 trong 4 hướng (tiến·trái·phải·lùi) để chạy với tốc độ đồng đều trong thời gian đặt sẵn."
      },
      {
        imgs: ["image/entry/fw_speed.png"],
        name: { ko: "직진 속도 정하기", mn: "Шулуун явах хурд тохируулах", vi: "Đặt tốc độ đi thẳng" },
        ko: "위의 ‘쉬운 4방향 이동’과 ‘간단한 라인주행’ 블록에 공통 적용되는 기본 이동 속도를 설정합니다.",
        mn: "Хялбар хөдөлгөөн болон энгийн шугам дагах блокт хэрэглэгдэх үндсэн хурдыг тохируулна.",
        vi: "Cài đặt tốc độ mặc định áp dụng chung cho khối di chuyển 4 hướng và khối dò đường đơn giản."
      },
      {
        imgs: ["image/entry/ffmotor.png"],
        name: { ko: "ffmotor (모터 편차 보정)", mn: "ffmotor (Моторын зөрүү засах)", vi: "ffmotor (Cân chỉnh lệch động cơ)" },
        ko: "직진 시 한쪽으로 휠 때 좌/우 모터 출력 편차를 보정해 EEPROM에 저장합니다.",
        mn: "Чигээрээ явах үед хазайвал зүүн/баруун моторын зөрүүг засч EEPROM-д хадгална.",
        vi: "Cân chỉnh độ lệch lực kéo giữa hai động cơ khi đi thẳng và lưu vào bộ nhớ EEPROM."
      }
    ],
    example: {
      img: "image/entry/ex_motor.png",
      title: {
        ko: "💡 모터 블록 활용 동작 예제 (전진 · 회전 · 관성 줄이기)",
        mn: "💡 Мотор блок ашиглах жишээ (Урагшлах · Эргэх · Инерц бууруулах)",
        vi: "💡 Ví dụ thực hành khối động cơ (Tiến · Xoay · Giảm quán tính)"
      },
      steps: [
        {
          ko: "<strong>기본 전진:</strong> <code>motor(5, 5, 1000)</code>을 실행하면 속도 5로 1초간 직진 후 자동 정지합니다. (속도를 고정하고 시간으로 이동 거리를 조절!)",
          mn: "<strong>Үндсэн урагшлалт:</strong> <code>motor(5, 5, 1000)</code> нь 5 хурдаар 1 сек яваад автоматаар зогсоно.",
          vi: "<strong>Tiến cơ bản:</strong> <code>motor(5, 5, 1000)</code> chạy thẳng tốc độ 5 trong 1 giây rồi tự dừng."
        },
        {
          ko: "<strong>제자리 회전 & 관성 팁:</strong> 좌/우 속도를 반대로(예: <code>motor(-10, 10, 400)</code>) 주면 제자리 회전합니다. 직진 후 회전하기 전에 짧은 <code>delay(200)</code>을 넣으면 미끄러짐 오차가 크게 줄어듭니다.",
          mn: "<strong>Байрандаа эргэх зөвлөмж:</strong> Зүүн/баруун эсрэг хурд (<code>motor(-10, 10, 400)</code>) өгвөл эргэнэ. Эргэхээс өмнө <code>delay(200)</code> хийвэл гулсалт багасна.",
          vi: "<strong>Xoay tại chỗ & Giảm trượt:</strong> Đặt tốc độ ngược chiều (<code>motor(-10, 10, 400)</code>) để xoay. Thêm <code>delay(200)</code> trước khi rẽ giúp giảm sai số quán tính."
        },
        {
          ko: "<strong>직진 보정:</strong> 직진 시 오른쪽으로 휘면 왼쪽 속도를 1~2 낮추거나(예: <code>motor(18, 20, 500)</code>) <code>ffmotor</code> 블록으로 편차를 저장하세요.",
          mn: "<strong>Чиг тэгшлэх:</strong> Баруун тийш хазайвал зүүн хурдыг 1~2 бууруулах эсвэл <code>ffmotor</code> блокоор засна.",
          vi: "<strong>Cân chỉnh thẳng:</strong> Nếu xe lệch phải, giảm tốc độ trái 1~2 (VD: <code>motor(18, 20, 500)</code>) hoặc dùng khối <code>ffmotor</code>."
        }
      ]
    }
  },
  {
    id: "line",
    icon: "🛣️",
    accent: "#0d9488",
    bg: "#f0fdfa",
    title: {
      ko: "3. 라인트레이서 블록 (오토센싱 · 교차로 · 회전)",
      mn: "3. Шугам дагагч блокууд (Auto-Sensing · Уулзвар · Эргэлт)",
      vi: "3. Khối dò đường Line-Tracer (Auto-Sensing · Ngã tư · Xoay)"
    },
    sub: {
      ko: "바닥 듀얼 센서로 검은 선과 교차로를 정밀 추적합니다. (※ 전방 3센서 미로 벽주행은 루미에서 제외)",
      mn: "Доод хос мэдрэгчээр хар шугам ба уулзварыг нарийн дагана. (※ Хана дагах төөрдөг замын блок хасагдсан)",
      vi: "Bám vạch đen và nhận diện ngã tư chính xác bằng cảm biến đáy kép. (※ Không gồm khối bám tường mê cung)"
    },
    blocks: [
      {
        imgs: ["image/entry/auto_line.png"],
        name: { ko: "오토센싱 라인", mn: "Auto-Sensing шугам", vi: "Auto-Sensing dò đường" },
        ko: "주행 전 필수! 바닥의 흰색/검은색 빛 반사 기준값을 자동 측정해 메모리에 저장합니다.",
        mn: "Явахаас өмнө заавал хийнэ! Шалны хар/цагаан гэрлийн жишгийг автоматаар хэмжиж хадгална.",
        vi: "Bắt buộc trước khi chạy! Tự động quét độ phản xạ nền trắng/vạch đen và lưu ngưỡng chuẩn."
      },
      {
        imgs: ["image/entry/line.png"],
        name: { ko: "line (교차로까지 주행)", mn: "line (Уулзвар хүртэл явах)", vi: "line (Chạy đến ngã tư)" },
        ko: "검은 선을 따라 달리다 지정한 교차로(T1·L1·R1)를 만나면 추가 직진 시간(50~150ms 권장) 후 정지합니다.",
        mn: "Хар шугам дагаж заасан уулзварт (T1·L1·R1) хүрээд нэмэлт хугацаа (50~150ms) яваад зогсоно.",
        vi: "Bám vạch đen đến ngã tư chỉ định (T1·L1·R1), tiến thêm một chút (khuyên dùng 50~150ms) rồi dừng."
      },
      {
        imgs: ["image/entry/turn1.png", "image/entry/turn2.png"],
        name: { ko: "lt / rt (교차로 좌·우회전)", mn: "lt / rt (Уулзварт зүүн·баруун эргэх)", vi: "lt / rt (Rẽ trái·phải tại ngã tư)" },
        ko: "교차로에서 좌회전(lt)·우회전(rt)합니다. 초기 회전 시간(약 100ms)으로 기존 선을 벗어난 뒤 다음 선에서 정확히 정지합니다.",
        mn: "Уулзварт 90° зүүн (lt), баруун (rt) эргэнэ. Эхний эргэх хугацаа (100ms) өнгөрсний дараа дараагийн шугаман дээр зогсоно.",
        vi: "Rẽ trái (lt) / phải (rt) 90° tại ngã tư. Xoay bỏ qua vạch cũ trong thời gian đầu (~100ms) rồi dừng đúng vạch mới."
      },
      {
        imgs: ["image/entry/line_easy.png"],
        name: { ko: "간단한 라인주행", mn: "Энгийн шугам дагах", vi: "Dò đường đơn giản" },
        ko: "초등 저학년용! <code>line</code>, <code>lt</code>, <code>rt</code>를 복잡한 숫자 없이 한 칸 직진·좌/우회전으로 간편하게 사용합니다.",
        mn: "Бага ангид хялбар! Тоо оруулахгүйгээр 1 нүд урагш, зүүн/баруун эргэх үйлдлийг шууд хийнэ.",
        vi: "Phiên bản đơn giản cho tiểu học: đi thẳng 1 ô, rẽ trái/phải nhanh mà không cần nhập nhiều tham số."
      },
      {
        imgs: ["image/entry/line_cfg1.png", "image/entry/line_cfg2.png"],
        name: { ko: "간단한 라인주행 설정", mn: "Энгийн шугам дагах тохиргоо", vi: "Cài đặt dò đường đơn giản" },
        ko: "간단한 라인주행 블록에 쓰이는 직진 속도, 회전 속도, 교차로 통과 후 추가 직진 시간을 미리 설정합니다.",
        mn: "Хялбар шугам дагах блокын чигээрээ хурд, эргэх хурд, уулзварын нэмэлт хугацааг тохируулна.",
        vi: "Cài đặt sẵn tốc độ đi thẳng, tốc độ xoay và thời gian đi thêm qua ngã tư cho khối dò đường đơn giản."
      },
      {
        imgs: ["image/entry/linedelay.png"],
        name: { ko: "시간 동안 라인주행 후 정지", mn: "Хугацаагаар шугам дагаж зогсох", vi: "Dò đường theo thời gian rồi dừng" },
        ko: "교차로와 무관하게 설정한 시간(ms) 동안만 검은 선을 따라 주행한 뒤 정지합니다.",
        mn: "Уулзвараас үл хамааран зөвхөн заасан хугацаанд (ms) хар шугам дагаад зогсоно.",
        vi: "Bám theo vạch đen đúng khoảng thời gian (ms) đã đặt rồi dừng, không phụ thuộc ngã tư."
      },
      {
        imgs: ["image/entry/multi_line.png"],
        name: { ko: "여러 칸 연속 주행", mn: "Олон уулзвар дараалан явах", vi: "Đi thẳng liên tiếp nhiều ô" },
        ko: "교차로를 2칸, 3칸 이상 연속 통과할 때 여러 <code>line</code> 블록 대신 하나의 블록으로 깔끔하게 실행합니다.",
        mn: "Олон уулзварыг дараалан давж явахдаа олон блокын оронд нэг блокоор гүйцэтгэнэ.",
        vi: "Đi thẳng liên tiếp nhiều ô ngã tư chỉ bằng một khối lệnh gọn gàng."
      },
      {
        imgs: ["image/entry/adline.png"],
        name: { ko: "장애물 감지 시 정지 라인주행", mn: "Саад илэрвэл зогсох шугам дагагч", vi: "Dò đường tự dừng khi gặp vật cản" },
        ko: "선을 따라 주행하다가 전방 적외선 센서에 장애물(앞차·물체)이 설정값 이상 감지되면 즉시 정지합니다.",
        mn: "Шугам дагаж яваад урд мэдрэгчид саад илэрвэл шууд зогсох аюулгүй жолоодлогын блок.",
        vi: "Bám vạch đen và tự động dừng ngay khi cảm biến hồng ngoại phía trước phát hiện vật cản vượt ngưỡng."
      }
    ],
    example: {
      img: "image/entry/ex_line.png",
      title: {
        ko: "💡 라인트레이서 활용 동작 예제 (교차로 2칸 직진 & 회전 튜닝)",
        mn: "💡 Шугам дагагч ашиглах жишээ (2 уулзвар чигээрээ & 90° эргэлт)",
        vi: "💡 Ví dụ thực hành dò đường (Đi thẳng 2 ngã tư & Tinh chỉnh rẽ 90°)"
      },
      steps: [
        {
          ko: "<strong>추가 직진 시간의 비밀:</strong> <code>line(T1, 10, 0)</code>처럼 추가 시간이 <code>0</code>이면 교차로 선 위에서 멈춰 다음 <code>line</code> 블록도 즉시 끝나버립니다. <strong>1 이상(회전 전에는 50~150ms)</strong>을 넣어야 다음 칸으로 정상 주행합니다!",
          mn: "<strong>Нэмэлт хугацааны нууц:</strong> Нэмэлт хугацаа <code>0</code> бол хар шугам дээр зогсож дараагийн блок шууд дуусна. <strong>1-ээс их (эргэхээс өмнө 50~150ms)</strong> тавина!",
          vi: "<strong>Bí quyết thời gian đi thêm:</strong> Nếu đặt <code>0</code>, xe dừng ngay trên vạch đen khiến khối <code>line</code> sau kết thúc ngay. Hãy đặt <strong>≥ 1 (trước khi rẽ đặt 50~150ms)</strong>!"
        },
        {
          ko: "<strong>교차로 90° 회전 팁:</strong> <code>lt1(20, 100)</code> / <code>rt8(20, 100)</code>에서 초기 회전 시간(100ms)은 출발 직후 기존 검은 선을 무시하는 시간입니다. 그 뒤 왼쪽(lt)/오른쪽(rt) 센서가 다음 선을 감지하면 정확히 90°에 멈춥니다.",
          mn: "<strong>90° эргэлтийн зөвлөмж:</strong> <code>lt1(20, 100)</code> / <code>rt8(20, 100)</code>-ийн эхний 100ms нь хуучин шугамыг алгасах хугацаа бөгөөд дараагийн шугаман дээр яг 90° зогсоно.",
          vi: "<strong>Mẹo xoay 90°:</strong> Thời gian đầu <code>100ms</code> trong <code>lt1/rt8(20, 100)</code> giúp bỏ qua vạch cũ, sau đó cảm biến tự dừng chuẩn 90° khi chạm vạch mới."
        }
      ]
    }
  },
  {
    id: "led_speaker",
    icon: "🌈",
    accent: "#db2777",
    bg: "#fdf2f8",
    title: {
      ko: "4. RGB LED & 스피커 제어 블록",
      mn: "4. RGB LED ба Чанга яригч удирдах блокууд",
      vi: "4. Khối điều khiển đèn RGB LED & Loa"
    },
    sub: {
      ko: "루미의 풀컬러 눈 LED(OUT1)와 내장 피에조 스피커를 다양한 색과 음계로 제어합니다.",
      mn: "Румигийн бүрэн өнгөт нүдний LED (OUT1) болон чанга яригчийг өнгө ба аялгуугаар удирдана.",
      vi: "Điều khiển đèn LED mắt full-color (OUT1) và loa tích hợp bằng màu sắc và giai điệu."
    },
    blocks: [
      {
        imgs: ["image/entry/led_rgb.png"],
        name: { ko: "RGB LED 정밀 색상 (0~255)", mn: "RGB LED нарийн өнгө (0~255)", vi: "RGB LED chỉnh màu chi tiết (0~255)" },
        ko: "R, G, B 밝기(0~255)를 조합해 원하는 색을 정밀하게 표현합니다. (루미 내장 LED = <code>OUT1</code>)",
        mn: "R, G, B (0~255) утгыг хольж хүссэн өнгөө гаргана. (Румигийн нүдний LED = <code>OUT1</code>)",
        vi: "Phối màu chính xác với độ sáng R, G, B từ 0~255. (Đèn mắt tích hợp của Rumi là <code>OUT1</code>)"
      },
      {
        imgs: ["image/entry/led_color.png"],
        name: { ko: "RGB LED 간편 색상 선택", mn: "RGB LED хялбар өнгө сонгох", vi: "RGB LED chọn màu nhanh" },
        ko: "RGB 숫자를 외우지 않고 드롭다운 메뉴에서 빨·주·노·초·파·청록·보라·흰색·끄기를 바로 선택합니다.",
        mn: "Тоо цээжлэхгүйгээр цэснээс улаан, шар, ногоон, цэнхэр, цагаан, унтраах өнгийг шууд сонгоно.",
        vi: "Chọn nhanh màu sắc (Đỏ, Cam, Vàng, Xanh lá, Xanh dương, Xanh ngọc, Tím, Trắng, Tắt) từ danh sách."
      },
      {
        imgs: ["image/entry/speaker_tone.png"],
        name: { ko: "스피커 음계·주파수 연주", mn: "Чанга яригч ноот·давтамж", vi: "Phát nốt nhạc·tần số loa" },
        ko: "옥타브·음계(도~시)와 연주 시간(초)을 지정해 멜로디와 효과음을 연주합니다.",
        mn: "Октав, ноот (До~Си) ба хугацааг сонгон аялгуу болон дууны эффект тоглоно.",
        vi: "Chọn quãng tám, nốt nhạc (Đô~Si) và thời lượng để phát giai điệu và hiệu ứng âm thanh."
      },
      {
        imgs: ["image/entry/speaker_bowwow.png"],
        name: { ko: "부저(효과음) 반복 울리기", mn: "Дохионы дуу давтан дуугаргах", vi: "Phát âm thanh báo hiệu lặp lại" },
        ko: "횟수·간격·음높이를 지정해 알림음(멍멍 효과음)과 LED 점멸을 동시에 출력합니다.",
        mn: "Давтамж, зай, тоог зааж дохионы дуу болон LED анивчилтыг зэрэг гаргана.",
        vi: "Phát âm thanh báo hiệu (tiếng sủa/bíp) kèm nháy LED theo số lần, khoảng nghỉ và cao độ tùy chọn."
      }
    ],
    example: {
      img: "image/entry/ex_led.png",
      title: {
        ko: "💡 LED & 스피커 활용 동작 예제 (첫 소리 확인 + 파란색 깜박이기)",
        mn: "💡 LED ба Чанга яригчийн жишээ (Дуу шалгах + Цэнхэр LED анивчуулах)",
        vi: "💡 Ví dụ thực hành LED & Loa (Thử nốt nhạc + Nhấp nháy LED xanh)"
      },
      steps: [
        {
          ko: "<strong>연결 확인 & 1초 점멸:</strong> 시작 시 <code>스피커 5옥타브 도 음 0.25초</code>로 시작음을 울린 뒤, <code>계속 반복하기</code> 안에서 <code>led(0, 0, 255, OUT1)</code> ➔ <code>1초 기다리기</code> ➔ <code>led(0, 0, 0, OUT1)</code> ➔ <code>1초 기다리기</code>를 조립하면 파란 눈이 1초마다 깜박입니다.",
          mn: "<strong>1 сек анивчуулах:</strong> Эхэндээ 5-р октавын До дуугаргаад <code>Үргэлж давтах</code> дотор <code>led(0,0,255,OUT1)</code> ба <code>led(0,0,0,OUT1)</code>-ийг 1 сек хүлээлттэйгээр ээлжилнэ.",
          vi: "<strong>Nháy LED 1 giây:</strong> Phát nốt Đô 0.25s khi bắt đầu, rồi lặp liên tục <code>led(0,0,255,OUT1)</code> ➔ đợi 1s ➔ <code>led(0,0,0,OUT1)</code> ➔ đợi 1s."
        },
        {
          ko: "<strong>응용 미션:</strong> 간편 색상 블록으로 빨→주→노→초→파→청록→보라→흰색을 0.3초 간격으로 바꾸거나, 도착 지점에서 도·레·미·파 4음을 순차 연주해 보세요!",
          mn: "<strong>Нэмэлт даалгавар:</strong> Хялбар өнгөний блокоор солонгын 8 өнгийг 0.3 сек зайтай сольж, До-Ре-Ми-Фа аялгуу тоглоорой!",
          vi: "<strong>Thử thách mở rộng:</strong> Đổi 8 màu cầu vồng mỗi 0.3 giây bằng khối chọn màu nhanh hoặc phát giai điệu Đô-Rê-Mi-Pha khi về đích!"
        }
      ]
    }
  },
  {
    id: "sensor_etc",
    icon: "📡",
    accent: "#7c3aed",
    bg: "#f5f3ff",
    title: {
      ko: "5. 센서 입력 & 유용한 제어 블록",
      mn: "5. Мэдрэгчийн оролт ба бусад удирдлагын блокууд",
      vi: "5. Cảm biến đầu vào & Các khối điều khiển hữu ích"
    },
    sub: {
      ko: "루미의 바닥 2개·전방 2개 적외선 센서값과 START/SELECT 버튼 상태를 실시간으로 읽어 조건문에 활용합니다.",
      mn: "Шалны 2, урд 2 мэдрэгчийн утга ба START/SELECT товчны төлөвийг бодит цагт уншиж нөхцөлд ашиглана.",
      vi: "Đọc thời gian thực 2 cảm biến đáy, 2 cảm biến trước và nút START/SELECT để dùng trong câu lệnh điều kiện."
    },
    blocks: [
      {
        imgs: ["image/entry/bmotor.png"],
        name: { ko: "센서 감지까지 모터 동작", mn: "Мэдрэгч хүртэл мотор ажиллуулах", vi: "Chạy động cơ đến khi gặp cảm biến" },
        ko: "바닥 센서가 검은색(Bmotor) 또는 흰색(BWmotor)을 감지할 때까지 설정 속도로 이동 후 멈춥니다.",
        mn: "Шалны мэдрэгч хар (Bmotor) эсвэл цагаан (BWmotor) мэдрэх хүртэл яваад зогсоно.",
        vi: "Chạy động cơ cho đến khi cảm biến đáy gặp vạch đen (Bmotor) hoặc nền trắng (BWmotor) thì dừng."
      },
      {
        imgs: ["image/entry/restart.png"],
        name: { ko: "restart (START 버튼 대기)", mn: "restart (START товч хүлээх)", vi: "restart (Chờ nhấn nút START)" },
        ko: "로봇 본체의 START 버튼을 누를 때까지 다음 블록 실행을 기다립니다. (출발선 정렬 후 시작에 유용!)",
        mn: "Роботын START товч дарах хүртэл дараагийн командыг хүлээнэ. (Эхлэхэд маш тохиромжтой!)",
        vi: "Chờ đến khi người dùng bấm nút START trên thân robot mới chạy tiếp. (Rất tiện khi đặt xe lên vạch xuất phát!)"
      },
      {
        imgs: ["image/entry/delay.png"],
        name: { ko: "delay (내부 시간 대기)", mn: "delay (Дотоод хугацаа хүлээх)", vi: "delay (Chờ thời gian nội bộ)" },
        ko: "루미 보드 내부에서 정밀하게 ms 단위로 시간을 계산해 기다립니다. (1000 = 1초)",
        mn: "Руми төхөөрөмж дотор миллисекундээр (1000 = 1 сек) нарийн тоолж хүлээнэ.",
        vi: "Tính thời gian chờ chính xác bằng mili-giây (1000 = 1 giây) ngay trên mạch điều khiển Rumi."
      },
      {
        imgs: ["image/entry/comm_period.png"],
        name: { ko: "통신 주기 변경", mn: "Холболтын давтамж өөрчлөх", vi: "Đổi chu kỳ truyền dữ liệu" },
        ko: "루미가 엔트리로 센서 데이터를 보내는 주기를 조절합니다. (PC가 느릴 때 값을 높이면 통신이 안정됩니다.)",
        mn: "Мэдрэгчийн өгөгдөл дамжуулах давтамжийг тохируулна. (Компьютер удаан үед утгыг нэмнэ.)",
        vi: "Điều chỉnh chu kỳ gửi dữ liệu cảm biến về Entry. (Tăng giá trị này nếu máy tính cấu hình yếu bị giật.)"
      },
      {
        imgs: ["image/entry/analog_in.png"],
        name: { ko: "아날로그 센서값 읽기", mn: "Аналог мэдрэгчийн утга унших", vi: "Đọc giá trị cảm biến Analog" },
        ko: "바닥 좌/우(A7·A6)와 전방 좌/우(A3·A2) 적외선 센서값을 실시간 숫자로 읽어 장애물 회피·스모 코딩에 활용합니다.",
        mn: "Шалны зүүн/баруун ба урд зүүн/баруун IR мэдрэгчийн утгыг тоогоор уншиж нөхцөлд ашиглана.",
        vi: "Đọc giá trị số thời gian thực của 2 cảm biến đáy và 2 cảm biến trước để lập trình tránh vật cản, Sumo."
      },
      {
        imgs: ["image/entry/digital_in.png"],
        name: { ko: "디지털 버튼 입력 읽기", mn: "Дижитал товчны оролт унших", vi: "Đọc tín hiệu nút bấm Digital" },
        ko: "루미 본체의 START·SELECT 버튼이 눌렸는지(참/거짓) 실시간으로 감지해 분기 동작을 만듭니다.",
        mn: "Төхөөрөмжийн START ба SELECT товч дарагдсан эсэхийг (үнэн/худал) шалгана.",
        vi: "Kiểm tra trạng thái nhấn (Đúng/Sai) của nút START và SELECT trên thân Rumi."
      }
    ],
    example: {
      img: null,
      title: {
        ko: "💡 센서 & 버튼 활용 동작 예제 (출발 대기 · 장애물 자동 브레이크)",
        mn: "💡 Мэдрэгч ба товчны жишээ (START хүлээх · Саад мэдэрч зогсох)",
        vi: "💡 Ví dụ thực hành cảm biến & nút bấm (Chờ START · Phanh tự động)"
      },
      steps: [
        {
          ko: "<strong>출발선 대기 출발:</strong> 코드 맨 앞에 <code>restart</code> 블록을 넣으면 엔트리 시작 후에도 로봇을 출발선에 맞춘 뒤 본체 <strong>START 버튼</strong>을 누르는 순간 주행이 시작됩니다.",
          mn: "<strong>START товчоор эхлүүлэх:</strong> Кодын эхэнд <code>restart</code> тавибал роботыг гараанд байрлуулаад START дарах мөчид хөдөлнө.",
          vi: "<strong>Xuất phát bằng nút START:</strong> Đặt khối <code>restart</code> ở đầu chương trình để căn chỉnh robot xong bấm nút START trên thân máy mới chạy."
        },
        {
          ko: "<strong>장애물 자동 정지:</strong> <code>계속 반복하기</code> 안에서 전방 아날로그 센서값이 기준치보다 크면 <code>wheel(0, 0)</code> + 빨간 LED + 부저 울리기, 아니면 <code>wheel(10, 10)</code>으로 자동 브레이크 로봇을 만들 수 있습니다.",
          mn: "<strong>Саад мэдэрч зогсох:</strong> <code>Үргэлж давтах</code> дотор урд мэдрэгч саад илрүүлбэл <code>wheel(0,0)</code> + улаан LED + дохио, үгүй бол урагшлахаар програмчилна.",
          vi: "<strong>Phanh tự động:</strong> Trong vòng lặp liên tục, nếu cảm biến trước vượt ngưỡng thì dừng <code>wheel(0,0)</code> + LED đỏ + kêu còi, ngược lại chạy thẳng."
        }
      ]
    }
  }
];
