import subjects from './data/index.js';
import guide from './data/guide.js';
import rules from './data/rules.js';

const STORE_KEY = 'asvab-flashcards-v1';
const app = document.getElementById('app');

const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]),
  );

const state = {
  view: 'home',
  progress: readStore(),
  session: null,
  flipped: false,
  picked: null,
  tipsOpen: false,
  rulesSubject: 'ar',
};

// give every card a stable id for progress saving
subjects.forEach((s) => {
  s.total = s.cards.length;
  s.cards.forEach((c, i) => {
    c.id = `${s.id}-${i + 1}`;
    c.subject = s;
  });
});

const allCards = subjects.flatMap((s) => s.cards);

/* ---------------- storage ---------------- */

function readStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return {};
    const data = JSON.parse(raw);
    return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}

function saveStore() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state.progress));
  } catch {
    /* private mode: keep progress in memory only */
  }
}

/* ---------------- helpers ---------------- */

function knownIn(subject) {
  return subject.cards.filter((c) => state.progress[c.id] === 'known').length;
}

function totalKnown() {
  return allCards.filter((c) => state.progress[c.id] === 'known').length;
}

function reviewCount() {
  return allCards.filter((c) => state.progress[c.id] === 'review').length;
}

function shuffle(list) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/* ---------------- actions ---------------- */

function startSession(cards, title, subjectId) {
  if (!cards.length) return;
  state.session = { cards, title, subjectId: subjectId || null, index: 0, results: {} };
  state.flipped = false;
  state.picked = null;
  state.tipsOpen = false;
  state.view = 'study';
  render();
}

function startSubject(id) {
  const subject = subjects.find((s) => s.id === id);
  if (subject) startSession(subject.cards.slice(), subject.name, subject.id);
}

function startMixed() {
  const cards = shuffle(allCards).slice(0, Math.min(25, allCards.length));
  startSession(cards, 'Mixed practice', null);
}

function startReview() {
  const cards = shuffle(allCards.filter((c) => state.progress[c.id] === 'review'));
  startSession(cards, 'Review Later', null);
}

function goHome() {
  state.session = null;
  state.flipped = false;
  state.picked = null;
  state.tipsOpen = false;
  state.view = 'home';
  render();
}

let flippedAt = 0;
function rate(verdict) {
  const s = state.session;
  if (!s || Date.now() - flippedAt < 300) return;
  const card = s.cards[s.index];
  state.progress[card.id] = verdict;
  s.results[card.id] = verdict;
  queueCard(card, verdict);
  saveStore();
  if (s.index + 1 >= s.cards.length) {
    state.flipped = false;
    state.picked = null;
    state.view = 'summary';
    render();
    return;
  }
  s.index += 1;
  state.flipped = false;
  state.picked = null;
  render();
}

function resetProgress() {
  if (!window.confirm('Clear all saved progress on this device?')) return;
  state.progress = {};
  saveStore();
  if (window.ReviewLater) {
    ReviewLater.list()
      .filter((y) => y.source === 'Flashcards')
      .forEach((y) => ReviewLater.remove(y.id));
  }
  render();
}

function syncCard(card, verdict) {
  if (!card) return;
  state.progress[card.id] = verdict;
  if (state.session) state.session.results[card.id] = verdict;
  queueCard(card, verdict);
  saveStore();
}

/* ---------------- views ---------------- */

function homeView() {
  const total = allCards.length;
  const known = totalKnown();
  const missed = reviewCount();
  const pct = total ? Math.round((known / total) * 100) : 0;

  return `
  <div class="shell">
    <header class="top">
      <div class="brand">
        <span class="mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" fill="currentColor"/></svg></span>
        <div>
          <h1>ASVAB Flashcards</h1>
          <p>${total} cards across ${subjects.length} subtests · tips and explanations</p>
        </div>
      </div>
      <div class="top-actions">
        <button class="btn ghost" data-action="guide">Exam guide</button>
        <button class="btn ghost" data-action="reset" ${known || missed || (window.ReviewLater && ReviewLater.list().some((y) => y.source === 'Flashcards')) ? '' : 'disabled'}>Reset progress</button>
      </div>
    </header>

    <section class="hero">
      <div>
        <h2>Lock in every ASVAB subtest.</h2>
        <p class="lede">Pick an answer from four choices, then read why it is right and the tip that helps you remember it. Progress saves in this browser.</p>
        <div class="hero-actions">
          <button class="btn primary" data-action="mixed">Mixed practice · 25 cards</button>
          <button class="btn ghost" data-action="rules">Rules and formulas</button>
          ${missed ? `<button class="btn ghost" data-action="review">Review Later · ${missed}</button>` : ''}
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat"><span class="stat-num">${known}</span><span class="stat-label">known</span></div>
        <div class="stat"><span class="stat-num">${missed}</span><span class="stat-label">Review Later</span></div>
        <div class="stat"><span class="stat-num">${pct}%</span><span class="stat-label">of all cards</span></div>
      </div>
    </section>

    <h2 class="section-title">Subtests</h2>
    <div class="grid">
      ${subjects.map(subjectCard).join('')}
    </div>
    <p class="foot">Study aid only. This is not official test material.</p>
  </div>`;
}

