(() => {
'use strict';

// ---------- In-memory state (preview sandbox has no persistent browser storage) ----------
const mem = {};
const store = { get(k, d) { return k in mem ? mem[k] : d; }, set(k, v) { mem[k] = v; } };

// ---------- AFT 60-point minimums (general standard, by age & sex) ----------
// Combat standard uses the male column for everyone (sex-neutral, age-normed).
const AGES = ['17-21','22-26','27-31','32-36','37-41','42-46','47-51','52-56','57-61','62+'];
const MIN = {
  M: { mdl:[150,150,150,140,140,140,140,140,140,140], hrp:[15,14,14,13,12,11,11,10,10,10],
       sdc:['2:28','2:31','2:32','2:36','2:41','2:45','2:53','3:00','3:12','3:16'],
       plk:['1:30','1:25','1:20','1:15','1:10','1:10','1:10','1:10','1:10','1:10'],
       run:['19:57','19:45','19:45','20:44','20:44','22:04','22:04','22:50','23:36','23:36'] },
  F: { mdl:[120,120,120,120,120,120,120,120,120,120], hrp:[11,11,11,11,10,10,10,10,10,10],
       sdc:['3:15','3:15','3:15','3:22','3:27','3:42','3:51','4:03','4:48','4:48'],
       plk:['1:30','1:25','1:20','1:15','1:10','1:10','1:10','1:10','1:10','1:10'],
       run:['22:55','22:45','22:45','22:50','22:59','23:15','23:30','24:00','24:48','25:00'] }
};
const toSec = s => { if (s == null || s === '') return NaN; s = String(s).trim(); if (!s.includes(':')) return isNaN(+s) ? NaN : +s * 60; const [m, x] = s.split(':'); return (+m) * 60 + (+x || 0); };
const fmt = sec => { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };

let profile = store.get('aft.profile', null);
const col = () => (profile && profile.std === 'combat') ? 'M' : (profile ? profile.sex : 'M');
const ageIdx = () => profile ? AGES.indexOf(profile.age) : 0;
const minFor = ev => MIN[col()][ev][Math.max(0, ageIdx())];

// ---------- Events + step-by-step guides (100% bodyweight) ----------
const EVENTS = [
  { k:'run', code:'2MR', name:'2-Mile Run', unit:'time', higher:false,
    what:'Run two miles as fast as you can on a measured course. Usually the event beginners struggle with most, so it gets the most training time.',
    why:'Running is a skill plus an engine. You build the engine with lots of easy running, then sharpen it with a little fast running.',
    steps:[
      ['Walk-jog base', '3 runs a week: jog 1 min, walk 1 min, repeat 10 times.', 'You can finish feeling like you could do more.'],
      ['Longer jog pieces', 'Jog 3\u20135 min, walk 1 min, for 20\u201325 min total.', 'You can jog 5 min without needing to stop.'],
      ['Continuous easy run', 'Run 20\u201330 min nonstop at a pace where you could talk in full sentences.', 'You can run 2 miles nonstop, even if slow.'],
      ['Add one speed day', 'Once a week: 6\u20138 x 400 m (one lap of a track, about 1\u20132 min) at goal pace, walk 90 sec between. Keep the other runs easy.', 'You can hit goal pace for every rep.'],
      ['Tempo + time trial', 'Once a week: 10\u201315 min "comfortably hard" (you can say a few words, not sentences). Every 3\u20134 weeks, time yourself on a full 2 miles.', 'Your 2-mile time beats your goal. Set a new goal and repeat.']
    ],
    cues:['Tall posture, eyes ahead, slight forward lean from the ankles.','Short, quick steps that land under your hips (not out in front).','Relaxed shoulders and hands; arms swing front to back, not across your body.','Breathe in a steady rhythm, like in for 2\u20133 steps, out for 2\u20133 steps.','On test day, start slightly slower than goal pace for the first lap, then settle in.'],
    mistakes:['Running every run hard. About 80% of your running should feel easy.','Adding too much too fast. Increase weekly running time by about 10% at most.','Skipping rest days. Your body gets faster while it recovers.','Worn-out shoes. Replace them about every 300\u2013500 miles.'],
    moves:['Easy runs','400 m repeats','Strides: 4\u20136 x 20 sec smooth fast runs after an easy run','Calf raises 3 x 15','Walking lunges 3 x 10 per leg','Skipping / A-skips for running form'] },
  { k:'hrp', code:'HRP', name:'Hand-Release Push-Up', unit:'reps', higher:true,
    what:'As many correct reps as you can in 2 minutes. At the bottom your chest touches the ground, you lift your hands and move your arms out to the sides, then bring them back and push up.',
    why:'This is chest, shoulders, triceps and core strength. Volume (lots of good reps) is how you improve.',
    steps:[
      ['Wall push-ups', '3 x 10\u201315 with hands on a wall.', 'You can do 3 x 15 easily.'],
      ['Incline push-ups', '3 x 8\u201312 with hands on a counter, then a bench or chair. Lower the surface over time.', 'You can do 3 x 12 on a low surface.'],
      ['Full push-ups', '4 x 5\u20138 from your toes. Use knee push-ups to finish a set if your form breaks.', 'You can do 3 x 10 full push-ups.'],
      ['Hand-release push-ups', '4\u20135 sets of 6\u201310 real HRPs. Rest 90 sec.', 'You can do 20 in a row with good form.'],
      ['Test pacing', 'Practice the 2-min test: do sets of 5\u20138, rest briefly in the up position, repeat. Pacing beats a fast start.', 'You beat your minimum by 5+ reps.']
    ],
    cues:['Hands just outside shoulders, body straight from head to heels.','Squeeze glutes and brace your belly so your hips don\u2019t sag.','Elbows angle back about 45\u00b0, not flared straight out.','Chest, hips and thighs leave the ground together.','You may only rest in the up position. Resting on the ground ends the event.'],
    mistakes:['Sagging hips or butt in the air (the rep won\u2019t count).','Going to failure every set. Stop with 1\u20132 good reps left.','Only training once a week. Push-ups improve fast with frequent practice.'],
    moves:['Incline push-ups','Knee push-ups','Slow negatives: 3\u20135 sec down','Pike push-ups (shoulders)','Chair / bench dips (triceps)','"Grease the groove": 1 easy set several times a day'] },
  { k:'plk', code:'PLK', name:'Plank', unit:'time', higher:true,
    what:'Hold a forearm plank in a straight line for as long as you can.',
    why:'This tests core endurance and mental toughness. Short, perfect holds done often beat one long, sloppy hold.',
    steps:[
      ['Knee plank', '3 x 20\u201330 sec on forearms and knees.', 'You can hold 3 x 30 sec with a straight back.'],
      ['Full forearm plank', '3 x 20\u201330 sec on forearms and toes.', 'You can hold 3 x 45 sec.'],
      ['Longer holds', '3 x 45\u201390 sec, adding 5\u201310 sec each week.', 'You can hold 1 x your minimum time.'],
      ['Harder versions', 'Plank with leg lifts, shoulder taps, side planks 3 x 30 sec each side.', 'Each variation feels controlled.'],
      ['Test holds', 'Once a week, one max hold. Other days, 3 shorter sets.', 'You beat your minimum by 30+ sec.']
    ],
    cues:['Elbows under shoulders, forearms flat or fists together.','Squeeze glutes and thighs hard.','Pull your belly button in and brace like you\u2019re about to be poked.','Head in line with your spine; look at the floor just ahead.','Breathe slowly; count breaths to stay calm.'],
    mistakes:['Hips sagging or piking up (the grader will warn, then stop you).','Holding your breath.','Only doing planks. Add dead bugs and side planks for a stronger core.'],
    moves:['Forearm plank','Side plank','Dead bugs 3 x 10 per side','Bird-dogs 3 x 10 per side','Hollow hold 3 x 20 sec','Plank shoulder taps 3 x 10 per side'] },
  { k:'mdl', code:'MDL', name:'3-Rep Max Deadlift', unit:'lbs', higher:true,
    what:'Lift the heaviest weight you can for 3 reps with a 60 lb hex bar and plates.',
    why:'You can build a lot of the leg, hip and back strength for this with bodyweight. Bodyweight work won\u2019t fully replace lifting, so if you can, practice with a hex bar a few times before your test to learn the movement.',
    steps:[
      ['Learn the hip hinge', '3 x 10 bodyweight good mornings: hands on hips, push your butt back with a flat back, then stand tall.', 'You can hinge with a flat back every rep.'],
      ['Glutes and legs', '3 x 15 glute bridges + 3 x 15 bodyweight squats.', 'You can do 3 x 20 of each with good form.'],
      ['Single-leg strength', '3 x 10 single-leg glute bridges + 3 x 8 split squats per leg.', 'Both are easy for 3 x 12.'],
      ['Hard single-leg', '3 x 8 Bulgarian split squats (back foot on a chair) + 3 x 8 single-leg Romanian deadlifts per leg. Go slow: 3 sec down.', 'Balance is steady and you can do 3 x 12.'],
      ['Power', 'Add 3 x 5 jump squats or broad jumps before your strength work.', 'You feel strong and explosive. If you can, test your 3-rep max on a hex bar.']
    ],
    cues:['Feet hip-width, weight in the middle of your foot.','Push your hips back, not your knees forward.','Keep your back flat and chest proud the whole time.','Stand up by pushing the floor away, then squeeze your glutes at the top.','On test day: grip the handles at your sides, brace, then lift. No jerking.'],
    mistakes:['Rounding the lower back.','Letting knees cave in.','Rushing reps. Slow, controlled reps build more strength without weights.'],
    moves:['Glute bridges','Single-leg bridges','Bodyweight squats','Bulgarian split squats','Single-leg Romanian deadlifts','Jump squats / broad jumps'] },
  { k:'sdc', code:'SDC', name:'Sprint-Drag-Carry', unit:'time', higher:false,
    what:'Five 50 m shuttles (25 m out and back): sprint, drag a 90 lb sled backward, lateral shuffle, carry two 40 lb kettlebells, sprint.',
    why:'This tests speed, quick turns and work capacity. Bodyweight drills train each part: sprints, shuffles, bear crawls (for the drag) and fast, low-body work (for the carry).',
    steps:[
      ['Learn the turns', '6 x 10 m sprint, touch the line with hand and foot, sprint back. Walk back to rest.', 'You can turn fast without slowing to a stop.'],
      ['25 m shuttles', '5 x 25 m out and back at about 80% speed. Rest 60 sec.', 'Every rep is the same speed.'],
      ['Add the pieces', '3 rounds: 50 m sprint, 50 m backward bear crawl or backward run (drag), 50 m lateral shuffle. Rest 2 min.', 'You can finish 3 rounds without walking.'],
      ['Full bodyweight mock SDC', 'Sprint 50, backward bear crawl 50, shuffle 50, bear crawl or fast lunge walk 50 (carry), sprint 50. 2\u20133 rounds, rest 3 min.', 'Your round time drops each week.'],
      ['Race it', 'Time 1\u20132 all-out rounds once a week. Rest 4 min between.', 'You\u2019re ready for the real equipment on test day.']
    ],
    cues:['Stay low on every turn and push off hard with your outside leg.','Touch the line with your hand and foot every time, or the lane grader can make you redo it.','Shuffle with feet wide; don\u2019t cross your feet.','On test day, drag the sled walking backward with low hips and big steps.','Grip kettlebells tight and jog, don\u2019t walk.'],
    mistakes:['Sprinting the first leg so hard you have nothing left.','Standing up tall during turns (it slows you down).','Not practicing turns at all. Turns are free time savings.'],
    moves:['Shuttle sprints','Lateral shuffles','Bear crawls (forward and backward)','Walking lunges','Mountain climbers','Burpees'] }
];

// ---------- 8-week beginner plan (bodyweight only) ----------
const W = [1,2,3,4,5,6,7,8];
const FOCUS = [
  'Learn the movements. Easy effort, focus on form.',
  'Same exercises, a little more volume.',
  'Build consistency. Add a few reps or seconds.',
  'Lighter week. Do a practice self-test at the end of Day 3.',
  'Back to building. Harder versions, longer runs.',
  'Push volume. Run continuously.',
  'Peak week. Hardest sessions of the plan.',
  'Taper and test. Lighter work, then a full practice AFT.'
];
const pushDose = ['3 x 10 incline push-ups (counter height)','3 x 10 incline push-ups (bench / chair)','4 x 6 full or knee push-ups','3 x 8 push-ups','4 x 6 hand-release push-ups','5 x 8 hand-release push-ups','5 x 10 hand-release push-ups','2 x 8 easy hand-release push-ups'];
const plankDose = ['3 x 20 sec (knees OK)','3 x 30 sec','3 x 40 sec','3 x 45 sec','3 x 50 sec','3 x 60 sec','3 x 75 sec','2 x 45 sec'];
const legDose = [
  '3 x 10 hip hinges + 3 x 12 glute bridges + 3 x 10 squats',
  '3 x 12 glute bridges + 3 x 15 squats + 2 x 8 split squats per leg',
  '3 x 10 single-leg bridges per leg + 3 x 10 split squats per leg',
  '2 x 10 single-leg bridges + 2 x 10 split squats per leg',
  '3 x 8 Bulgarian split squats + 3 x 8 single-leg RDLs per leg',
  '4 x 8 Bulgarian split squats + 3 x 10 single-leg RDLs per leg',
  '3 x 5 jump squats, then 4 x 10 Bulgarian split squats + 3 x 10 single-leg RDLs',
  '2 x 10 squats + 2 x 8 single-leg bridges (easy)'];
const runA = ['20 min: jog 1 min / walk 1 min x 10','24 min: jog 2 min / walk 1 min x 8','25 min: jog 3 min / walk 1 min x 6','20 min easy jog (walk breaks OK)','25 min: jog 5 min / walk 1 min x 4','25 min nonstop easy jog','30 min nonstop easy jog','15 min easy jog'];
const runB = ['8 x 30 sec brisk / 90 sec walk','8 x 45 sec brisk / 90 sec walk','6 x 400 m at goal pace, walk 2 min between','Easy 15 min jog (no speed this week)','6 x 400 m slightly faster than goal pace','8 x 400 m at goal pace, walk 90 sec','4 x 800 m at goal pace, walk 2 min','15 min easy jog + 4 strides'];
const sdcDose = ['6 x 10 m turn drills (touch the line)','5 x 25 m shuttles at 80%, rest 60 sec','3 rounds: sprint 50 / backward bear crawl 50 / shuffle 50','2 rounds of a bodyweight mock SDC at 80%','3 rounds bodyweight mock SDC, rest 3 min','4 rounds bodyweight mock SDC, rest 3 min','2 all-out timed rounds, rest 4 min','Rest. Save it for test day.'];
const condDose = ['3 x 10 mountain climbers per side','3 x 15 m bear crawl','3 x 20 m bear crawl + 3 x 5 burpees','2 x 20 m bear crawl','3 x 25 m bear crawl + 3 x 8 burpees','4 x 25 m bear crawl + 3 x 10 burpees','3 x 25 m fast bear crawl + 3 x 10 burpees','\u2014'];

function plan(w) {
  const i = w - 1;
  const warm = { tag:'Warm-up', dose:'5 min brisk walk or easy jog + 10 squats, 10 lunges, 10 arm circles', how:'Get warm and loose before every session.' };
  const s1 = { day:1, title:'Strength', sub:'Legs & hips \u2022 Push-ups \u2022 Plank', ex:[ warm,
    { tag:'MDL', dose:legDose[i], how:'Builds deadlift strength without weights. Slow reps, flat back. Rest 60\u201390 sec.' },
    { tag:'HRP', dose:pushDose[i], how:'Rest 90 sec. Stop each set with 1\u20132 good reps left.' },
    { tag:'PLK', dose:`Forearm plank ${plankDose[i]}`, how:'Rest 60 sec. Perfect straight line only.' },
    { tag:'Core', dose:'2 x 10 dead bugs + 2 x 10 bird-dogs per side', how:'Protects your lower back.' } ] };
  const s2 = { day:2, title:'Run', sub:'Speed & stamina for the 2-mile', ex:[ warm,
    { tag:'2MR', dose:runB[i], how: i===3||i===7 ? 'Easy and relaxed.' : 'Your "work" run. Walk breaks are part of the plan. See the Guides tab for your goal pace.' },
    { tag:'Extra', dose:'5 min walk + 2 x 15 calf raises + hip and calf stretches', how:'Helps your legs recover and prevents shin pain.' } ] };
  const s3 = i === 7
    ? { day:3, title:'Practice AFT', sub:'Full mock test', ex:[ warm,
        { tag:'Test', dose:'Do all 5 in order: deadlift (or skip if no bar), push-ups, SDC, plank, 2-mile', how:'Rest about 5 min between events. Record your numbers in the Check tab.' },
        { tag:'Next', dose:'Restart at Week 5 and aim to beat every number.', how:'' } ] }
    : { day:3, title:'Speed & Core', sub:'Sprint-drag-carry drills \u2022 Easy run', ex:[ warm,
        { tag:'SDC', dose:sdcDose[i], how:'Touch each line with hand and foot. Stay low on turns.' },
        { tag:'SDC', dose:condDose[i], how:'Bear crawls train the sled drag; burpees build work capacity.' },
        { tag:'2MR', dose:runA[i], how:'Easy, conversational pace.' },
        { tag:'PLK', dose:`Plank ${plankDose[i]} + side plank 2 x 20 sec per side`, how:'Finish strong.' },
        ...(i === 3 ? [{ tag:'Test', dose:'Practice self-test: max push-ups in 2 min, max plank, timed 2-mile', how:'Save it in the Check tab to see your progress.' }] : []) ] };
  return [s1, s2, s3];
}

// ---------- State ----------
let done = store.get('aft.done', {});      // { "w-d-e": true }
let sessDone = store.get('aft.sess', {});   // { "w-d": true }
let log = store.get('aft.log', []);
let week = store.get('aft.week', 1);

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------- Render: plan ----------
function renderPlan() {
  $('#curWeek').textContent = week;
  $('#weekFocus').textContent = FOCUS[week - 1];
  const total = Object.values(sessDone).filter(Boolean).length;
  $('#doneCount').textContent = total;
  $('#planBar').style.width = (total / 24 * 100) + '%';
  $('#weekPicker').innerHTML = W.map(w => {
    const full = [1,2,3].every(d => sessDone[`${w}-${d}`]);
    return `<button role="tab" aria-selected="${w===week}" class="wk ${w===week?'active':''} ${full?'done':''}" data-w="${w}">W${w}</button>`;
  }).join('');
  $('#sessions').innerHTML = plan(week).map((s, idx) => {
    const key = `${week}-${s.day}`, complete = !!sessDone[key];
    const firstOpen = !complete && plan(week).findIndex(x => !sessDone[`${week}-${x.day}`]) === idx;
    return `<article class="session ${complete?'complete':''} ${firstOpen?'open':''}" data-key="${key}">
      <button class="s-head" aria-expanded="${firstOpen}">
        <span class="s-day">D${s.day}</span>
        <span class="s-title"><h3>${esc(s.title)}${complete?' \u2713':''}</h3><small>${esc(s.sub)}</small></span>
        <svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <div class="s-body">
        ${s.ex.map((e, j) => { const id = `${key}-${j}`; return `<div class="ex"><input type="checkbox" id="c${id}" data-id="${id}" ${done[id]?'checked':''}><label for="c${id}"><span class="tag">${esc(e.tag)}</span><span class="dose">${esc(e.dose)}</span>${e.how?`<span class="how">${esc(e.how)}</span>`:''}</label></div>`; }).join('')}
        <button class="btn ${complete?'':'primary'} check-done" data-sess="${key}">${complete?'Mark as not done':'Mark session complete'}</button>
      </div>
    </article>`;
  }).join('');
}
$('#weekPicker').addEventListener('click', e => { const b = e.target.closest('.wk'); if (!b) return; week = +b.dataset.w; store.set('aft.week', week); renderPlan(); });
$('#sessions').addEventListener('click', e => {
  const head = e.target.closest('.s-head');
  if (head) { const a = head.parentElement; a.classList.toggle('open'); head.setAttribute('aria-expanded', a.classList.contains('open')); return; }
  const b = e.target.closest('[data-sess]');
  if (b) {
    const k = b.dataset.sess; sessDone[k] = !sessDone[k]; store.set('aft.sess', sessDone);
    if (sessDone[k] && [1,2,3].every(d => sessDone[`${week}-${d}`]) && week < 8) { week++; store.set('aft.week', week); }
    renderPlan(); window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});
$('#sessions').addEventListener('change', e => { const c = e.target.closest('input[data-id]'); if (!c) return; done[c.dataset.id] = c.checked; store.set('aft.done', done); });

// ---------- Render: events ----------
function fmtMin(ev) { const m = minFor(ev.k); return ev.unit === 'lbs' ? m + ' lbs' : ev.unit === 'reps' ? m + ' reps' : m; }
function paceLine() {
  const t = toSec(minFor('run')); if (isNaN(t)) return '';
  const mile = t / 2, lap = t / 8;
  return `<div class="pace"><div><small>Your minimum</small><b>${minFor('run')}</b></div><div><small>Per mile</small><b>${fmt(mile)}</b></div><div><small>Per 400 m lap</small><b>${fmt(lap)}</b></div></div><p class="small muted">Use the per-lap time for your 400 m repeats. Once you beat it, aim 10\u201315 sec faster per lap.</p>`;
}
function renderEvents() {
  $('#eventList').innerHTML = EVENTS.map((ev, n) => `<article class="card ev-card">
    <h3><span class="ev-code">${ev.code}</span>${esc(ev.name)}</h3>
    <p>${esc(ev.what)}</p>
    <span class="min-pill">60-point minimum: <b>${fmtMin(ev)}</b> ${ev.higher ? '(or more)' : '(or faster)'}</span>
    ${ev.k === 'run' ? paceLine() : ''}
    <details ${n === 0 ? 'open' : ''}><summary>Step-by-step: how to get better</summary>
      <p class="why">${esc(ev.why)}</p>
      <ol class="steps">${ev.steps.map(([t, d, m]) => `<li><strong>${esc(t)}</strong><span>${esc(d)}</span><em>Move on when: ${esc(m)}</em></li>`).join('')}</ol>
    </details>
    <details><summary>Good form</summary><ul>${ev.cues.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>
    <details><summary>Common mistakes</summary><ul>${ev.mistakes.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>
    <details><summary>Best bodyweight exercises</summary><div class="chips">${ev.moves.map(t => `<span>${esc(t)}</span>`).join('')}</div></details>
  </article>`).join('');
}

// ---------- Check ----------
function parseVal(ev, raw) { if (raw == null || String(raw).trim() === '') return NaN; return ev.unit === 'time' ? toSec(raw) : Number(raw); }
function evaluate(vals) {
  return EVENTS.map(ev => {
    const v = parseVal(ev, vals[ev.k]);
    if (isNaN(v)) return { ev, empty: true };
    const m = ev.unit === 'time' ? toSec(minFor(ev.k)) : minFor(ev.k);
    const pass = ev.higher ? v >= m : v <= m;
    const diff = Math.abs(v - m);
    const gapTxt = pass ? 'At or above minimum' :
      ev.unit === 'time' ? (ev.higher ? `${fmt(diff)} more to go` : `${fmt(diff)} faster needed`) :
      `${diff} ${ev.unit} more to go`;
    return { ev, v, pass, gapTxt, show: ev.unit === 'time' ? fmt(v) : v + ' ' + ev.unit };
  });
}
function renderCheck(res) {
  const filled = res.filter(r => !r.empty);
  if (!filled.length) { $('#checkResult').innerHTML = '<p class="empty">Enter at least one event above to see where you stand.</p>'; return; }
  const all = filled.length === 5, allPass = filled.every(r => r.pass);
  const std = profile && profile.std === 'combat';
  const sum = all ? (allPass
      ? `<div class="summary pass">All 5 events at or above 60 points.${std ? ' Combat MOS also needs 350 total, so keep pushing past the minimums.' : ' That meets the 300-point general standard.'}</div>`
      : `<div class="summary fail">Not passing yet \u2014 every event needs 60+ points. Focus on the red ones.</div>`) : '';
  $('#checkResult').innerHTML = sum + filled.map(r => `<div class="res"><div><strong>${esc(r.ev.name)}</strong><div class="gap">${esc(r.gapTxt)} \u2022 min ${fmtMin(r.ev)}</div></div><div class="row" style="align-items:center"><span class="v">${esc(r.show)}</span><span class="badge ${r.pass?'pass':'fail'}">${r.pass?'Pass':'Below'}</span></div></div>`).join('');
}
const formVals = () => Object.fromEntries(new FormData($('#checkForm')));
$('#checkForm').addEventListener('submit', e => { e.preventDefault(); renderCheck(evaluate(formVals())); });
$('#saveTest').addEventListener('click', () => {
  const v = formVals(); const r = evaluate(v);
  if (r.every(x => x.empty)) { renderCheck(r); return; }
  log.unshift({ date: new Date().toISOString().slice(0, 10), vals: v }); store.set('aft.log', log);
  renderCheck(r); renderLog();
});
function renderLog() {
  if (!log.length) { $('#log').innerHTML = '<p class="empty">No tests saved yet. Do a practice test in Week 1 to get your baseline, then again in Weeks 4 and 8.</p>'; return; }
  $('#log').innerHTML = log.map((t, i) => {
    const r = evaluate(t.vals);
    return `<div class="card log-item"><div class="row"><strong>${esc(t.date)}</strong><button class="link-btn" data-del="${i}">Delete</button></div>
      <div class="log-grid">${r.map(x => `<div><small>${x.ev.code}</small><span class="${x.empty?'':x.pass?'ok':'no'}">${x.empty?'\u2014':esc(x.show)}</span></div>`).join('')}</div></div>`;
  }).join('');
}
$('#log').addEventListener('click', e => { const b = e.target.closest('[data-del]'); if (!b) return; log.splice(+b.dataset.del, 1); store.set('aft.log', log); renderLog(); });

// ---------- Timer ----------
let mode = 'hrp', t0 = 0, elapsed = 0, raf = 0, running = false, reps = 0;
const HRP_LEN = 120;
function beep(f = 880, d = .15) { try { const a = beep.ctx || (beep.ctx = new (window.AudioContext || window.webkitAudioContext)()); const o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.2, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d); o.start(); o.stop(a.currentTime + d); } catch {} }
function setMode(m) {
  mode = m; resetTimer();
  document.querySelectorAll('.seg-btn').forEach(b => { b.classList.toggle('active', b.dataset.mode === m); b.setAttribute('aria-selected', b.dataset.mode === m); });
  $('#repBtn').hidden = m !== 'hrp';
  $('#timerLabel').textContent = m === 'hrp' ? 'Hand-release push-ups \u2014 as many as you can' : m === 'plk' ? 'Plank \u2014 hold as long as you can' : 'Stopwatch \u2014 sprints, SDC, runs';
  updateTarget();
}
function updateTarget() {
  $('#timerTarget').textContent = mode === 'hrp' ? `Your minimum: ${minFor('hrp')} reps` : mode === 'plk' ? `Your minimum: ${minFor('plk')}` : `SDC minimum: ${minFor('sdc')} \u2022 2-mile minimum: ${minFor('run')}`;
}
function draw() {
  const now = running ? elapsed + (performance.now() - t0) / 1000 : elapsed;
  const c = $('#clock');
  if (mode === 'hrp') {
    const left = HRP_LEN - now; c.textContent = fmt(Math.ceil(Math.max(0, left)));
    c.classList.toggle('warn', left <= 15 && left > 0);
    if (left <= 0 && running) { running = false; elapsed = HRP_LEN; beep(660, .6); $('#startBtn').textContent = 'Done'; }
  } else {
    c.textContent = fmt(Math.floor(now));
    c.classList.toggle('hit', mode === 'plk' && now >= toSec(minFor('plk')));
  }
  if (running) raf = requestAnimationFrame(draw);
}
function resetTimer() { running = false; cancelAnimationFrame(raf); elapsed = 0; reps = 0; $('#repCount').textContent = 0; $('#startBtn').textContent = 'Start'; $('#clock').classList.remove('warn', 'hit'); draw(); }
$('#startBtn').addEventListener('click', () => {
  if (mode === 'hrp' && elapsed >= HRP_LEN) return;
  if (running) { elapsed += (performance.now() - t0) / 1000; running = false; cancelAnimationFrame(raf); $('#startBtn').textContent = 'Resume'; }
  else { t0 = performance.now(); running = true; beep(); $('#startBtn').textContent = 'Pause'; draw(); }
});
$('#resetBtn').addEventListener('click', resetTimer);
$('#repBtn').addEventListener('click', () => { if (!running && elapsed === 0) $('#startBtn').click(); if (mode === 'hrp' && elapsed >= HRP_LEN) return; reps++; $('#repCount').textContent = reps; if (navigator.vibrate) navigator.vibrate(15); });
document.querySelector('.seg').addEventListener('click', e => { const b = e.target.closest('.seg-btn'); if (b) setMode(b.dataset.mode); });

// ---------- Profile ----------
$('#ageSel').innerHTML = AGES.map(a => `<option value="${a}">${a}</option>`).join('');
function renderProfile() {
  const p = profile;
  $('#profileSummary').textContent = p ? `${p.sex === 'M' ? 'Male' : 'Female'} \u2022 ${p.age} \u2022 ${p.std === 'combat' ? 'Combat' : 'General'}` : 'Set profile';
  $('#checkFor').textContent = p ? `${p.std === 'combat' ? 'Combat standard' : (p.sex === 'M' ? 'Male' : 'Female')}, age ${p.age}` : 'male, age 17\u201321 (set your profile)';
}
function openProfile() {
  const f = $('#profileForm'), p = profile || { age:'17-21', sex:'M', std:'general' };
  f.age.value = p.age; f.querySelector(`[name=sex][value=${p.sex}]`).checked = true; f.querySelector(`[name=std][value=${p.std}]`).checked = true;
  $('#profileDlg').showModal();
}
$('#profileBtn').addEventListener('click', openProfile);
$('#profileForm').addEventListener('submit', () => {
  const f = $('#profileForm');
  profile = { age: f.age.value, sex: f.querySelector('[name=sex]:checked').value, std: f.querySelector('[name=std]:checked').value };
  store.set('aft.profile', profile); renderAll();
});

// ---------- Tabs ----------
document.querySelector('.tabs').addEventListener('click', e => {
  const b = e.target.closest('.tab'); if (!b) return;
  document.querySelectorAll('.tab').forEach(x => { x.classList.toggle('active', x === b); x.toggleAttribute('aria-current', x === b); });
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + b.dataset.view));
  window.scrollTo(0, 0);
});

function renderAll() { renderProfile(); renderPlan(); renderEvents(); renderLog(); renderCheck([]); updateTarget(); draw(); }
renderAll();
$('#checkResult').innerHTML = '';
setMode('hrp');
if (!profile) setTimeout(openProfile, 300);
})();
