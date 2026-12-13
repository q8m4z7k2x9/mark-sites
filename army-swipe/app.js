(() => {
  const TOPICS = window.TOPICS;
  const LESSONS = window.LESSONS;
  const byId = Object.fromEntries(LESSONS.map(l => [l.id, l]));
  const DAILY = 5;

  // ---------- Backend (saved progress) ----------
  const localHostnames = new Set(["localhost", "127.0.0.1", "[::1]"]);
  const rawApi = window.__API_BASE__ || "";
  const unresolved = rawApi.startsWith("__PORT_");
  const API = unresolved ? (localHostnames.has(location.hostname) ? "http://localhost:8000" : null) : rawApi;

  // ---------- State ----------
  const state = {
    learned: new Set(),
    saved: new Set(),
    answered: {},
    days: new Set(),
    today: null,       // { date, ids }
    seenIntro: false
  };
  const ui = { mode: "today", topic: "all", order: [], online: false, loaded: false };

  const $ = s => document.querySelector(s);
  const feed = $("#feed"), chips = $("#chips"), topbar = $(".topbar");

  const icons = {
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    save: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    saved: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    up: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  // ---------- Dates & streak ----------
  function dayStr(d = new Date()) {
    const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), dd = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${dd}`;
  }
  function streak() {
    const d = new Date();
    if (!state.days.has(dayStr(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (state.days.has(dayStr(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  // ---------- Helpers ----------
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  function mixedOrder(pool) {
    const groups = Object.keys(TOPICS).map(t => shuffle(pool.filter(l => l.topic === t)));
    const out = [];
    for (let round = 0, added = true; added; round++) {
      added = false;
      for (const g of shuffle(groups)) if (g[round]) { out.push(g[round]); added = true; }
    }
    return out.map(l => l.id);
  }

  // Pick today's 5: one per topic plus one extra, preferring unlearned lessons
  function pickToday() {
    const fresh = LESSONS.filter(l => !state.learned.has(l.id));
    const pool = fresh.length >= DAILY ? fresh : LESSONS;
    const picks = [];
    for (const t of shuffle(Object.keys(TOPICS))) {
      const c = shuffle(pool.filter(l => l.topic === t && !picks.includes(l.id)))[0];
      if (c) picks.push(c.id);
    }
    const rest = shuffle(pool.filter(l => !picks.includes(l.id)));
    while (picks.length < DAILY && rest.length) picks.push(rest.shift().id);
    return { date: dayStr(), ids: shuffle(picks).slice(0, DAILY) };
  }
  function ensureToday() {
    if (!state.today || state.today.date !== dayStr() || !state.today.ids.every(id => byId[id])) {
      state.today = pickToday();
      scheduleSave();
    }
  }
  function todayDone() { return state.today ? state.today.ids.filter(id => state.learned.has(id)).length : 0; }

  function buildOrder() {
    if (ui.mode === "today") { ensureToday(); ui.order = state.today.ids.slice(); return; }
    ui.order = ui.topic === "all"
      ? mixedOrder(LESSONS)
      : shuffle(LESSONS.filter(l => l.topic === ui.topic)).map(l => l.id);
  }

  // ---------- Rendering ----------
  function renderTabs() {
    const done = todayDone();
    $("#tabToday").setAttribute("aria-pressed", ui.mode === "today");
    $("#tabExplore").setAttribute("aria-pressed", ui.mode === "explore");
    $("#todayCount").textContent = `${done}/${DAILY}`;
    chips.hidden = ui.mode !== "explore";
  }

  function renderChips() {
    const items = [["all", "All", null], ...Object.entries(TOPICS).map(([k, v]) => [k, v.label, v.hue])];
    chips.innerHTML = items.map(([k, label, hue]) =>
      `<button class="chip" data-topic="${k}" aria-pressed="${ui.topic === k}" ${hue ? `style="--hue:${hue}"` : ""}>
        ${hue ? '<span class="dot"></span>' : ""}${label}</button>`).join("");
  }

  function quizHTML(l) {
    const q = l.quiz; if (!q) return "";
    const chosen = state.answered[l.id];
    const done = chosen !== undefined;
    const opts = q.options.map((o, i) => {
      let cls = "opt";
      if (done && i === q.answer) cls += " correct";
      else if (done && i === chosen) cls += " wrong";
      return `<button class="${cls}" data-quiz="${l.id}" data-i="${i}" ${done ? "disabled" : ""}>${esc(o)}</button>`;
    }).join("");
    const result = done
      ? `<p class="quiz-explain">${chosen === q.answer ? "Correct. " : "Not quite. "}${esc(q.explain)}</p>` : "";
    return `<div class="quiz"><span class="label">Quick check</span><h2 class="quiz-q">${esc(q.q)}</h2>${opts}${result}</div>`;
  }

  function cardHTML(l, idx, total) {
    const t = TOPICS[l.topic];
    const saved = state.saved.has(l.id), learned = state.learned.has(l.id);
    return `<section class="slide" data-id="${l.id}">
      <article class="card" style="--hue:${t.hue}">
        <div class="card-body">
          <div class="card-meta"><span class="tag">${t.label}</span><span class="count">${idx + 1} / ${total}</span></div>
          <h2>${esc(l.title)}</h2>
          <p class="idea">${esc(l.idea)}</p>
          <div class="block"><span class="label">Example</span><p class="example">${esc(l.example)}</p></div>
          ${l.try ? `<p class="try"><b>Try this:</b> ${esc(l.try)}</p>` : ""}
        </div>
        <div class="actions">
          <button class="act got" data-learn="${l.id}" aria-pressed="${learned}">${icons.check}${learned ? "Learned" : "Got it"}</button>
          <button class="act" data-save="${l.id}" aria-pressed="${saved}">${saved ? icons.saved : icons.save}${saved ? "Saved" : "Save"}</button>
        </div>
      </article>
    </section>`;
  }

  function quizSlideHTML(l) {
    const t = TOPICS[l.topic];
    return `<section class="slide" data-qid="${l.id}">
      <article class="card quiz-card" style="--hue:${t.hue}">
        <div class="card-body">
          <div class="card-meta"><span class="tag">${t.label}</span><span class="count">${esc(l.title)}</span></div>
          ${quizHTML(l)}
        </div>
      </article>
    </section>`;
  }

  function introHTML() {
    return `<section class="slide intro-slide">
      <article class="card intro">
        <span class="label">Welcome</span>
        <h1>Scroll that actually makes you smarter.</h1>
        <p>${LESSONS.length} short lessons on business, money, psychology, and fun facts. Each one takes under a minute.</p>
        <ul>
          <li><b>Today's 5</b> gives you five fresh lessons a day</li>
          <li><b>Got it</b> marks a lesson learned and builds your streak</li>
          <li><b>Save</b> keeps a lesson for later review</li>
          <li><b>Explore</b> lets you keep going by topic</li>
        </ul>
        <button class="primary" data-start>Start today's lessons</button>
      </article>
      <div class="hint">${icons.up} Swipe up</div>
    </section>`;
  }

  function todayEndHTML() {
    const done = todayDone(), s = streak();
    const all = done >= DAILY;
    const dots = state.today.ids.map(id => `<span class="pdot ${state.learned.has(id) ? "on" : ""}" style="--hue:${TOPICS[byId[id].topic].hue}"></span>`).join("");
    return `<section class="slide">
      <article class="card intro end-card">
        <span class="label">${all ? "Done for today" : "Today's progress"}</span>
        <h1>${all ? "All 5 done. See you tomorrow." : `${done} of ${DAILY} done`}</h1>
        <div class="pdots" aria-label="${done} of ${DAILY} lessons learned">${dots}</div>
        <div class="stats">
          <div><b>${s}</b><span>day streak</span></div>
          <div><b>${state.learned.size}</b><span>lessons learned</span></div>
          <div><b>${LESSONS.length - state.learned.size}</b><span>still to go</span></div>
        </div>
        <p>${all ? "Come back tomorrow for five new ones and keep your streak going. Want more now?" : "Tap Got it on each lesson to finish today's set and keep your streak alive."}</p>
        <button class="primary" data-explore>${all ? "Keep exploring" : "Explore all lessons"}</button>
      </article>
    </section>`;
  }

  function exploreEndHTML() {
    const n = state.learned.size;
    return `<section class="slide">
      <article class="card intro">
        <span class="label">You're caught up</span>
        <h1>${n ? `${n} lesson${n === 1 ? "" : "s"} learned so far.` : "That's the whole stack."}</h1>
        <p>Shuffle for a fresh order, or pick a different topic up top.</p>
        <button class="primary" data-shuffle>Shuffle and start over</button>
      </article>
    </section>`;
  }

  function lessonsHTML() {
    const total = ui.order.length;
    return ui.order.map((id, i) => cardHTML(byId[id], i, total) + (byId[id].quiz ? quizSlideHTML(byId[id]) : "")).join("");
  }

  function renderFeed(scrollTop = true) {
    if (ui.mode === "today") {
      feed.innerHTML = (state.seenIntro ? "" : introHTML()) + lessonsHTML() + todayEndHTML();
    } else {
      feed.innerHTML = lessonsHTML() + exploreEndHTML();
    }
    if (scrollTop) feed.scrollTo({ top: 0 });
  }

  function replaceSlide(sel, html) {
    const el = feed.querySelector(sel); if (!el) return;
    const tmp = document.createElement("div"); tmp.innerHTML = html;
    el.replaceWith(tmp.firstElementChild);
  }
  function rerenderCard(id) {
    const idx = ui.order.indexOf(id);
    if (idx >= 0) replaceSlide(`.slide[data-id="${id}"]`, cardHTML(byId[id], idx, ui.order.length));
  }
  function rerenderEnd() {
    if (ui.mode !== "today") return;
    const slides = feed.querySelectorAll(".slide");
    const last = slides[slides.length - 1];
    if (!last) return;
    const tmp = document.createElement("div"); tmp.innerHTML = todayEndHTML();
    last.replaceWith(tmp.firstElementChild);
  }

  function updateCounters() {
    const s = streak();
    $("#streakNum").textContent = s;
    $("#streak").classList.toggle("lit", state.days.has(dayStr()));
    $("#streak").setAttribute("aria-label", `${s}-day streak`);
    const n = state.saved.size, badge = $("#savedCount");
    badge.textContent = n; badge.hidden = n === 0;
    renderTabs();
  }

  function syncTopOffset() {
    document.documentElement.style.setProperty("--top", `${topbar.offsetHeight}px`);
  }

  // ---------- Persistence ----------
  function serialize() {
    return {
      v: 1,
      learned: [...state.learned], saved: [...state.saved], answered: state.answered,
      days: [...state.days], today: state.today, seenIntro: state.seenIntro
    };
  }
  function hydrate(s) {
    if (!s || typeof s !== "object") return;
    state.learned = new Set((s.learned || []).filter(id => byId[id]));
    state.saved = new Set((s.saved || []).filter(id => byId[id]));
    state.answered = s.answered && typeof s.answered === "object" ? s.answered : {};
    state.days = new Set(s.days || []);
    state.today = s.today || null;
    state.seenIntro = !!s.seenIntro;
  }

  let saveTimer = null;
  function scheduleSave() {
    if (!ui.online) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 400);
  }
  async function saveNow() {
    try {
      const res = await fetch(`${API}/api/state`, {
        method: "PUT", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state: serialize() })
      });
      if (!res.ok) throw new Error(res.status);
      setNotice(null);
    } catch (e) {
      setNotice("Couldn't save your progress just now. It'll retry on your next action.");
    }
  }
  async function load() {
    if (!API) return false;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    try {
      const res = await fetch(`${API}/api/state`, { credentials: "same-origin", signal: ctrl.signal });
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      hydrate(data.state);
      return true;
    } catch (e) {
      return false;
    } finally { clearTimeout(timer); }
  }

  function setNotice(msg) {
    const n = $("#notice");
    if (!msg) { n.hidden = true; return; }
    n.textContent = msg; n.hidden = false;
  }

  // ---------- Navigation ----------
  function goTo(el) { if (el) feed.scrollTo({ top: el.offsetTop, behavior: "auto" }); }
  function next() { feed.scrollBy({ top: feed.clientHeight, behavior: "smooth" }); }
  function prev() { feed.scrollBy({ top: -feed.clientHeight, behavior: "smooth" }); }

  function setMode(mode) {
    ui.mode = mode;
    if (mode === "explore") ui.topic = ui.topic || "all";
    buildOrder(); renderChips(); renderTabs(); syncTopOffset(); renderFeed();
  }

  // Saved sheet
  function openSheet() {
    const list = $("#savedList");
    const items = [...state.saved].map(id => byId[id]).reverse();
    list.innerHTML = items.length
      ? items.map(l => `<li><button data-jump="${l.id}"><span class="s-topic" style="color:${TOPICS[l.topic].hue}">${TOPICS[l.topic].label}</span><span class="s-title">${esc(l.title)}</span></button></li>`).join("")
      : `<li class="empty">Nothing saved yet. Tap Save on any lesson to keep it here.</li>`;
    $("#sheet").hidden = false; $("#backdrop").hidden = false;
    $("#closeSheet").focus();
  }
  function closeSheet() { $("#sheet").hidden = true; $("#backdrop").hidden = true; }

  // ---------- Events ----------
  $("#tabToday").addEventListener("click", () => setMode("today"));
  $("#tabExplore").addEventListener("click", () => setMode("explore"));

  chips.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    ui.topic = b.dataset.topic; buildOrder(); renderChips(); renderFeed();
  });

  feed.addEventListener("click", e => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.start !== undefined) { state.seenIntro = true; scheduleSave(); return next(); }
    if (t.dataset.shuffle !== undefined) { buildOrder(); renderFeed(); return; }
    if (t.dataset.explore !== undefined) { ui.topic = "all"; setMode("explore"); return; }
    if (t.dataset.learn) {
      const id = t.dataset.learn;
      const was = state.learned.has(id);
      if (was) state.learned.delete(id);
      else { state.learned.add(id); state.days.add(dayStr()); state.seenIntro = true; }
      rerenderCard(id); rerenderEnd(); updateCounters(); scheduleSave();
      if (!was) setTimeout(next, 350);
      return;
    }
    if (t.dataset.save) {
      const id = t.dataset.save;
      state.saved.has(id) ? state.saved.delete(id) : state.saved.add(id);
      rerenderCard(id); updateCounters(); scheduleSave(); return;
    }
    if (t.dataset.quiz) {
      const id = t.dataset.quiz;
      if (state.answered[id] !== undefined) return;
      state.answered[id] = Number(t.dataset.i);
      replaceSlide(`.slide[data-qid="${id}"]`, quizSlideHTML(byId[id]));
      scheduleSave(); return;
    }
  });

  $("#savedBtn").addEventListener("click", openSheet);
  $("#closeSheet").addEventListener("click", closeSheet);
  $("#backdrop").addEventListener("click", closeSheet);
  $("#savedList").addEventListener("click", e => {
    const b = e.target.closest("[data-jump]"); if (!b) return;
    const id = b.dataset.jump;
    closeSheet();
    if (!ui.order.includes(id)) { ui.topic = "all"; setMode("explore"); }
    goTo(feed.querySelector(`.slide[data-id="${id}"]`));
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") return closeSheet();
    if (!$("#sheet").hidden) return;
    if (["ArrowDown", "j", "PageDown"].includes(e.key)) { e.preventDefault(); next(); }
    if (["ArrowUp", "k", "PageUp"].includes(e.key)) { e.preventDefault(); prev(); }
  });

  if (window.ResizeObserver) new ResizeObserver(syncTopOffset).observe(topbar);
  window.addEventListener("resize", syncTopOffset);

  // ---------- Boot ----------
  (async () => {
    renderChips(); renderTabs(); syncTopOffset();
    feed.innerHTML = `<section class="slide"><article class="card intro loading"><span class="label">One moment</span><h1>Loading your progress…</h1></article></section>`;
    ui.online = await load();
    if (!ui.online) setNotice("Progress can't be saved right now, so this visit won't be remembered.");
    ui.loaded = true;
    buildOrder(); renderChips(); updateCounters(); syncTopOffset(); renderFeed();
  })();
})();