function subjectCard(s) {
  const known = knownIn(s);
  const pct = s.total ? Math.round((known / s.total) * 100) : 0;
  return `
  <button class="subj" data-action="start" data-subject="${esc(s.id)}" style="--accent:${esc(s.color)}">
    <span class="subj-head">
      <span class="subj-abbr">${esc(s.abbr)}</span>
      <span class="subj-count">${known}/${s.total} known</span>
    </span>
    <span class="subj-name">${esc(s.name)}</span>
    <span class="subj-blurb">${esc(s.blurb)}</span>
    <span class="bar" aria-hidden="true"><i style="width:${pct}%"></i></span>
  </button>`;
}

function studyView() {
  const s = state.session;
  const card = s.cards[s.index];
  const subject = card.subject;
  const pos = s.index + 1;
  const pct = Math.round(((pos - 1) / s.cards.length) * 100);

  return `
  <div class="shell study" style="--accent:${esc(subject.color)}">
    <header class="top">
      <button class="btn ghost" data-action="end">End</button>
      <div class="study-title">
        <strong>${esc(s.title)}</strong>
        <span>${pos} of ${s.cards.length}</span>
      </div>
      ${rules[subject.id] ? `<button class="btn ghost" data-action="rules" data-subject="${esc(subject.id)}">Rules</button>` : ''}
      <button class="btn ghost" data-action="tips">Exam tips</button>
    </header>

    <div class="bar wide" aria-hidden="true"><i style="width:${pct}%"></i></div>

    <article class="flash">
      <div class="flash-meta">
        <span class="chip">${esc(subject.abbr)}</span>
        <span class="chip dim">${state.flipped ? 'Answer' : 'Question'}</span>
      </div>
      <h2 class="q">${esc(card.q)}</h2>
      ${choicesBlock(card)}
      ${
        state.flipped
          ? answerBlock(card)
          : `<button class="btn primary reveal" data-action="flip">Show answer <span class="kbd">Space</span></button>`
      }
    </article>

    ${
      state.flipped
        ? `<div class="rate">
            <button class="btn again" data-action="again"><span class="kbd">1</span> Again</button>
            <button class="btn got" data-action="got"><span class="kbd">2</span> Got it</button>
          </div>`
        : ''
    }

    ${state.tipsOpen ? tipsPanel(subject) : ''}
  </div>`;
}

function choicesBlock(card) {
  if (!Array.isArray(card.choices) || card.choices.length !== 4) return '';
  const picked = state.picked;
  const done = (picked !== null && picked !== undefined) || state.flipped;

  const rows = card.choices
    .map((c, i) => {
      const right = c === card.a;
      const cls = done ? (right ? ' right' : i === picked ? ' wrong' : '') : '';
      return `<button class="choice${cls}" data-action="pick" data-index="${i}"${
        done ? ' disabled' : ''
      }><span class="cl">${'ABCD'[i]}</span><span class="ct">${esc(c)}</span></button>`;
    })
    .join('');

  const verdict = done
    ? picked === null || picked === undefined
      ? '<p class="verdict ok">Correct answer is highlighted green.</p>'
      : card.choices[picked] === card.a
        ? '<p class="verdict ok">Correct.</p>'
        : '<p class="verdict no">Not this one. The right choice is marked green.</p>'
    : '';

  return `<div class="choices">${rows}</div>${verdict}`;
}

function answerBlock(card) {
  return `
  <div class="answer">
    <p class="label">Answer</p>
    <p class="a">${esc(card.a)}</p>
    <p class="label">Why</p>
    <p class="why">${esc(card.why)}</p>
    <div class="tip">
      <span class="tip-mark">Tip</span>
      <p>${esc(card.tip)}</p>
    </div>
  </div>`;
}

function tipsPanel(subject) {
  return `
  <div class="panel-back" data-action="closeTips"></div>
  <aside class="panel" role="dialog" aria-label="Exam tips">
    <div class="panel-head">
      <h3>${esc(subject.name)} — exam tips</h3>
      <button class="btn ghost" data-action="closeTips">Close</button>
    </div>
    <ul>
      ${subject.tips.map((t) => `<li>${esc(t)}</li>`).join('')}
    </ul>
    <p class="panel-foot">Keys: 1 to 4 pick an answer, Space shows the answer, then 1 marks again and 2 marks got it.</p>
  </aside>`;
}

