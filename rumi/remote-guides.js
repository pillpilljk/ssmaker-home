// 루미(Rumi) 2.4GHz 무선 조종기 — 모드 10, 12, 13, 14 버튼별 상세 가이드 (한/몽/베)
// 최신 펌웨어(lumi261210 / ssmaker.h) 실제 동작 기준
window.RUMI_REMOTE_GUIDES = {
  11: {
    modeLabel: {
      ko: "모드 10 — 무지개 앙상블 (조종기 8건반 + 3옥타브 연주)",
      mn: "Горим 10 — Солонгын найрал хөгжим (8 даруул + 3 октав)",
      vi: "Chế độ 10 — Hòa tấu cầu vồng (8 phím đàn + 3 quãng tám)"
    },
    imageCaption: {
      ko: "📷 조종기 왼쪽(LU·LD·LL·LR) = 도·레·미·파 / 오른쪽(RU·RD·RL·RR) = 솔·라·시·높은 도 / 중앙(L1·R1) = 옥타브 변경",
      mn: "📷 Зүүн (LU·LD·LL·LR) = До·Ре·Ми·Фа / Баруун (RU·RD·RL·RR) = Соль·Ла·Си·До / Гол (L1·R1) = Октав солих",
      vi: "📷 Trái (LU·LD·LL·LR) = Đô·Rê·Mi·Pha / Phải (RU·RD·RL·RR) = Sol·La·Si·Đô cao / Giữa (L1·R1) = Đổi quãng tám"
    },
    prepNote: {
      ko: "준비: SELECT 10회(주황 깜박임 + '높은 레') ➔ START 버튼 누름 ➔ 조종기 전원을 켜고 버튼을 누르면 즉시 소리와 LED 색상이 출력됩니다. (버튼에서 손을 떼면 소리·LED 자동 꺼짐)",
      mn: "Бэлтгэл: SELECT 10 удаа (Улбар шар анивчих + 'Өндөр Ре') ➔ START дарна ➔ Удирдлагаа асаан товч дарахад дуу ба LED гарна. (Гараа авахад автоматаар унтарна)",
      vi: "Chuẩn bị: Bấm SELECT 10 lần (LED Cam nhấp nháy + 'Rê cao') ➔ Nhấn START ➔ Bật tay cầm và bấm phím để phát nhạc & màu LED. (Thả tay ra tự tắt âm & đèn)"
    },
    groups: [
      {
        title: { ko: "🎹 왼쪽 4방향 버튼 (낮은 4음계)", mn: "🎹 Зүүн 4 товч (До·Ре·Ми·Фа)", vi: "🎹 4 phím trái (Đô · Rê · Mi · Pha)" },
        color: "#2563eb",
        buttons: [
          { key: "LU", badgeColor: "#ef4444", ko: "도 (C) 연주 + 🔴 빨강 LED", mn: "До (C) эгшиглүүлэх + 🔴 Улаан LED", vi: "Nốt Đô (C) + 🔴 LED Đỏ" },
          { key: "LD", badgeColor: "#f97316", ko: "레 (D) 연주 + 🟠 주황 LED", mn: "Ре (D) эгшиглүүлэх + 🟠 Улбар шар LED", vi: "Nốt Rê (D) + 🟠 LED Cam" },
          { key: "LL", badgeColor: "#eab308", ko: "미 (E) 연주 + 🟡 노랑 LED", mn: "Ми (E) эгшиглүүлэх + 🟡 Шар LED", vi: "Nốt Mi (E) + 🟡 LED Vàng" },
          { key: "LR", badgeColor: "#22c55e", ko: "파 (F) 연주 + 🟢 초록 LED", mn: "Фа (F) эгшиглүүлэх + 🟢 Ногоон LED", vi: "Nốt Pha (F) + 🟢 LED Xanh lá" }
        ]
      },
      {
        title: { ko: "🎹 오른쪽 4방향 버튼 (높은 4음계)", mn: "🎹 Баруун 4 товч (Соль·Ла·Си·Өндөр До)", vi: "🎹 4 phím phải (Sol · La · Si · Đô cao)" },
        color: "#7c3aed",
        buttons: [
          { key: "RU", badgeColor: "#3b82f6", ko: "솔 (G) 연주 + 🔵 파랑 LED", mn: "Соль (G) эгшиглүүлэх + 🔵 Цэнхэр LED", vi: "Nốt Sol (G) + 🔵 LED Xanh dương" },
          { key: "RD", badgeColor: "#06b6d4", ko: "라 (A) 연주 + 🔷 청록 LED", mn: "Ла (A) эгшиглүүлэх + 🔷 Цайвар цэнхэр LED", vi: "Nốt La (A) + 🔷 LED Xanh ngọc" },
          { key: "RL", badgeColor: "#a855f7", ko: "시 (B) 연주 + 🟣 보라 LED", mn: "Си (B) эгшиглүүлэх + 🟣 Нил ягаан LED", vi: "Nốt Si (B) + 🟣 LED Tím" },
          { key: "RR", badgeColor: "#475569", ko: "높은 도 (C+) 연주 + ⚪ 흰색 LED", mn: "Өндөр До (C+) эгшиглүүлэх + ⚪ Цагаан LED", vi: "Nốt Đô cao (C+) + ⚪ LED Trắng" }
        ]
      },
      {
        title: { ko: "🎚️ 중앙 기능 버튼 (3옥타브 음역 변경)", mn: "🎚️ Голын товчлуур (3 октав шилжүүлэх)", vi: "🎚️ Phím chức năng giữa (Chuyển 3 quãng tám)" },
        color: "#ea580c",
        buttons: [
          { key: "DEFAULT", badgeColor: "#64748b", ko: "L1/R1을 누르지 않으면 기본 5옥타브 (524~1046Hz)로 연주", mn: "L1/R1 дарахгүй бол үндсэн 5-р октав (524~1046Hz)", vi: "Không giữ L1/R1: Chơi mặc định ở quãng 5 (524~1046Hz)" },
          { key: "L1 + KEY", badgeColor: "#0284c7", ko: "L1을 누른 채 음계 버튼을 누르면 한 옥타브 아래 4옥타브 (262~523Hz, 낮은 음)", mn: "L1 дарсан чигээр тогловол 1 октав доош 4-р октав (262~523Hz)", vi: "Giữ L1 + phím nốt: Hạ 1 quãng xuống quãng 4 (262~523Hz, âm trầm)" },
          { key: "R1 + KEY", badgeColor: "#dc2626", ko: "R1을 누른 채 음계 버튼을 누르면 한 옥타브 위 6옥타브 (1048~2092Hz, 높은 음)", mn: "R1 дарсан чигээр тогловол 1 октав дээш 6-р октав (1048~2092Hz)", vi: "Giữ R1 + phím nốt: Nâng 1 quãng lên quãng 6 (1048~2092Hz, âm cao)" }
        ]
      }
    ]
  },

  13: {
    modeLabel: {
      ko: "모드 12 — 뒤집힌 세상! 꼬리잡기 (역매핑 주행 & 목숨 3개)",
      mn: "Горим 12 — Урвуу ертөнц! Сүүл барих (Эсрэг жолоодлого ба 3 амь)",
      vi: "Chế độ 12 — Thế giới đảo ngược! Bắt đuôi (Lái ngược & 3 mạng sống)"
    },
    imageCaption: {
      ko: "📷 주의! 앞뒤가 바뀐 청개구리 조종: LD(아래)=전진, LU(위)=후진 / 전방 센서가 뒤쪽 '꼬리' 역할!",
      mn: "📷 Анхаар! Урвуу удирдлага: LD(доош)=Урагшлах, LU(дээш)=Ухрах / Урд мэдрэгч нь ар талын 'сүүл' болно!",
      vi: "📷 Chú ý! Điều khiển đảo ngược: LD(xuống)=Tiến, LU(lên)=Lùi / Cảm biến trước biến thành 'chiếc đuôi' phía sau!"
    },
    prepNote: {
      ko: "준비: SELECT 12회(초록 깜박임 + '높은 파') ➔ START 버튼 누름 ➔ 파랑 LED(목숨 3개)로 시작! 꼬리에 닿을 때마다 6회 진동+3초 무적 대기 후 파랑(3)→노랑(2)→빨강(1)→게임오버(0, 조종 정지).",
      mn: "Бэлтгэл: SELECT 12 удаа (Ногоон анивчих + 'Өндөр Фа') ➔ START ➔ Цэнхэр LED (3 амь)-ээр эхэлнэ! Сүүл баригдах бүрд чичирч 3 сек хамгаалалттайгаар Цэнхэр(3)→Шар(2)→Улаан(1)→Зогсох(0).",
      vi: "Chuẩn bị: Bấm SELECT 12 lần (LED Xanh lá nhấp nháy + 'Pha cao') ➔ START ➔ Bắt đầu với LED Xanh dương (3 mạng)! Bị chạm đuôi sẽ rung + nghỉ 3 giây: Xanh dương(3)→Vàng(2)→Đỏ(1)→Dừng(0)."
    },
    groups: [
      {
        title: { ko: "🐸 왼쪽 4방향 버튼 (청개구리 역매핑 주행)", mn: "🐸 Зүүн 4 товч (Урвуу чиглэлийн жолоодлого)", vi: "🐸 4 phím trái (Lái đảo ngược chú ếch)" },
        color: "#16a34a",
        buttons: [
          { key: "LD", badgeColor: "#16a34a", ko: "앞으로 전진! (아래 버튼을 눌러야 앞으로 갑니다)", mn: "Урагш явах! (Доош товч дарахад урагшилна)", vi: "Tiến về phía trước! (Bấm nút Xuống để xe tiến)" },
          { key: "LU", badgeColor: "#dc2626", ko: "뒤로 후진! (위 버튼을 눌러야 뒤로 갑니다)", mn: "Хойш ухрах! (Дээш товч дарахад ухарна)", vi: "Lùi về phía sau! (Bấm nút Lên để xe lùi)" },
          { key: "LL", badgeColor: "#2563eb", ko: "제자리 좌회전 (왼쪽 바퀴 후진 + 오른쪽 바퀴 전진)", mn: "Байрандаа зүүн эргэх", vi: "Xoay trái tại chỗ" },
          { key: "LR", badgeColor: "#ea580c", ko: "제자리 우회전 (왼쪽 바퀴 전진 + 오른쪽 바퀴 후진)", mn: "Байрандаа баруун эргэх", vi: "Xoay phải tại chỗ" }
        ]
      },
      {
        title: { ko: "🔄 오른쪽 버튼 & 동시 조합 (부드러운 커브·피벗 회전)", mn: "🔄 Баруун товч ба хослол (Зөөлөн эргэлт)", vi: "🔄 Phím phải & Tổ hợp (Cua mượt một bánh)" },
        color: "#7c3aed",
        buttons: [
          { key: "RL / RR", badgeColor: "#7c3aed", ko: "단독 누름 시 한쪽 바퀴만 후진하며 부드럽게 피벗 회전 (RL: 왼쪽 바퀴 후진 / RR: 오른쪽 바퀴 후진)", mn: "Дангаар дарвал нэг дугуйгаар ухарч эргэнэ (RL: зүүн дугуй / RR: баруун дугуй)", vi: "Bấm riêng lẻ để quay lùi một bánh mượt mà (RL: bánh trái lùi / RR: bánh phải lùi)" },
          { key: "LD + RL / RR", badgeColor: "#0d9488", ko: "전진하면서 한쪽 바퀴만 구동해 부드럽게 커브 주행 (LD+RL: 우커브 / LD+RR: 좌커브)", mn: "Урагшлах зуураа зөөлөн эргэх (LD+RL: баруун / LD+RR: зүүн)", vi: "Vừa tiến vừa cua vòng mượt (LD+RL: cua phải / LD+RR: cua trái)" },
          { key: "LU + RL / RR", badgeColor: "#b45309", ko: "후진하면서 부드럽게 커브 회피 (LU+RL: 후진 우커브 / LU+RR: 후진 좌커브)", mn: "Ухрах зуураа зөөлөн эргэх (LU+RL: баруун / LU+RR: зүүн)", vi: "Vừa lùi vừa cua né mượt (LU+RL: lùi cua phải / LU+RR: lùi cua trái)" },
          { key: "RU·RD·L1·R1", badgeColor: "#94a3b8", ko: "모드 12에서는 미사용 (게임 종료 시 본체 SELECT 버튼으로 대기 복귀)", mn: "Горим 12-т ашиглахгүй (Дуусгахдаа төхөөрөмжийн SELECT дарна)", vi: "Không dùng ở Chế độ 12 (Thoát chế độ bằng nút SELECT trên thân Rumi)" }
        ]
      }
    ]
  },

  14: {
    modeLabel: {
      ko: "모드 13 — 시간 기반 스텝 경로 코딩 (최대 99단계 저장)",
      mn: "Горим 13 — Хугацаат алхамт замын кодчлол (99 хүртэл алхам)",
      vi: "Chế độ 13 — Lập trình bước theo thời gian (Lưu tối đa 99 bước)"
    },
    imageCaption: {
      ko: "📷 왼쪽(LU·LD·LL·LR) = 경로 명령 저장 / 오른쪽 위(RU) = 일괄 실행 / RL+RR 동시 = 기억 초기화",
      mn: "📷 Зүүн (LU·LD·LL·LR) = Команд хадгалах / Баруун дээд (RU) = Ажиллуулах / RL+RR зэрэг = Цэвэрлэх",
      vi: "📷 Trái (LU·LD·LL·LR) = Lưu lệnh bước / Phải trên (RU) = Chạy toàn bộ / RL+RR cùng lúc = Xóa bộ nhớ"
    },
    prepNote: {
      ko: "준비: SELECT 13회(파랑 깜박임 + '높은 솔') ➔ START 버튼 누름 ➔ 바닥 선 없이 모터 구동 시간으로 이동합니다. (스텝 간 0.2초 휴지, 99단계 초과 시 낮은 '도' 경고음)",
      mn: "Бэлтгэл: SELECT 13 удаа (Цэнхэр анивчих + 'Өндөр Соль') ➔ START ➔ Шалны шугамгүйгээр моторын хугацаагаар явна. (Алхам хооронд 0.2 сек завсар, 99-өөс хэтэрвэл дохио дуугарна)",
      vi: "Chuẩn bị: Bấm SELECT 13 lần (LED Xanh dương nhấp nháy + 'Sol cao') ➔ START ➔ Chạy bằng thời gian động cơ không cần vạch đen. (Nghỉ 0.2s giữa các bước, quá 99 bước kêu cảnh báo)"
    },
    groups: [
      {
        title: { ko: "💾 왼쪽 4방향 버튼 (메모리에 명령 1단계씩 저장 — 누를 때는 이동 안 함!)", mn: "💾 Зүүн 4 товч (Санах ойд алхам бүрээр хадгалах)", vi: "💾 4 phím trái (Lưu từng bước vào bộ nhớ — chưa chạy ngay!)" },
        color: "#2563eb",
        buttons: [
          { key: "LU", badgeColor: "#2563eb", ko: "직진 1스텝 저장 (실행 시 0.4초 전진 · 🔵 파랑 LED · 저장음 '높은 솔')", mn: "Урагш 1 алхам хадгалах (0.4 сек · 🔵 Цэнхэр LED · 'Соль' дуу)", vi: "Lưu 1 bước tiến thẳng (Chạy 0.4 giây · 🔵 LED Xanh dương · Âm 'Sol cao')" },
          { key: "LD", badgeColor: "#dc2626", ko: "후진 1스텝 저장 (실행 시 0.2초 후진 · 🔴 빨강 LED · 저장음 '높은 파')", mn: "Ухрах 1 алхам хадгалах (0.2 сек · 🔴 Улаан LED · 'Фа' дуу)", vi: "Lưu 1 bước lùi (Chạy 0.2 giây · 🔴 LED Đỏ · Âm 'Pha cao')" },
          { key: "LL", badgeColor: "#16a34a", ko: "좌회전 1스텝 저장 (실행 시 0.2초 좌회전 · 🟢 초록 LED · 저장음 '높은 미')", mn: "Зүүн эргэлт хадгалах (0.2 сек · 🟢 Ногоон LED · 'Ми' дуу)", vi: "Lưu 1 bước rẽ trái (Chạy 0.2 giây · 🟢 LED Xanh lá · Âm 'Mi cao')" },
          { key: "LR", badgeColor: "#eab308", ko: "우회전 1스텝 저장 (실행 시 0.2초 우회전 · 🟡 노랑 LED · 저장음 '높은 도')", mn: "Баруун эргэлт хадгалах (0.2 сек · 🟡 Шар LED · 'До' дуу)", vi: "Lưu 1 bước rẽ phải (Chạy 0.2 giây · 🟡 LED Vàng · Âm 'Đô cao')" }
        ]
      },
      {
        title: { ko: "▶️ 오른쪽 버튼 (저장된 경로 실행 & 초기화)", mn: "▶️ Баруун товч (Гүйцэтгэх ба Цэвэрлэх)", vi: "▶️ Phím phải (Chạy lộ trình & Xóa bộ nhớ)" },
        color: "#7c3aed",
        buttons: [
          { key: "RU", badgeColor: "#16a34a", ko: "저장된 전체 경로 일괄 실행! (효과음 2회 후 순서대로 주행, 완료 시 메모리 자동 초기화)", mn: "Хадгалсан бүх замыг дараалан ажиллуулах! (Дуусмагц санах ой автоматаар цэвэрлэгдэнэ)", vi: "Chạy toàn bộ lộ trình đã lưu! (Kêu 2 tiếng rồi chạy tuần tự, xong tự xóa bộ nhớ)" },
          { key: "RL + RR", badgeColor: "#dc2626", ko: "동시 누름: 저장된 명령 모두 지우기(초기화) — 효과음 3회 출력 후 백지화", mn: "Зэрэг дарах: Хадгалсан бүх командыг арилгах (3 удаа дохио дуугарна)", vi: "Nhấn đồng thời: Xóa sạch toàn bộ lệnh đã lưu (Kêu 3 tiếng xác nhận)" },
          { key: "RD·L1·R1", badgeColor: "#94a3b8", ko: "모드 13에서는 미사용 (실행 중 긴급 정지는 본체 SELECT 버튼)", mn: "Горим 13-т ашиглахгүй (Яаралтай зогсоох бол төхөөрөмжийн SELECT дарна)", vi: "Không dùng ở Chế độ 13 (Dừng khẩn cấp bằng nút SELECT trên thân Rumi)" }
        ]
      }
    ]
  },

  15: {
    modeLabel: {
      ko: "모드 14 — 교차로 라인 메모리 경로 코딩 (최대 99단계 + L1 실시간 테스트)",
      mn: "Горим 14 — Уулзварын санах ойт замын кодчлол (99 алхам + L1 туршилт)",
      vi: "Chế độ 14 — Lập trình bộ nhớ lưới ngã tư (99 bước + L1 thử trực tiếp)"
    },
    imageCaption: {
      ko: "📷 왼쪽(LU·LD·LL·LR) = 교차로 경로 저장 / RU = 일괄 주행 / RL+RR = 초기화 / L1+방향키 = 실시간 1칸 테스트 / R1+RD = 수동 오토센싱",
      mn: "📷 Зүүн = Зам хадгалах / RU = Явуулах / RL+RR = Цэвэрлэх / L1+Чиглэл = Шууд 1 алхам турших / R1+RD = Дахин скан",
      vi: "📷 Trái = Lưu lộ trình / RU = Chạy toàn bộ / RL+RR = Xóa nhớ / L1+Hướng = Thử 1 ô trực tiếp / R1+RD = Quét lại sàn"
    },
    prepNote: {
      ko: "준비: 교차로 출발선에서 SELECT 14회(청록 깜박임 + '높은 라') ➔ START ➔ 자동 도리도리 오토센싱 완료 후 🟢 초록 LED가 켜지면 입력 준비 완료!",
      mn: "Бэлтгэл: Эхлэх уулзварт SELECT 14 удаа (Цайвар цэнхэр анивчих + 'Өндөр Ла') ➔ START ➔ Авто скан дуусаж 🟢 Ногоон LED асмагц бэлэн болно!",
      vi: "Chuẩn bị: Tại vạch xuất phát bấm SELECT 14 lần (LED Xanh ngọc nhấp nháy + 'La cao') ➔ START ➔ Tự quét sàn xong sáng 🟢 LED Xanh lá là sẵn sàng nhập lệnh!"
    },
    groups: [
      {
        title: { ko: "💾 왼쪽 4방향 버튼 (교차로 경로 메모리 저장 — 최대 99단계)", mn: "💾 Зүүн 4 товч (Уулзварын зам хадгалах — 99 хүртэл)", vi: "💾 4 phím trái (Lưu lộ trình ngã tư — tối đa 99 bước)" },
        color: "#2563eb",
        buttons: [
          { key: "LU", badgeColor: "#2563eb", ko: "교차로 1칸 직진 저장 (다음 십자 교차로까지 라인트레이싱 후 정지 · 저장음 '높은 솔')", mn: "1 уулзвар чигээрээ явах хадгалах (Дараагийн уулзвар хүртэл яваад зогсоно)", vi: "Lưu đi thẳng 1 ô ngã tư (Bám vạch đến ngã tư kế tiếp rồi dừng · Âm 'Sol cao')" },
          { key: "LD", badgeColor: "#dc2626", ko: "후진 저장 (0.5초 후진 · 저장음 '높은 파')", mn: "Ухрах хадгалах (0.5 сек ухарна)", vi: "Lưu lệnh lùi (Lùi 0.5 giây · Âm 'Pha cao')" },
          { key: "LL", badgeColor: "#16a34a", ko: "교차로 90° 좌회전 저장 (검은 선 감지 시 자동 정지 · 저장음 '높은 미')", mn: "Уулзварт 90° зүүн эргэх хадгалах (Хар шугам дээр автоматаар зогсоно)", vi: "Lưu rẽ trái 90° tại ngã tư (Tự dừng đúng vạch đen · Âm 'Mi cao')" },
          { key: "LR", badgeColor: "#eab308", ko: "교차로 90° 우회전 저장 (검은 선 감지 시 자동 정지 · 저장음 '높은 도')", mn: "Уулзварт 90° баруун эргэх хадгалах (Хар шугам дээр автоматаар зогсоно)", vi: "Lưu rẽ phải 90° tại ngã tư (Tự dừng đúng vạch đen · Âm 'Đô cao')" }
        ]
      },
      {
        title: { ko: "▶️ 오른쪽 버튼 (실행 및 초기화)", mn: "▶️ Баруун товч (Явуулах ба Цэвэрлэх)", vi: "▶️ Phím phải (Chạy & Xóa bộ nhớ)" },
        color: "#7c3aed",
        buttons: [
          { key: "RU", badgeColor: "#16a34a", ko: "저장된 전체 교차로 경로 일괄 자율주행 실행! (완료 후 메모리 자동 초기화)", mn: "Хадгалсан бүх замыг автоматаар явуулах! (Дуусаад автоматаар цэвэрлэгдэнэ)", vi: "Chạy tự hành toàn bộ lộ trình đã lưu! (Xong tự động xóa bộ nhớ)" },
          { key: "RL + RR", badgeColor: "#dc2626", ko: "동시 누름: 저장된 경로 메모리 모두 지우기(초기화) — 효과음 3회", mn: "Зэрэг дарах: Хадгалсан бүх замыг цэвэрлэх (3 удаа дохио дуугарна)", vi: "Nhấn đồng thời: Xóa sạch toàn bộ bộ nhớ lộ trình (Kêu 3 tiếng)" }
        ]
      },
      {
        title: { ko: "🛠️ 중앙 기능 조합 버튼 (실시간 테스트 & 수동 오토센싱)", mn: "🛠️ Хослол товчлуур (Шууд турших & Дахин скан)", vi: "🛠️ Tổ hợp phím chức năng (Thử trực tiếp & Quét lại sàn)" },
        color: "#0d9488",
        buttons: [
          { key: "L1 + LU/LD/LL/LR", badgeColor: "#0284c7", ko: "L1을 누른 채 왼쪽 방향키 누름: 메모리에 저장하지 않고 즉시 1칸 직진·후진·90° 좌/우회전 실시간 테스트!", mn: "L1 дарсан чигээр чиглэл дарах: Хадгалахгүйгээр шууд 1 алхам туршиж хөдөлгөнө!", vi: "Giữ L1 + phím hướng trái: Chạy thử trực tiếp 1 ô tiến/lùi/rẽ 90° ngay lập tức (không lưu bộ nhớ)!" },
          { key: "R1 + RD", badgeColor: "#ea580c", ko: "동시 누름: 바닥 감도 수동 오토센싱 재실행 (조명이나 맵이 바뀌었을 때 즉시 재보정)", mn: "Зэрэг дарах: Шалны Auto-Sensing дахин хийх (Гэрэл, зураг солигдсон үед)", vi: "Nhấn đồng thời: Chạy lại Auto-Sensing thủ công khi đổi ánh sáng hoặc mặt bản đồ" }
        ]
      }
    ]
  }
};
