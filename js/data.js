/* 기관 기본 정보 — 실제 자료를 받으면 이 파일만 고치면 됩니다. */
window.SITE = {
  name: "우리요양원",
  nameEn: "WOORI CARE",
  slogan: "부모님의 하루를, 우리 가족처럼",
  tel: "031-000-0000",
  fax: "031-000-0001",
  address: "주소는 기존 홈페이지 자료를 받아 채워 넣습니다",
  hours: "상담 09:00 ~ 18:00 (연중무휴 면회 예약제)",
  capacity: "정원 00명",
  rep: "대표 000"
};


/* 시안용 사진: Rita(나노바나나 프로)로 만든 AI 예시 이미지. 실제 기관 사진으로 바꿀 때 이 주소만 교체하세요. */
window.IMG = (function () {
  const B = "https://static.gamsgocdn.com/crontab_prod/1764555/1/1032/1118/";
  const w = (path, width) => B + path + "?x-oss-process=image/resize,w_" + width + "/quality,q_82/format,webp";
  return {
    hero: w("9vjvfy3jg7xcgenf-0/4MQHvqgYkUG3Zp2t.png", 1920),
    activity: w("5ap96bcx85pxu6dz-0/dWrqKBdTVQavtDex.png", 1200),
    meal: w("9btxeqdckmgoewgm-0/oY4fsy0BrJGVK1tg.png", 1200),
    nurse: w("f1vjzjmcack3ru4q-0/uz8D1NVafQB5Nd6T.png", 1200),
    family: w("2k5mcnzedppktfvc-0/QxwbKH758nhM9jrD.png", 1600),
    lounge: w("yc0xbnywuhx4mqw9-0/foo9cQYEaX3KC4Sk.png", 1000)
  };
})();

/* 데모용 기본 데이터: 관리자 화면에서 입력한 내용(localStorage)이 있으면 그것이 우선합니다. */
(function () {
  const pick = (arr, i) => arr[i % arr.length];
  const rice = ["흰쌀밥", "현미밥", "잡곡밥", "보리밥", "흑미밥"];
  const soupB = ["소고기무국", "미역국", "북엇국", "된장국", "콩나물국", "계란국", "시금치된장국"];
  const soupL = ["돼지고기김치찌개", "닭개장", "순두부찌개", "우거지된장국", "어묵탕", "육개장", "동태찌개", "버섯들깨탕"];
  const mainL = ["불고기", "고등어조림", "닭볶음탕", "제육볶음", "갈치구이", "돈육장조림", "두부조림", "가자미구이", "오징어볶음", "찜닭"];
  const side = ["시금치나물", "애호박볶음", "도라지무침", "콩나물무침", "숙주나물", "가지나물", "무생채", "연근조림", "멸치볶음", "브로콜리숙회"];
  const mainD = ["계란찜", "동그랑땡", "두부구이", "임연수구이", "잡채", "닭가슴살냉채", "소불고기", "생선까스"];
  const snack = ["요구르트·바나나", "단호박죽", "고구마·우유", "떡·식혜", "카스텔라·두유", "과일화채", "팥죽", "찐감자·우유"];

  const meals = {};
  const programs = {};
  const today = new Date();
  const y = today.getFullYear(), m = today.getMonth();
  const pad = n => String(n).padStart(2, "0");
  const key = (yy, mm, dd) => `${yy}-${pad(mm + 1)}-${pad(dd)}`;

  const weekly = {
    1: [["10:00", "건강체조", "health"], ["14:00", "미술활동", "cognitive"]],
    2: [["10:00", "인지향상 프로그램", "cognitive"], ["14:00", "노래교실", "leisure"]],
    3: [["10:00", "작업치료", "health"], ["14:00", "원예활동", "leisure"]],
    4: [["10:00", "회상요법", "cognitive"], ["14:00", "웃음치료", "leisure"]],
    5: [["10:00", "건강체조", "health"], ["14:00", "영화감상", "leisure"]],
    6: [["10:30", "가족 면회의 날", "family"]],
    0: [["10:30", "종교활동", "leisure"]]
  };

  for (let off = -1; off <= 1; off++) {
    const d0 = new Date(y, m + off, 1);
    const yy = d0.getFullYear(), mm = d0.getMonth();
    const last = new Date(yy, mm + 1, 0).getDate();
    for (let d = 1; d <= last; d++) {
      const i = d + mm * 7;
      const k = key(yy, mm, d);
      meals[k] = {
        breakfast: [pick(rice, i), pick(soupB, i), pick(mainD, i + 2), pick(side, i), "배추김치"],
        lunch: [pick(rice, i + 1), pick(soupL, i), pick(mainL, i), pick(side, i + 3), "깍두기"],
        dinner: [pick(rice, i + 2), pick(soupB, i + 3), pick(mainD, i), pick(side, i + 6), "열무김치"],
        snack: [pick(snack, i)]
      };
      const dow = new Date(yy, mm, d).getDay();
      programs[k] = (weekly[dow] || []).map(([time, title, type]) => ({ time, title, type }));
    }
    // 월별 특별 행사
    programs[key(yy, mm, 15)] = (programs[key(yy, mm, 15)] || []).concat({ time: "11:00", title: "이달의 생신잔치", type: "event" });
    programs[key(yy, mm, 25)] = (programs[key(yy, mm, 25)] || []).concat({ time: "15:00", title: "촉탁의 정기 진료", type: "health" });
    [15, 25].forEach(d => programs[key(yy, mm, d)].sort((a, b) => a.time.localeCompare(b.time)));
  }

  window.DEMO_DATA = { meals, programs };
})();

window.PROGRAM_TYPES = {
  health: { label: "건강·재활", color: "#2f8f6b" },
  cognitive: { label: "인지", color: "#3d6fb6" },
  leisure: { label: "여가·정서", color: "#d07a2d" },
  family: { label: "가족", color: "#b4537a" },
  event: { label: "행사", color: "#c23b3b" }
};

/* 저장소: 실제 사이트에서는 워드프레스/DB로 대체되는 부분 */
window.Store = {
  KEY: "wooriyoyang_demo_v1",
  load() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.KEY) || "null");
      if (saved && saved.meals && saved.programs) return saved;
    } catch (e) {}
    return JSON.parse(JSON.stringify(window.DEMO_DATA));
  },
  save(data) { localStorage.setItem(this.KEY, JSON.stringify(data)); },
  reset() { localStorage.removeItem(this.KEY); }
};