function summaryView() {
  const s = state.session;
  const total = s.cards.length;
  const known = s.cards.filter((c) => s.results[c.id] === 'known').length;
  const missed = s.cards.filter((c) => s.results[c.id] === 'review');
  const pct = total ? Math.round((known / total) * 100) : 0;

  return `
  <div class="shell summary">
    <h2>${pct === 100 ? 'All marked known.' : 'Round complete.'}</h2>
    <p class="sub">${esc(s.title)}</p>

    <div class="score">
      <div class="cell"><b>${known}</b><span>got it</span></div>
      <div class="cell"><b>${missed.length}</b><span>again</span></div>
      <div class="cell"><b>${pct}%</b><span>this round</span></div>
    </div>

    ${
      missed.length
        ? `<div class="missed-list">
            <h3>Saved to Review Later</h3>
            <ol>
              ${missed.map((c) => `<li>${esc(c.q)}<small>${esc(c.a)}</small></li>`).join('')}
            </ol>
          </div>`
        : ''
    }

    <div class="actions">
      ${missed.length ? `<button class="btn primary" data-action="missed">Retry Review Later</button>` : ''}
      <button class="btn ghost" data-action="repeat">Same set again</button>
      <button class="btn ghost" data-action="home">All subtests</button>
    </div>
  </div>`;
}

function guideView() {
  return `
  <div class="shell guide">
    <header class="top">
      <button class="btn ghost" data-action="home">Back</button>
      <div class="study-title">
        <strong>ASVAB exam guide</strong>
        <span>Facts, scores and study plan</span>
      </div>
      <span class="chip dim">Checked ${esc(guide.updated)}</span>
    </header>

    <section class="hero guide-hero">
      <div>
        <h2>Know the test before you study.</h2>
        <p class="lede">${esc(guide.intro)}</p>
      </div>
    </section>

    ${guide.sections.map(guideSection).join('')}

    <p class="foot">Facts come from officialasvab.com and asvabprogram.com. This app is a study aid, not official test material.</p>
  </div>`;
}

function guideSection(s) {
  return `
  <section class="gsec" id="${esc(s.id)}">
    <h3>${esc(s.title)}</h3>
    ${s.note ? `<p class="gnote">${esc(s.note)}</p>` : ''}
    ${
      s.table
        ? `<div class="gtable-wrap">
            <table class="gtable">
              <thead><tr>${s.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>${s.table.rows
                .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`)
                .join('')}</tbody>
            </table>
          </div>`
        : ''
    }
    ${
      s.list
        ? `<ul class="glist">${s.list
            .map((i) => `<li><b>${esc(i.t)}</b> ${esc(i.d)}</li>`)
            .join('')}</ul>`
        : ''
    }
    ${
      s.links
        ? `<ul class="glinks">${s.links
            .map(
              (l) =>
                `<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(
                  l.name,
                )}</a><span>${esc(l.note)}</span></li>`,
            )
            .join('')}</ul>`
        : ''
    }
  </section>`;
}

function rulesView() {
  const id = rules[state.rulesSubject] ? state.rulesSubject : 'ar';
  const r = rules[id];

  const tab = (key) => {
    const sub = subjects.find((s) => s.id === key);
    return `<button class="rtab${key === id ? ' on' : ''}" data-action="rtab" data-subject="${esc(
      key,
    )}">${esc(sub.abbr)}<span>${esc(sub.name)}</span></button>`;
  };

  return `
  <div class="shell rules">
    <header class="top">
      <button class="btn ghost" data-action="back">Back</button>
      <div class="study-title">
        <strong>${esc(r.title)}</strong>
        <span>Rules, examples and quick checks</span>
      </div>
    </header>

    <div class="rule-tabs">${['ar', 'mk', 'wk', 'pc'].map(tab).join('')}</div>

    <section class="hero guide-hero">
      <div>
        <h2>${esc(r.title)}</h2>
        <p class="lede">${esc(r.intro)}</p>
      </div>
    </section>

    ${r.groups
      .map(
        (g) => `
      <section class="gsec">
        <h3>${esc(g.t)}</h3>
        ${g.items
          .map(
            (i) => `
          <article class="ritem">
            <h4>${esc(i.t)}</h4>
            <p class="rrule">${esc(i.rule)}</p>
            ${i.work ? `<pre class="rwork">${esc(i.work.join('\n'))}</pre>` : ''}
            <div class="rex">${i.ex
              .map(
                ([from, to]) =>
                  `<div class="rex-row"><span class="rex-from">${esc(
                    from,
                  )}</span><b>→</b><span class="rex-to">${esc(to)}</span></div>`,
              )
              .join('')}</div>
            ${i.note ? `<p class="rnote">${esc(i.note)}</p>` : ''}
          </article>`,
          )
          .join('')}
      </section>`,
      )
      .join('')}

    <p class="foot">Rules are a study aid. Practice each one on the cards.</p>
  </div>`;
}

