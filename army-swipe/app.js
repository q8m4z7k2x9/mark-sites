(() => {
  const TOPICS = window.TOPICS, LESSONS = window.LESSONS;
  const byId = Object.fromEntries(LESSONS.map(l => [l.id, l]));
  const DAILY = 5, LS_KEY = "army-swipe-v1";
  const state = { learned: new Set(), saved: new Set(), answered: {}, days: new Set(), today: null, seenIntro: false };
  const $ = s => document.querySelector(s);
  const content = $("#content"), search = $("#search");
  let query = "";

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function dayStr(d = new Date()) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function streak() {
    const d = new Date();
    if (!state.days.has(dayStr(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (state.days.has(dayStr(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  function pickToday() {
    const fresh = LESSONS.filter(l => !state.learned.has(l.id));
    // Prefer unlearned lessons; only top up from learned ones near the end.
    const pool = fresh.length ? fresh : LESSONS;
    const picks = [];
    for (const t of shuffle(Object.keys(TOPICS))) {
      const c = shuffle(pool.filter(l => l.topic === t && !picks.includes(l.id)))[0];
      if (c) picks.push(c.id);
    }
    const rest = shuffle(pool.filter(l => !picks.includes(l.id)));
    while (picks.length < DAILY && rest.length) picks.push(rest.shift().id);
    if (picks.length < DAILY) {
      for (const l of shuffle(LESSONS.filter(l => !picks.includes(l.id)))) {
        if (picks.length >= DAILY) break;
        picks.push(l.id);
      }
    }
    return { date: dayStr(), ids: shuffle(picks).slice(0, DAILY) };
  }
  function ensureToday() {
    if (!state.today || state.today.date !== dayStr() || !Array.isArray(state.today.ids) ||
        state.today.ids.length !== Math.min(DAILY, LESSONS.length) ||
        new Set(state.today.ids).size !== state.today.ids.length ||
        !state.today.ids.every(id => byId[id])) {
      state.today = pickToday(); save();
    }
  }

  function serialize() {
    return { v: 1, learned: [...state.learned], saved: [...state.saved], answered: state.answered, days: [...state.days], today: state.today, seenIntro: state.seenIntro };
  }
  function save() {
    const raw = JSON.stringify(serialize());
    try { localStorage.setItem(LS_KEY, raw); $("#notice").hidden = true; }
    catch (e) {
      try { window.parent.localStorage.setItem(LS_KEY, raw); $("#notice").hidden = true; }
      catch (e2) { const n = $("#notice"); n.textContent = "Progress saves on this phone when storage is allowed."; n.hidden = false; }
    }
  }
  function load() {
    try {
      const raw = localStorage.getItem(LS_KEY) || window.parent.localStorage.getItem(LS_KEY);
      if (!raw) return;
      const s = JSON.parse(raw);
      if (!s || typeof s !== "object" || Array.isArray(s)) return;
      const arr = v => (Array.isArray(v) ? v : []);
      state.learned = new Set(arr(s.learned).filter(id => byId[id]));
      state.saved = new Set(arr(s.saved).filter(id => byId[id]));
      state.answered = {};
      if (s.answered && typeof s.answered === "object" && !Array.isArray(s.answered)) {
        for (const [id, v] of Object.entries(s.answered)) {
          const q = byId[id] && byId[id].quiz;
          if (q && Number.isInteger(v) && v >= 0 && v < q.options.length) state.answered[id] = v;
        }
      }
      state.days = new Set(arr(s.days).filter(d => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)));
      state.today = s.today && typeof s.today === "object" && Array.isArray(s.today.ids) ? s.today : null;
      state.seenIntro = !!s.seenIntro;
    } catch (e) {
      try { const bad = localStorage.getItem(LS_KEY); if (bad && !localStorage.getItem(LS_KEY + '-corrupt-backup')) localStorage.setItem(LS_KEY + '-corrupt-backup', bad); } catch (e2) {}
    }
  }

  function matches(l) {
    if (!query) return true;
    const hay = (l.title + " " + TOPICS[l.topic].label + " " + l.idea + " " + l.example + " " + (l.try || "") + " " + (l.quiz ? l.quiz.q : "")).toLowerCase();
    return query.split(/\s+/).every(w => hay.includes(w));
  }

  function quizHTML(l) {
    const q = l.quiz; if (!q) return "";
    const chosen = state.answered[l.id], done = chosen !== undefined;
    const opts = q.options.map((o, i) => {
      let cls = "opt";
      if (done && i === q.answer) cls += " correct";
      else if (done && i === chosen) cls += " wrong";
      return `<button type="button" class="${cls}" data-quiz="${l.id}" data-i="${i}" ${done ? "disabled" : ""}>${esc(o)}</button>`;
    }).join("");
    const result = done ? `<p class="explain"><b>${chosen === q.answer ? "Correct." : "Not quite."}</b> ${esc(q.explain)}</p>` : "";
    const retry = done && chosen !== q.answer ? `<button type="button" data-quiz-reset="${l.id}">Try again</button>` : "";
    return `<div class="quiz"><span class="label">Quick check</span><h4>${esc(q.q)}</h4>${opts}${result}${retry}</div>`;
  }

  function lessonHTML(l, section, open) {
    const learned = state.learned.has(l.id), saved = state.saved.has(l.id);
    const tags = (learned ? `<span class="tag">✓ Learned</span>` : "") +
      (saved ? `<span class="tag saved-tag">Saved</span>` : "");
    return `<details class="lesson" data-key="${section}:${l.id}"${open.has(section + ":" + l.id) ? " open" : ""}>
      <summary><span class="sum-title">${esc(l.title)}<span class="sum-topic">${esc(TOPICS[l.topic].label)}</span></span>${tags}</summary>
      <div class="lesson-body">
        <p>${esc(l.idea)}</p>
        <span class="label">Example</span><p>${esc(l.example)}</p>
        ${l.try ? `<p class="try"><b>Try this:</b> ${esc(l.try)}</p>` : ""}
        ${quizHTML(l)}
        <div class="actions">
          <button type="button" class="got" data-learn="${l.id}" aria-pressed="${learned}">${learned ? "Learned ✓" : "Got it"}</button>
          <button type="button" data-save="${l.id}" aria-pressed="${saved}">${saved ? "Saved ✓" : "Save"}</button>
        </div>
      </div>
    </details>`;
  }

  function listCard(lessons, section, open, emptyText) {
    const rows = lessons.filter(matches).map(l => lessonHTML(l, section, open)).join("");
    return `<section class="card">${rows || `<p class="empty">${emptyText}</p>`}</section>`;
  }

  function render() {
    const open = new Set([...content.querySelectorAll("details[open]")].map(d => d.dataset.key));
    ensureToday();
    $("#metaLine").textContent = `${state.learned.size} learned · ${state.saved.size} saved · ${streak()} day streak`;

    const todayLessons = state.today.ids.map(id => byId[id]);
    let html = `<h2>Today's 5</h2>` + listCard(todayLessons, "today", open, "No lessons match your search.");

    html += `<h2>All lessons</h2>`;
    let anyTopic = false;
    for (const [key, topic] of Object.entries(TOPICS)) {
      const lessons = LESSONS.filter(l => l.topic === key && matches(l));
      if (!lessons.length) continue;
      anyTopic = true;
      html += `<section class="card"><h3>${esc(topic.label)}</h3>` +
        lessons.map(l => lessonHTML(l, "all", open)).join("") + `</section>`;
    }
    if (!anyTopic) html += `<section class="card"><p class="empty">No lessons match your search.</p></section>`;

    const savedLessons = [...state.saved].map(id => byId[id]).reverse();
    html += `<h2>Saved lessons</h2>` +
      listCard(savedLessons, "saved", open, savedLessons.length ? "No saved lessons match your search." : "No saved lessons yet. Tap Save inside a lesson.");
    content.innerHTML = html;
  }

  let searchTimer = null;
  search.addEventListener("input", () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => { query = search.value.trim().toLowerCase(); render(); }, 120); });

  content.addEventListener("click", e => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.learn) {
      const id = t.dataset.learn;
      if (state.learned.has(id)) state.learned.delete(id);
      else { state.learned.add(id); state.days.add(dayStr()); state.seenIntro = true; }
      save(); render();
    } else if (t.dataset.save) {
      const id = t.dataset.save;
      state.saved.has(id) ? state.saved.delete(id) : state.saved.add(id);
      save(); render();
    } else if (t.dataset.quizReset) {
      delete state.answered[t.dataset.quizReset];
      save(); render();
    } else if (t.dataset.quiz) {
      const id = t.dataset.quiz;
      if (state.answered[id] !== undefined) return;
      state.answered[id] = Number(t.dataset.i);
      save(); render();
    }
  });

  load();
  render();
  let lastDay = dayStr();
  const checkDay = () => { if (dayStr() !== lastDay) { lastDay = dayStr(); render(); } };
  setInterval(checkDay, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) checkDay(); });
})();
