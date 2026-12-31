(() => {
'use strict';

// ---------- Persistent state: localStorage, memory fallback if blocked ----------
const mem = {};
const store = {
  get(k, d) {
    if (k in mem) return mem[k];
    try {
      const raw = localStorage.getItem(k);
      if (raw == null) return d;
      const v = JSON.parse(raw);
      // Corrupt / wrong-shape data falls back to the default, never blanks the app.
      if (Array.isArray(d) !== Array.isArray(v)) return d;
      if (d && typeof d === 'object' && !Array.isArray(d) && (!v || typeof v !== 'object' || Array.isArray(v))) return d;
      if (typeof d === 'number' && typeof v !== 'number') return d;
      mem[k] = v; return v;
    } catch (e) { try { const bad = localStorage.getItem(k); if (bad && !localStorage.getItem(k + '-corrupt-backup')) localStorage.setItem(k + '-corrupt-backup', bad); } catch (e2) {} return d; }
  },
  set(k, v) {
    mem[k] = v;
    try { localStorage.setItem(k, JSON.stringify(v)); return true; }
    catch (e) { if (!store._warned) { store._warned = true; setTimeout(() => alert('Could not save on this phone. Progress works now but will not stay after closing. Free up space.'), 50); } return false; }
  }
};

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
const toSec = s => { if (s == null || s === '') return NaN; s = String(s).trim();
  if (!s.includes(':')) { const n = +s; return isFinite(n) && n > 0 ? n * 60 : NaN; }
  const p = s.split(':'); if (p.length !== 2 || !/^\d+$/.test(p[0]) || !/^\d{1,2}$/.test(p[1]) || +p[1] > 59) return NaN;
  return (+p[0]) * 60 + (+p[1]); };
const fmt = sec => { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };

let profile = store.get('aft.profile', null);
if (!profile || typeof profile !== 'object' || Array.isArray(profile) ||
    !AGES.includes(profile.age) || !['M', 'F'].includes(profile.sex) ||
    !['general', 'combat'].includes(profile.std)) profile = null;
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
if (!done || typeof done !== 'object' || Array.isArray(done)) done = {};
if (!sessDone || typeof sessDone !== 'object' || Array.isArray(sessDone)) sessDone = {};
week = Number.isInteger(week) && week >= 1 && week <= 8 ? week : 1;
log = (Array.isArray(log) ? log : []).filter(t => t && typeof t === 'object' && !Array.isArray(t) &&
  typeof t.date === 'string' && t.vals && typeof t.vals === 'object' && !Array.isArray(t.vals));

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------- Tap-to-open exercise examples (original black silhouettes) ----------
const POSES = {
  run:[[100,38,88,78],[88,78,58,104],[58,104,66,132],[88,78,118,96],[118,96,142,84],[100,42,72,62],[72,62,54,50],[100,42,128,58],[128,58,146,74]],
  walk:[[100,38,94,80],[94,80,72,108],[72,108,66,136],[94,80,116,104],[116,104,124,134],[100,44,76,66],[100,44,124,64]],
  squat:[[92,52,104,84],[104,84,72,96],[72,96,70,134],[104,84,128,98],[128,98,132,134],[92,56,62,66],[92,56,124,64]],
  lunge:[[96,40,92,80],[92,80,64,92],[64,92,60,132],[92,80,122,98],[122,98,148,128],[96,46,72,68],[96,46,120,66]],
  hinge:[[78,48,112,76],[112,76,104,112],[104,112,102,140],[112,76,130,108],[130,108,134,140],[80,52,96,92],[96,92,94,118]],
  bridge:[[54,124,100,94],[100,94,132,112],[132,112,134,138],[100,94,118,118],[118,118,110,138],[58,122,88,132]],
  plank:[[62,66,124,86],[62,66,58,112],[58,112,84,112],[124,86,158,104],[158,104,166,122]],
  sideplank:[[66,58,122,92],[66,58,54,112],[54,112,78,112],[122,92,162,108],[66,62,92,34],[92,34,112,26]],
  pushup:[[58,72,128,92],[58,72,52,116],[128,92,162,106],[162,106,170,122]],
  incline:[[66,58,128,84],[66,58,44,84],[128,84,162,100],[162,100,170,120]],
  kneepush:[[62,66,118,96],[62,66,56,112],[118,96,146,116],[146,116,138,132]],
  pike:[[66,116,104,66],[104,66,140,104],[140,104,146,132],[66,116,66,134]],
  dip:[[92,44,96,84],[92,48,70,74],[70,74,68,104],[96,84,126,92],[126,92,128,128],[96,84,112,108],[112,108,104,130]],
  deadbug:[[60,112,116,104],[64,110,48,78],[116,104,132,70],[116,104,148,92],[64,110,84,82]],
  birddog:[[64,84,122,80],[64,84,40,66],[64,88,62,122],[122,80,158,66],[122,84,124,120]],
  hollow:[[48,104,96,116],[96,116,150,92],[52,102,30,76],[96,116,132,126]],
  bear:[[62,72,122,64],[62,72,54,116],[122,64,142,92],[142,92,138,120],[62,72,84,104],[84,104,76,122]],
  shuffle:[[96,42,88,80],[88,80,58,104],[58,104,44,130],[88,80,120,100],[120,100,140,128],[96,48,64,58],[96,48,130,56]],
  burpee:[[58,78,116,70],[58,78,50,118],[116,70,146,54],[146,54,168,66]],
  calf:[[100,36,100,82],[100,82,92,118],[92,118,88,138],[100,82,110,118],[110,118,116,138],[100,44,74,62],[100,44,126,62]],
  stretch:[[100,40,98,82],[98,82,76,110],[76,110,66,136],[98,82,122,104],[122,104,146,96],[100,46,72,30],[100,46,130,34]],
  armcircle:[[100,38,100,82],[100,82,86,116],[86,116,84,140],[100,82,114,116],[114,116,118,140],[100,46,62,36],[100,46,138,36]],
  deadlift:[[84,52,112,78],[112,78,102,110],[102,110,100,138],[112,78,128,108],[128,108,132,138],[86,56,96,96],[96,96,94,120]],
  carry:[[98,38,94,80],[94,80,70,104],[70,104,62,132],[94,80,118,100],[118,100,132,128],[98,46,74,74],[74,74,72,98],[98,46,122,72],[122,72,126,96]],
  jump:[[96,34,92,72],[92,72,66,92],[66,92,58,118],[92,72,120,88],[120,88,140,110],[96,40,64,24],[96,40,130,22]],
  stand:[[100,36,100,82],[100,82,88,116],[88,116,86,140],[100,82,112,116],[112,116,116,140],[100,46,72,68],[100,46,128,68]],
  rest:[[70,116,126,110],[74,114,58,92],[126,110,150,124],[84,112,104,132]]
};
const HEADS = {run:[104,28],walk:[102,28],squat:[88,42],lunge:[98,30],hinge:[70,40],bridge:[42,120],plank:[52,58],sideplank:[58,50],pushup:[50,64],incline:[58,50],kneepush:[54,58],pike:[108,58],dip:[92,34],deadbug:[50,108],birddog:[54,78],hollow:[40,100],bear:[52,66],shuffle:[98,32],burpee:[50,72],calf:[100,26],stretch:[100,30],armcircle:[100,28],deadlift:[76,44],carry:[100,28],jump:[98,24],stand:[100,26],rest:[60,108]};
const PROPS = {
  incline:'<rect x="18" y="82" width="34" height="8" fill="#111"/><rect x="24" y="90" width="6" height="42" fill="#111"/><rect x="42" y="90" width="6" height="42" fill="#111"/>',
  dip:'<rect x="38" y="100" width="52" height="8" fill="#111"/><rect x="44" y="108" width="6" height="28" fill="#111"/><rect x="78" y="108" width="6" height="28" fill="#111"/>',
  deadlift:'<circle cx="72" cy="126" r="17" fill="#111"/><circle cx="140" cy="126" r="17" fill="#111"/><rect x="72" y="122" width="68" height="7" fill="#111"/>',
  carry:'<circle cx="70" cy="110" r="11" fill="#111"/><circle cx="128" cy="108" r="11" fill="#111"/>',
  shuffle:'<rect x="24" y="136" width="152" height="4" fill="#111" opacity=".25"/>',
  run:'<rect x="16" y="138" width="168" height="4" fill="#111" opacity=".25"/>'
};
function fig(pose){
  const seg=(POSES[pose]||POSES.stand).map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#111" stroke-width="15" stroke-linecap="round"/>`).join('');
  const [hx,hy]=HEADS[pose]||HEADS.stand;
  return `<svg class="ex-fig" viewBox="0 0 200 155" role="img" aria-label="Exercise silhouette">${PROPS[pose]||''}${seg}<circle cx="${hx}" cy="${hy}" r="12" fill="#111"/></svg>`;
}
const EXAMPLES = [
 ['Hand-release push-up',/hand-release/i,'pushup',['Start in push-up position, body straight head to heels.','Lower until chest touches ground. Lift hands, arms out to sides (T position).','Hands back under shoulders, push up together. Rest only in up position.'],'Hips sagging = rep does not count.'],
 ['Incline push-up',/incline push/i,'incline',['Hands on counter, bench or chair, body straight.','Lower chest to the edge, elbows about 45 degrees back.','Push away until arms are straight.'],'Lower surface = harder.'],
 ['Wall push-up',/wall push/i,'incline',['Stand arm-length from wall, hands flat at shoulder height.','Bend elbows, bring chest toward wall, body straight.','Push back to start.'],'Step feet back to make it harder.'],
 ['Knee push-up',/knee push/i,'kneepush',['Knees on ground, hands under shoulders, straight line knees to head.','Lower chest to ground.','Push up, squeeze glutes.'],'Use to finish a set with good form.'],
 ['Pike push-up',/pike/i,'pike',['Hips high, body like upside-down V, hands under shoulders.','Bend elbows, head toward ground between hands.','Push back up.'],'Trains shoulders.'],
 ['Chair / bench dip',/dip/i,'dip',['Hands on chair edge behind you, legs out front.','Lower until upper arms are about parallel.','Push through palms to straighten arms.'],'Keep chest up, shoulders down.'],
 ['Slow negative push-up',/negative/i,'pushup',['Start at top of push-up.','Lower slowly for 3-5 seconds, body straight.','Reset at top (knees OK) and repeat.'],'Control is the workout.'],
 ['Push-up',/push-?up/i,'pushup',['Hands just outside shoulders, body straight.','Lower chest to ground, elbows 45 degrees back.','Push up, squeeze glutes and belly.'],'Stop set with 1-2 good reps left.'],
 ['Bulgarian split squat',/bulgarian/i,'lunge',['Back foot up on chair, front foot far enough forward.','Drop straight down, front knee tracks over toes.','Drive through front heel to stand.'],'Slow: 3 seconds down.'],
 ['Split squat',/split squat/i,'lunge',['Staggered stance, torso tall.','Drop back knee toward ground.','Push through front foot to stand. Finish leg, switch.'],'Most weight on front leg.'],
 ['Single-leg bridge',/single-leg bridge/i,'bridge',['On back, one foot flat, other leg up.','Drive through heel, lift hips level.','Lower slowly. Finish side, switch.'],'Do not let hips twist.'],
 ['Glute bridge',/glute bridge|bridges/i,'bridge',['On back, knees bent, feet flat hip-width.','Push through heels, lift hips, squeeze glutes.','Lower slowly to ground.'],'Ribs down, do not arch back.'],
 ['Single-leg Romanian deadlift',/single-leg rdl|romanian/i,'hinge',['Stand on one leg, soft knee.','Hinge hips back, other leg reaches behind, back flat.','Squeeze glute to stand tall. Switch legs.'],'Move slow for balance.'],
 ['Hip hinge / good morning',/hip hinge|good morning/i,'hinge',['Hands on hips, feet hip-width, soft knees.','Push butt back, flat back, chest proud.','Squeeze glutes to stand tall.'],'This is the deadlift pattern.'],
 ['Jump squat',/jump squat/i,'jump',['Squat down, hips back.','Jump up tall, arms swing.','Land soft, knees out, straight into next rep.'],'Quiet landing = good landing.'],
 ['Broad jump',/broad jump/i,'jump',['Hinge and swing arms back.','Jump forward as far as you can.','Land soft on both feet, stand tall.'],'Walk back, reset every rep.'],
 ['Squat',/squat/i,'squat',['Feet shoulder-width, toes slightly out.','Sit hips down and back, chest up, knees track toes.','Drive through whole foot to stand.'],'Heels stay on ground.'],
 ['Side plank',/side plank/i,'sideplank',['Forearm under shoulder, body in one straight line.','Lift hips, top arm up or on hip.','Hold, breathe, switch sides.'],'Do not roll forward.'],
 ['Plank shoulder tap',/shoulder tap/i,'plank',['High plank, feet wide.','Tap opposite shoulder, hips still.','Alternate sides slowly.'],'Wider feet = steadier.'],
 ['Forearm plank',/plank/i,'plank',['Elbows under shoulders, forearms flat.','Straight line head to heels, squeeze glutes and thighs.','Breathe slow, hold. Knees down if form breaks.'],'Hips sagging or piking ends test.'],
 ['Dead bug',/dead bug/i,'deadbug',['On back, arms up, knees bent 90 degrees.','Lower opposite arm and leg, back pressed to floor.','Return, switch sides.'],'Slow. Exhale as you reach.'],
 ['Bird-dog',/bird-dog/i,'birddog',['Hands and knees, back flat.','Reach opposite arm and leg long.','Return, switch. Hips stay level.'],'Imagine balancing a cup on your back.'],
 ['Hollow hold',/hollow/i,'hollow',['On back, arms overhead, legs straight low.','Press lower back into floor, lift shoulders.','Hold and breathe. Bend knees if back lifts.'],'Small shape, big core work.'],
 ['Bear crawl',/bear crawl/i,'bear',['Hands under shoulders, knees bent just off ground.','Crawl opposite hand and foot together.','Hips low and level, forward and backward.'],'Trains the sled drag.'],
 ['Lateral shuffle',/shuffle/i,'shuffle',['Athletic stance, feet wide.','Shuffle sideways, push off outside leg.','Do not cross feet. Touch line, come back.'],'Stay low on turns.'],
 ['Mountain climber',/mountain climber/i,'bear',['High plank, body straight.','Drive knees to chest one at a time, fast.','Hips level, hands under shoulders.'],'Fast feet, quiet upper body.'],
 ['Burpee',/burpee/i,'burpee',['Drop to plank, chest to ground if able.','Jump feet in, stand and jump.','Land soft, go again.'],'Pace it, keep moving.'],
 ['Shuttle sprint / turn drill',/shuttle|turn drill|sprint/i,'run',['Sprint to line, stay low.','Touch line with hand and foot.','Push off outside leg, sprint back.'],'Turns are free time savings.'],
 ['Mock sprint-drag-carry',/mock sdc|sprint-drag|\bsdc\b|timed rounds/i,'carry',['Sprint 50 m. Backward bear crawl 50 m (drag).','Shuffle 50 m. Bear crawl or lunge walk 50 m (carry).','Sprint final 50 m. Touch every line.'],'Test day: 90 lb sled, two 40 lb kettlebells.'],
 ['Deadlift',/deadlift/i,'deadlift',['Feet hip-width inside hex bar, grip handles at sides.','Brace belly, flat back, chest proud.','Push floor away, stand tall, squeeze glutes. Lower with control.'],'No jerking. Practice with bar before test if possible.'],
 ['Calf raise',/calf raise/i,'calf',['Stand tall, hold wall for balance if needed.','Rise onto toes as high as you can.','Lower slowly below start if on a step.'],'Pause 1 second at top.'],
 ['Arm circles',/arm circle/i,'armcircle',['Arms out to sides.','Small circles forward 10, backward 10.','Grow circles bigger as shoulders warm up.'],'Easy warm-up pace.'],
 ['Hip and calf stretch',/stretch/i,'stretch',['Calf: heel down, lean into wall, hold 30 sec per side.','Hip: lunge position, squeeze back glute, hold 30 sec.','Breathe, no bouncing.'],'Gentle pull, never sharp pain.'],
 ['Walking lunge',/walking lunge|lunge/i,'lunge',['Step forward, drop back knee toward ground.','Drive through front heel into next step.','Torso tall, alternate legs.'],'Knee tracks over toes.'],
 ['Strides',/stride/i,'run',['After easy run, pick smooth fast pace.','20 seconds fast but relaxed, tall form.','Walk back, repeat. Not a sprint.'],'Fast and smooth, not all-out.'],
 ['Skipping / A-skip',/skipping|a-skip/i,'run',['Skip tall, drive knee up to hip height.','Opposite arm swings, land on ball of foot.','Stay light and rhythmic.'],'Builds running form.'],
 ['Run / jog / walk',/jog|run|brisk|400 m|800 m|walk/i,'run',['Tall posture, eyes ahead, slight lean from ankles.','Short quick steps landing under hips.','Easy pace = can talk in full sentences. Walk breaks are planned.'],'80% of running should feel easy.'],
 ['Practice test',/self-test|practice aft|all 5 in order|restart at week/i,'stand',['Do events in order: deadlift, push-ups, SDC, plank, 2-mile.','Rest about 5 minutes between events.','Record numbers in Check tab.'],'Start slightly slower than goal pace.'],
 ['Grease the groove',/grease/i,'pushup',['One easy push-up set, well short of failure.','Repeat several times through the day.','Fresh reps only, perfect form.'],'Frequent practice builds reps fast.'],
 ['Rest',/^\s*(rest\b|—$)|save it for test/i,'rest',['No hard training today.','Easy walk, stretch, sleep, eat protein.','Body gets faster while recovering.'],'Rest is part of the plan.']
];
function findExamples(text){
  const found=[], seen=new Set();
  for(const [name,re,pose,steps,tip] of EXAMPLES){
    if(re.test(text) && !seen.has(name)){ seen.add(name); found.push({name,pose,steps,tip}); }
  }
  const names=new Set(found.map(x=>x.name));
  const drop=(generic,specifics)=>{ if(specifics.some(n=>names.has(n))){ const i=found.findIndex(x=>x.name===generic); if(i>=0)found.splice(i,1); } };
  drop('Push-up',['Hand-release push-up','Incline push-up','Wall push-up','Knee push-up','Pike push-up','Slow negative push-up','Grease the groove']);
  drop('Squat',['Bulgarian split squat','Split squat','Jump squat']);
  drop('Split squat',['Bulgarian split squat']);
  drop('Glute bridge',['Single-leg bridge']);
  drop('Forearm plank',['Side plank','Plank shoulder tap']);
  drop('Deadlift',['Single-leg Romanian deadlift']);
  drop('Run / jog / walk',['Walking lunge','Skipping / A-skip','Strides','Shuttle sprint / turn drill']);
  return found.length ? found.slice(0,6) : [{name:'Exercise',pose:'stand',steps:['Follow the dose shown.','Move slow with good form.','Stop if sharp pain.'],tip:'Form first, speed later.'}];
}
function openExample(dose){
  const list=findExamples(dose);
  $('#exTitle').textContent = list.length===1 ? list[0].name : 'Examples';
  $('#exDose').textContent = dose;
  $('#exBody').innerHTML = list.map(x=>`<div class="ex-card"><h3>${esc(x.name)}</h3>${fig(x.pose)}<ol>${x.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p class="ex-tip"><b>Tip:</b> ${esc(x.tip)}</p></div>`).join('');
  const d=$('#exDlg'); try { if(!d.open) d.showModal(); } catch (e) {} d.scrollTop=0;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('.ex-btn'); if(b){ openExample(b.dataset.ex||''); return; }
  if(e.target.id==='exClose') $('#exDlg').close();
  if(e.target.id==='exDlg') $('#exDlg').close();
});

// ---------- Render: plan ----------
function renderPlan() {
  $('#curWeek').textContent = week;
  $('#weekFocus').textContent = FOCUS[week - 1];
  const total = W.reduce((n, w) => n + [1,2,3].filter(d => sessDone[`${w}-${d}`]).length, 0);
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
        ${s.ex.map((e, j) => { const id = `${key}-${j}`; return `<div class="ex"><input type="checkbox" id="c${id}" data-id="${id}" ${done[id]?'checked':''}><label for="c${id}"><span class="tag">${esc(e.tag)}</span><span class="dose">${esc(e.dose)}</span>${e.how?`<span class="how">${esc(e.how)}</span>`:''}</label><button type="button" class="ex-btn" data-ex="${esc(e.dose)}" aria-label="See example">Example</button></div>`; }).join('')}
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
      <ol class="steps">${ev.steps.map(([t, d, m]) => `<li><strong>${esc(t)}</strong><span>${esc(d)}</span><em>Move on when: ${esc(m)}</em><button type="button" class="ex-btn" data-ex="${esc(t+' '+d)}">Example</button></li>`).join('')}</ol>
    </details>
    <details><summary>Good form</summary><ul>${ev.cues.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>
    <details><summary>Common mistakes</summary><ul>${ev.mistakes.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>
    <details><summary>Best bodyweight exercises</summary><div class="chips">${ev.moves.map(t => `<button type="button" class="ex-btn" data-ex="${esc(t)}">${esc(t)}</button>`).join('')}</div></details>
  </article>`).join('');
}

// ---------- Check ----------
function parseVal(ev, raw) { if (raw == null || String(raw).trim() === '') return NaN;
  if (ev.unit === 'time') return toSec(raw);
  const n = Number(raw); if (!isFinite(n) || n < 0) return NaN;
  return ev.unit === 'reps' ? (Number.isInteger(n) ? n : NaN) : n; }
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
  const _d = new Date(), localDate = _d.getFullYear() + '-' + String(_d.getMonth() + 1).padStart(2, '0') + '-' + String(_d.getDate()).padStart(2, '0');
  log.unshift({ date: localDate, vals: v }); store.set('aft.log', log);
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
function beep(f = 880, d = .15) { try { const a = beep.ctx || (beep.ctx = new (window.AudioContext || window.webkitAudioContext)()); if (a.state === 'suspended' && a.resume) a.resume(); const o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.2, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d); o.start(); o.stop(a.currentTime + d); } catch {} }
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
$('#repBtn').addEventListener('click', () => { if (!running && elapsed === 0) $('#startBtn').click(); if (!running || (mode === 'hrp' && elapsed >= HRP_LEN)) return; reps++; $('#repCount').textContent = reps; if (navigator.vibrate) navigator.vibrate(15); });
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
  const dlg = $('#profileDlg'); try { if (!dlg.open) dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); }
}
$('#profileBtn').addEventListener('click', openProfile);
$('#profileForm').addEventListener('submit', (e) => {
  if (e.submitter && e.submitter.value === 'cancel') return;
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

function renderAll() { renderProfile(); renderPlan(); renderEvents(); renderLog(); const v = formVals(); if (Object.values(v).some(x => String(x).trim())) renderCheck(evaluate(v)); else $('#checkResult').innerHTML = ''; updateTarget(); draw(); }
renderAll();
setMode('hrp');
if (!profile) setTimeout(openProfile, 300);
})();