/* ---------------- render ---------------- */

function render(keepScroll) {
  app.innerHTML =
    state.view === 'home'
      ? homeView()
      : state.view === 'study'
        ? studyView()
        : state.view === 'guide'
          ? guideView()
          : state.view === 'rules'
            ? rulesView()
            : summaryView();
  if (!keepScroll) window.scrollTo(0, 0);
}

/* ---------------- events ---------------- */

app.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const session = state.session;

  if (action === 'start') startSubject(btn.dataset.subject);
  else if (action === 'mixed') startMixed();
  else if (action === 'review') startReview();
  else if (action === 'reset') resetProgress();
  else if (action === 'flip') {
    state.flipped = true;
    flippedAt = Date.now();
    const card = session && session.cards[session.index];
    if (card && state.picked === null) syncCard(card, 'review');
    render(true);
  } else if (action === 'got') rate('known');
  else if (action === 'again') rate('review');
  else if (action === 'end') goHome();
  else if (action === 'tips') {
    state.tipsOpen = !state.tipsOpen;
    render(true);
  } else if (action === 'closeTips') {
    state.tipsOpen = false;
    render(true);
  } else if (action === 'pick') {
    state.picked = Number(btn.dataset.index);
    state.flipped = true;
    flippedAt = Date.now();
    const card = session && session.cards[session.index];
    if (card && Array.isArray(card.choices)) syncCard(card, card.choices[state.picked] === card.a ? 'known' : 'review');
    render(true);
  } else if (action === 'rules') {
    state.view = 'rules';
    state.tipsOpen = false;
    if (btn.dataset.subject && rules[btn.dataset.subject]) state.rulesSubject = btn.dataset.subject;
    render();
  } else if (action === 'rtab') {
    state.rulesSubject = btn.dataset.subject;
    render();
  } else if (action === 'back') {
    if (state.session) {
      state.view = 'study';
      render();
    } else {
      goHome();
    }
  } else if (action === 'guide') {
    state.view = 'guide';
    state.session = null;
    state.flipped = false;
    render();
  } else if (action === 'home') goHome();
  else if (action === 'repeat' && session) {
    startSession(session.cards.slice(), session.title, session.subjectId);
  } else if (action === 'missed' && session) {
    const cards = session.cards.filter((c) => session.results[c.id] === 'review');
    if (cards.length) startSession(cards, 'Review Later', session.subjectId);
    else goHome();
  }
});

document.addEventListener('keydown', (e) => {
  if (state.view !== 'study') return;
  if (e.target instanceof HTMLElement && e.target.closest('input,textarea,select')) return;
  if ((e.key === ' ' || e.key === 'Enter') && e.target instanceof HTMLElement && e.target.closest('button')) return;

  const current = state.session ? state.session.cards[state.session.index] : null;
  const key = ['1', '2', '3', '4'].indexOf(e.key);

  if (!state.flipped && current && Array.isArray(current.choices) && key > -1) {
    e.preventDefault();
    state.picked = key;
    state.flipped = true;
    flippedAt = Date.now();
    if (current && Array.isArray(current.choices)) syncCard(current, current.choices[key] === current.a ? 'known' : 'review');
    render(true);
    return;
  }

  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    if (!state.flipped) {
      state.flipped = true;
      flippedAt = Date.now();
      if (current && state.picked === null) syncCard(current, 'review');
      render(true);
    }
  } else if (e.key === '1' && state.flipped) {
    rate('review');
  } else if (e.key === '2' && state.flipped) {
    rate('known');
  }
});

function queueCard(card, verdict) {
  if (!window.ReviewLater) return;
  const item = { source: 'Flashcards', subject: (card.subject && card.subject.abbr) || '', q: card.q, a: card.a,
    choices: Array.isArray(card.choices) ? card.choices : [], why: card.why || '', tip: card.tip || '', ref: card.id };
  if (verdict === 'review') ReviewLater.add(item);
  else { const it = ReviewLater.list().find((y) => y.ref === card.id && y.source === 'Flashcards'); if (it) ReviewLater.remove(it.id); }
}
allCards.forEach((c) => {
  if (state.progress[c.id] === 'review' && window.ReviewLater &&
      !ReviewLater.list().some((y) => y.ref === c.id && y.source === 'Flashcards')) queueCard(c, 'review');
});
render();
