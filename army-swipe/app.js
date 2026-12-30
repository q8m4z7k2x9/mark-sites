(() => {
  const TOPICS = window.TOPICS, LESSONS = window.LESSONS;
  const byId = Object.fromEntries(LESSONS.map(l => [l.id, l]));
  const DAILY = 5, LS_KEY = "army-swipe-v1";
  const state = { learned: new Set(), saved: new Set(), answered: {}, days: new Set(), today: null, seenIntro: false };
  const ui = { mode: "today", topic: "all", order: [], idx: 0 };
  const $ = s => document.querySelector(s);
  const card = $("#card");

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
      state.today = pickToday(); save();
    }
  }
  function buildOrder() {
    if (ui.mode === "today") { ensureToday(); ui.order = state.today.ids.slice(); }
    else if (ui.topic === "all") {
      const groups = Object.keys(TOPICS).map(t => shuffle(LESSONS.filter(l => l.topic === t)));
      const out = [];
      for (let r = 0, added = true; added; r++) { added = false; for (const g of shuffle(groups)) if (g[r]) { out.push(g[r]); added = true; } }
      ui.order = out.map(l => l.id);
    } else ui.order = shuffle(LESSONS.filter(l => l.topic === ui.topic)).map(l => l.id);
    ui.idx = 0;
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
      state.learned = new Set((s.learned || []).filter(id => byId[id]));
      state.saved = new Set((s.saved || []).filter(id => byId[id]));
      state.answered = s.answered && typeof s.answered === "object" ? s.answered : {};
      state.days = new Set(s.days || []);
      state.today = s.today || null;
      state.seenIntro = !!s.seenIntro;
    } catch (e) {}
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
    return `<div class="quiz"><span class="label">Quick check</span><h3>${esc(q.q)}</h3>${opts}${result}</div>`;
  }

  function render() {
    $("#tabToday").setAttribute("aria-pressed", ui.mode === "today");
    $("#tabAll").setAttribute("aria-pressed", ui.mode === "all");
    $("#topicWrap").hidden = ui.mode !== "all";
    const total = ui.order.length, atEnd = ui.idx >= total;
    $("#progressLabel").textContent = atEnd ? "Done" : `Card ${ui.idx + 1} of ${total}`;
    $("#barFill").style.width = (total ? Math.min(100, (ui.idx + (atEnd ? 0 : 1)) / total * 100) : 0) + "%";
    $("#metaLine").textContent = `${state.learned.size} learned · ${state.saved.size} saved · ${streak()} day streak`;
    $("#prevBtn").disabled = ui.idx <= 0;
    $("#nextBtn").textContent = atEnd ? "Start over" : (ui.idx === total - 1 ? "Finish" : "Next");

    if (atEnd) {
      const doneToday = ui.mode === "today" ? state.today.ids.filter(id => state.learned.has(id)).length : 0;
      card.innerHTML = `<div class="end"><p class="big">${ui.mode === "today" ? `${doneToday} of ${DAILY} done today` : "That's the whole stack"}</p>
        <p>${state.learned.size} lessons learned · ${streak()} day streak</p>
        <p>${ui.mode === "today" ? "Tap All lessons to keep going, or come back tomorrow for 5 new ones." : "Tap Start over for a fresh order."}</p></div>`;
    } else {
      const l = byId[ui.order[ui.idx]];
      const learned = state.learned.has(l.id), saved = state.saved.has(l.id);
      card.innerHTML = `<span class="tag">${esc(TOPICS[l.topic].label)}</span>
        <h2>${esc(l.title)}</h2>
        <p>${esc(l.idea)}</p>
        <span class="label">Example</span><p>${esc(l.example)}</p>
        ${l.try ? `<p class="try"><b>Try this:</b> ${esc(l.try)}</p>` : ""}
        ${quizHTML(l)}
        <div class="actions">
          <button type="button" class="got" data-learn="${l.id}" aria-pressed="${learned}">${learned ? "Learned ✓" : "Got it"}</button>
          <button type="button" data-save="${l.id}" aria-pressed="${saved}">${saved ? "Saved ✓" : "Save"}</button>
        </div>`;
    }
    renderSaved();
  }

  function renderSaved() {
    const items = [...state.saved].map(id => byId[id]).reverse();
    $("#savedBox").hidden = items.length === 0;
    $("#savedList").innerHTML = items.map(l =>
      `<li><button type="button" data-jump="${l.id}"><span class="s-topic">${esc(TOPICS[l.topic].label)}</span>${esc(l.title)}</button></li>`).join("");
  }

  function setMode(mode) { ui.mode = mode; buildOrder(); render(); window.scrollTo(0, 0); }

  $("#tabToday").addEventListener("click", () => setMode("today"));
  $("#tabAll").addEventListener("click", () => setMode("all"));
  $("#topicSel").addEventListener("change", e => { ui.topic = e.target.value; buildOrder(); render(); });
  $("#prevBtn").addEventListener("click", () => { if (ui.idx > 0) { ui.idx--; render(); window.scrollTo(0, 0); } });
  $("#nextBtn").addEventListener("click", () => {
    if (ui.idx >= ui.order.length) buildOrder(); else ui.idx++;
    render(); window.scrollTo(0, 0);
  });

  card.addEventListener("click", e => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.learn) {
      const id = t.dataset.learn, was = state.learned.has(id);
      if (was) state.learned.delete(id);
      else { state.learned.add(id); state.days.add(dayStr()); state.seenIntro = true; }
      save(); render();
      if (!was) setTimeout(() => { ui.idx++; render(); window.scrollTo(0, 0); }, 350);
    } else if (t.dataset.save) {
      const id = t.dataset.save;
      state.saved.has(id) ? state.saved.delete(id) : state.saved.add(id);
      save(); render();
    } else if (t.dataset.quiz) {
      const id = t.dataset.quiz;
      if (state.answered[id] !== undefined) return;
      state.answered[id] = Number(t.dataset.i);
      save(); render();
    }
  });

  $("#savedList").addEventListener("click", e => {
    const b = e.target.closest("[data-jump]"); if (!b) return;
    const id = b.dataset.jump;
    if (!ui.order.includes(id)) { ui.mode = "all"; ui.topic = "all"; $("#topicSel").value = "all"; buildOrder(); }
    ui.idx = ui.order.indexOf(id);
    render(); window.scrollTo(0, 0);
  });

  document.addEventListener("keydown", e => {
    if (e.target.tagName === "SELECT" || e.target.tagName === "INPUT") return;
    if (e.key === "ArrowRight") $("#nextBtn").click();
    if (e.key === "ArrowLeft") $("#prevBtn").click();
  });

  // Boot
  $("#topicSel").innerHTML = `<option value="all">All topics</option>` +
    Object.entries(TOPICS).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join("");
  load();
  buildOrder();
  render();
})();
