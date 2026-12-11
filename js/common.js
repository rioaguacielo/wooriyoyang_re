/* 공통 헤더·푸터 + 달력 렌더러 */
(function () {
  const S = window.SITE;
  const page = document.body.dataset.page || "home";
  const nav = [
    ["about", "인사말", "index.html#about"],
    ["service", "돌봄 안내", "index.html#service"],
    ["meal", "식단표", "meal.html"],
    ["program", "프로그램 일정", "program.html"],
    ["guide", "입소 안내", "index.html#guide"],
    ["contact", "상담·오시는 길", "index.html#contact"]
  ];

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <div class="mock-bar">리뉴얼 시안입니다. 사진은 AI로 만든 예시이며 공식 홈페이지가 아닙니다.</div>
      <div class="hd container">
        <a class="logo" href="index.html"><span class="logo-mark" aria-hidden="true"></span><span><b>${S.name}</b><small>노인장기요양기관</small></span></a>
        <nav class="gnb" id="gnb">${nav.map(([k, t, h]) => `<a href="${h}" class="${k === page ? "on" : ""}">${t}</a>`).join("")}</nav>
        <a class="hd-tel" href="tel:${S.tel}">${S.tel}</a>
        <button class="menu-btn" aria-label="메뉴" onclick="document.body.classList.toggle('nav-open')"><span></span><span></span><span></span></button>
      </div>`;
  }
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="container ft">
        <div><b>${S.name}</b><p>${S.address}</p><p>TEL ${S.tel} · FAX ${S.fax} · ${S.rep}</p></div>
        <div class="ft-links"><a href="admin.html">관리자</a><span>© ${new Date().getFullYear()} ${S.name}</span></div>
      </div>`;
  }
  document.querySelectorAll(".gnb a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("nav-open")));
})();

window.Cal = {
  pad: n => String(n).padStart(2, "0"),
  key(d) { return `${d.getFullYear()}-${this.pad(d.getMonth() + 1)}-${this.pad(d.getDate())}`; },
  DOW: ["일", "월", "화", "수", "목", "금", "토"],

  /* 월간 달력: renderCell(dateKey) → html, onPick(dateKey) */
  month(el, year, month, renderCell, onPick) {
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0).getDate();
    const todayKey = this.key(new Date());
    let html = `<div class="cal-grid">${this.DOW.map((d, i) => `<div class="cal-dow ${i === 0 ? "sun" : i === 6 ? "sat" : ""}">${d}</div>`).join("")}`;
    for (let i = 0; i < first.getDay(); i++) html += `<div class="cal-cell empty"></div>`;
    for (let d = 1; d <= last; d++) {
      const dt = new Date(year, month, d);
      const k = this.key(dt);
      const dow = dt.getDay();
      html += `<button type="button" class="cal-cell ${dow === 0 ? "sun" : dow === 6 ? "sat" : ""} ${k === todayKey ? "today" : ""}" data-key="${k}">
        <span class="cal-num">${d}<i class="cal-dowm">${this.DOW[dow]}요일</i></span>${renderCell(k) || ""}</button>`;
    }
    const tail = (7 - ((first.getDay() + last) % 7)) % 7;
    for (let i = 0; i < tail; i++) html += `<div class="cal-cell empty"></div>`;
    html += `</div>`;
    el.innerHTML = html;
    if (onPick) el.querySelectorAll(".cal-cell[data-key]").forEach(c => c.addEventListener("click", () => onPick(c.dataset.key)));
  },

  label(k) {
    const [y, m, d] = k.split("-").map(Number);
    const dow = new Date(y, m - 1, d).getDay();
    return `${m}월 ${d}일 (${this.DOW[dow]})`;
  },

  /* 이전/다음 달 이동 컨트롤 */
  nav(el, state, onChange) {
    el.innerHTML = `<button type="button" class="cal-arrow" data-d="-1" aria-label="이전 달">‹</button>
      <h3>${state.y}년 ${state.m + 1}월</h3>
      <button type="button" class="cal-arrow" data-d="1" aria-label="다음 달">›</button>
      <button type="button" class="cal-today">이번 달</button>`;
    el.querySelectorAll(".cal-arrow").forEach(b => b.addEventListener("click", () => {
      const d = new Date(state.y, state.m + Number(b.dataset.d), 1);
      state.y = d.getFullYear(); state.m = d.getMonth(); onChange();
    }));
    el.querySelector(".cal-today").addEventListener("click", () => {
      const d = new Date(); state.y = d.getFullYear(); state.m = d.getMonth(); onChange();
    });
  }
};

window.MEAL_LABEL = { breakfast: "아침", lunch: "점심", dinner: "저녁", snack: "간식" };
