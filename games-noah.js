
/* Noah New Games add-on for Family Games (v87: Kids Math games; v86 real planets/animal sounds; v85 Solar System + drag Color Mixing Lab).
   Vanilla layer over the bundled app: existing games untouched.
   Stars/levels save into the same results store the app already uses
   (family-games-public-results), so Noah's total stars include these. */
(function () {
  'use strict';
  if (typeof window !== 'undefined') {
    if (window.__ng2Loaded) return;
    window.__ng2Loaded = true;
  }

  /* ---------- helpers ---------- */
  function mulberry(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
  function shuffle(rng, arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function sample(rng, arr, n, exclude) {
    var pool = arr.filter(function (x) { return !exclude || exclude.indexOf(x) < 0; });
    return shuffle(rng, pool).slice(0, n);
  }
  /* choices: correct item + distractors, shuffled; returns {options, answer} */
  function makeChoices(rng, correct, pool, count, keyFn) {
    var key = keyFn || function (x) { return x; };
    var seen = {}, distract = [];
    shuffle(rng, pool).forEach(function (x) {
      if (key(x) !== key(correct) && !seen[key(x)] && distract.length < count - 1) {
        seen[key(x)] = 1; distract.push(x);
      }
    });
    var options = shuffle(rng, [correct].concat(distract));
    return { options: options, answer: options.indexOf(correct) };
  }
  /* Smooth difficulty ramp, Level 1 easy -> Level 100 hard, no failing:
     more choices, more rounds, similar-looking distractors, reverse and
     multi-step questions at higher levels, optional timer from Level 30. */
  function tier(level) { return level < 10 ? 0 : level < 25 ? 1 : level < 45 ? 2 : level < 65 ? 3 : level < 85 ? 4 : 5; }
  function choiceCount(level) { return level < 6 ? 2 : level < 18 ? 3 : level < 40 ? 4 : level < 70 ? 5 : 6; }
  function roundCount(level) { return level < 10 ? 4 : level < 25 ? 5 : level < 45 ? 6 : level < 65 ? 8 : level < 85 ? 10 : 12; }
  function timerSecs(level) { return level < 30 ? 0 : Math.max(8, 30 - Math.floor((level - 30) / 3)); }
  function diffLabel(level) {
    return level < 10 ? '🌱 Easy' : level < 25 ? '🌿 Growing' : level < 45 ? '🌳 Tricky' :
      level < 65 ? '🔥 Hard' : level < 85 ? 'Expert' : '👑 Master';
  }
  function hexRgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function colorDist(a, b) {
    var x = hexRgb(a), y = hexRgb(b);
    return Math.sqrt((x[0] - y[0]) * (x[0] - y[0]) + (x[1] - y[1]) * (x[1] - y[1]) + (x[2] - y[2]) * (x[2] - y[2]));
  }
  /* like makeChoices, but distractors are the MOST SIMILAR items first
     (simFn higher = more similar), with a little rng jitter so it varies */
  function makeSimilarChoices(rng, correct, pool, count, simFn, keyFn) {
    var key = keyFn || function (x) { return x; };
    var seen = {}, scored = [];
    pool.forEach(function (x) {
      if (key(x) === key(correct) || seen[key(x)]) return;
      seen[key(x)] = 1;
      scored.push({ x: x, score: simFn(x) + rng() * 0.35 });
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    var distract = scored.slice(0, count - 1).map(function (d) { return d.x; });
    var options = shuffle(rng, [correct].concat(distract));
    return { options: options, answer: options.indexOf(correct) };
  }
  function wordSim(a, b) {
    var s = 0;
    if (a[0] === b[0]) s += 2;
    if (a[a.length - 1] === b[b.length - 1]) s += 1;
    s -= Math.abs(a.length - b.length) * 0.4;
    for (var i = 0; i < a.length; i++) if (b.indexOf(a[i]) >= 0) s += 0.15;
    return s;
  }

  /* ---------- content ---------- */
  var COLORS = {
    red: '#e23b3b', blue: '#2f6fd0', yellow: '#f5c400', white: '#ffffff',
    black: '#2b2b2b', green: '#2e9e5b', orange: '#f08c00', purple: '#7b4fd0',
    pink: '#ff8fb3', gray: '#9aa0a6', brown: '#8a5a2b', lightblue: '#7ec8f7',
    lightgreen: '#8fe388', cream: '#fff3c4', darkgreen: '#1c6b3f',
    darkblue: '#1d3f8f', teal: '#0e9594', peach: '#ffc49b', lavender: '#c9b8f5',
    maroon: '#8f2438', gold: '#d4a017', silver: '#c0c6cc', olive: '#7a8c2f',
    mint: '#b5f0d8', coral: '#ff7f6b', sky: '#aee2ff', lime: '#b8e62e',
    tan: '#d9b98a', navy: '#22356e', rose: '#e75480', aqua: '#4fe3d0'
  };
  /* [colorA, colorB, result] — paint mixing, kid-safe */
  var COLOR_MIXES = [
    ['red', 'blue', 'purple'], ['red', 'yellow', 'orange'], ['blue', 'yellow', 'green'],
    ['white', 'red', 'pink'], ['black', 'white', 'gray'], ['white', 'blue', 'lightblue'],
    ['white', 'green', 'lightgreen'], ['white', 'yellow', 'cream'], ['blue', 'green', 'teal'],
    ['red', 'green', 'brown'], ['orange', 'blue', 'brown'], ['purple', 'yellow', 'brown'],
    ['black', 'green', 'darkgreen'], ['black', 'blue', 'darkblue'], ['white', 'orange', 'peach'],
    ['white', 'purple', 'lavender'], ['red', 'black', 'maroon'], ['yellow', 'black', 'olive'],
    ['white', 'black', 'gray'], ['pink', 'white', 'rose'], ['green', 'yellow', 'lime'],
    ['blue', 'white', 'sky'], ['green', 'white', 'mint'], ['orange', 'white', 'peach'],
    ['red', 'white', 'pink'], ['yellow', 'orange', 'gold'], ['gray', 'white', 'silver'],
    ['brown', 'white', 'tan'], ['blue', 'black', 'navy'], ['teal', 'white', 'aqua'],
    ['red', 'orange', 'coral'], ['purple', 'white', 'lavender'], ['green', 'black', 'darkgreen'],
    ['yellow', 'blue', 'green'], ['yellow', 'red', 'orange'], ['blue', 'red', 'purple']
  ];

  /* [word, emoji, oppositeWord, oppositeEmoji] — 36 pairs */
  var OPPOSITES = [
    ['hot', '🔥', 'cold', '🧊'], ['big', '🐘', 'small', '🐭'], ['up', '↑', 'down', '↓'],
    ['fast', '🐆', 'slow', '🐢'], ['day', '☀️', 'night', '🌙'], ['happy', '😊', 'sad', '😢'],
    ['wet', '💧', 'dry', '🏜️'], ['open', '📖', 'closed', '📕'], ['full', '🥛', 'empty', '🫗'],
    ['loud', '📢', 'quiet', '🤫'], ['hard', '🪨', 'soft', '🧸'], ['tall', '🦒', 'short', '🐜'],
    ['heavy', '🏋️', 'light', '🪶'], ['clean', '✨', 'dirty', '🗑️'], ['in', '📥', 'out', '📤'],
    ['on', '💡', 'off', '🌑'], ['yes', '✅', 'no', '❌'], ['stop', '🛑', 'go', '🟢'],
    ['near', '👀', 'far', '🔭'], ['young', '👶', 'old', '👴'], ['new', '🆕', 'old', '📜'],
    ['good', '👍', 'bad', '👎'], ['first', '🥇', 'last', '🐌'], ['top', '🔝', 'bottom', '↓'],
    ['left', '←', 'right', '→'], ['front', '🚪', 'back', '🧱'], ['over', '🌉', 'under', '🕳️'],
    ['awake', '😀', 'asleep', '😴'], ['hungry', '🍽️', 'full', '😋'], ['sweet', '🍬', 'sour', '🍋'],
    ['bright', '🌟', 'dark', '🌌'], ['smooth', '🥚', 'rough', '🌵'], ['strong', '💪', 'weak', '🍂'],
    ['many', '🍇', 'few', '🍒'], ['more', '➕', 'less', '➖'], ['same', '👯', 'different', '🦄'],
    ['high', '✈️', 'low', '🐛'], ['wide', '🌊', 'narrow', '🧵'], ['long', '🐍', 'short', '🐛'],
    ['alive', '🌱', 'still', '🪨']
  ];

  /* Science Mix: [thingA emoji+name, thingB, result, note, danger?]
     Safe everyday science. Danger ones are shown ONLY as
     "grown-ups only — never try" teaching, never as a how-to. */
  var SCIENCE_MIXES = [
    ['💧 Water', '🌱 Seed', '🌿 Plant', 'Water helps a seed grow into a plant!'],
    ['☀️ Sun', '🧊 Ice', '💧 Water', 'Sun warmth melts ice into water.'],
    ['🥄 Baking soda', '🍶 Vinegar', '🫧 Fizz bubbles', 'They fizz and bubble! Grown-up helps.'],
    ['⛽ Gas', '🔥 Light', '🔥 Fire', 'DANGER! Gas and fire are grown-ups only. Never touch!', true],
    ['🌧️ Rain', '🌱 Seed', '🌻 Flower', 'Rain helps flowers grow.'],
    ['🥚 Egg', '🍳 Hot pan', '🍳 Fried egg', 'Heat cooks the egg. Grown-up cooks!'],
    ['🧊 Water', '❄️ Freezer cold', '🧊 Ice', 'Cold turns water into ice.'],
    ['🍞 Bread', '🔥 Toaster heat', '🍞 Toast', 'Heat makes toast. Grown-up helps!'],
    ['🍓 Strawberries', '🥛 Milk', '🥤 Smoothie', 'Blend them into a yummy smoothie!'],
    ['🎨 Red paint', '🎨 Blue paint', '🟣 Purple paint', 'Red and blue make purple!'],
    ['🌊 Water', '🧂 Salt', '🧂 Salty water', 'Salt dissolves in water.'],
    ['☀️ Sun', '💧 Water puddle', '☁️ Vapor cloud', 'Sun dries puddles into the air.'],
    ['🌈 Sunlight', '🌧️ Rain', '🌈 Rainbow', 'Sun plus rain makes a rainbow!'],
    ['🍋 Lemon', '💧 Water', '🍋 Lemon water', 'Sour and fresh!'],
    ['🍯 Honey', '🍵 Warm tea', '🍵 Sweet tea', 'Honey makes tea sweet.'],
    ['🌾 Flour', '💧 Water', '🍞 Dough', 'Mix to make dough for bread.'],
    ['🧲 Magnet', '🔩 Metal nail', '🧲 Stick together', 'Magnets pull metal!'],
    ['🔦 Flashlight', '🌑 Dark room', '💡 Light', 'Light chases the dark away.'],
    ['🕯️ Candle', '🔥 Match', '🕯️ Candle light', 'DANGER! Fire is grown-ups only. Never touch!', true],
    ['🌱 Plant', '☀️ Sunlight', '🌳 Big plant', 'Plants eat sunlight to grow.'],
    ['🐛 Caterpillar', '⏳ Time', '🦋 Butterfly', 'A caterpillar changes into a butterfly!'],
    ['🥛 Milk', '🍫 Cocoa', '🍫 Chocolate milk', 'Stir and sip!'],
    ['🍌 Banana', '🥛 Milk', '🥤 Banana shake', 'Blend for a banana shake.'],
    ['🧊 Ice', '🥤 Warm drink', '🥶 Cold drink', 'Ice makes drinks cold.'],
    ['🌬️ Wind', '🍂 Leaves', '🍃 Flying leaves', 'Wind blows leaves around.'],
    ['💧 Water', '🌡️ Heat', '♨️ Steam', 'Hot water makes steam. Grown-up only!', true],
    ['🍎 Apple', '🔪 Knife', '🍏 Apple slices', 'DANGER! Knives are grown-ups only.', true],
    ['🪥 Toothbrush', '🦷 Teeth', '😁 Clean teeth', 'Brush, brush, clean teeth!'],
    ['🧼 Soap', '💧 Water', '🫧 Bubbles', 'Soap and water make bubbles.'],
    ['🎈 Balloon', '🌬️ Air', '🎈 Big balloon', 'Air fills the balloon up.'],
    ['🍿 Corn kernels', '🔥 Heat', '🍿 Popcorn', 'Heat makes corn pop! Grown-up helps.'],
    ['🧀 Cheese', '🍞 Bread + heat', '🥪 Grilled cheese', 'Melted cheese sandwich. Grown-up cooks!'],
    ['🌙 Night', '⭐ Stars', '🌌 Starry sky', 'Stars shine at night.'],
    ['🐝 Bee', '🌸 Flower', '🍯 Honey', 'Bees help make honey.'],
    ['🥕 Carrot seeds', '🌧️ Rain', '🥕 Carrots', 'Rain helps carrots grow.'],
    ['🧦 Wet socks', '☀️ Sun', '🧦 Dry socks', 'Sun dries wet clothes.'],
    ['🍦 Ice cream', '☀️ Hot sun', '💧 Melted ice cream', 'Eat it fast before it melts!'],
    ['🔋 Battery', '🔦 Flashlight', '💡 Light', 'Batteries give power for light.'],
    ['🌊 Ocean water', '☀️ Sun', '🧂 Salt', 'Sun dries sea water, salt stays.'],
    ['🍇 Grapes', '❄️ Freezer', '🍇 Frozen grapes', 'Cold sweet snack!'],
    ['🖍️ Crayon', '📄 Paper', '🎨 Drawing', 'Draw something beautiful!'],
    ['💧 Water', '🌱 Dry soil', '🌿 Wet soil', 'Plants drink from wet soil.'],
    ['🚗 Car', '⛽ Gas', '🚗 Car goes', 'DANGER! Gas is grown-ups only. Never touch!', true],
    ['🧯 Fire extinguisher', '🔥 Fire', 'Fire out', 'Grown-ups use this to stop fire. Call a grown-up!', true]
  ];

  var EMOTIONS = [
    ['happy', '😊'], ['sad', '😢'], ['angry', '😠'], ['scared', '😱'],
    ['sleepy', '😴'], ['silly', '🤪'], ['surprised', '😲'], ['love', '🥰'],
    ['sick', '🤒'], ['proud', '😌'], ['shy', '🙈'], ['excited', '🤩']
  ];
  var EMOTION_STORIES = [
    ['Noah got a big hug. How does he feel?', 'happy'],
    ['Noah dropped his ice cream. How does he feel?', 'sad'],
    ['It is bedtime and Noah yawns. How does he feel?', 'sleepy'],
    ['A loud thunder BOOM! How does Noah feel?', 'scared'],
    ['Noah made a funny face. How does he feel?', 'silly'],
    ['Surprise! A puppy jumps out. How does Noah feel?', 'surprised'],
    ['Noah built a tall tower all by himself. How does he feel?', 'proud'],
    ['Noah has a cough and feels hot. How does he feel?', 'sick'],
    ['Tomorrow is Noah\u2019s birthday party! How does he feel?', 'excited'],
    ['Mommy kisses Noah goodnight. How does he feel?', 'love']
  ];

  var RHYMES = [
    ['cat', '🐱', 'hat', '🎩'], ['dog', '🐶', 'frog', '🐸'], ['cake', '🍰', 'snake', '🐍'],
    ['bee', '🐝', 'tree', '🌳'], ['sun', '☀️', 'bun', '🍞'], ['pig', '🐷', 'wig', '👩‍🦱'],
    ['boat', '⛵', 'goat', '🐐'], ['star', '⭐', 'car', '🚗'], ['fish', '🐟', 'dish', '🍽️'],
    ['bear', '🐻', 'chair', '🪑'], ['moon', '🌙', 'spoon', '🥄'], ['fox', '🦊', 'box', '📦'],
    ['hen', '🐔', 'pen', '🖊️'], ['bus', '🚌', 'plus', '➕'], ['king', '👑', 'ring', '💍'],
    ['duck', '🦆', 'truck', '🚚'], ['mouse', '🐭', 'house', '🏠'], ['snail', '🐌', 'whale', '🐳'],
    ['frog', '🐸', 'log', '🪵'], ['ball', '⚽', 'wall', '🧱'], ['book', '📖', 'cook', '👨‍🍳'],
    ['rain', '🌧️', 'train', '🚆'], ['light', '💡', 'kite', '🪁'], ['shoe', '👟', 'glue', '🧴']
  ];

  var SORT_CATS = [
    { name: 'fruits', basket: '🍎', items: [['🍎', 'apple'], ['🍌', 'banana'], ['🍇', 'grapes'], ['🍓', 'strawberry'], ['🍊', 'orange'], ['🍉', 'watermelon'], ['🍍', 'pineapple'], ['🍒', 'cherries']] },
    { name: 'animals', basket: '🐶', items: [['🐶', 'dog'], ['🐱', 'cat'], ['🐰', 'rabbit'], ['🦁', 'lion'], ['🐸', 'frog'], ['🐵', 'monkey'], ['🐷', 'pig'], ['🦆', 'duck']] },
    { name: 'vehicles', basket: '🚗', items: [['🚗', 'car'], ['🚌', 'bus'], ['🚚', 'truck'], ['✈️', 'airplane'], ['🚆', 'train'], ['⛵', 'boat'], ['🚲', 'bicycle'], ['🚁', 'helicopter']] },
    { name: 'vegetables', basket: '🥕', items: [['🥕', 'carrot'], ['🥦', 'broccoli'], ['🌽', 'corn'], ['🍅', 'tomato'], ['🥒', 'cucumber'], ['🧅', 'onion'], ['🥔', 'potato'], ['🫑', 'pepper']] },
    { name: 'clothes', basket: '👕', items: [['👕', 'shirt'], ['👖', 'pants'], ['👟', 'shoe'], ['🧦', 'sock'], ['🧢', 'cap'], ['🧤', 'gloves'], ['👗', 'dress'], ['🧥', 'coat']] }
  ];
  var SHAPES = [['🔴', 'circle', 'red'], ['🔵', 'circle', 'blue'], ['🟢', 'circle', 'green'],
    ['🟥', 'square', 'red'], ['🟦', 'square', 'blue'], ['🟩', 'square', 'green'],
    ['🔺', 'triangle', 'red'], ['💙', 'heart', 'blue'], ['❤️', 'heart', 'red'], ['⭐', 'star', 'yellow']];

  var BIGSMALL = [['🐘', 'elephant'], ['🦒', 'giraffe'], ['🐋', 'whale'], ['🦁', 'lion'],
    ['🐭', 'mouse'], ['🐜', 'ant'], ['🐝', 'bee'], ['🐌', 'snail'], ['🚗', 'car'],
    ['🚲', 'bicycle'], ['🏠', 'house'], ['⛺', 'tent'], ['🌳', 'tree'], ['🌱', 'sprout']];
  var SAME_POOL = ['🍎', '🍌', '🐶', '🐱', '🚗', '⚽', '🌸', '🦋', '🍓', '🐸', '⭐', '🌙', '🍇', '🐰', '🚀', '🎈'];
  var PATTERN_POOL = ['🔴', '🔵', '🟡', '🟢', '⭐', '❤️', '🌸', '🍎', '🐶', '🌙'];

  /* ---------- question generators ----------
     Each returns {prompt, speak, display(html-ish text), options:[{label,sub,bg,size}],
     answer:index} or for sorting {multi:true, options, answers:[idx...]}.
     Pure functions of (level, rng) so they can be simulated in Node. */
  function opt(label, sub, bg, size, img) { return { label: label, sub: sub || '', bg: bg || '', size: size || 0, img: img || '' }; }

  function qColorMix(level, rng) {
    var pool = level < 15 ? COLOR_MIXES.slice(0, 12) : COLOR_MIXES;
    var m = pick(rng, pool);
    var resultNames = Object.keys(COLORS);
    /* multi-step: mix two, then add a third (Level 70+) */
    if (level >= 70 && rng() < 0.35) {
      var chains = [];
      COLOR_MIXES.forEach(function (m1) {
        COLOR_MIXES.forEach(function (m2) {
          if (m2[0] === m1[2]) chains.push([m1[0], m1[1], m2[1], m2[2], m1[2]]);
          else if (m2[1] === m1[2]) chains.push([m1[0], m1[1], m2[0], m2[2], m1[2]]);
        });
      });
      var ch = pick(rng, chains);
      var cc = makeSimilarChoices(rng, ch[3], resultNames, choiceCount(level),
        function (n) { return -colorDist(COLORS[n], COLORS[ch[3]]) / 60; });
      return {
        prompt: 'Two mixes! ' + ch[0] + ' + ' + ch[1] + ', then add ' + ch[2] + '. Final color?',
        speak: 'Mix ' + ch[0] + ' and ' + ch[1] + '. Then add ' + ch[2] + '. What is the final color?',
        display: '', blobs: [ch[0], ch[1], ch[2]],
        options: cc.options.map(function (n) { return opt('', n, COLORS[n]); }),
        answer: cc.answer,
        cheer: ch[0] + ' + ' + ch[1] + ' = ' + ch[4] + ', + ' + ch[2] + ' = ' + ch[3] + '!'
      };
    }
    /* reverse: which mix makes this color? (Level 45+) */
    if (level >= 45 && rng() < 0.4) {
      var pairs = [], seenPair = {};
      COLOR_MIXES.forEach(function (x) {
        var k = [x[0], x[1]].sort().join('+');
        if (!seenPair[k]) { seenPair[k] = 1; pairs.push(x); }
      });
      var wrongPairs = pairs.filter(function (x) { return x[2] !== m[2]; });
      var rc = makeSimilarChoices(rng, m, wrongPairs.concat([m]), choiceCount(level),
        function (x) { return -colorDist(COLORS[x[2]], COLORS[m[2]]) / 60; },
        function (x) { return [x[0], x[1]].sort().join('+'); });
      return {
        prompt: 'Which mix makes ' + m[2].toUpperCase() + '?',
        speak: 'Which two colors mix to make ' + m[2] + '?',
        display: '', blobs: [m[2]], blobResult: true,
        options: rc.options.map(function (x) { return opt('🎨', x[0] + ' + ' + x[1]); }),
        answer: rc.answer,
        cheer: m[0] + ' + ' + m[1] + ' = ' + m[2] + '!'
      };
    }
    var c = makeSimilarChoices(rng, m[2], resultNames, choiceCount(level),
      function (n) { return -colorDist(COLORS[n], COLORS[m[2]]) / 60; });
    return {
      prompt: 'Mix the colors! What color do we get?',
      speak: 'Mix ' + m[0] + ' and ' + m[1] + '. What color do we get?',
      display: 'blob:' + m[0] + ' + blob:' + m[1] + ' = ?',
      blobs: [m[0], m[1]],
      options: c.options.map(function (n) { return opt('', n, COLORS[n]); }),
      answer: c.answer,
      cheer: m[0] + ' + ' + m[1] + ' = ' + m[2] + '!'
    };
  }

  /* two-step science chains: [A, B, result1, thenAdd, finalResult, note] */
  var SCIENCE_CHAINS = [
    ['💧 Water', '🌱 Seed', '🌿 Plant', '☀️ Sunlight', '🌳 Big plant', 'Water grows a plant, sun makes it big!'],
    ['🌾 Flour', '💧 Water', '🍞 Dough', '🔥 Oven heat', '🍞 Bread', 'Dough baked in the oven becomes bread. Grown-up bakes!'],
    ['🥛 Milk', '🍫 Cocoa', '🍫 Chocolate milk', '🧊 Ice', '🥶 Cold chocolate milk', 'Ice makes the chocolate milk cold!'],
    ['🍓 Strawberries', '🥛 Milk', '🥤 Smoothie', '🧊 Ice', '🥶 Cold smoothie', 'Ice makes the smoothie cold and yummy!'],
    ['🖍️ Crayon', '📄 Paper', '🎨 Drawing', '🖼️ Frame', '🖼️ Picture on the wall', 'Frame the drawing and hang it up!'],
    ['🐛 Caterpillar', '⏳ Time', '🦋 Butterfly', '🌸 Flower', '🌼 Butterfly on a flower', 'The butterfly visits a flower!'],
    ['🧊 Ice', '☀️ Sun', '💧 Water', '🌱 Seed', '🌿 Plant', 'Melted ice water helps a seed grow!'],
    ['🍞 Bread', '🧀 Cheese', '🥪 Cheese sandwich', '🔥 Heat', '🥪 Grilled cheese', 'Heat melts the cheese. Grown-up cooks!']
  ];

  function qScience(level, rng) {
    var m = pick(rng, SCIENCE_MIXES);
    function resultOpt(r) {
      var parts = r.split(' ');
      return opt(parts[0], parts.slice(1).join(' '));
    }
    function simResult(r) {
      var words = m[2].toLowerCase().split(' ');
      var s = 0;
      r.toLowerCase().split(' ').forEach(function (w) { if (words.indexOf(w) >= 0) s += 2; });
      return s;
    }
    /* multi-step chain (Level 70+) */
    if (level >= 70 && rng() < 0.35) {
      var ch = pick(rng, SCIENCE_CHAINS);
      var finals = SCIENCE_CHAINS.map(function (x) { return x[4]; })
        .concat(SCIENCE_MIXES.map(function (x) { return x[2]; }));
      var cc = makeSimilarChoices(rng, ch[4], finals, choiceCount(level),
        function (r) { return wordSim(r, ch[4]); });
      return {
        prompt: 'Two mixes! First ' + ch[0] + ' + ' + ch[1] + ', then add ' + ch[3] + '. What do we get?',
        speak: 'First mix, then add more. What do we get at the end?',
        display: ch[0] + ' + ' + ch[1] + ' = ' + ch[2] + '  ➕  ' + ch[3] + '  =  ?',
        options: cc.options.map(resultOpt),
        answer: cc.answer,
        cheer: ch[5]
      };
    }
    /* reverse: what two things make this? (Level 45+) */
    if (level >= 45 && rng() < 0.4) {
      var pairOf = function (x) { return x[0] + ' + ' + x[1]; };
      var rc = makeSimilarChoices(rng, m, SCIENCE_MIXES, choiceCount(level),
        function (x) { return (!!x[4] === !!m[4] ? 1.5 : 0) + wordSim(x[2], m[2]); },
        function (x) { return x[2]; });
      /* a distractor pair must not also make the same result */
      rc.options = rc.options.map(function (x, i) {
        if (i !== rc.answer && x[2] === m[2]) {
          var alt = pick(rng, SCIENCE_MIXES.filter(function (y) {
            return y[2] !== m[2] && rc.options.indexOf(y) < 0;
          }));
          return alt;
        }
        return x;
      });
      return {
        prompt: 'What two things make this?',
        speak: 'What two things mix to make ' + m[2].replace(/^\S+\s/, '') + '?',
        display: m[2] + '  =  ?  +  ?',
        danger: !!m[4],
        options: rc.options.map(function (x) { return opt('🧪', pairOf(x)); }),
        answer: rc.answer,
        cheer: m[3]
      };
    }
    var results = SCIENCE_MIXES.map(function (x) { return x[2]; });
    var c = makeSimilarChoices(rng, m[2], results, choiceCount(level), simResult);
    return {
      prompt: 'Mix them! What happens?',
      speak: m[0].replace(/^\S+\s/, '') + ' plus ' + m[1].replace(/^\S+\s/, '') + '. What happens?',
      display: m[0] + '  +  ' + m[1] + '  =  ?',
      danger: !!m[4],
      options: c.options.map(resultOpt),
      answer: c.answer,
      cheer: m[3]
    };
  }

  function qOpposites(level, rng) {
    var pool = level < 15 ? OPPOSITES.slice(0, 16) : level < 40 ? OPPOSITES.slice(0, 28) : OPPOSITES;
    var p = pick(rng, pool);
    var flip = rng() < 0.5;
    var word = flip ? p[2] : p[0], emoji = flip ? p[3] : p[1];
    var oppWord = flip ? p[0] : p[2], oppEmoji = flip ? p[1] : p[3];
    var all = [], related = {};
    OPPOSITES.forEach(function (x) {
      all.push([x[0], x[1]]); all.push([x[2], x[3]]);
      if (x[0] === word || x[2] === word || x[0] === oppWord || x[2] === oppWord) {
        related[x[0]] = 1; related[x[2]] = 1;
      }
    });
    var emojiOf = {};
    all.forEach(function (x) { if (!emojiOf[x[0]]) emojiOf[x[0]] = x[1]; });
    var words = all.map(function (x) { return x[0]; });
    /* multi-step: opposite of the opposite (Level 65+) */
    if (level >= 65 && rng() < 0.35) {
      var dc = makeSimilarChoices(rng, word,
        words.filter(function (w) { return w === word || !related[w] || w === oppWord; }),
        choiceCount(level), function (w) { return wordSim(w, word); });
      return {
        prompt: 'Tricky! What is the opposite of the opposite of ' + word.toUpperCase() + '?',
        speak: 'Tricky one. Opposite of the opposite of ' + word + '. Think two steps!',
        display: emoji + ' ' + word + ' ↔ ? ↔ ?',
        options: dc.options.map(function (w) { return opt(emojiOf[w] || '❓', w); }),
        answer: dc.answer,
        cheer: word + ' ↔ ' + oppWord + ' ↔ ' + word + '! Back to start!'
      };
    }
    var c = makeSimilarChoices(rng, oppWord,
      words.filter(function (w) { return w === oppWord || !related[w]; }),
      choiceCount(level), function (w) { return wordSim(w, oppWord); });
    return {
      prompt: 'What is the opposite of ' + word.toUpperCase() + '?',
      speak: 'What is the opposite of ' + word + '?',
      display: emoji + ' ' + word,
      options: c.options.map(function (w) { return opt(emojiOf[w] || '❓', w); }),
      answer: c.answer,
      cheer: word + ' ↔ ' + oppWord + ' ' + oppEmoji
    };
  }

  function qBigSmall(level, rng) {
    var n = Math.min(8, choiceCount(level) + (level >= 40 ? 1 : 0) + (level >= 75 ? 1 : 0));
    /* sizes get closer together as level rises — harder to tell apart */
    var step = Math.max(5, 24 - Math.floor(level / 5));
    var base = 30;
    var sizes = [];
    for (var i = 0; i < n; i++) sizes.push(base + i * step);
    sizes = shuffle(rng, sizes);
    /* same picture, different sizes at higher levels (pure size judging) */
    var samePic = level >= 45 && rng() < 0.45;
    var one = pick(rng, BIGSMALL);
    var items = samePic
      ? sizes.map(function () { return one; })
      : sample(rng, BIGSMALL, n);
    var order = sizes.map(function (s, i) { return i; })
      .sort(function (a, b) { return sizes[a] - sizes[b]; });
    var ask = 'big';
    var r = rng();
    if (level >= 80 && r < 0.25) ask = 'second';
    else if (level >= 55 && r < 0.55) ask = 'middle';
    else ask = r < 0.5 ? 'big' : 'small';
    var target = ask === 'big' ? order[n - 1]
      : ask === 'small' ? order[0]
      : ask === 'middle' ? order[Math.floor(n / 2)]
      : order[n - 2];
    var prompt = ask === 'big' ? 'Tap the BIG one!'
      : ask === 'small' ? 'Tap the small one!'
      : ask === 'middle' ? 'Tap the MIDDLE size one!'
      : 'Tap the SECOND biggest one!';
    return {
      prompt: prompt,
      speak: prompt,
      display: ask === 'big' ? '🐘 BIG' : ask === 'small' ? '🐭 small' : 'Look carefully!',
      options: items.map(function (it, i) { return opt(it[0], '', '', sizes[i]); }),
      answer: target,
      cheer: 'Yes! Good eyes, Noah!'
    };
  }

  var SIMILAR_EMOJI = [
    ['🍎', '🍏'], ['🍋', '🍊'], ['🐶', '🐺'], ['🐱', '🐯'], ['⭐', '🌟'],
    ['🌙', '🌛'], ['🍓', '🍒'], ['🚗', '🚙'], ['🌸', '🌺'], ['🐸', '🐢'],
    ['⚽', '🏀'], ['🎈', '🎾'], ['🍇', '🫐'], ['🐰', '🐭'], ['🦋', '🐝'], ['🚀', '✈️']
  ];

  function qSameDiff(level, rng) {
    var n = Math.min(9, choiceCount(level) + 1 + (level >= 60 ? 2 : 0));
    var pair = pick(rng, SIMILAR_EMOJI);
    var useSimilar = level >= 35 && rng() < 0.6;
    var target = useSimilar ? pair[0] : pick(rng, SAME_POOL);
    var similarOne = useSimilar ? pair[1] : null;
    /* multi: tap ALL that are the same as the target (Level 60+) */
    if (level >= 60 && rng() < 0.35) {
      var copies = 2 + Math.floor(rng() * 2); /* 2-3 copies */
      var othersPool = SAME_POOL.filter(function (e) { return e !== target; });
      if (similarOne) othersPool = [similarOne].concat(othersPool);
      var others = sample(rng, othersPool, n - copies, [target]);
      var opts = shuffle(rng,
        Array.from({ length: copies }, function () { return target; }).concat(others));
      return {
        prompt: 'Tap ALL the ones that are the SAME as ' + target + '!',
        speak: 'Tap all the ones that are the same.',
        display: target + '  =  tap them all!',
        multi: true,
        options: opts.map(function (e) { return opt(e); }),
        answers: opts.map(function (e, i) { return e === target ? i : -1; })
          .filter(function (i) { return i >= 0; }),
        cheer: 'You found them all!'
      };
    }
    var findSame = rng() < 0.5;
    var others2 = sample(rng, SAME_POOL, n, [target]);
    if (similarOne && others2.indexOf(similarOne) < 0) others2[0] = similarOne;
    var options, answer;
    if (findSame) {
      options = shuffle(rng, [target].concat(others2.slice(0, n - 1)));
      answer = options.indexOf(target);
    } else {
      var odd = similarOne || others2[0];
      options = shuffle(rng, [odd].concat(new Array(n - 1).fill(target)));
      answer = options.indexOf(odd);
    }
    return {
      prompt: findSame ? 'Tap the SAME one!' : 'Tap the DIFFERENT one!',
      speak: findSame ? 'Tap the one that is the same.' : 'Tap the one that is different.',
      display: findSame ? target + '  =  ?' : target + ' ' + target + ' ' + target + ' … one is different!',
      options: options.map(function (e) { return opt(e); }),
      answer: answer,
      cheer: findSame ? 'Same same!' : 'You found the different one!'
    };
  }

  function qPatterns(level, rng) {
    var units = [['A', 'B'], ['A', 'A', 'B', 'B'], ['A', 'B', 'C'],
      ['A', 'B', 'B'], ['A', 'A', 'B'], ['A', 'B', 'B', 'C'], ['A', 'B', 'C', 'B']];
    var kinds = level < 10 ? 1 : level < 25 ? 2 : level < 45 ? 3 : level < 65 ? 5 : 7;
    var unit = units[Math.floor(rng() * kinds)];
    var letters = ['A', 'B', 'C'].slice(0, Math.max.apply(null, unit.map(function (u) {
      return 'ABC'.indexOf(u) + 1;
    })));
    var syms = sample(rng, PATTERN_POOL, letters.length);
    var symOf = {};
    letters.forEach(function (L, i) { symOf[L] = syms[i]; });
    var seqLen = level < 25 ? 5 : level < 55 ? 6 : level < 80 ? 7 : 8;
    var seq = [];
    for (var i = 0; i < seqLen; i++) seq.push(symOf[unit[i % unit.length]]);
    var next = symOf[unit[seqLen % unit.length]];
    /* distractors: symbols already in the pattern are the tricky ones */
    function patChoices(answerSym) {
      return makeSimilarChoices(rng, answerSym, PATTERN_POOL, choiceCount(level),
        function (e) { return syms.indexOf(e) >= 0 ? 3 : 0; });
    }
    /* reverse: pattern backwards, what comes next? (Level 80+) */
    if (level >= 80 && rng() < 0.3) {
      var rev = seq.slice().reverse();
      var firstIdx = unit.indexOf('A') >= 0 ? 0 : 0;
      var prevUnit = unit[(unit.length - 1 + firstIdx) % unit.length];
      var prev = symOf[prevUnit];
      var rc = patChoices(prev);
      return {
        prompt: 'Backwards pattern! What comes next?',
        speak: 'The pattern is going backwards. What comes next?',
        display: rev.join(' ') + ' ?',
        options: rc.options.map(function (e) { return opt(e); }),
        answer: rc.answer,
        cheer: 'Backwards master!'
      };
    }
    /* missing middle piece (Level 50+) */
    if (level >= 50 && rng() < 0.35) {
      var pos = 2 + Math.floor(rng() * (seqLen - 3));
      var missing = seq[pos];
      var shown = seq.slice(); shown[pos] = '❓';
      var mc = patChoices(missing);
      return {
        prompt: 'What is missing in the middle?',
        speak: 'Look at the pattern. What piece is missing?',
        display: shown.join(' '),
        options: mc.options.map(function (e) { return opt(e); }),
        answer: mc.answer,
        cheer: 'Pattern complete! ' + seq.join(' ')
      };
    }
    var c = patChoices(next);
    return {
      prompt: 'What comes next?',
      speak: 'Look at the pattern. What comes next?',
      display: seq.join(' ') + ' ?',
      options: c.options.map(function (e) { return opt(e); }),
      answer: c.answer,
      cheer: 'Pattern complete! ' + seq.join(' ') + ' ' + next
    };
  }

  var EMOTION_GROUPS = [
    ['happy', 'silly', 'love', 'proud', 'excited', 'surprised'],
    ['sad', 'angry', 'scared', 'sick', 'shy'],
    ['sleepy', 'proud', 'shy', 'love']
  ];

  function qEmotions(level, rng) {
    var faceOf = {};
    EMOTIONS.forEach(function (x) { faceOf[x[0]] = x[1]; });
    function simEmotion(target) {
      return function (w) {
        var s = 0;
        EMOTION_GROUPS.forEach(function (g) {
          if (g.indexOf(target) >= 0 && g.indexOf(w) >= 0) s += 2;
        });
        return s;
      };
    }
    var useStory = level >= 6 && rng() < Math.min(0.75, 0.3 + level / 150);
    var target, prompt, display;
    if (useStory) {
      var st = pick(rng, EMOTION_STORIES);
      target = st[1]; prompt = st[0]; display = '💭';
    } else {
      var e = pick(rng, EMOTIONS);
      target = e[0]; prompt = 'Tap the ' + target.toUpperCase() + ' face!';
      display = '🪞 How do we feel?';
    }
    /* reverse: face shown, tap the word (Level 35+, not for stories) */
    if (!useStory && level >= 35 && rng() < 0.4) {
      var rc = makeSimilarChoices(rng, target, EMOTIONS.map(function (x) { return x[0]; }),
        choiceCount(level), simEmotion(target));
      return {
        prompt: 'How does this face feel?',
        speak: 'Look at the face. How does it feel?',
        display: faceOf[target],
        options: rc.options.map(function (w) { return opt('💬', w); }),
        answer: rc.answer,
        cheer: 'Yes! ' + faceOf[target] + ' ' + target + '!'
      };
    }
    var c = makeSimilarChoices(rng, target, EMOTIONS.map(function (x) { return x[0]; }),
      choiceCount(level), simEmotion(target));
    return {
      prompt: prompt,
      speak: prompt,
      display: display,
      options: c.options.map(function (w) { return opt(faceOf[w], w); }),
      answer: c.answer,
      cheer: 'Yes! ' + faceOf[target] + ' ' + target + '!'
    };
  }

  function qSorting(level, rng) {
    var goodN = level < 25 ? 3 : level < 60 ? 4 : 5;
    var badN = level < 25 ? 3 : level < 60 ? 4 : 5;
    /* two rules at once: shape AND color (Level 65+) */
    if (level >= 65 && rng() < 0.45) {
      var combos = [];
      [['circle', ['🔴', '🔵', '🟢', '🟡', '🟣']],
       ['square', ['🟥', '🟦', '🟩', '🟨', '🟪']],
       ['heart', ['❤️', '💙', '💚', '💛', '💜']]].forEach(function (row) {
        var cols = ['red', 'blue', 'green', 'yellow', 'purple'];
        row[1].forEach(function (e, i) { combos.push([e, row[0], cols[i]]); });
      });
      var tgt = pick(rng, combos);
      var tricky = combos.filter(function (x) {
        return x !== tgt && (x[1] === tgt[1] || x[2] === tgt[2]);
      });
      var easy = combos.filter(function (x) { return x[1] !== tgt[1] && x[2] !== tgt[2]; });
      var chosen = shuffle(rng, [tgt, tgt]
        .concat(sample(rng, tricky, Math.min(6, tricky.length)))
        .concat(sample(rng, easy, 2)));
      return finishSort(
        'Two rules! Tap all the ' + tgt[2].toUpperCase() + ' ' + tgt[1].toUpperCase() + 'S!',
        'Two rules. Tap all the ' + tgt[2] + ' ' + tgt[1] + 's.',
        chosen.map(function (x) { return [x[0], x[2] + ' ' + x[1]]; }),
        chosen.map(function (x, i) { return x === tgt ? i : -1; })
          .filter(function (i) { return i >= 0; }));
    }
    var mode = level < 12 ? 0 : Math.floor(rng() * 3);
    if (mode === 0) {
      var cat = pick(rng, SORT_CATS);
      /* similar categories are the tricky distractors (fruit vs vegetable) */
      var confusable = { fruits: 'vegetables', vegetables: 'fruits',
        animals: 'clothes', clothes: 'animals', vehicles: 'animals' };
      var others = SORT_CATS.filter(function (x) { return x !== cat; })
        .sort(function (a, b) {
          return (b.name === confusable[cat.name] ? 1 : 0) -
                 (a.name === confusable[cat.name] ? 1 : 0);
        });
      var good = sample(rng, cat.items, Math.min(goodN, cat.items.length));
      var bad = [];
      var oi = 0;
      while (bad.length < badN && oi < 20) {
        var oc = others[oi % others.length]; oi++;
        var item = pick(rng, oc.items);
        if (bad.indexOf(item) < 0) bad.push(item);
      }
      /* NOT sorting (Level 85+): tap everything that is not in the basket */
      if (level >= 85 && rng() < 0.3) {
        var itemsN = shuffle(rng, good.concat(bad));
        return finishSort(
          'Tricky! Tap all that are NOT ' + cat.name.toUpperCase() + '!',
          'Tricky. Tap all that are not ' + cat.name + '.',
          itemsN,
          itemsN.map(function (it, i) { return good.indexOf(it) < 0 ? i : -1; })
            .filter(function (i) { return i >= 0; }));
      }
      var items = shuffle(rng, good.concat(bad));
      return finishSort(
        'Tap all the ' + cat.name.toUpperCase() + '! ' + cat.basket,
        'Tap all the ' + cat.name + '.',
        items,
        items.map(function (it, i) { return good.indexOf(it) >= 0 ? i : -1; })
          .filter(function (i) { return i >= 0; }));
    }
    var byColor = mode === 2;
    var values = [];
    SHAPES.forEach(function (sh) {
      var v = byColor ? sh[2] : sh[1];
      if (values.indexOf(v) < 0) values.push(v);
    });
    var target = pick(rng, values);
    var goodS = SHAPES.filter(function (sh) { return (byColor ? sh[2] : sh[1]) === target; });
    var badS = SHAPES.filter(function (sh) { return (byColor ? sh[2] : sh[1]) !== target; });
    var goodList = [], badList = [];
    while (goodList.length < goodN) goodList.push(pick(rng, goodS));
    while (badList.length < badN) {
      var bi = pick(rng, badS);
      if (badList.indexOf(bi) < 0 || badList.length >= badS.length) badList.push(bi);
    }
    var chosenS = shuffle(rng, goodList.concat(badList));
    return finishSort(
      'Tap all the ' + target.toUpperCase() + (byColor ? ' ones!' : 's!'),
      'Tap all the ' + target + (byColor ? ' ones.' : 's.'),
      chosenS.map(function (sh) { return [sh[0], sh[1]]; }),
      chosenS.map(function (sh, i) {
        return (byColor ? sh[2] : sh[1]) === target ? i : -1;
      }).filter(function (i) { return i >= 0; }));
  }
  function finishSort(prompt, speak, items, answers) {
    return {
      prompt: prompt, speak: speak, display: '🧺', multi: true,
      options: items.map(function (it) { return opt(it[0], it[1]); }),
      answers: answers,
      cheer: 'All sorted! Great job!'
    };
  }

  function qRhyming(level, rng) {
    var r = pick(rng, RHYMES);
    var flip = rng() < 0.5;
    var word = flip ? r[2] : r[0], emoji = flip ? r[3] : r[1];
    var rhyme = flip ? r[0] : r[2], rhymeEmoji = flip ? r[1] : r[3];
    var allWords = [], emojiOf = {};
    RHYMES.forEach(function (x) {
      if (allWords.indexOf(x[0]) < 0) allWords.push(x[0]);
      if (allWords.indexOf(x[2]) < 0) allWords.push(x[2]);
      emojiOf[x[0]] = x[1]; emojiOf[x[2]] = x[3];
    });
    var family = {}; family[word] = 1; family[rhyme] = 1;
    var grew = true;
    while (grew) {
      grew = false;
      RHYMES.forEach(function (x) {
        if ((family[x[0]] || family[x[2]]) && !(family[x[0]] && family[x[2]])) {
          family[x[0]] = 1; family[x[2]] = 1; grew = true;
        }
      });
    }
    var nonFamily = allWords.filter(function (w) { return !family[w]; });
    /* multi: tap ALL words that rhyme (Level 65+) */
    if (level >= 65 && rng() < 0.4) {
      var familyWords = Object.keys(family).filter(function (w) { return w !== word; });
      var badCount = Math.min(6, choiceCount(level) + 1);
      var badWords = sample(rng,
        nonFamily.slice().sort(function (a, b) { return wordSim(b, word) - wordSim(a, word); })
          .slice(0, 14),
        badCount);
      var opts = shuffle(rng, familyWords.concat(badWords));
      return {
        prompt: 'Tap ALL the words that rhyme with ' + word.toUpperCase() + '!',
        speak: 'Tap all the words that rhyme with ' + word + '.',
        display: emoji + ' ' + word,
        multi: true,
        options: opts.map(function (w) { return opt(emojiOf[w] || '❓', w); }),
        answers: opts.map(function (w, i) { return family[w] && w !== word ? i : -1; })
          .filter(function (i) { return i >= 0; }),
        cheer: word + ' rhymes with ' + familyWords.join(' and ') + '!'
      };
    }
    var c = makeSimilarChoices(rng, rhyme,
      allWords.filter(function (w) { return w === rhyme || !family[w]; }),
      choiceCount(level), function (w) { return wordSim(w, word); });
    return {
      prompt: 'What rhymes with ' + word.toUpperCase() + '?',
      speak: 'What rhymes with ' + word + '? ' + word + '…',
      display: emoji + ' ' + word,
      options: c.options.map(function (w) { return opt(emojiOf[w] || '❓', w); }),
      answer: c.answer,
      cheer: word + ' and ' + rhyme + ' rhyme! ' + emoji + rhymeEmoji
    };
  }


  /* ---------- Phonics (v359, parent-read v363) ----------
     Letter sounds, beginning sounds, CVC blending. Plain big letters
     and words only; picture keys render as drawn SVG in the overlay
     (same as other Noah games), never visible emoji.
     NO robot voice in Phonics: each question carries readAloud words
     for the parent to say out loud; Noah taps the choice.
     Level 1 = letter sounds A-Z, Level 2 = beginning sounds,
     Level 3 = CVC blending, Level 4+ = mixed, harder choices. */
  /* [letter, sound as spoken, example word, picture key or ''] */
  var PHONICS_LETTERS = [
    ['A', 'ah', 'apple', '🍎'], ['B', 'buh', 'ball', '⚽'],
    ['C', 'kuh', 'cat', '🐱'], ['D', 'duh', 'dog', '🐶'],
    ['E', 'eh', 'egg', '🥚'], ['F', 'fff', 'fish', '🐟'],
    ['G', 'guh', 'goat', ''], ['H', 'huh', 'hat', ''],
    ['I', 'ih', 'igloo', '🧊'], ['J', 'juh', 'jam', '🍓'],
    ['K', 'kuh', 'kite', ''], ['L', 'lll', 'lion', '🦁'],
    ['M', 'mmm', 'mouse', '🐭'], ['N', 'nnn', 'nose', ''],
    ['O', 'ah', 'orange', '🍊'], ['P', 'puh', 'pig', '🐷'],
    ['Q', 'kwuh', 'queen', '👑'], ['R', 'rrr', 'rabbit', '🐰'],
    ['S', 'sss', 'sun', '☀️'], ['T', 'tuh', 'tiger', ''],
    ['U', 'uh', 'umbrella', ''], ['V', 'vvv', 'van', ''],
    ['W', 'wuh', 'wolf', ''], ['X', 'ks', 'fox', ''],
    ['Y', 'yuh', 'yo-yo', ''], ['Z', 'zzz', 'zebra', '']
  ];
  /* CVC words Noah can blend: c-a-t -> cat */
  var PHONICS_CVC = [
    'cat', 'bat', 'hat', 'mat', 'rat', 'dog', 'log', 'fog', 'pig', 'big',
    'dig', 'sun', 'run', 'bun', 'hen', 'pen', 'ten', 'bus', 'cup', 'bug',
    'bed', 'red', 'map', 'cap', 'top', 'hop', 'sit', 'hit', 'hot', 'pot',
    'jam', 'ham', 'web', 'fox', 'box', 'zip', 'yak', 'van', 'nut', 'leg',
    'mop', 'tub', 'fin', 'gum', 'jet', 'kid', 'lid', 'mud', 'net', 'pan',
    'rib', 'sad', 'tap', 'wag'
  ];
  function phonicsSoundOf(ch) {
    for (var i = 0; i < PHONICS_LETTERS.length; i++) {
      if (PHONICS_LETTERS[i][0] === ch.toUpperCase()) return PHONICS_LETTERS[i][1];
    }
    return ch;
  }
  function phonicsLetterOpt(row) {
    return opt(row[0] + ' ' + row[0].toLowerCase(), '', '', 56);
  }
  function qPhonics(level, rng) {
    var stage = level === 1 ? 1 : level === 2 ? 2 : level === 3 ? 3 :
      1 + Math.floor(rng() * 3);
    var n = choiceCount(level);
    var row, c, i;
    if (stage === 1) {
      /* letter sounds A-Z */
      row = pick(rng, PHONICS_LETTERS);
      if (rng() < 0.5) {
        /* parent says the sound, Noah taps the letter */
        c = makeChoices(rng, row, PHONICS_LETTERS, n,
          function (x) { return x[1]; });
        return {
          prompt: 'Tap the letter that says ' + row[1] + '!',
          readAloud: 'Say: \u201C' + row[0] + ' says ' + row[1] + ' \u2014 ' + row[2] +
            '.\u201D Tap the letter ' + row[0] + '.',
          display: row[1], big: true,
          options: c.options.map(phonicsLetterOpt),
          answer: c.answer,
          cheer: row[0] + ' says ' + row[1] + ', like ' + row[2] + '!',
          phonics: { stage: 1, kind: 'hear-letter', letter: row[0], sound: row[1], word: row[2] }
        };
      }
      /* see the letter, tap its sound */
      var sounds = [];
      PHONICS_LETTERS.forEach(function (x) {
        if (sounds.indexOf(x[1]) < 0) sounds.push(x[1]);
      });
      c = makeChoices(rng, row[1], sounds, n);
      return {
          prompt: 'What sound does ' + row[0] + ' make?',
        readAloud: 'Say: \u201C' + row[0] + ' says ' + row[1] + ' \u2014 ' + row[2] +
          '.\u201D Tap the sound ' + row[1] + '.',
        display: row[0] + ' ' + row[0].toLowerCase(), big: true,
        options: c.options.map(function (snd) { return opt(snd, '', '', 40); }),
        answer: c.answer,
        cheer: row[0] + ' says ' + row[1] + ', like ' + row[2] + '!',
        phonics: { stage: 1, kind: 'see-letter', letter: row[0], sound: row[1], word: row[2] }
      };
    }
    if (stage === 2) {
      /* beginning sounds: X (fox) is not a beginning sound, skip it */
      var pool = PHONICS_LETTERS.filter(function (x) { return x[0] !== 'X'; });
      row = pick(rng, pool);
      if (row[3] && rng() < 0.45) {
        /* picture + parent-read word, tap the first letter */
        c = makeChoices(rng, row, pool, n, function (x) { return x[0]; });
        return {
          prompt: row[2].charAt(0).toUpperCase() + row[2].slice(1) +
            ' starts with what letter?',
          readAloud: 'Say: \u201C' + row[2].charAt(0).toUpperCase() + row[2].slice(1) +
            '. ' + row[2].charAt(0).toUpperCase() + row[2].slice(1) +
            ' starts with ' + row[0] + '. ' + row[0] + ' says ' + row[1] +
            '.\u201D Tap the letter ' + row[0] + '.',
          display: row[3], big: true,
          options: c.options.map(phonicsLetterOpt),
          answer: c.answer,
          cheer: row[2] + ' starts with ' + row[0] + '. ' +
            row[0] + ' says ' + row[1] + '!',
          phonics: { stage: 2, kind: 'picture', letter: row[0], sound: row[1], word: row[2] }
        };
      }
      /* letter + sound, tap the word that starts with it */
      c = makeChoices(rng, row, pool, n, function (x) { return x[0]; });
      return {
        prompt: 'Which word starts with ' + row[0] + ', ' + row[1] + '?',
        readAloud: 'Say: \u201C' + row[0] + ' says ' + row[1] + ' \u2014 ' + row[2] +
          '.\u201D Tap the word that starts with ' + row[0] + '.',
        display: row[0] + ' ' + row[0].toLowerCase(), big: true,
        options: c.options.map(function (x) {
          return x[3] ? opt(x[3], x[2], '', 44)
            : opt(x[2], '', '', x[2].length > 6 ? 27 : x[2].length > 5 ? 31 : 36);
        }),
        answer: c.answer,
        cheer: row[2] + ' starts with ' + row[0] + '. ' +
          row[0] + ' says ' + row[1] + '!',
        phonics: { stage: 2, kind: 'word-start', letter: row[0], sound: row[1], word: row[2] }
      };
    }
    /* stage 3: CVC blending */
    var word = pick(rng, PHONICS_CVC);
    var letters = word.split('');
    var soundsSay = letters.map(phonicsSoundOf).join(', ');
    if (rng() < 0.5) {
      /* blend c-a-t, tap the word; wrong words share letters */
      c = makeSimilarChoices(rng, word, PHONICS_CVC, n,
        function (w) { return wordSim(w, word); });
      return {
        prompt: 'Blend the sounds. What word is it?',
        readAloud: 'Say: \u201C' + soundsSay + '. Together: ' + word +
          '.\u201D Tap ' + word + '.',
        display: letters.join(' - '), big: true,
        options: c.options.map(function (w) { return opt(w, '', '', 40); }),
        answer: c.answer,
        cheer: soundsSay + ' makes ' + word + '!',
        phonics: { stage: 3, kind: 'blend', word: word }
      };
    }
    /* missing middle sound: c _ t, tap the vowel */
    var vowel = letters[1];
    c = makeChoices(rng, vowel, ['a', 'e', 'i', 'o', 'u'], Math.min(n, 5));
    return {
      prompt: 'What sound goes in the middle?',
      readAloud: 'Say: \u201C' + word.charAt(0).toUpperCase() + word.slice(1) +
        '. ' + soundsSay + '. Middle sound is ' + phonicsSoundOf(vowel) +
        '.\u201D Tap ' + vowel.toUpperCase() + ' ' + vowel + '.',
      display: letters[0] + ' _ ' + letters[2], big: true,
      options: c.options.map(function (v) {
        return opt(v.toUpperCase() + ' ' + v, '', '', 52);
      }),
      answer: c.answer,
      cheer: letters.join(' - ') + ' makes ' + word + '!',
      phonics: { stage: 3, kind: 'middle', word: word, vowel: vowel, sound: phonicsSoundOf(vowel) }
    };
  }

  /* ---------- Solar System (v86, real NASA photos) ----------
     8 planets in order from the Sun. size = width compared to Earth = 1. */
  var PLANETS = [
    { name: 'Mercury', key: 'mercury', emoji: '🩶', size: 0.38, clue: 'the smallest planet, closest to the Sun', fact: 'Mercury is the smallest planet and closest to the Sun!' },
    { name: 'Venus', key: 'venus', emoji: '🟡', size: 0.95, clue: 'the hottest planet, covered in thick clouds', fact: 'Venus is the hottest planet!' },
    { name: 'Earth', key: 'earth', emoji: '🌍', size: 1, clue: 'our home, the blue planet with oceans', fact: 'Earth is our home planet!' },
    { name: 'Mars', key: 'mars', emoji: '🔴', size: 0.53, clue: 'the red planet', fact: 'Mars is the red planet!' },
    { name: 'Jupiter', key: 'jupiter', emoji: '🟠', size: 11, clue: 'the biggest planet, with a giant red storm spot', fact: 'Jupiter is the biggest planet of all!' },
    { name: 'Saturn', key: 'saturn', emoji: '🪐', size: 9.5, clue: 'the planet with big beautiful rings', fact: 'Saturn has big rings made of ice and rock!' },
    { name: 'Uranus', key: 'uranus', emoji: '🩵', size: 4, clue: 'the pale blue planet that rolls on its side', fact: 'Uranus rolls around the Sun on its side!' },
    { name: 'Neptune', key: 'neptune', emoji: '🔵', size: 3.9, clue: 'the deep blue planet, farthest from the Sun', fact: 'Neptune is farthest from the Sun and very windy!' }
  ];
  var ORDINALS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
  var FG_PLANETS = new Proxy({}, { get: function (_, k) { return (typeof window !== 'undefined' && window.__FG_MEDIA && window.__FG_MEDIA.planets) ? window.__FG_MEDIA.planets[k] : undefined; } });
  function planetOpt(p, showName, size) {
    var img = FG_PLANETS[p.key] || '';
    /* media lazy-loads: never a blank button before it arrives */
    if (!img) return opt(p.emoji, p.name, '', size || 44);
    return opt('', showName ? p.name : '', '', size || 0, img);
  }
  function bodyOpt(label, name) {
    var key = String(name || '').toLowerCase();
    return FG_PLANETS[key] ? opt('', name, '', 0, FG_PLANETS[key]) : opt(label, name);
  }
  function planetChoices(level, rng, correct, showName) {
    var ci = PLANETS.indexOf(correct);
    var c = makeSimilarChoices(rng, correct, PLANETS, choiceCount(level),
      function (p) {
        return -Math.abs(PLANETS.indexOf(p) - ci) * 0.7 -
          Math.abs(Math.log(p.size) - Math.log(correct.size)) * 0.5;
      },
      function (p) { return p.name; });
    return {
      options: c.options.map(function (p) { return planetOpt(p, showName); }),
      answer: c.answer
    };
  }
  function planetQ(prompt, speak, display, level, rng, correct, cheer) {
    var c = planetChoices(level, rng, correct, true);
    return { prompt: prompt, speak: speak, display: display, solar: true,
      options: c.options, answer: c.answer, cheer: cheer || correct.fact };
  }

  function qPlanetOrder(level, rng) {
    var i, target, prompt, speak, display;
    /* multi: tap ALL planets closer to the Sun than X (Level 65+) */
    if (level >= 65 && rng() < 0.3) {
      i = 3 + Math.floor(rng() * 4); /* Mars..Uranus: Neptune stays a farther distractor */
      target = PLANETS[i];
      var closer = PLANETS.slice(0, i);
      var farther = PLANETS.slice(i + 1);
      var opts = shuffle(rng, closer.concat(sample(rng, farther,
        Math.min(farther.length, 3))));
      return {
        prompt: 'Tap ALL the planets closer to the Sun than ' + target.name + '!',
        speak: 'Tap all the planets that are closer to the Sun than ' + target.name + '.',
        display: '☀️ ··· ' + target.emoji + ' ' + target.name,
        solar: true, multi: true,
        options: opts.map(function (p) { return planetOpt(p, true); }),
        answers: opts.map(function (p, k) { return closer.indexOf(p) >= 0 ? k : -1; })
          .filter(function (k) { return k >= 0; }),
        cheer: closer.map(function (p) { return p.name; }).join(', ') +
          ' are closer to the Sun than ' + target.name + '!'
      };
    }
    /* two steps away (Level 70+) */
    if (level >= 70 && rng() < 0.35) {
      var after = rng() < 0.5;
      i = after ? Math.floor(rng() * 6) : 2 + Math.floor(rng() * 6);
      target = PLANETS[after ? i + 2 : i - 2];
      prompt = 'Two planets ' + (after ? 'after ' : 'before ') + PLANETS[i].name + ' — which one?';
      speak = 'Count two planets ' + (after ? 'after ' : 'before ') + PLANETS[i].name + '. Which planet is it?';
      display = '☀️ ' + PLANETS[i].emoji + ' ' + PLANETS[i].name + (after ? ' → ? → ?' : ' ← ? ← ?');
      return planetQ(prompt, speak, display, level, rng, target,
        PLANETS[i].name + ' … ' + PLANETS[after ? i + 1 : i - 1].name + ' … ' + target.name + '!');
    }
    /* between two planets (Level 45+) */
    if (level >= 45 && rng() < 0.3) {
      i = 1 + Math.floor(rng() * 6);
      target = PLANETS[i];
      prompt = 'Which planet is between ' + PLANETS[i - 1].name + ' and ' + PLANETS[i + 1].name + '?';
      speak = prompt;
      display = PLANETS[i - 1].emoji + ' ' + PLANETS[i - 1].name + ' → ? → ' +
        PLANETS[i + 1].emoji + ' ' + PLANETS[i + 1].name;
      return planetQ(prompt, speak, display, level, rng, target);
    }
    /* ordinal from the Sun (Level 25+) */
    if (level >= 25 && rng() < 0.35) {
      i = Math.floor(rng() * 8);
      target = PLANETS[i];
      prompt = 'Which planet is ' + ORDINALS[i] + ' from the Sun?';
      speak = 'Count from the Sun. Which planet is number ' + (i + 1) + '?';
      display = '☀️ ' + ORDINALS[i] + ' planet = ?';
      return planetQ(prompt, speak, display, level, rng, target,
        target.name + ' is ' + ORDINALS[i] + ' from the Sun!');
    }
    /* missing middle of a sequence (Level 15+) */
    if (level >= 15 && rng() < 0.35) {
      i = 1 + Math.floor(rng() * 6);
      target = PLANETS[i];
      prompt = 'What planet is missing in the line?';
      speak = PLANETS[i - 1].name + ', then what, then ' + PLANETS[i + 1].name + '?';
      display = '☀️ ' + PLANETS[i - 1].name + ' → ? → ' + PLANETS[i + 1].name;
      return planetQ(prompt, speak, display, level, rng, target);
    }
    /* basics: next / before / first / last */
    var mode = Math.floor(rng() * 4);
    if (mode === 0) {
      i = Math.floor(rng() * 7); target = PLANETS[i + 1];
      prompt = 'What planet comes after ' + PLANETS[i].name + '?';
      speak = prompt;
      display = '☀️ ' + PLANETS[i].emoji + ' ' + PLANETS[i].name + ' → ?';
    } else if (mode === 1) {
      i = 1 + Math.floor(rng() * 7); target = PLANETS[i - 1];
      prompt = 'What planet comes before ' + PLANETS[i].name + '?';
      speak = prompt;
      display = '☀️ ? → ' + PLANETS[i].emoji + ' ' + PLANETS[i].name;
    } else if (mode === 2) {
      target = PLANETS[0];
      prompt = 'Which planet is closest to the Sun?';
      speak = prompt;
      display = '☀️ ? · · · · · · ·';
    } else {
      target = PLANETS[7];
      prompt = 'Which planet is farthest from the Sun?';
      speak = prompt;
      display = '☀️ · · · · · · · ?';
    }
    return planetQ(prompt, speak, display, level, rng, target);
  }

  function qPlanetName(level, rng) {
    var target = pick(rng, PLANETS);
    /* reverse: hear the name, tap the picture — no name labels (Level 40+) */
    if (level >= 40 && rng() < 0.35) {
      var c = planetChoices(level, rng, target, false);
      return {
        prompt: 'Tap ' + target.name + '!',
        speak: 'Find ' + target.name + '. ' + target.clue.charAt(0).toUpperCase() + target.clue.slice(1) + '.',
        display: '🔭 ' + target.name + ' = ?',
        solar: true, options: c.options, answer: c.answer, cheer: target.fact
      };
    }
    /* two clues together (Level 65+) */
    if (level >= 65 && rng() < 0.4) {
      var idx = PLANETS.indexOf(target);
      return planetQ(
        'I am ' + target.clue + ', and I am ' + ORDINALS[idx] + ' from the Sun. Who am I?',
        'I am ' + target.clue + ', and number ' + (idx + 1) + ' from the Sun. Who am I?',
        '🔭 ? ? ?', level, rng, target);
    }
    /* clue -> name */
    return planetQ(
      'Which planet is ' + target.clue + '?',
      'Which planet is ' + target.clue + '?',
      target.emoji + ' ?', level, rng, target);
  }

  function qPlanetSize(level, rng) {
    /* multi: tap ALL bigger / smaller than a planet (Level 65+) */
    if (level >= 65 && rng() < 0.3) {
      var bigger = rng() < 0.5;
      var threshold = bigger ? pick(rng, [PLANETS[2], PLANETS[1], PLANETS[3]])
                             : pick(rng, [PLANETS[4], PLANETS[5]]);
      var yes = PLANETS.filter(function (p) {
        return bigger ? p.size > threshold.size : p.size < threshold.size;
      });
      var no = PLANETS.filter(function (p) {
        return yes.indexOf(p) < 0; /* threshold itself is not bigger/smaller than itself */
      });
      var chosenYes = sample(rng, yes, Math.min(yes.length, 4));
      var opts = shuffle(rng, chosenYes.concat(sample(rng, no, Math.min(no.length, 3))));
      return {
        prompt: 'Tap ALL the planets ' + (bigger ? 'BIGGER' : 'SMALLER') + ' than ' + threshold.name + '!',
        speak: 'Tap all the planets that are ' + (bigger ? 'bigger' : 'smaller') + ' than ' + threshold.name + '.',
        display: threshold.emoji + ' ' + threshold.name,
        solar: true, multi: true,
        options: opts.map(function (p) { return planetOpt(p, true); }),
        answers: opts.map(function (p, k) { return chosenYes.indexOf(p) >= 0 ? k : -1; })
          .filter(function (k) { return k >= 0; }),
        cheer: chosenYes.map(function (p) { return p.name; }).join(', ') +
          ' — ' + (bigger ? 'bigger' : 'smaller') + ' than ' + threshold.name + '!'
      };
    }
    /* biggest / smallest of all (Level 50+) */
    if (level >= 50 && rng() < 0.25) {
      var biggest = rng() < 0.5;
      var target = biggest ? PLANETS[4] : PLANETS[0];
      return planetQ(
        biggest ? 'Which is the BIGGEST planet of all?' : 'Which is the SMALLEST planet of all?',
        biggest ? 'Which planet is the biggest of all eight planets?' : 'Which planet is the smallest of all eight planets?',
        biggest ? '🐘 ?' : '🐭 ?', level, rng, target);
    }
    /* biggest / smallest among the choices, drawn to scale-ish.
       Low levels exaggerate sizes; high levels squeeze them closer
       together and pick similar-sized planets, so Noah must remember. */
    var n = choiceCount(level);
    var pool;
    if (level >= 60 && rng() < 0.6) {
      var anchor = pick(rng, PLANETS);
      pool = PLANETS.slice().sort(function (a, b) {
        return Math.abs(Math.log(a.size) - Math.log(anchor.size)) -
               Math.abs(Math.log(b.size) - Math.log(anchor.size));
      }).slice(0, Math.max(n, 4));
      pool = sample(rng, pool, n);
      if (pool.indexOf(anchor) < 0) pool[0] = anchor;
    } else {
      pool = sample(rng, PLANETS, n);
    }
    var askBig = rng() < 0.5;
    var sorted = pool.slice().sort(function (a, b) { return b.size - a.size; });
    var answer = askBig ? sorted[0] : sorted[sorted.length - 1];
    var squeeze = level < 25 ? 26 : level < 55 ? 18 : 11;
    var options = shuffle(rng, pool).map(function (p) {
      var px = Math.round(38 + Math.log(p.size + 0.35) * squeeze);
      return planetOpt(p, true, Math.max(26, Math.min(92, px)));
    });
    var answerIdx = -1;
    options.forEach(function (o, k) { if (o.sub === answer.name) answerIdx = k; });
    return {
      prompt: askBig ? 'Tap the BIGGEST planet!' : 'Tap the SMALLEST planet!',
      speak: askBig ? 'Which of these planets is the biggest?' : 'Which of these planets is the smallest?',
      display: askBig ? '🪐 BIGGEST = ?' : '🪐 smallest = ?',
      solar: true, options: options, answer: answerIdx,
      cheer: answer.name + ' is the ' + (askBig ? 'biggest' : 'smallest') + ' here! ' + answer.fact
    };
  }

  /* Sun & Moon question bank: [minLevel, prompt, display, answer, distractors, cheer]
     answer/distractors are "emoji name" strings. */
  var SUNMOON_QS = [
    [1, 'What shines in the sky in the daytime?', '☀️ ?', '☀️ Sun', ['🌙 Moon', '⭐ Star', '☁️ Cloud', '🌈 Rainbow', '🪐 Saturn'], 'The Sun shines in the daytime!'],
    [1, 'What do we see in the sky at night?', '🌙 ?', '🌙 Moon', ['☀️ Sun', '🌈 Rainbow', '🦋 Butterfly', '✈️ Airplane', '🎈 Balloon'], 'The Moon comes out at night!'],
    [1, 'When the Sun comes up, it is…?', '🌅 ?', '🌅 Morning', ['🌙 Night', '😴 Bedtime', '⭐ Star time', '🦉 Owl time', '🌑 Dark'], 'Sunrise means morning!'],
    [1, 'When the Sun goes down, it is…?', '🌇 ?', '🌇 Evening', ['🌅 Morning', '☀️ Noon', '🥞 Breakfast', '🏫 School time', '🌞 Daytime'], 'Sunset means evening!'],
    [1, 'What gives us light and heat?', '💡🔥 ?', '☀️ Sun', ['🌙 Moon', '⭐ Star', '🕯️ Candle', '🔦 Flashlight', '🧊 Ice'], 'The Sun gives us light and heat!'],
    [1, 'At night, the sky is…?', '🌌 ?', '🌑 Dark', ['☀️ Bright', '🌈 Rainbow', '🟡 Yellow', '🔴 Red', '⚪ White'], 'Night sky is dark, so stars can shine!'],
    [1, 'What twinkles in the night sky?', '✨ ?', '⭐ Stars', ['☀️ Suns', '🌈 Rainbows', '🦋 Butterflies', '🍎 Apples', '🎈 Balloons'], 'Stars twinkle at night!'],
    [1, 'The Moon is round and full. Which one?', '🌕 ?', '🌕 Full moon', ['🌙 Crescent moon', '🌑 New moon', '☀️ Sun', '⭐ Star', '☁️ Cloud'], 'That is a full moon!'],
    [1, 'Which one is shaped like a banana moon?', '🍌🌙 ?', '🌙 Crescent moon', ['🌕 Full moon', '☀️ Sun', '⭐ Star', '🌍 Earth', '🪐 Saturn'], 'A crescent moon looks like a banana!'],
    [1, 'We sleep when it is…?', '😴 ?', '🌙 Night', ['☀️ Day', '🌅 Morning', '🥞 Breakfast', '🌞 Noon', '🏖️ Beach time'], 'We sleep at night!'],
    [15, 'The Sun is a…?', '☀️ = ?', '⭐ Star', ['🪐 Planet', '🌙 Moon', '☁️ Cloud', '🔥 Fire ball toy', '💡 Lamp'], 'The Sun is a star, close to us!'],
    [15, 'The Moon goes around which planet?', '🌙 ↻ ?', '🌍 Earth', ['☀️ Sun', '🔴 Mars', '🪐 Saturn', '⭐ Star', '🌌 Galaxy'], 'The Moon goes around Earth!'],
    [15, 'Why can we see the Moon shine?', '🌙✨ ?', '☀️ Sunlight bounces off it', ['💡 It has a lamp', '🔥 It is on fire', '⭐ Stars push it', '☁️ Clouds light it', '🔦 Flashlights'], 'Sunlight bounces off the Moon to our eyes!'],
    [15, 'What makes a shadow on the ground?', '👤 ?', '☀️ Sunlight blocked by you', ['🌙 Moon dust', '⭐ Starlight', '🌧️ Rain', '🌬️ Wind', '☁️ Cloud paint'], 'Your body blocks sunlight and makes a shadow!'],
    [15, 'Plants need what to grow?', '🌱 ?', '☀️ Sunlight', ['🌙 Moonlight only', '⭐ Starlight', '🌑 Darkness', '🧊 Ice', '🪨 Rocks'], 'Plants eat sunlight to grow!'],
    [15, 'The Sun looks small because it is…?', '☀️ ?', '🔭 Very far away', ['🐭 Really tiny', '☁️ Behind a cloud', '🌙 Hiding', '🎈 A balloon', '💡 A lamp'], 'The Sun is huge but very far away!'],
    [35, 'Earth spins. When our side faces the Sun, it is…?', '🌍☀️ ?', '🌞 Daytime', ['🌙 Night', '🌑 Midnight', '⭐ Star time', '😴 Always sleep', '🌅 Only morning'], 'Facing the Sun means daytime!'],
    [35, 'Earth spins. When our side faces away from the Sun, it is…?', '🌍🌑 ?', '🌙 Night', ['🌞 Daytime', '☀️ Noon', '🌅 Sunrise', '🥞 Breakfast', '🏖️ Beach time'], 'Facing away from the Sun means night!'],
    [35, 'How long does Earth take to spin one time?', '🌍↻ ?', '🕐 One day', ['📅 One year', '🌙 One month', '⏱️ One minute', '🎂 One birthday', '🗓️ One week'], 'One spin takes one day!'],
    [35, 'The Moon changes shape in the sky because…?', '🌙🌕 ?', '☀️ We see different lit parts', ['🍪 Someone eats it', '☁️ Clouds cut it', '⭐ Stars move it', '🌍 Earth paints it', '🎈 It pops'], 'We see different sunny parts of the Moon!'],
    [35, 'A new moon looks…?', '🌑 ?', '🌑 Dark', ['🌕 Full and round', '🌙 Like a banana', '☀️ Like the Sun', '⭐ Like a star', '🌈 Like a rainbow'], 'A new moon looks dark!'],
    [35, 'Never look right at the Sun because…?', '☀️?', '😎 It can hurt your eyes', ['🌙 It turns to Moon', '☁️ It hides', '⭐ It falls', '🌧️ It rains', '🎈 It pops'], 'The Sun is too bright for eyes. Use sunglasses and look away!'],
    [60, 'Which is bigger, the Sun or Earth?', '☀️ 🌍 ?', '☀️ Sun', ['🌍 Earth', '🌙 Moon', '⭐ Star', '🪐 Saturn', '🔴 Mars'], 'The Sun is much, much bigger than Earth!'],
    [60, 'Which is closest to Earth?', '🌍 ?', '🌙 Moon', ['☀️ Sun', '⭐ Stars', '🪐 Saturn', '🔴 Mars', '🌌 Galaxy'], 'The Moon is our closest neighbor in space!'],
    [60, 'Day and night happen because Earth…?', '🌍 ?', '↻ Spins around', ['☀️ Sun turns off', '🌙 Moon covers Sun', '☁️ Clouds close', '⭐ Stars push Earth', '🎈 Earth floats away'], 'Earth spins, so we get day and night!'],
    [60, 'One full Moon trip around Earth takes about…?', '🌙↻🌍 ?', '📅 One month', ['🕐 One day', '📆 One year', '⏱️ One hour', '🎂 Ten years', '🗓️ One week'], 'The Moon circles Earth in about one month!'],
    [85, 'If it is daytime for Noah, the other side of Earth has…?', '🌍☀️🌑 ?', '🌙 Night', ['🌞 Daytime too', '🌅 Morning too', '☀️ Noon too', '🌈 Rainbow', '⭐ No sky'], 'The other side faces away, so it is night there!'],
    [85, 'Stars look tiny because they are…?', '⭐ ?', '🔭 Very, very far away', ['🐜 Really tiny bugs', '💡 Little lamps', '✨ Glitter', '🕯️ Candles', '🎈 Balloons'], 'Stars are big suns, very far away!'],
    [85, 'The Sun rises in the…?', '🌅 ?', '🧭 East', ['🧭 West', '↑ North only', '↓ South only', '🌙 Moon', '☁️ Clouds'], 'The Sun rises in the east!'],
    [85, 'The Sun sets in the…?', '🌇 ?', '🧭 West', ['🧭 East', '↑ North only', '↓ South only', '⭐ Stars', '🌊 Ocean only'], 'The Sun sets in the west!']
  ];
  var DAY_THINGS = [['☀️', 'Sun'], ['🌅', 'Sunrise'], ['🌻', 'Sunflower'], ['🦋', 'Butterfly'], ['🐝', 'Bee'], ['🌈', 'Rainbow']];
  var NIGHT_THINGS = [['🌙', 'Moon'], ['⭐', 'Stars'], ['🦉', 'Owl'], ['😴', 'Sleep'], ['🌌', 'Starry sky'], ['🦇', 'Bat']];

  function bankQ(level, rng, bank) { /* solar banks */
    var pool = bank.filter(function (q) { return q[0] <= level; });
    /* harder levels mostly draw the harder questions */
    if (level >= 45) {
      var hard = pool.filter(function (q) { return q[0] >= 35; });
      if (hard.length && rng() < 0.7) pool = hard;
    }
    var q = pick(rng, pool);
    var c = makeSimilarChoices(rng, q[3], [q[3]].concat(q[4]), choiceCount(level),
      function (s) { return wordSim(s, q[3]); });
    function toOpt(s) {
      var parts = s.split(' ');
      return bodyOpt(parts[0], parts.slice(1).join(' '));
    }
    return {
      prompt: q[1], speak: q[1], display: q[2], solar: true,
      options: c.options.map(toOpt), answer: c.answer, cheer: q[5]
    };
  }

  function qSunMoon(level, rng) {
    /* multi: tap ALL day things / night things (Level 60+) */
    if (level >= 60 && rng() < 0.3) {
      var day = rng() < 0.5;
      var yesPool = day ? DAY_THINGS : NIGHT_THINGS;
      var noPool = day ? NIGHT_THINGS : DAY_THINGS;
      var yes = sample(rng, yesPool, 3 + Math.floor(rng() * 2));
      var opts = shuffle(rng, yes.concat(sample(rng, noPool, 3)));
      return {
        prompt: 'Tap ALL the ' + (day ? 'DAYTIME' : 'NIGHTTIME') + ' things!',
        speak: 'Tap all the things that belong to ' + (day ? 'daytime' : 'nighttime') + '.',
        display: day ? '☀️ Day' : '🌙 Night',
        solar: true, multi: true,
        options: opts.map(function (x) { return bodyOpt(x[0], x[1]); }),
        answers: opts.map(function (x, k) { return yes.indexOf(x) >= 0 ? k : -1; })
          .filter(function (k) { return k >= 0; }),
        cheer: yes.map(function (x) { return x[1]; }).join(', ') +
          ' — all ' + (day ? 'daytime' : 'nighttime') + ' things!'
      };
    }
    return bankQ(level, rng, SUNMOON_QS);
  }

  /* Orbit & Day/Night bank, same shape as SUNMOON_QS */
  var ORBIT_QS = [
    [1, 'Earth goes around the…?', '🌍 ↻ ?', '☀️ Sun', ['🌙 Moon', '⭐ Star', '☁️ Cloud', '🪐 Saturn', '🌈 Rainbow'], 'Earth goes around the Sun!'],
    [1, 'The Moon goes around…?', '🌙 ↻ ?', '🌍 Earth', ['☀️ Sun', '🔴 Mars', '⭐ Star', '☁️ Cloud', '🪐 Saturn'], 'The Moon goes around Earth!'],
    [1, 'All the planets go around the…?', '🪐 ↻ ?', '☀️ Sun', ['🌙 Moon', '🌍 Earth', '⭐ Star', '☁️ Cloud', '🌌 Galaxy'], 'All eight planets go around the Sun!'],
    [1, 'Earth spinning makes…?', '🌍↻ ?', '🌞 Day and 🌙 night', ['🌧️ Rain', '🌈 Rainbows', '❄️ Snow', '🌊 Waves', '🍂 Leaves'], 'Spinning Earth makes day and night!'],
    [1, 'A planet going around the Sun is in…?', '🪐☀️ ?', '↻ Orbit', ['😴 Sleep', '🏊 Swimming', '🚗 Driving', '🎈 Flying', '🧊 Ice'], 'Going around the Sun is called an orbit!'],
    [1, 'What is in the middle of our solar system?', '🪐 ? 🪐', '☀️ Sun', ['🌍 Earth', '🌙 Moon', '⭐ Star', '🪐 Saturn', '☁️ Cloud'], 'The Sun is in the middle!'],
    [15, 'One trip of Earth around the Sun takes…?', '🌍↻☀️ ?', '📅 One year', ['🕐 One day', '🌙 One month', '⏱️ One hour', '🗓️ One week', '🎂 Ten years'], 'One trip around the Sun is one year!'],
    [15, 'Earth spins one time in…?', '🌍↻ ?', '🕐 One day', ['📅 One year', '🌙 One month', '⏱️ One minute', '🗓️ One week', '🎂 Ten years'], 'One spin is one day!'],
    [15, 'Seasons change because Earth is…?', '🌍🍂❄️ ?', '↗️ Tilted as it orbits', ['☀️ Sun gets cold', '🌙 Moon pushes it', '☁️ Clouds cover it', '⭐ Stars move', '🧊 Ice grows'], 'Earth is tilted, so seasons change!'],
    [15, 'When it is summer for Noah, it is winter on…?', '☀️🌍❄️ ?', '🌏 The other half of Earth', ['🌙 The Moon', '☀️ The Sun', '🔴 Mars', '⭐ Stars', '☁️ Clouds'], 'The other half of Earth has the opposite season!'],
    [35, 'Which planet has the shortest trip around the Sun?', '☀️🩶 ?', '🩶 Mercury', ['🔵 Neptune', '🪐 Saturn', '🟠 Jupiter', '🌍 Earth', '🔴 Mars'], 'Mercury is closest, so its year is shortest!'],
    [35, 'Which planet has the longest trip around the Sun?', '☀️····🔵 ?', '🔵 Neptune', ['🩶 Mercury', '🟡 Venus', '🌍 Earth', '🔴 Mars', '🟠 Jupiter'], 'Neptune is farthest, so its year is longest!'],
    [35, 'A farther planet takes ___ to go around the Sun.', '☀️····🪐 ?', '🐢 Longer', ['🐆 Shorter', '⏱️ One minute', '🕐 One day', '🎂 No time', '🌙 One night'], 'Farther planets take longer to orbit!'],
    [35, 'Gravity is what…?', '🍎↓ ?', '🧲 Pulls things down to Earth', ['🎈 Makes balloons pop', '🌧️ Makes rain wet', '☀️ Makes Sun hot', '🌙 Makes Moon round', '⭐ Makes stars shine'], 'Gravity pulls us down to Earth!'],
    [60, 'Earth orbits the Sun AND spins. Spinning gives us…?', '🌍↻ ?', '🌞 Day and night', ['📅 Years', '🍂 Seasons only', '🌙 Moon shapes', '⭐ Stars', '🌈 Rainbows'], 'Spinning gives day and night!'],
    [60, 'Earth orbits the Sun AND spins. Orbiting gives us…?', '🌍↻☀️ ?', '📅 Years and seasons', ['🌞 Day and night', '😴 Sleep', '🌙 Moon shapes', '🌧️ Rain', '⭐ Stars'], 'Orbiting gives years and seasons!'],
    [60, 'The Moon orbits Earth. That takes about…?', '🌙↻🌍 ?', '📅 One month', ['🕐 One day', '📆 One year', '⏱️ One hour', '🎂 Ten years', '🗓️ One week'], 'The Moon circles Earth in about one month!'],
    [85, 'Noah sees sunrise. Earth has spun so Noah faces…?', '🌅🌍 ?', '☀️ Toward the Sun', ['🌑 Away from Sun', '🌙 Toward Moon only', '⭐ Toward stars', '☁️ Toward clouds', '🪐 Toward Saturn'], 'Sunrise: we spin to face the Sun!'],
    [85, 'Noah sees sunset. Earth has spun so Noah faces…?', '🌇🌍 ?', '🌑 Away from the Sun', ['☀️ Toward the Sun', '🌙 Toward Moon only', '⭐ Toward stars', '🌈 Toward rainbow', '🪐 Toward Saturn'], 'Sunset: we spin away from the Sun!'],
    [85, 'Which goes around Earth, not the Sun?', '↻🌍 ?', '🌙 Moon', ['🩶 Mercury', '🌍 Earth', '🔴 Mars', '🪐 Saturn', '🔵 Neptune'], 'The Moon orbits Earth. Planets orbit the Sun!']
  ];

  function qOrbit(level, rng) {
    /* multi: tap ALL planets — they orbit the Sun (Level 60+) */
    if (level >= 60 && rng() < 0.25) {
      var yes = sample(rng, PLANETS, 3 + Math.floor(rng() * 2));
      var no = [['🌙', 'Moon'], ['☀️', 'Sun'], ['⭐', 'Star'], ['☁️', 'Cloud']];
      var opts = shuffle(rng, yes.map(function (p) { return [p.emoji, p.name]; })
        .concat(sample(rng, no, 3))); /* bodyOpt below adds real photos */
      return {
        prompt: 'Tap ALL the planets! Planets orbit the Sun.',
        speak: 'Tap all the planets. Planets go around the Sun.',
        display: '☀️ ↻ 🪐',
        solar: true, multi: true,
        options: opts.map(function (x) { return bodyOpt(x[0], x[1]); }),
        answers: opts.map(function (x, k) {
          return PLANETS.some(function (p) { return p.name === x[1]; }) ? k : -1;
        }).filter(function (k) { return k >= 0; }),
        cheer: yes.map(function (p) { return p.name; }).join(', ') + ' all orbit the Sun!'
      };
    }
    /* generated: closer/farther orbit, longer/shorter year (Level 30+) */
    if (level >= 30 && rng() < 0.45) {
      var pair = sample(rng, PLANETS, 2);
      var nearer = PLANETS.indexOf(pair[0]) < PLANETS.indexOf(pair[1]) ? pair[0] : pair[1];
      var fartherP = nearer === pair[0] ? pair[1] : pair[0];
      var kind = Math.floor(rng() * 3);
      var target = kind === 1 ? fartherP : nearer;
      var prompt = kind === 0
        ? 'Which orbits closer to the Sun, ' + pair[0].name + ' or ' + pair[1].name + '?'
        : kind === 1
          ? 'Which has a longer year, ' + pair[0].name + ' or ' + pair[1].name + '?'
          : 'Which has a shorter year, ' + pair[0].name + ' or ' + pair[1].name + '?';
      return planetQ(prompt, prompt,
        '☀️ ' + pair[0].emoji + ' ' + pair[0].name + ' · ' + pair[1].emoji + ' ' + pair[1].name,
        level, rng, target,
        nearer.name + ' is closer to the Sun, so its year is shorter. ' +
        fartherP.name + ' is farther, so its year is longer!');
    }
    return bankQ(level, rng, ORBIT_QS);
  }

  /* ---------- Color Mixing Lab (free play, separate from the quiz) ---------- */
  var LAB_COLORS = ['red', 'blue', 'yellow', 'white', 'black', 'green',
    'orange', 'purple', 'pink', 'brown', 'teal', 'gray'];
  var LAB_CHALLENGES = [
    { target: 'purple', hint: 'red + blue' }, { target: 'orange', hint: 'red + yellow' },
    { target: 'green', hint: 'blue + yellow' }, { target: 'pink', hint: 'white + red' },
    { target: 'gray', hint: 'black + white' }, { target: 'lightblue', hint: 'white + blue' },
    { target: 'teal', hint: 'blue + green' }, { target: 'brown', hint: 'red + green' },
    { target: 'lavender', hint: 'white + purple' }, { target: 'peach', hint: 'white + orange' },
    { target: 'darkgreen', hint: 'black + green' }, { target: 'lime', hint: 'green + yellow' },
    { target: 'maroon', hint: 'red + black' }, { target: 'darkblue', hint: 'black + blue' },
    { target: 'aqua', hint: 'teal + white' }, { target: 'coral', hint: 'red + orange' }
  ];
  function knownMix(a, b) {
    for (var i = 0; i < COLOR_MIXES.length; i++) {
      var m = COLOR_MIXES[i];
      if ((m[0] === a && m[1] === b) || (m[0] === b && m[1] === a)) return m[2];
    }
    return null;
  }
  function nearestColorName(rgb) {
    var best = 'gray', bestD = 1e9;
    Object.keys(COLORS).forEach(function (n) {
      var c = hexRgb(COLORS[n]);
      var d = (c[0] - rgb[0]) * (c[0] - rgb[0]) +
              (c[1] - rgb[1]) * (c[1] - rgb[1]) +
              (c[2] - rgb[2]) * (c[2] - rgb[2]);
      if (d < bestD) { bestD = d; best = n; }
    });
    return best;
  }
  /* picks: 2-3 color names -> {name, hex, formula, known} */
  function mixColors(picks) {
    if (!picks || !picks.length) return null;
    if (picks.length === 1) {
      return { name: picks[0], hex: COLORS[picks[0]], formula: picks[0], known: true };
    }
    var name = knownMix(picks[0], picks[1]);
    var formula = picks[0] + ' + ' + picks[1];
    if (picks.length === 3) {
      var name3 = name ? knownMix(name, picks[2]) : null;
      if (name3) {
        return { name: name3, hex: COLORS[name3],
          formula: formula + ' = ' + name + ', + ' + picks[2] + ' = ' + name3, known: true };
      }
      name = null;
      formula = picks.join(' + ');
    }
    if (name) return { name: name, hex: COLORS[name], formula: formula + ' = ' + name, known: true };
    /* unknown mix: blend the paints (average, slightly darkened like real paint) */
    var rgb = [0, 0, 0];
    picks.forEach(function (p) {
      var c = hexRgb(COLORS[p]);
      rgb[0] += c[0]; rgb[1] += c[1]; rgb[2] += c[2];
    });
    rgb = rgb.map(function (v) { return Math.round(v / picks.length * 0.92); });
    var hex = '#' + rgb.map(function (v) {
      return ('0' + v.toString(16)).slice(-2);
    }).join('');
    var near = nearestColorName(rgb);
    return { name: near, hex: hex, formula: formula + ' ≈ ' + near, known: false };
  }

  /* ---------- creative-game challenge ramp (Drawing / Dress / Stickers) ----------
     Those three have no levels in the bundled app, so each gets a challenge
     card whose ask grows every level: more things, more colors, more steps. */
  function creativeChallenge(game, level) {
    var n = 1 + Math.floor(level / 12);          /* 1..9 things */
    var cols = 1 + Math.floor(level / 20);       /* 1..6 colors */
    var steps = level < 30 ? 1 : level < 65 ? 2 : 3;
    if (game === 'drawing') {
      var things = ['a sun', 'a house', 'a dog', 'a tree', 'a rainbow',
        'a car', 'a flower', 'a rocket', 'your family'];
      var list = things.slice(0, Math.min(n, things.length)).join(', ');
      return '🎨 Level ' + level + ' challenge: draw ' + list +
        ' using ' + cols + (cols === 1 ? ' color' : ' colors') +
        (steps > 1 ? ', then add ' + (steps - 1) + ' sticker stamp' + (steps > 2 ? 's' : '') : '') + '!';
    }
    if (game === 'dress') {
      var themes = ['a sunny day', 'a rainy day', 'a party', 'the beach',
        'a superhero', 'a king or queen', 'space', 'a silly clown'];
      var theme = themes[Math.min(themes.length - 1, Math.floor(level / 13))];
      return '👕 Level ' + level + ' challenge: dress Noah for ' + theme +
        ' — match ' + cols + (cols === 1 ? ' color' : ' colors') +
        (steps > 1 ? ', add a toy, then pose!' : '!');
    }
    var pats = ['in a line', 'in a circle', 'in a pattern: big, small, big, small',
      'in two rows', 'as a rainbow pattern', 'in a heart shape', 'as a whole story scene'];
    var pat = pats[Math.min(pats.length - 1, Math.floor(level / 15))];
    return '⭐ Level ' + level + ' challenge: place ' + (n + 2) + ' stickers ' + pat +
      (steps > 1 ? ', using ' + cols + ' kinds of stickers' : '') + '!';
  }


  /* ---------- Kids Math (v87): picture math with real things ----------
     Ice creams + strawberries, taking away, counting, more/less,
     numbers, shapes/sides, doubles and groups. Visual groups first,
     numerals grow with the level. Same harder-every-level system. */
  var MATH_ITEMS = [
    ['🍦', 'ice cream', 'ice creams'], ['🍓', 'strawberry', 'strawberries'],
    ['🍎', 'apple', 'apples'], ['🍌', 'banana', 'bananas'],
    ['🍇', 'grape', 'grapes'], ['🍪', 'cookie', 'cookies'],
    ['🧁', 'cupcake', 'cupcakes'], ['⭐', 'star', 'stars'],
    ['🎈', 'balloon', 'balloons'], ['🐠', 'fish', 'fish'],
    ['🌸', 'flower', 'flowers'], ['🚗', 'car', 'cars'],
    ['⚽', 'ball', 'balls'], ['🦆', 'duck', 'ducks'],
    ['🍊', 'orange', 'oranges'], ['🥕', 'carrot', 'carrots']
  ];
  function randInt(rng, lo, hi) { return lo + Math.floor(rng() * (hi - lo + 1)); }
  function mathMax(level) {
    return level < 10 ? 5 : level < 25 ? 10 : level < 45 ? 15 :
      level < 65 ? 20 : level < 85 ? 30 : 50;
  }
  function itemName(item, n) { return n === 1 ? item[1] : item[2]; }
  function repeatEmoji(item, n) {
    var s = '';
    for (var i = 0; i < n; i++) s += item[0];
    return s;
  }
  function mathGroup(item, count, label, faded) {
    return { emoji: item[0], count: count,
      label: label || (count + ' ' + itemName(item, count)),
      faded: !!faded };
  }
  function groupOpt(item, count, sub) {
    var o = opt('', sub || '');
    o.mathItem = item[0]; o.mathCount = count;
    return o;
  }
  /* numeric answer choices clustered near the right answer */
  function numChoices(level, rng, correct, lo, hi) {
    lo = Math.max(0, lo); hi = Math.max(hi, correct + 2);
    var pool = [];
    for (var n = lo; n <= hi; n++) pool.push(n);
    var c = makeSimilarChoices(rng, correct, pool, choiceCount(level),
      function (n) { return -Math.abs(n - correct); });
    return { options: c.options.map(function (n) {
      var o = opt(String(n), 'number'); o.mathValue = n; return o;
    }), answer: c.answer };
  }
  function mathFinish(q, choices) {
    q.options = choices.options; q.answer = choices.answer;
    return q;
  }

  function qMathAdd(level, rng) {
    var max = mathMax(level), items = sample(rng, MATH_ITEMS, 3);
    var a, b, c, sum, groups, ops, prompt, speak, answer, cheer, kind;
    if (level >= 45 && rng() < 0.3) {
      sum = randInt(rng, 6, max);
      a = randInt(rng, 1, sum - 2);
      b = randInt(rng, 1, sum - a - 1);
      c = sum - a - b; answer = sum; kind = 'add3';
      groups = [mathGroup(items[0], a), mathGroup(items[1], b), mathGroup(items[2], c)];
      ops = ['+', '+', '= ?'];
      prompt = 'Add them all! How many things in all?';
      speak = a + ' ' + itemName(items[0], a) + ', plus ' + b + ' ' +
        itemName(items[1], b) + ', plus ' + c + ' ' + itemName(items[2], c) +
        '. How many in all?';
      cheer = a + ' + ' + b + ' + ' + c + ' = ' + sum + '! Great adding!';
    } else {
      sum = randInt(rng, 2, max);
      a = randInt(rng, 1, sum - 1); b = sum - a;
      if (level >= 25 && rng() < 0.35) {
        answer = b; kind = 'add-missing';
        groups = [mathGroup(items[0], a),
          { emoji: '❓', count: 0, label: '? more', faded: false }];
        ops = ['+', '= ' + sum];
        prompt = a + ' + ? = ' + sum + ' — how many more?';
        speak = 'We have ' + a + ' ' + itemName(items[0], a) +
          '. How many more to make ' + sum + '?';
        cheer = a + ' + ' + b + ' = ' + sum + '! You found the missing number!';
      } else {
        answer = sum; kind = 'add';
        groups = [mathGroup(items[0], a), mathGroup(items[1], b)];
        ops = ['+', '= ?'];
        prompt = 'How many in all?';
        speak = a + ' ' + itemName(items[0], a) + ' plus ' + b + ' ' +
          itemName(items[1], b) + '. How many in all?';
        cheer = a + ' + ' + b + ' = ' + sum + '! Great adding!';
      }
    }
    return mathFinish({
      prompt: prompt, speak: speak,
      display: groups.map(function (g) { return g.label; }).join(' + '),
      mathGroups: groups, mathOps: ops, cheer: cheer,
      math: { kind: kind, a: a, b: b, c: c || 0, sum: sum, value: answer }
    }, numChoices(level, rng, answer, 0, max + 3));
  }

  function qMathTake(level, rng) {
    var max = mathMax(level), item = pick(rng, MATH_ITEMS);
    var start, take, take2, left, groups, ops, prompt, speak, answer, cheer, kind;
    if (level >= 55 && rng() < 0.3) {
      start = randInt(rng, 8, max);
      take = randInt(rng, 1, start - 2);
      take2 = randInt(rng, 1, start - take - 1);
      left = start - take - take2; answer = left; kind = 'take2';
      groups = [mathGroup(item, start), mathGroup(item, take, take + ' go away', true),
        mathGroup(item, take2, take2 + ' more go away', true)];
      ops = ['−', '−', '= ?'];
      prompt = 'Take away, then take away again. How many left?';
      speak = start + ' ' + itemName(item, start) + '. ' + take +
        ' go away, then ' + take2 + ' more go away. How many are left?';
      cheer = start + ' − ' + take + ' − ' + take2 + ' = ' + left + '!';
    } else {
      start = randInt(rng, 2, max);
      take = randInt(rng, 1, start - 1);
      left = start - take;
      if (level >= 30 && rng() < 0.3) {
        answer = take; kind = 'take-missing';
        groups = [mathGroup(item, start),
          { emoji: '❓', count: 0, label: '? go away', faded: true }];
        ops = ['−', '= ' + left];
        prompt = start + ' − ? = ' + left + ' — how many went away?';
        speak = 'We had ' + start + ' ' + itemName(item, start) + '. Now ' +
          left + ' are left. How many went away?';
        cheer = start + ' − ' + take + ' = ' + left + '! You found it!';
      } else {
        answer = left; kind = 'take';
        groups = [mathGroup(item, start),
          mathGroup(item, take, take + ' go away', true)];
        ops = ['−', '= ?'];
        prompt = 'How many are left?';
        speak = start + ' ' + itemName(item, start) + '. ' + take +
          ' go away. How many are left?';
        cheer = start + ' − ' + take + ' = ' + left + '! Great taking away!';
      }
    }
    return mathFinish({
      prompt: prompt, speak: speak,
      display: groups.map(function (g) { return g.label; }).join(' − '),
      mathGroups: groups, mathOps: ops, cheer: cheer,
      math: { kind: kind, start: start, take: take, take2: take2 || 0,
        left: left, value: answer }
    }, numChoices(level, rng, answer, 0, max + 3));
  }

  function qMathCount(level, rng) {
    var cap = level < 10 ? 5 : level < 25 ? 10 : level < 45 ? 15 :
      level < 65 ? 20 : level < 85 ? 25 : 30;
    var items = sample(rng, MATH_ITEMS, 2), n, a, b, mode = rng();
    /* reverse: hear a number, tap the group with that many */
    if (level >= 15 && mode < 0.3) {
      n = randInt(rng, 2, cap);
      var pool = [];
      for (var k = Math.max(1, n - 6); k <= n + 6; k++) pool.push(k);
      var c = makeSimilarChoices(rng, n, pool, choiceCount(level),
        function (x) { return -Math.abs(x - n); });
      return {
        prompt: 'Tap the group with ' + n + ' ' + items[0][2] + '!',
        speak: 'Count carefully. Tap the group with ' + n + ' ' + items[0][2] + '.',
        display: n + ' ' + items[0][2] + ' = ?',
        mathGroups: [{ emoji: items[0][0], count: 0, label: 'find ' + n }],
        mathOps: [],
        options: c.options.map(function (x) {
          var o = groupOpt(items[0], x, items[0][2]); o.mathValue = x; return o;
        }),
        answer: c.answer,
        cheer: 'Yes! That group has ' + n + ' ' + items[0][2] + '!',
        math: { kind: 'count-reverse', n: n, value: n }
      };
    }
    /* count two kinds together */
    if (level >= 35 && mode < 0.55) {
      a = randInt(rng, 1, Math.ceil(cap / 2));
      b = randInt(rng, 1, Math.ceil(cap / 2));
      n = a + b;
      return mathFinish({
        prompt: 'Count them all! How many things?',
        speak: 'Count the ' + items[0][2] + ' and the ' + items[1][2] +
          '. How many things in all?',
        display: a + ' ' + items[0][2] + ' + ' + b + ' ' + items[1][2],
        mathGroups: [mathGroup(items[0], a), mathGroup(items[1], b)],
        mathOps: ['+', '= ?'],
        cheer: a + ' + ' + b + ' = ' + n + '! Super counting!',
        math: { kind: 'count-two', a: a, b: b, n: n, value: n }
      }, numChoices(level, rng, n, 0, cap + 5));
    }
    /* plain counting, sometimes scattered in two rows by the renderer */
    n = randInt(rng, 1, cap);
    return mathFinish({
      prompt: 'How many ' + items[0][2] + '? Count them!',
      speak: 'Count the ' + items[0][2] + ' one by one. How many are there?',
      display: 'count the ' + items[0][2],
      mathGroups: [mathGroup(items[0], n, 'count me!')],
      mathOps: [],
      cheer: 'There are ' + n + ' ' + itemName(items[0], n) + '! Super counting!',
      math: { kind: 'count', n: n, value: n }
    }, numChoices(level, rng, n, 0, cap + 5));
  }

  function qMathMoreLess(level, rng) {
    var cap = level < 10 ? 6 : level < 25 ? 10 : level < 45 ? 15 :
      level < 65 ? 20 : level < 85 ? 25 : 30;
    var item = pick(rng, MATH_ITEMS), mode = rng();
    /* tap ALL groups bigger than a number (Level 65+) */
    if (level >= 65 && mode < 0.3) {
      var threshold = randInt(rng, 5, cap - 5), counts = [], seen = {};
      while (counts.length < 6) {
        var v = randInt(rng, 1, cap);
        if (!seen[v] && v !== threshold) { seen[v] = 1; counts.push(v); }
      }
      if (!counts.some(function (x) { return x > threshold; })) counts[0] = threshold + 2;
      if (!counts.some(function (x) { return x < threshold; })) counts[1] = threshold - 2;
      var opts = shuffle(rng, counts);
      return {
        prompt: 'Tap ALL the groups with MORE than ' + threshold + ' ' + item[2] + '!',
        speak: 'Tap every group that has more than ' + threshold + ' ' + item[2] + '.',
        display: 'more than ' + threshold + ' ' + item[2],
        mathGroups: [{ emoji: item[0], count: 0, label: '> ' + threshold }],
        mathOps: [], multi: true,
        options: opts.map(function (x) {
          var o = groupOpt(item, x, item[2]); o.mathValue = x; return o;
        }),
        answers: opts.map(function (x, i) { return x > threshold ? i : -1; })
          .filter(function (i) { return i >= 0; }),
        cheer: 'Those groups all have more than ' + threshold + '!',
        math: { kind: 'more-multi', threshold: threshold, counts: opts }
      };
    }
    /* how many more? */
    if (level >= 30 && mode < 0.55) {
      var big = randInt(rng, 4, cap);
      var small = randInt(rng, 1, big - 1);
      var diff = big - small, items = sample(rng, MATH_ITEMS, 2);
      var swap = rng() < 0.5;
      var ga = swap ? small : big, gb = swap ? big : small;
      return mathFinish({
        prompt: 'How many MORE in the bigger group?',
        speak: 'One group has ' + ga + ', the other has ' + gb +
          '. How many more are in the bigger group?',
        display: ga + ' vs ' + gb,
        mathGroups: [mathGroup(items[0], ga), mathGroup(items[1], gb)],
        mathOps: ['vs'],
        cheer: big + ' − ' + small + ' = ' + diff + ' more!',
        math: { kind: 'how-many-more', a: ga, b: gb, value: diff }
      }, numChoices(level, rng, diff, 0, cap));
    }
    /* same / more / less judgement */
    if (level >= 20 && mode < 0.7) {
      var x = randInt(rng, 2, cap);
      var y = rng() < 0.4 ? x : Math.max(1, x + pick(rng, [-2, -1, 1, 2]));
      var items2 = sample(rng, MATH_ITEMS, 2);
      var correctLabel = x === y ? 'Same' : x > y ? 'Left has more' : 'Right has more';
      var labels = ['Left has more', 'Right has more', 'Same'];
      var c2 = makeChoices(rng, correctLabel, labels, 3);
      return {
        prompt: 'Which side has more?',
        speak: 'Look at both groups. Which side has more, or are they the same?',
        display: x + ' vs ' + y,
        mathGroups: [mathGroup(items2[0], x, 'left'), mathGroup(items2[1], y, 'right')],
        mathOps: ['vs'],
        options: c2.options.map(function (s) {
          var o = opt(s === 'Same' ? '🟰' : s === 'Left has more' ? '←' : '→', s);
          o.mathValue = s; return o;
        }),
        answer: c2.answer,
        cheer: x === y ? 'Both sides have ' + x + ' — the same!' :
          'The ' + (x > y ? 'left' : 'right') + ' side has more!',
        math: { kind: 'compare', a: x, b: y, value: correctLabel }
      };
    }
    /* tap the group with the most / fewest */
    var most = rng() < 0.5, counts2 = [], seen2 = {};
    var spread = level < 25 ? 4 : level < 65 ? 3 : 2;
    var base = randInt(rng, 2, Math.max(3, cap - spread * choiceCount(level)));
    while (counts2.length < choiceCount(level)) {
      var v2 = base + counts2.length * randInt(rng, 1, spread);
      if (!seen2[v2]) { seen2[v2] = 1; counts2.push(v2); }
    }
    var target = most ? Math.max.apply(null, counts2) : Math.min.apply(null, counts2);
    var opts2 = shuffle(rng, counts2);
    return {
      prompt: 'Tap the group with the ' + (most ? 'MOST' : 'FEWEST') + ' ' + item[2] + '!',
      speak: 'Count each group. Tap the one with the ' +
        (most ? 'most' : 'fewest') + ' ' + item[2] + '.',
      display: (most ? 'most' : 'fewest') + ' ' + item[2],
      mathGroups: [{ emoji: item[0], count: 0, label: most ? 'most?' : 'fewest?' }],
      mathOps: [],
      options: opts2.map(function (x2) {
        var o = groupOpt(item, x2, item[2]); o.mathValue = x2; return o;
      }),
      answer: opts2.indexOf(target),
      cheer: 'That group has ' + target + ' — the ' + (most ? 'most' : 'fewest') + '!',
      math: { kind: most ? 'most' : 'fewest', counts: opts2, value: target }
    };
  }

  var NUM_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six',
    'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen',
    'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  function qMathNumbers(level, rng) {
    var cap = level < 10 ? 10 : level < 25 ? 20 : level < 45 ? 50 : 100;
    var mode = rng(), n, step, seq, answer, prompt, speak, display, cheer, kind;
    /* tens and ones with baskets of 10 */
    if (level >= 50 && mode < 0.3) {
      var tens = randInt(rng, 1, 9), ones = randInt(rng, 0, 9);
      n = tens * 10 + ones; answer = n; kind = 'tens-ones';
      var item = pick(rng, MATH_ITEMS);
      return mathFinish({
        prompt: 'How many ' + item[2] + ' in all?',
        speak: tens + ' baskets of ten, and ' + ones + ' more ' + item[2] +
          '. How many in all?',
        display: tens + ' tens + ' + ones + ' ones',
        mathGroups: [
          { emoji: '🧺', count: tens, label: tens + ' baskets of 10' },
          mathGroup(item, ones, ones + ' ' + itemName(item, ones))],
        mathOps: ['+', '= ?'],
        cheer: tens + ' tens and ' + ones + ' ones makes ' + n + '!',
        math: { kind: kind, tens: tens, ones: ones, value: answer }
      }, numChoices(level, rng, answer, 0, 110));
    }
    /* number words */
    if (level >= 20 && mode < 0.5) {
      n = randInt(rng, 0, 20); answer = n; kind = 'number-word';
      return mathFinish({
        prompt: 'Which number is "' + NUM_WORDS[n] + '"?',
        speak: 'Find the number ' + NUM_WORDS[n] + '.',
        display: NUM_WORDS[n] + ' = ?',
        mathGroups: [{ emoji: '🔢', count: 0, label: NUM_WORDS[n] }],
        mathOps: [],
        cheer: NUM_WORDS[n] + ' is ' + n + '!',
        math: { kind: kind, value: answer }
      }, numChoices(level, rng, answer, 0, 25));
    }
    /* sequences: next / before / missing / skip counting */
    step = level >= 65 && rng() < 0.4 ? pick(rng, [2, 5, 10]) :
      level >= 40 && rng() < 0.3 ? pick(rng, [2, 5]) : 1;
    var start = randInt(rng, step === 1 ? 0 : step, Math.max(step + 1, cap - step * 5));
    if (step > 1 && rng() < 0.7) start = Math.round(start / step) * step;
    seq = [start, start + step, start + step * 2, start + step * 3];
    var which = rng();
    if (which < 0.4) {
      answer = seq[3] + step; kind = 'sequence-next';
      display = seq.join(' → ') + ' → ?';
      prompt = 'What number comes next?';
      speak = seq.join(', ') + '. What number comes next?';
    } else if (which < 0.65 && start >= step) {
      answer = start - step; kind = 'sequence-before';
      display = '? → ' + seq.join(' → ');
      prompt = 'What number comes before?';
      speak = 'What number comes before ' + start + '?';
    } else {
      var hole = randInt(rng, 1, 2);
      answer = seq[hole]; kind = 'sequence-missing';
      display = seq.map(function (v, i) { return i === hole ? '?' : v; }).join(' → ');
      prompt = 'What number is missing?';
      speak = 'Count with me. What number is missing in the line?';
    }
    cheer = 'The missing number is ' + answer + '!';
    return mathFinish({
      prompt: prompt, speak: speak, display: display,
      mathGroups: [{ emoji: '🔢', count: 0, label: display }],
      mathOps: [], cheer: cheer,
      math: { kind: kind, seq: seq, step: step, value: answer }
    }, numChoices(level, rng, answer, 0, cap + 12));
  }

  var MATH_SHAPES = [
    { emoji: '🔴', name: 'circle', sides: 0 }, { emoji: '🟦', name: 'square', sides: 4 },
    { emoji: '🔺', name: 'triangle', sides: 3 }, { emoji: '🟪', name: 'rectangle', sides: 4 },
    { emoji: '🔶', name: 'diamond', sides: 4 }, { emoji: '⬟', name: 'pentagon', sides: 5 },
    { emoji: '⬢', name: 'hexagon', sides: 6 }, { emoji: '⭐', name: 'star', sides: 5 },
    { emoji: '❤️', name: 'heart', sides: 0 }, { emoji: '🥚', name: 'oval', sides: 0 }
  ];
  function qMathShapes(level, rng) {
    var mode = rng(), shape = pick(rng, MATH_SHAPES);
    /* total sides of two shapes */
    if (level >= 55 && mode < 0.3) {
      var pair = sample(rng, MATH_SHAPES.filter(function (s) { return s.sides > 0; }), 2);
      var total = pair[0].sides + pair[1].sides;
      return mathFinish({
        prompt: 'How many sides in all?',
        speak: 'A ' + pair[0].name + ' and a ' + pair[1].name +
          '. How many sides do they have in all?',
        display: pair[0].emoji + ' + ' + pair[1].emoji,
        mathGroups: [
          { emoji: pair[0].emoji, count: 1, label: pair[0].name },
          { emoji: pair[1].emoji, count: 1, label: pair[1].name }],
        mathOps: ['+', '= ? sides'],
        cheer: pair[0].sides + ' + ' + pair[1].sides + ' = ' + total + ' sides!',
        math: { kind: 'shape-sides-total', a: pair[0].sides, b: pair[1].sides, value: total }
      }, numChoices(level, rng, total, 0, 16));
    }
    /* count one kind of shape in a mixed bunch */
    if (level >= 25 && mode < 0.55) {
      var others = sample(rng, MATH_SHAPES.filter(function (s) { return s !== shape; }), 2);
      var nTarget = randInt(rng, 1, level < 65 ? 6 : 10);
      var bunch = [];
      for (var i = 0; i < nTarget; i++) bunch.push(shape.emoji);
      others.forEach(function (s) {
        var m = randInt(rng, 1, 5);
        for (var j = 0; j < m; j++) bunch.push(s.emoji);
      });
      bunch = shuffle(rng, bunch);
      return mathFinish({
        prompt: 'How many ' + shape.name + 's do you see?',
        speak: 'Count only the ' + shape.name + 's. How many are there?',
        display: bunch.join(' '),
        mathGroups: [{ emoji: shape.emoji, count: 0, label: bunch.join(' ') }],
        mathOps: [],
        cheer: 'There are ' + nTarget + ' ' + shape.name + 's!',
        math: { kind: 'shape-count', shape: shape.name, value: nTarget }
      }, numChoices(level, rng, nTarget, 0, 14));
    }
    /* how many sides / points */
    if (mode < 0.8) {
      var word = shape.name === 'star' ? 'points' : 'sides';
      return mathFinish({
        prompt: 'How many ' + word + ' does ' + (/^[aeiou]/.test(shape.name) ? 'an ' : 'a ') + shape.name + ' have?',
        speak: 'Look at the ' + shape.name + '. How many ' + word + ' does it have?',
        display: shape.emoji + ' ' + shape.name,
        mathGroups: [{ emoji: shape.emoji, count: 1, label: shape.name }],
        mathOps: [],
        cheer: shape.sides === 0
          ? (/^[aeiou]/.test(shape.name) ? 'An ' : 'A ') + shape.name + ' is round — zero sides!'
          : (/^[aeiou]/.test(shape.name) ? 'An ' : 'A ') + shape.name + ' has ' + shape.sides + ' ' + word + '!',
        math: { kind: 'shape-sides', shape: shape.name, value: shape.sides }
      }, numChoices(level, rng, shape.sides, 0, 10));
    }
    /* name the shape */
    var c = makeSimilarChoices(rng, shape, MATH_SHAPES, choiceCount(level),
      function (s) { return -Math.abs(s.sides - shape.sides); },
      function (s) { return s.name; });
    return {
      prompt: 'What shape is this?',
      speak: 'What shape is this?',
      display: shape.emoji,
      mathGroups: [{ emoji: shape.emoji, count: 1, label: '?' }],
      mathOps: [],
      options: c.options.map(function (s) {
        var o = opt(s.emoji, s.name); o.mathValue = s.name; return o;
      }),
      answer: c.answer,
      cheer: 'Yes! That is ' + (/^[aeiou]/.test(shape.name) ? 'an ' : 'a ') + shape.name + '!',
      math: { kind: 'shape-name', value: shape.name }
    };
  }

  function qMathGroups(level, rng) {
    var item = pick(rng, MATH_ITEMS), mode = rng();
    /* share equally */
    if (level >= 45 && mode < 0.3) {
      var plates = pick(rng, [2, 3, 4]);
      var each = randInt(rng, 1, level < 85 ? 6 : 10);
      var total = plates * each;
      return mathFinish({
        prompt: 'Share ' + total + ' ' + item[2] + ' equally on ' + plates +
          ' plates. How many on each plate?',
        speak: 'Share ' + total + ' ' + item[2] + ' equally on ' + plates +
          ' plates. How many ' + item[2] + ' on each plate?',
        display: total + ' ' + item[2] + ' ÷ ' + plates + ' plates',
        mathGroups: [mathGroup(item, total),
          { emoji: '🍽️', count: plates, label: plates + ' plates' }],
        mathOps: ['share', '= ? each'],
        cheer: total + ' shared by ' + plates + ' is ' + each + ' on each plate!',
        math: { kind: 'share', total: total, plates: plates, value: each }
      }, numChoices(level, rng, each, 0, 14));
    }
    /* groups of N (early multiplication) */
    if (level >= 25 && mode < 0.65) {
      var per = pick(rng, level < 65 ? [2, 3, 5] : [2, 3, 4, 5, 10]);
      var groupsN = randInt(rng, 2, level < 85 ? 5 : 8);
      var total2 = per * groupsN, groups = [], ops = [];
      for (var i = 0; i < groupsN; i++) {
        groups.push(mathGroup(item, per, per + ''));
        if (i < groupsN - 1) ops.push('+');
      }
      ops.push('= ?');
      return mathFinish({
        prompt: groupsN + ' groups of ' + per + ' ' + item[2] + '. How many in all?',
        speak: groupsN + ' groups, with ' + per + ' ' + item[2] +
          ' in each group. How many in all?',
        display: groupsN + ' groups of ' + per,
        mathGroups: groups, mathOps: ops,
        cheer: groupsN + ' groups of ' + per + ' makes ' + total2 + '!',
        math: { kind: 'groups', per: per, groups: groupsN, value: total2 }
      }, numChoices(level, rng, total2, 0, total2 + 12));
    }
    /* doubles */
    var a = randInt(rng, 1, level < 10 ? 5 : level < 45 ? 10 : 20);
    return mathFinish({
      prompt: 'Double ' + a + '! How many in all?',
      speak: a + ' ' + itemName(item, a) + ' and ' + a + ' more ' +
        itemName(item, a) + '. Double ' + a + ' is how many?',
      display: a + ' + ' + a + ' = ?',
      mathGroups: [mathGroup(item, a), mathGroup(item, a)],
      mathOps: ['+', '= ?'],
      cheer: 'Double ' + a + ' is ' + (a * 2) + '!',
      math: { kind: 'double', a: a, value: a * 2 }
    }, numChoices(level, rng, a * 2, 0, a * 2 + 8));
  }


  var GAMES = [
    { id: 'noah-colormix', name: 'Color Combine', emoji: '🎨', color: '#e23e7a', blurb: 'Mix colors, see new colors', gen: qColorMix },
    { id: 'noah-science', name: 'Science Mix', emoji: '🧪', color: '#0e9594', blurb: 'Mix two things, see what happens', gen: qScience },
    { id: 'noah-opposites', name: 'Opposites', emoji: '↔️', color: '#f08c00', blurb: 'Hot and cold, up and down', gen: qOpposites },
    { id: 'noah-bigsmall', name: 'Big / Small', emoji: '🐘', color: '#2f6fd0', blurb: 'Tap the big one, tap the small', gen: qBigSmall },
    { id: 'noah-samediff', name: 'Same / Different', emoji: '👀', color: '#7b4fd0', blurb: 'Find the same, find the different', gen: qSameDiff },
    { id: 'noah-patterns', name: 'Patterns', emoji: '🔁', color: '#2e9e5b', blurb: 'What comes next?', gen: qPatterns },
    { id: 'noah-emotions', name: 'Emotions', emoji: '😊', color: '#e8a13a', blurb: 'Happy, sad, silly faces', gen: qEmotions },
    { id: 'noah-sorting2', name: 'Sorting', emoji: '🧺', color: '#d64545', blurb: 'Sort shapes, colors and things', gen: qSorting },
    { id: 'noah-rhyming', name: 'Rhyming Words', emoji: '🎵', color: '#4a5aa8', blurb: 'Cat and hat rhyme!', gen: qRhyming },
    { id: 'noah-phonics', name: 'Phonics', emoji: 'Aa', color: '#1d7a8c', blurb: 'You read, Noah taps', gen: qPhonics },
    { id: 'noah-planetorder', imgKey: 'saturn', name: 'Planet Order', emoji: '🪐', color: '#3b4a9e', blurb: 'Planets in line from the Sun', gen: qPlanetOrder },
    { id: 'noah-planetname', imgKey: 'mars', name: 'Name the Planet', emoji: '🔭', color: '#7b4fd0', blurb: 'Red planet, ring planet…', gen: qPlanetName },
    { id: 'noah-planetsize', imgKey: 'jupiter', name: 'Planet Sizes', emoji: '🌍', color: '#1d7a8c', blurb: 'Biggest and smallest planets', gen: qPlanetSize },
    { id: 'noah-sunmoon', imgKey: 'sun', name: 'Sun & Moon', emoji: '☀️', color: '#e8a13a', blurb: 'Day, night, Moon shapes', gen: qSunMoon },
    { id: 'noah-orbit', imgKey: 'earth', name: 'Orbit & Day/Night', emoji: '↻', color: '#2e6fd0', blurb: 'Earth spins and goes around', gen: qOrbit },
    { id: 'noah-math-add', name: 'Ice Cream Adding', emoji: '🍦', color: '#e23e7a', blurb: '2 ice creams + 2 strawberries', gen: qMathAdd },
    { id: 'noah-math-take', name: 'Strawberry Taking Away', emoji: '🍓', color: '#d64545', blurb: 'Some go away, how many left?', gen: qMathTake },
    { id: 'noah-math-count', name: 'Count & Tap', emoji: '🔢', color: '#2f6fd0', blurb: 'Count the yummy things', gen: qMathCount },
    { id: 'noah-math-moreless', name: 'More or Less', emoji: '⚖️', color: '#0e9594', blurb: 'Which group has more?', gen: qMathMoreLess },
    { id: 'noah-math-numbers', name: 'Number Line', emoji: '🚂', color: '#7b4fd0', blurb: 'Next, before, missing numbers', gen: qMathNumbers },
    { id: 'noah-math-shapes', name: 'Shapes & Sides', emoji: '🔺', color: '#f08c00', blurb: 'Count sides and shapes', gen: qMathShapes },
    { id: 'noah-math-groups', name: 'Doubles & Groups', emoji: '🧺', color: '#2e9e5b', blurb: 'Groups of 2, 3, 5 and sharing', gen: qMathGroups }
  ];

  /* ---------- progress (same store as the app) ---------- */
  var RESULTS_KEY = 'family-games-public-results';
  function loadResults() {
    try {
      var r = JSON.parse(window.localStorage.getItem(RESULTS_KEY) || '[]');
      return Array.isArray(r) ? r.filter(function (x) {
        return x && typeof x === 'object';
      }) : [];
    } catch (e) { return []; }
  }
  function progressFor(results, gameId) {
    var map = {};
    results.forEach(function (r) {
      if (!r || r.game !== gameId || r.mode !== 'noah') return;
      var lvl = Math.min(100, Math.max(1, Math.round(+r.level || 1)));
      var pts = Math.max(0, Math.min(3, Math.round(+r.points || 0)));
      if (pts > (map[lvl] || 0)) map[lvl] = pts;
    });
    return map;
  }
  function currentLevel(map) {
    for (var i = 1; i <= 100; i++) if (!map[i]) return i;
    return 100;
  }
  function totalStars(results) {
    /* Best stars per game+level, so replaying a level cannot inflate
       the total. Matches the per-game star display. */
    var best = {}, total = 0;
    results.forEach(function (r) {
      if (!r || r.winner !== 'noah') return;
      var key = r.game + '|' + Math.min(100, Math.max(1, Math.round(+r.level || 1)));
      var pts = Math.max(0, Math.min(3, Math.round(+r.points || 0)));
      if (pts > (best[key] || 0)) { total += pts - (best[key] || 0); best[key] = pts; }
    });
    return total;
  }
  function recordResult(gameId, level, stars, detail) {
    var results = loadResults();
    var id = results.reduce(function (m, r) { return Math.max(m, isFinite(r.id) ? r.id : 0); }, 0) + 1;
    results.unshift({
      id: id, game: gameId, winner: 'noah', mode: 'noah',
      detail: String(detail || '').slice(0, 120),
      points: Math.max(0, Math.min(3, Math.round(+stars || 0))),
      level: Math.max(1, Math.min(100, level)),
      created_at: new Date().toISOString()
    });
    try { window.localStorage.setItem(RESULTS_KEY, JSON.stringify(results.slice(0, 5000))); } catch (e) {}
  }

  /* Node simulation hook */
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      GAMES: GAMES, COLOR_MIXES: COLOR_MIXES, OPPOSITES: OPPOSITES,
      SCIENCE_MIXES: SCIENCE_MIXES, mulberry: mulberry,
      progressFor: progressFor, currentLevel: currentLevel, roundCount: roundCount,
      choiceCount: choiceCount, timerSecs: timerSecs, diffLabel: diffLabel,
      mixColors: mixColors, LAB_COLORS: LAB_COLORS, LAB_CHALLENGES: LAB_CHALLENGES,
      creativeChallenge: creativeChallenge, COLORS: COLORS,
      PLANETS: PLANETS, SUNMOON_QS: SUNMOON_QS, ORBIT_QS: ORBIT_QS,
      MATH_ITEMS: MATH_ITEMS, MATH_SHAPES: MATH_SHAPES, NUM_WORDS: NUM_WORDS,
      PHONICS_LETTERS: PHONICS_LETTERS, PHONICS_CVC: PHONICS_CVC,
      qPhonics: qPhonics
    };
  }
  if (typeof document === 'undefined') return;

  /* ---------- sound + speech ---------- */
  function soundOn() {
    try { return window.localStorage.getItem('family-games-public-sound') !== 'off'; }
    catch (e) { return true; }
  }
  var audioCtx = null;
  function beep(freq, dur, delay) {
    if (!soundOn()) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = freq; o.type = 'sine';
      g.gain.setValueAtTime(0.15, audioCtx.currentTime + (delay || 0));
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (delay || 0) + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(audioCtx.currentTime + (delay || 0));
      o.stop(audioCtx.currentTime + (delay || 0) + dur);
    } catch (e) {}
  }
  /* Clear en-US voice: Samantha / Google US English first, then any
     en-US voice, then any English voice. (Phonics v363: no voice at
     all — parent reads the words on the card.) */
  function pickVoice(voices) {
    if (!voices || !voices.length) return null;
    var prefs = ['samantha', 'google us english', 'zira', 'aria', 'jenny'];
    var i, v;
    for (i = 0; i < prefs.length; i++) {
      for (var j = 0; j < voices.length; j++) {
        v = voices[j];
        if (String(v.name || '').toLowerCase().indexOf(prefs[i]) >= 0 &&
            /^en[-_]us/i.test(v.lang || '')) return v;
      }
    }
    for (i = 0; i < voices.length; i++) {
      if (/^en[-_]us/i.test(voices[i].lang || '')) return voices[i];
    }
    for (i = 0; i < voices.length; i++) {
      if (/^en/i.test(voices[i].lang || '')) return voices[i];
    }
    return null;
  }
  var cachedVoice = null;
  function refreshVoice() {
    try { cachedVoice = pickVoice(window.speechSynthesis.getVoices()); }
    catch (e) { cachedVoice = null; }
    return cachedVoice;
  }
  function speak(text, slow) {
    text = String(text).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '');
    if (!soundOn() || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      var v = cachedVoice || refreshVoice();
      if (v) { u.voice = v; u.lang = v.lang || 'en-US'; }
      else u.lang = 'en-US';
      u.rate = slow ? 0.75 : 0.85;
      u.pitch = 1;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  try {
    if ('speechSynthesis' in window) {
      refreshVoice();
      window.speechSynthesis.onvoiceschanged = refreshVoice;
    }
  } catch (e) {}

  /* ---------- overlay UI ---------- */
  var overlay = null, state = null, timerId = null;
  function timerOn() {
    try { return window.localStorage.getItem('ng2-timer') !== 'off'; }
    catch (e) { return true; }
  }
  function clearTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }
  var PRAISE = ['Great job, Noah!', 'Yes! That\u2019s right!', 'Wow, amazing!', 'Super work!', 'You did it!', 'Fantastic!', 'Hooray!'];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function ensureOverlay() {
    if (overlay) return overlay;
    overlay = el('div', 'ng2-overlay');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Noah new games');
    document.body.appendChild(overlay);
    return overlay;
  }
  function closeOverlay() {
    clearTimer();
    if (overlay) overlay.style.display = 'none';
    try { document.body.classList.remove('fg-is-open'); } catch (e) {}
    state = null;
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
    removeInjectedCards();
  }
  function header(title) {
    var h = el('div', 'ng2-head');
    var stars = el('div', 'ng2-pill ng2-stars', '★ ' + totalStars(loadResults()));
    var t = el('div', 'ng2-title', title);
    var close = el('button', 'ng2-pill ng2-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.addEventListener('click', closeOverlay);
    h.appendChild(stars); h.appendChild(t); h.appendChild(close);
    return h;
  }

  function showMenu() {
    state = null;
    var o = ensureOverlay();
    o.style.display = 'block';
    try { document.body.classList.add('fg-is-open'); } catch (e) {}
    o.className = 'ng2-overlay';
    o.innerHTML = '';
    var wrap = el('div', 'ng2-wrap');
    wrap.appendChild(header('Noah\u2019s New Games'));
    wrap.appendChild(el('p', 'ng2-sub', 'Pick a game, Noah! Every game gets harder to Level 100'));
    var grid = el('div', 'ng2-grid');
    var results = loadResults();
    GAMES.forEach(function (g) {
      var map = progressFor(results, g.id);
      var stars = Object.keys(map).reduce(function (t, k) { return t + map[k]; }, 0);
      var card = el('button', 'ng2-card');
      card.type = 'button';
      var icon = el('span', 'ng2-icon', (g.imgKey && FG_PLANETS[g.imgKey]) ? '' : g.emoji);
      icon.style.background = g.color;
      if (g.imgKey && FG_PLANETS[g.imgKey]) {
        var cimg = el('img', 'ng2-cardimg');
        cimg.src = FG_PLANETS[g.imgKey]; cimg.alt = g.name;
        icon.appendChild(cimg);
      }
      card.appendChild(icon);
      card.appendChild(el('span', 'ng2-cardname', g.name));
      card.appendChild(el('span', 'ng2-cardblurb', g.blurb));
      card.appendChild(el('span', 'ng2-cardmeta', '▶ Level ' + currentLevel(map) + ' · ★ ' + stars));
      card.addEventListener('click', function () { showLevels(g); });
      grid.appendChild(card);
    });
    grid.appendChild(labCard());
    wrap.appendChild(grid);
    if (typeof window !== 'undefined' && window.__FG_MEDIA) {
      wrap.appendChild(el('p', 'ng2-credits', window.__FG_MEDIA.credits));
    }
    o.appendChild(wrap);
    o.scrollTop = 0;
  }

  function showLevels(game) {
    var o = ensureOverlay();
    o.style.display = 'block';
    try { document.body.classList.add('fg-is-open'); } catch (e) {}
    o.className = 'ng2-overlay';
    o.innerHTML = '';
    var wrap = el('div', 'ng2-wrap');
    wrap.appendChild(header(game.name));
    var map = progressFor(loadResults(), game.id);
    var cur = currentLevel(map);
    var stars = Object.keys(map).reduce(function (t, k) { return t + map[k]; }, 0);
    wrap.appendChild(el('p', 'ng2-sub', game.blurb + ' · ★ ' + stars + ' · Badges at 10, 25, 50, 75, 100'));
    var secs = timerSecs(cur);
    wrap.appendChild(el('p', 'ng2-sub',
      diffLabel(cur) + ' · ' + roundCount(cur) + ' rounds · ' + choiceCount(cur) + ' choices' +
      (secs ? ' · ⏱ ' + secs + 's timer' : ' · no timer yet (starts Level 30)')));
    var tgl = el('button', 'ng2-bigbtn ng2-ghost',
      '⏱ Timer: ' + (timerOn() ? 'On' : 'Off') + ' (tap to change)');
    tgl.type = 'button';
    tgl.addEventListener('click', function () {
      try { window.localStorage.setItem('ng2-timer', timerOn() ? 'off' : 'on'); } catch (e) {}
      showLevels(game);
    });
    wrap.appendChild(tgl);
    var play = el('button', 'ng2-bigbtn', '▶ Play Level ' + cur);
    play.type = 'button';
    play.style.background = game.color;
    play.addEventListener('click', function () { startLevel(game, cur); });
    wrap.appendChild(play);
    var grid = el('div', 'ng2-levels');
    for (var i = 1; i <= 100; i++) {
      (function (lvl) {
        var unlocked = lvl === 1 || !!map[lvl - 1] || !!map[lvl];
        var badge = lvl === 10 ? '🏅' : lvl === 25 ? '🥈' : lvl === 50 ? '🥇' : lvl === 75 ? '🏆' : lvl === 100 ? '👑' : '';
        var b = el('button', 'ng2-lvl' + (lvl === cur ? ' ng2-lvlcur' : ''));
        b.type = 'button';
        b.disabled = !unlocked;
        b.innerHTML = '';
        b.appendChild(el('span', '', String(lvl)));
        b.appendChild(el('span', 'ng2-lvlstars', !unlocked ? '' : (map[lvl] ? '⭐'.repeat(map[lvl]) : badge)));
        b.setAttribute('aria-label', 'Level ' + lvl + (unlocked ? '' : ' locked'));
        b.addEventListener('click', function () { startLevel(game, lvl); });
        grid.appendChild(b);
      })(i);
    }
    wrap.appendChild(grid);
    o.appendChild(wrap);
    o.scrollTop = 0;
  }

  function startLevel(game, level) {
    var rng = mulberry(Date.now() % 2147483647 + level * 7919);
    var rounds = roundCount(level);
    var questions = [], guard = 0, seen = {};
    while (questions.length < rounds && guard++ < 200) {
      var q = game.gen(level, rng);
      var key = q.prompt + '|' + q.display;
      if (seen[key] && guard < 60) continue;
      seen[key] = 1;
      questions.push(q);
    }
    state = {
      game: game, level: level, questions: questions, idx: 0,
      firstTry: 0, mistakesThisQ: 0, found: {}, saved: false, review: [], results: []
    };
    showQuestion();
  }


  /* ---------- Phonics bright full-screen layout (v361) ---------- */
  function ensurePhonicsStyle() {
    if (document.getElementById('ng2-phonics-style')) return;
    var st = document.createElement('style');
    st.id = 'ng2-phonics-style';
    st.textContent =
      '.ng2-overlay.ng2-ph-overlay{background:linear-gradient(180deg,#7fd4ff 0%,#b8f1cc 55%,#fff3b0 100%);padding:calc(env(safe-area-inset-top,0px) + 10px) 12px calc(env(safe-area-inset-bottom,0px) + 12px)}' +
      '.ng2-ph-wrap{min-height:calc(100vh - 22px);min-height:calc(100dvh - 22px);display:flex;flex-direction:column;box-sizing:border-box}' +
      '.ng2-ph-wrap .ng2-head{margin-bottom:4px}' +
      '.ng2-ph-wrap .ng2-dots{font-size:22px;letter-spacing:6px;color:#ffffff;margin:2px 0 4px;text-shadow:0 1px 3px rgba(0,60,40,.35)}' +
      '.ng2-ph-wrap .ng2-dotdone{color:#ffb703}.ng2-ph-wrap .ng2-dotcur{color:#ff6b35}' +
      '.ng2-ph-prompt{text-align:center;font-size:27px;line-height:1.2;font-weight:900;color:#123524;margin:6px 4px 10px}' +
      '.ng2-ph-card{flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:#ffffff;border:4px solid #1d7a8c;border-radius:28px;padding:16px 12px;margin:0 0 12px;box-shadow:0 8px 22px rgba(0,70,60,.22);box-sizing:border-box;min-height:140px}' +
      '.ng2-ph-main{font-size:84px;line-height:1.05;font-weight:900;color:#123524;text-align:center;overflow-wrap:break-word;max-width:100%}' +
      '.ng2-ph-main.ng2-ph-word{font-size:56px;text-transform:capitalize}' +
      '.ng2-ph-sub{font-size:21px;line-height:1.3;font-weight:800;color:#1d7a8c;text-align:center}' +
      '.ng2-ph-tiles{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap}' +
      '.ng2-ph-tile{min-width:64px;padding:14px 10px;background:#fff3b0;border:3px solid #f08c00;border-radius:18px;font-size:58px;line-height:1;font-weight:900;color:#123524;text-align:center;box-sizing:border-box}' +
      '.ng2-ph-tile-blank{background:#e8f7e3;border-style:dashed;color:#1d7a8c}' +
      '.ng2-ph-read{background:#123524;border-radius:24px;padding:14px 16px;margin:0 0 12px;box-shadow:0 6px 16px rgba(0,60,40,.30);box-sizing:border-box}' +
      '.ng2-ph-readlabel{font-size:15px;font-weight:900;letter-spacing:3px;color:#ffd166;text-align:center;margin:0 0 6px}' +
      '.ng2-ph-readtext{font-size:30px;line-height:1.3;font-weight:900;color:#ffffff;text-align:center;overflow-wrap:break-word}' +
      '.ng2-ph-wrap .ng2-opts{flex:1.35 1 0;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:12px}' +
      '.ng2-ph-wrap .ng2-opt{background:#ffffff;border:3px solid #b8e3c8;border-radius:26px;min-height:96px;padding:12px 8px;box-shadow:0 6px 16px rgba(0,70,60,.18)}' +
      '.ng2-ph-wrap .ng2-optlabel{color:#123524;font-weight:900}' +
      '.ng2-ph-wrap .ng2-msg{min-height:30px;margin:10px 0 0;color:#123524}' +
      '@media (max-width:360px){.ng2-ph-main{font-size:60px}.ng2-ph-main.ng2-ph-word{font-size:42px}.ng2-ph-tile{min-width:54px;font-size:44px}.ng2-ph-prompt{font-size:23px}.ng2-ph-readtext{font-size:25px}.ng2-ph-sub{font-size:19px}}';
    document.head.appendChild(st);
  }
  function phonicsCard(q) {
    var ph = q.phonics || {};
    var card = el('div', 'ng2-ph-card');
    function main(text, cls) { card.appendChild(el('div', 'ng2-ph-main' + (cls ? ' ' + cls : ''), text)); }
    function sub(text) { card.appendChild(el('div', 'ng2-ph-sub', text)); }
    if (ph.kind === 'hear-letter') {
      main('\u201C' + ph.sound + '\u201D');
      sub(ph.letter + ' says ' + ph.sound + ' \u2014 like ' + ph.word);
    } else if (ph.kind === 'see-letter' || ph.kind === 'word-start') {
      main(ph.letter + ' ' + ph.letter.toLowerCase());
      sub(ph.letter + ' says \u201C' + ph.sound + '\u201D \u2014 like ' + ph.word);
    } else if (ph.kind === 'picture') {
      main(q.display);
      sub(ph.word + ' starts with ' + ph.letter + ' \u2014 ' + ph.letter +
        ' says \u201C' + ph.sound + '\u201D');
    } else if (ph.kind === 'blend' || ph.kind === 'middle') {
      var tiles = el('div', 'ng2-ph-tiles');
      ph.word.split('').forEach(function (ch, i) {
        var blank = ph.kind === 'middle' && i === 1;
        tiles.appendChild(el('span', 'ng2-ph-tile' + (blank ? ' ng2-ph-tile-blank' : ''),
          blank ? '_' : ch));
      });
      card.appendChild(tiles);
      sub(ph.kind === 'blend'
        ? ph.word.split('').join(' - ') + ' makes ' + ph.word
        : ph.word + ' \u2014 middle sound \u201C' + ph.sound + '\u201D');
    } else {
      main(String(q.display || ''));
    }
    return card;
  }
  /* Big words for the parent to read out loud (v363, no robot voice) */
  function phonicsReadCard(q) {
    var card = el('div', 'ng2-ph-read');
    card.appendChild(el('p', 'ng2-ph-readlabel', 'READ ALOUD'));
    card.appendChild(el('div', 'ng2-ph-readtext', q.readAloud || q.prompt));
    return card;
  }

  function showQuestion() {
    var o = ensureOverlay();
    o.style.display = 'block';
    try { document.body.classList.add('fg-is-open'); } catch (e) {}
    o.innerHTML = '';
    var q = state.questions[state.idx];
    var isPhonics = !!q.phonics;
    if (isPhonics) ensurePhonicsStyle();
    o.className = 'ng2-overlay' + (isPhonics ? ' ng2-ph-overlay' : '');
    var wrap = el('div', 'ng2-wrap' + (isPhonics ? ' ng2-ph-wrap' : ''));
    wrap.appendChild(header(state.game.name + ' · Level ' + state.level));
    var dots = el('div', 'ng2-dots');
    state.questions.forEach(function (_, i) {
      var done = i < state.idx, bad = done && state.results[i] === false;
      dots.appendChild(el('span', 'ng2-dot' + (done ? ' ng2-dotdone' : i === state.idx ? ' ng2-dotcur' : ''),
        isPhonics ? (bad ? '\u2715' : done ? '\u2605' : '\u25CF')
          : (bad ? '❌' : done ? '⭐' : '●')));
    });
    wrap.appendChild(dots);

    var promptRow = el('div', isPhonics ? 'ng2-ph-promptrow' : 'ng2-promptrow');
    promptRow.appendChild(el('p', isPhonics ? 'ng2-ph-prompt' : 'ng2-prompt', q.prompt));
    if (!isPhonics) {
      var say = el('button', 'ng2-say', '🔊');
      say.type = 'button';
      say.setAttribute('aria-label', 'Hear it');
      say.addEventListener('click', function () { speak(q.speak); });
      promptRow.appendChild(say);
    }
    wrap.appendChild(promptRow);

    if (q.danger) {
      wrap.appendChild(el('p', 'ng2-danger', '⚠️ Grown-ups only! Never try this. Just learn.'));
    }

    if (isPhonics) {
      wrap.appendChild(phonicsCard(q));
      wrap.appendChild(phonicsReadCard(q));
    }
    var disp = el('div', 'ng2-display');
    if (isPhonics) disp.style.display = 'none';
    if (q.mathGroups) {
      q.mathGroups.forEach(function (g, gi) {
        if (gi && q.mathOps && q.mathOps[gi - 1]) {
          disp.appendChild(el('span', 'ng2-mathop', q.mathOps[gi - 1]));
        }
        var box = el('span', 'ng2-mathgroup' + (g.faded ? ' ng2-mathfaded' : ''));
        var items = el('span', 'ng2-mathitems' +
          (g.count > 24 ? ' ng2-mathitems-lots' : g.count > 12 ? ' ng2-mathitems-many' : ''),
          g.count ? g.emoji.repeat(g.count) : g.emoji);
        items.setAttribute('aria-label', g.label);
        box.appendChild(items);
        box.appendChild(el('span', 'ng2-mathlabel', g.label));
        disp.appendChild(box);
      });
      if (q.mathOps && q.mathOps.length >= q.mathGroups.length) {
        disp.appendChild(el('span', 'ng2-mathop', q.mathOps[q.mathOps.length - 1]));
      }
    } else if (q.blobs) {
      q.blobs.forEach(function (name, i) {
        if (i) disp.appendChild(el('span', 'ng2-plus', '+'));
        var blob = el('span', 'ng2-blob');
        blob.style.background = COLORS[name];
        blob.setAttribute('aria-label', name);
        disp.appendChild(blob);
        disp.appendChild(el('span', 'ng2-blobname', name));
      });
      if (!q.blobResult) disp.appendChild(el('span', 'ng2-plus', '= ?'));
    } else if (q.solar) {
      var bodyEmoji = { '☀️': 'sun', '☀': 'sun', '🌙': 'moon', '🌕': 'moon',
        '🩶': 'mercury', '🟡': 'venus', '🌍': 'earth', '🔴': 'mars',
        '🟠': 'jupiter', '🪐': 'saturn', '🩵': 'uranus', '🔵': 'neptune' };
      var parts = String(q.display).split(/(☀️|☀|🌙|🌕|🩶|🟡|🌍|🔴|🟠|🪐|🩵|🔵)/);
      parts.forEach(function (part) {
        var key = bodyEmoji[part];
        if (key && FG_PLANETS[key]) {
          var im = el('img', 'ng2-dispimg' + (key === 'saturn' ? ' ng2-dispimg-wide' : ''));
          im.src = FG_PLANETS[key];
          im.alt = key.charAt(0).toUpperCase() + key.slice(1);
          disp.appendChild(im);
        } else if (part) {
          disp.appendChild(el('span', '', part));
        }
      });
    } else {
      disp.textContent = q.display;
      if (q.big) {
        disp.style.fontSize = String(q.display).length > 5 ? '50px' : '64px';
        disp.style.letterSpacing = '2px';
        disp.style.lineHeight = '1.15';
        disp.style.overflowWrap = 'break-word';
        disp.style.maxWidth = '100%';
      }
    }
    wrap.appendChild(disp);

    var msg = el('p', 'ng2-msg', q.multi ? 'Tap them all! (' + q.answers.length + ' to find)' : '');
    var grid = el('div', 'ng2-opts' + (q.options.length > 4 ? ' ng2-opts6' : ''));
    state.found = {};
    q.options.forEach(function (option, i) {
      var b = el('button', 'ng2-opt');
      b.type = 'button';
      if (option.mathCount !== undefined) {
        var mitems = el('span', 'ng2-mathoptitems' +
          (option.mathCount > 24 ? ' ng2-mathoptitems-lots' :
           option.mathCount > 12 ? ' ng2-mathoptitems-many' : ''),
          option.mathItem.repeat(Math.max(1, option.mathCount)));
        mitems.setAttribute('aria-label', option.mathCount + ' ' + (option.sub || 'things'));
        b.appendChild(mitems);
      } else if (option.img) {
        var oimg = el('img', 'ng2-optimg' +
          (option.sub === 'Saturn' ? ' ng2-optimg-wide' : ''));
        oimg.src = option.img;
        oimg.alt = option.sub || 'planet';
        if (option.size) {
          oimg.style.width = (option.sub === 'Saturn'
            ? Math.round(option.size * 1.55) : option.size) + 'px';
          oimg.style.height = option.size + 'px';
          oimg.style.borderRadius = '50%';
        }
        b.appendChild(oimg);
      } else if (option.bg) {
        var blob = el('span', 'ng2-blob ng2-blobopt');
        blob.style.background = option.bg;
        b.appendChild(blob);
      } else {
        var lab = el('span', 'ng2-optlabel', option.label);
        if (option.size) lab.style.fontSize = option.size + 'px';
        b.appendChild(lab);
      }
      if (option.sub) b.appendChild(el('span', 'ng2-optsub', option.sub));
      b.addEventListener('click', function () { answer(i, b, msg, q); });
      grid.appendChild(b);
    });
    wrap.appendChild(grid);
    wrap.appendChild(msg);
    o.appendChild(wrap);
    o.scrollTop = 0;
    if (q.autoSpeak && !isPhonics) speak(q.speak);
    /* optional timer (Level 30+): running out never fails the level —
       it only loses the first-try star for this question */
    clearTimer();
    var secs = timerOn() ? timerSecs(state.level) : 0;
    if (secs > 0) {
      var barWrap = el('div', 'ng2-timerwrap');
      var bar = el('div', 'ng2-timerbar');
      barWrap.appendChild(bar);
      wrap.insertBefore(barWrap, dots.nextSibling);
      var left = secs * 10;
      bar.style.width = '100%'; bar.style.transformOrigin = 'left center'; bar.style.transform = 'scaleX(1)';
      timerId = setInterval(function () {
        left--;
        bar.style.transform = 'scaleX(' + Math.max(0, left / (secs * 10)) + ')';
        if (left <= secs * 3) bar.classList.add('ng2-timerlow');
        if (left <= 0) {
          clearTimer();
          if (state && state.questions[state.idx] === q) {
            var ansText = q.multi
              ? q.answers.map(function (ai) { return optionText(q.options[ai]); }).join(', ')
              : optionText(q.options[q.answer]);
            if (state.results[state.idx] === undefined) {
              state.mistakesThisQ++;
              recordWrong(q, '⏱ Time ran out', ansText);
            }
            var gridEl = wrap.querySelector('.ng2-opts');
            if (gridEl) {
              var idxs = q.multi ? q.answers : [q.answer];
              idxs.forEach(function (ai) {
                if (gridEl.children[ai]) {
                  gridEl.children[ai].classList.add('ng2-right');
                  markBtn(gridEl.children[ai], true);
                }
              });
              Array.prototype.forEach.call(gridEl.children,
                function (c) { c.disabled = true; });
            }
            msg.textContent = (q.phonics ? 'Time\u2019s up' : '⏱ Time\u2019s up') +
              ' — that one is wrong. Right answer: ' + ansText;
            if (!q.phonics) speak('Time is up. The right answer is ' + ansText);
            beep(330, 0.25);
            nextSoon(2600);
          }
        }
      }, 100);
    }
  }

  function optionText(o) {
    if (!o) return '';
    if (o.mathCount !== undefined) return o.mathCount + ' ' + (o.sub || 'things');
    var t = ((o.label || '') + ' ' + (o.sub === 'number' ? '' : (o.sub || ''))).trim();
    return t || 'that one';
  }
  function questionText(q) {
    var d = String(q.display || '').replace(/blob:/g, '').trim();
    return q.prompt + (d && d !== '?' ? '  ' + d : '');
  }
  function markBtn(btn, good) {
    var plain = state && state.game && state.game.id === 'noah-phonics';
    btn.appendChild(el('span', 'ng2-mark',
      plain ? (good ? '\u2713' : '\u2715') : (good ? '✅' : '❌')));
  }
  function recordWrong(q, pickedText, answerText) {
    state.results[state.idx] = false;
    state.review.push({ q: questionText(q), picked: pickedText, answer: answerText });
  }
  function revealCorrect(q, btn) {
    var kids = btn.parentNode ? btn.parentNode.children : [];
    var idxs = q.multi ? q.answers : [q.answer];
    idxs.forEach(function (ai) {
      if (kids[ai]) { kids[ai].classList.add('ng2-right'); markBtn(kids[ai], true); }
    });
  }
  function lockAll(btn) {
    if (btn.parentNode) Array.prototype.forEach.call(btn.parentNode.children,
      function (c) { c.disabled = true; });
  }

  function answer(i, btn, msg, q) {
    if (btn.disabled) return;
    if (!q.multi && state.results[state.idx] !== undefined) return;
    if (q.multi && Object.keys(state.found).length >= q.answers.length) return;
    if (q.multi) {
      if (q.answers.indexOf(i) >= 0) {
        btn.disabled = true;
        btn.classList.add('ng2-right');
        markBtn(btn, true);
        state.found[i] = 1;
        beep(880, 0.15);
        var left = q.answers.length - Object.keys(state.found).length;
        if (left <= 0) {
          clearTimer();
          lockAll(btn);
          if (state.mistakesThisQ === 0) { state.firstTry++; state.results[state.idx] = true; }
          msg.textContent = q.cheer;
          if (!q.phonics) speak(q.cheer);
          nextSoon();
        } else {
          msg.textContent = 'Yes! ' + left + ' more to find!';
        }
      } else {
        /* wrong stays wrong: marked, locked, counted, reviewed at the end */
        if (state.mistakesThisQ === 0) {
          recordWrong(q, optionText(q.options[i]),
            q.answers.map(function (ai) { return optionText(q.options[ai]); }).join(', '));
        }
        state.mistakesThisQ++;
        btn.classList.add('ng2-wrong');
        markBtn(btn, false);
        btn.disabled = true;
        beep(220, 0.2);
        msg.textContent = (q.phonics ? '\u2715' : '❌') +
          ' Wrong — that one stays wrong. Keep finding the right ones!';
        if (!q.phonics) speak('Wrong. Keep finding the right ones.');
      }
      return;
    }
    if (i === q.answer) {
      clearTimer();
      state.firstTry++;
      state.results[state.idx] = true;
      btn.classList.add('ng2-right');
      markBtn(btn, true);
      beep(880, 0.15); beep(1174, 0.2, 0.12);
      msg.textContent = pick(Math.random, PRAISE) + ' ' + q.cheer;
      if (!q.phonics) speak(q.cheer);
      lockAll(btn);
      nextSoon();
    } else {
      /* one tap is final: wrong stays marked, correct is shown, then next */
      clearTimer();
      state.mistakesThisQ++;
      recordWrong(q, optionText(q.options[i]), optionText(q.options[q.answer]));
      btn.classList.add('ng2-wrong');
      markBtn(btn, false);
      revealCorrect(q, btn);
      lockAll(btn);
      beep(220, 0.25);
      msg.textContent = (q.phonics ? '\u2715' : '❌') + ' Wrong. The right answer is ' +
        optionText(q.options[q.answer]) + '. ' + q.cheer;
      if (!q.phonics) speak('Wrong. The right answer is ' + optionText(q.options[q.answer]) + '. ' + q.cheer);
      nextSoon(2600);
    }
  }
  function nextSoon(extraDelay) {
    clearTimer();
    var delay = extraDelay || Math.max(700, 1400 - state.level * 7); /* faster as levels rise */
    var mine = state;
    setTimeout(function () {
      if (state !== mine) return; /* Noah tapped Back meanwhile */
      state.idx++;
      state.mistakesThisQ = 0;
      if (state.idx >= state.questions.length) showComplete();
      else showQuestion();
    }, delay);
  }

  function showComplete() {
    var total = state.questions.length;
    var stars = state.firstTry === total ? 3 : state.firstTry >= Math.ceil(total / 2) ? 2 : 1;
    if (!state.saved) {
      state.saved = true;
      recordResult(state.game.id, state.level, stars,
        'Level ' + state.level + ' · ' + state.firstTry + ' of ' + total + ' correct');
    }
    beep(784, 0.18); beep(988, 0.18, 0.15); beep(1318, 0.3, 0.3);
    var o = ensureOverlay();
    o.innerHTML = '';
    var wrap = el('div', 'ng2-wrap ng2-center');
    var isPhonics = state.game.id === 'noah-phonics';
    if (isPhonics) ensurePhonicsStyle();
    wrap.appendChild(header(state.game.name));
    wrap.appendChild(el('div', 'ng2-trophy',
      isPhonics ? '\u2605' : (state.level === 100 ? '👑' : '🏆')));
    wrap.appendChild(el('p', 'ng2-prompt', 'Level ' + state.level + ' done, Noah!'));
    wrap.appendChild(el('div', 'ng2-bigstars',
      (isPhonics ? '\u2605' : '⭐').repeat(stars) + '☆'.repeat(3 - stars)));
    wrap.appendChild(el('p', 'ng2-score',
      (isPhonics ? 'Score: ' : '🎯 Score: ') + state.firstTry + ' of ' + total + ' correct' +
      (state.review.length ? ' · ' + (isPhonics ? '\u2715 ' : '❌ ') + state.review.length + ' wrong' : '')));
    wrap.appendChild(el('p', 'ng2-sub', '★ ' + totalStars(loadResults()) + ' stars total'));
    if (state.review.length) {
      var rev = el('div', 'ng2-review');
      rev.appendChild(el('h3', '', (isPhonics ? '\u2715' : '❌') + ' Wrong ones — look and learn!'));
      state.review.forEach(function (r, ri) {
        var item = el('div', 'ng2-reviewitem');
        item.appendChild(el('div', 'ng2-reviewq', (ri + 1) + '. ' + r.q));
        item.appendChild(el('div', 'ng2-reviewbad',
          (isPhonics ? '\u2715' : '❌') + ' Noah picked: ' + r.picked));
        item.appendChild(el('div', 'ng2-reviewgood', 'Right answer: ' + r.answer));
        rev.appendChild(item);
      });
      wrap.appendChild(rev);
    } else {
      wrap.appendChild(el('p', 'ng2-perfect',
        (isPhonics ? '\u2605' : '🌟') + ' Perfect! No wrong answers!'));
    }
    if (state.level < 100) {
      var next = el('button', 'ng2-bigbtn', '▶ Next Level ' + (state.level + 1));
      next.type = 'button';
      next.style.background = state.game.color;
      next.addEventListener('click', function () { startLevel(state.game, state.level + 1); });
      wrap.appendChild(next);
    }
    var again = el('button', 'ng2-bigbtn ng2-ghost',
      isPhonics ? 'Play again' : '🔁 Play again');
    again.type = 'button';
    again.addEventListener('click', function () { startLevel(state.game, state.level); });
    wrap.appendChild(again);
    var menu = el('button', 'ng2-bigbtn ng2-ghost', 'All new games');
    menu.type = 'button';
    menu.addEventListener('click', showMenu);
    wrap.appendChild(menu);
    o.appendChild(wrap);
    o.scrollTop = 0;
    if (!isPhonics) speak('Level ' + state.level + ' done! Great job, Noah!');
  }


  /* ---------- Color Mixing Lab UI ---------- */
  var LAB_KEY = 'ng2-lab';
  function loadLab() {
    try {
      var d = JSON.parse(window.localStorage.getItem(LAB_KEY) || '{}');
      if (!d || typeof d !== 'object' || Array.isArray(d)) d = {};
      function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
      var disc = obj(d.discoveries);
      Object.keys(disc).forEach(function (k) {
        if (!disc[k] || typeof disc[k] !== 'object') disc[k] = { formula: '', count: 1 };
        if (typeof disc[k].formula !== 'string') disc[k].formula = '';
      });
      var chal = Math.floor(+d.challenge || 0);
      return {
        discoveries: disc, done: obj(d.done),
        challenge: ((chal % LAB_CHALLENGES.length) + LAB_CHALLENGES.length) % LAB_CHALLENGES.length,
        tries: Array.isArray(d.tries) ? d.tries.filter(function (t) {
          return t && typeof t === 'object';
        }) : []
      };
    } catch (e) { return { discoveries: {}, done: {}, challenge: 0, tries: [] }; }
  }
  function saveLab(d) {
    try { window.localStorage.setItem(LAB_KEY, JSON.stringify(d)); } catch (e) {}
  }
  function labCard() {
    var d = loadLab();
    var found = Object.keys(d.discoveries).length;
    var b = el('button', 'ng2-card');
    b.type = 'button';
    var icon = el('span', 'ng2-icon', '🧫');
    icon.style.background = 'linear-gradient(135deg,#e23b3b,#f5c400 50%,#2f6fd0)';
    b.appendChild(icon);
    b.appendChild(el('span', 'ng2-cardname', 'Color Mixing Lab'));
    b.appendChild(el('span', 'ng2-cardblurb', 'Drag colors into the bowl!'));
    b.appendChild(el('span', 'ng2-cardmeta',
      '▶ Free play · 🔍 ' + found + ' colors found'));
    b.addEventListener('click', showLab);
    return b;
  }
  function showLab() {
    clearTimer();
    state = null;
    var o = ensureOverlay();
    o.style.display = 'block';
    try { document.body.classList.add('fg-is-open'); } catch (e) {}
    o.className = 'ng2-overlay';
    o.innerHTML = '';
    var data = loadLab();
    var selected = [];
    var mixing = false;
    var wrap = el('div', 'ng2-wrap');
    wrap.appendChild(header('Color Mixing Lab'));

    var chal = LAB_CHALLENGES[data.challenge % LAB_CHALLENGES.length];
    var chalBox = el('div', 'ng2-labchal');
    function renderChal() {
      chal = LAB_CHALLENGES[data.challenge % LAB_CHALLENGES.length];
      var doneCount = Object.keys(data.done).length;
      chalBox.innerHTML = '';
      chalBox.appendChild(el('p', 'ng2-labchaltext',
        'Challenge: make ' + chal.target.toUpperCase() + '!  (' +
        doneCount + '/' + LAB_CHALLENGES.length + ' done)'));
      var hint = el('button', 'ng2-pill', '💡 Hint');
      hint.type = 'button';
      hint.addEventListener('click', function () {
        chalBox.appendChild(el('p', 'ng2-sub', 'Try: ' + chal.hint));
        hint.disabled = true;
      });
      var skip = el('button', 'ng2-pill', '⏭ Next challenge');
      skip.type = 'button';
      skip.addEventListener('click', function () {
        data.challenge = (data.challenge + 1) % LAB_CHALLENGES.length;
        saveLab(data); renderChal();
      });
      chalBox.appendChild(hint);
      chalBox.appendChild(skip);
    }
    renderChal();
    wrap.appendChild(chalBox);
    wrap.appendChild(el('p', 'ng2-sub', 'Drag a color bottle into the bowl! (Tap works too)'));

    var bowlWrap = el('div', 'ng2-bowlwrap');
    var pourZone = el('div', 'ng2-pourzone');
    var bowl = el('div', 'ng2-bowl');
    var liquid = el('div', 'ng2-liquid');
    liquid.style.height = '0%';
    bowl.appendChild(liquid);
    bowlWrap.appendChild(pourZone);
    bowlWrap.appendChild(bowl);
    bowlWrap.appendChild(el('p', 'ng2-bowlhint', '🥣 Drop colors here!'));
    wrap.appendChild(bowlWrap);
    var result = el('p', 'ng2-prompt', '🥣 Empty bowl — drag a color in!');
    wrap.appendChild(result);
    var tray = el('p', 'ng2-sub', 'In the bowl: nothing yet');
    wrap.appendChild(tray);

    var palette = el('div', 'ng2-palette');
    var drag = null; /* {name, ghost, src, moved, pointerId} */
    function overBowl(x, y) {
      var r = bowl.getBoundingClientRect();
      return x > r.left - 26 && x < r.right + 26 &&
             y > r.top - 70 && y < r.bottom + 26;
    }
    function splash(name, x, y) {
      var wr = bowlWrap.getBoundingClientRect();
      var cx = (typeof x === 'number' ? x - wr.left : wr.width / 2);
      var cy = (typeof y === 'number' ? y - wr.top : 96);
      for (var i = 0; i < 10; i++) {
        var sp = el('span', 'ng2-splash');
        sp.style.background = COLORS[name];
        sp.style.left = (cx - 7) + 'px';
        sp.style.top = (cy - 7) + 'px';
        var ang = (i / 10) * Math.PI * 2;
        var dist = 42 + (i % 3) * 22;
        sp.style.setProperty('--sx', Math.round(Math.cos(ang) * dist) + 'px');
        sp.style.setProperty('--sy', Math.round(Math.sin(ang) * dist - 34) + 'px');
        bowlWrap.appendChild(sp);
        (function (node) { setTimeout(function () { node.remove(); }, 700); })(sp);
      }
      var rip = el('span', 'ng2-ripple');
      rip.style.left = (cx - 9) + 'px';
      rip.style.top = (cy - 4) + 'px';
      rip.style.transform = 'translate(-42%,-42%)';
      bowlWrap.appendChild(rip);
      setTimeout(function () { rip.remove(); }, 750);
    }
    function addColor(name, x, y) {
      if (mixing) return false;
      if (selected.length >= 3) {
        result.textContent = 'Bowl is full! Pour & Mix or empty it 🥣';
        beep(220, 0.15);
        return false;
      }
      selected.push(name);
      splash(name, x, y);
      beep(520 + selected.length * 90, 0.12);
      beep(760 + selected.length * 90, 0.14, 0.08);
      bowl.classList.remove('ng2-bowlpop');
      void bowl.offsetWidth;
      bowl.classList.add('ng2-bowlpop');
      renderTray();
      return true;
    }
    function endDrag(dropIt, x, y) {
      if (!drag) return;
      var d = drag;
      drag = null;
      if (d.ghost) d.ghost.remove();
      d.src.classList.remove('ng2-dragsrc');
      bowl.classList.remove('ng2-bowlhot');
      if (dropIt && d.moved && overBowl(x, y)) {
        d.src.setAttribute('data-ng2-suppress', '1');
        setTimeout(function () { d.src.removeAttribute('data-ng2-suppress'); }, 400);
        addColor(d.name, x, y);
      } else if (d.moved) {
        d.src.setAttribute('data-ng2-suppress', '1');
        setTimeout(function () { d.src.removeAttribute('data-ng2-suppress'); }, 400);
        result.textContent = 'Drag it into the bowl 🥣';
      }
    }
    LAB_COLORS.forEach(function (name) {
      var b = el('button', 'ng2-paint');
      b.type = 'button';
      b.setAttribute('aria-label', 'Drag ' + name + ' into the bowl, or tap to add');
      var bottle = el('span', 'ng2-bottle');
      bottle.style.background = COLORS[name];
      b.appendChild(bottle);
      b.appendChild(el('span', 'ng2-optsub', name));
      /* tap fallback (suppressed right after a real drag) */
      b.addEventListener('click', function () {
        if (b.getAttribute('data-ng2-suppress')) {
          b.removeAttribute('data-ng2-suppress');
          return;
        }
        addColor(name);
      });
      /* drag: Pointer Events = touch + mouse + pen in one path */
      b.addEventListener('pointerdown', function (e) {
        if (drag) return;
        drag = { name: name, src: b, moved: false, pointerId: e.pointerId,
                 startX: e.clientX, startY: e.clientY, ghost: null };
        try { b.setPointerCapture(e.pointerId); } catch (err) {}
      });
      b.addEventListener('pointermove', function (e) {
        if (!drag || drag.src !== b || e.pointerId !== drag.pointerId) return;
        if (!drag.moved &&
            Math.abs(e.clientX - drag.startX) + Math.abs(e.clientY - drag.startY) < 12) return;
        if (!drag.moved) {
          drag.moved = true;
          b.classList.add('ng2-dragsrc');
          var g = el('span', 'ng2-bottle ng2-dragghost');
          g.style.background = COLORS[name];
          document.body.appendChild(g);
          drag.ghost = g;
          beep(440, 0.08);
        }
        drag.ghost.style.left = e.clientX + 'px';
        drag.ghost.style.top = e.clientY + 'px';
        bowl.classList.toggle('ng2-bowlhot', overBowl(e.clientX, e.clientY));
        if (e.cancelable) e.preventDefault();
      });
      b.addEventListener('pointerup', function (e) {
        if (drag && drag.src === b) endDrag(true, e.clientX, e.clientY);
      });
      b.addEventListener('pointercancel', function () {
        if (drag && drag.src === b) endDrag(false);
      });
      palette.appendChild(b);
    });
    wrap.appendChild(palette);

    function renderTray() {
      tray.textContent = selected.length
        ? 'In the bowl: ' + selected.join(' + ') + '  (' + selected.length + '/3)'
        : 'In the bowl: nothing yet';
      mixBtn.disabled = selected.length < 2;
      /* bowl fills up and shows the mix so far, live */
      liquid.style.height = [0, 36, 62, 86][selected.length] + '%';
      if (selected.length) {
        var preview = mixColors(selected);
        liquid.style.background = preview.hex;
        result.textContent = selected.length === 1
          ? '💧 ' + selected[0] + ' is in! Drag one more color!'
          : '🎨 ' + preview.formula + ' — drag a 3rd or Pour & Mix!';
      }
    }
    var mixBtn = el('button', 'ng2-bigbtn ng2-mixbtn', '🫗 Pour & Mix!');
    mixBtn.type = 'button';
    mixBtn.style.background = '#e23e7a';
    mixBtn.disabled = true;
    mixBtn.addEventListener('click', function () {
      if (selected.length < 2 || mixing) return;
      mixing = true;
      var picks = selected.slice();
      mixBtn.disabled = true;
      result.textContent = 'Pouring… 🫗';
      pourZone.innerHTML = '';
      picks.forEach(function (name, i) {
        var drop = el('span', 'ng2-drop');
        drop.style.background = COLORS[name];
        drop.style.left = (38 + i * 12) + '%';
        drop.style.animationDelay = (i * 0.22) + 's';
        pourZone.appendChild(drop);
      });
      beep(660, 0.15); beep(880, 0.15, 0.2);
      setTimeout(function () {
        mixing = false;
        var mixed = mixColors(picks);
        liquid.style.background = mixed.hex;
        bowl.classList.remove('ng2-bowlpop');
        void bowl.offsetWidth;
        bowl.classList.add('ng2-bowlpop');
        var isNew = !data.discoveries[mixed.name];
        data.discoveries[mixed.name] = {
          formula: mixed.formula,
          count: (data.discoveries[mixed.name] || {}).count + 1 || 1
        };
        result.textContent = (isNew ? '🔍 New discovery! ' : '🎨 ') +
          mixed.formula;
        if (wrap.isConnected) speak(mixed.formula.replace(/\+/g, 'plus').replace(/=/g, 'makes')
          .replace(/≈/g, 'makes about'));
        beep(880, 0.15); beep(1174, 0.2, 0.12);
        if (mixed.name === chal.target && !data.done[chal.target]) {
          data.done[chal.target] = 1;
          result.textContent += '  Challenge done!';
          if (wrap.isConnected) speak('Challenge done! You made ' + chal.target + '!');
          data.challenge = (data.challenge + 1) % LAB_CHALLENGES.length;
          renderChal();
        } else if (mixed.name === chal.target) {
          result.textContent += '  Challenge done again!';
          if (wrap.isConnected) speak('Challenge done again! You made ' + chal.target + '!');
          data.challenge = (data.challenge + 1) % LAB_CHALLENGES.length;
          renderChal();
        } else if (mixed.name !== chal.target) {
          /* wrong challenge try stays wrong in the review list below */
          data.tries = (data.tries || []).concat([{
            wanted: chal.target, made: mixed.name,
            formula: mixed.formula, answer: chal.hint
          }]).slice(-30);
          result.textContent += '  ❌ Challenge wanted ' + chal.target.toUpperCase() +
            ' — that try stays wrong below.';
          if (wrap.isConnected) speak('Wrong for the challenge. It wanted ' + chal.target +
            '. You made ' + mixed.name + '.');
          beep(220, 0.25);
        }
        saveLab(data);
        renderDiscoveries();
        selected = [];
        tray.textContent = 'In the bowl: nothing yet';
        mixBtn.disabled = true;
        /* keep the mixed color in the bowl until Noah empties it or drags more */
        liquid.style.height = '86%';
      }, 750);
    });
    wrap.appendChild(mixBtn);
    var clearBtn = el('button', 'ng2-bigbtn ng2-ghost', '🧽 Empty the bowl');
    clearBtn.type = 'button';
    clearBtn.addEventListener('click', function () {
      if (mixing) return;
      selected = [];
      liquid.style.background = 'transparent';
      liquid.style.height = '0%';
      result.textContent = '🥣 Empty bowl — drag a color in!';
      tray.textContent = 'In the bowl: nothing yet';
      mixBtn.disabled = true;
    });
    wrap.appendChild(clearBtn);

    var discTitle = el('p', 'ng2-prompt', '');
    var discGrid = el('div', 'ng2-discgrid');
    function renderDiscoveries() {
      var names = Object.keys(data.discoveries);
      discTitle.textContent = '🔍 My discoveries (' + names.length + ')';
      discGrid.innerHTML = '';
      names.sort().forEach(function (name) {
        var cell = el('div', 'ng2-disc');
        var blob = el('span', 'ng2-blob');
        blob.style.background = COLORS[name] || '#ccc';
        cell.appendChild(blob);
        cell.appendChild(el('span', 'ng2-optsub', name));
        cell.title = data.discoveries[name].formula;
        discGrid.appendChild(cell);
      });
      if (!names.length) {
        discGrid.appendChild(el('p', 'ng2-sub', 'Mix colors to discover new ones!'));
      }
      var oldRev = wrap.querySelector('.ng2-labreview');
      if (oldRev) oldRev.remove();
      var tries = data.tries || [];
      var rev = el('div', 'ng2-review ng2-labreview');
      rev.appendChild(el('h3', '', '🎯 Challenge score: ' +
        Object.keys(data.done).length + ' done · ❌ ' + tries.length + ' wrong tries'));
      if (tries.length) {
        tries.slice().reverse().forEach(function (tr, ri) {
          var item = el('div', 'ng2-reviewitem');
          item.appendChild(el('div', 'ng2-reviewq',
            'Make ' + String(tr.wanted).toUpperCase() + '!'));
          item.appendChild(el('div', 'ng2-reviewbad',
            '❌ Noah made: ' + tr.made + ' (' + tr.formula + ')'));
          item.appendChild(el('div', 'ng2-reviewgood',
            'Right mix: ' + tr.answer));
          rev.appendChild(item);
        });
      } else {
        rev.appendChild(el('p', 'ng2-perfect', '🌟 No wrong challenge tries!'));
      }
      wrap.appendChild(rev);
    }
    renderDiscoveries();
    wrap.appendChild(discTitle);
    wrap.appendChild(discGrid);
    o.appendChild(wrap);
    o.scrollTop = 0;
  }

  /* ---------- creative challenge banners (Drawing / Dress / Stickers) ---------- */
  var CREATIVE = [
    { key: 'drawing', marker: 'Draw with your finger' },
    { key: 'dress', marker: 'Dress Noah up' },
    { key: 'stickers', marker: 'Pick a sticker' }
  ];
  function creativeLevel(key) {
    try {
      return Math.min(100, Math.max(1,
        parseInt(window.localStorage.getItem('ng2-creative-' + key) || '1', 10) || 1));
    } catch (e) { return 1; }
  }
  function injectCreative() {
    if (overlay && overlay.style.display === 'block') return;
    if (document.querySelectorAll('[data-ng2-creative]').length >= CREATIVE.length) return;
    CREATIVE.forEach(function (c) {
      if (document.querySelector('[data-ng2-creative="' + c.key + '"]')) return;
      var nodes = document.querySelectorAll('p, div, span');
      for (var i = 0; i < nodes.length; i++) {
        var t = nodes[i].textContent || '';
        if (t.indexOf(c.marker) === 0 && t.length < 90 &&
            !nodes[i].closest('.ng2-overlay')) {
          var host = nodes[i].parentElement;
          if (!host) return;
          var banner = el('div', 'ng2-creative');
          banner.setAttribute('data-ng2-creative', c.key);
          var lvl = creativeLevel(c.key);
          banner.appendChild(el('span', 'ng2-creativetext',
            creativeChallenge(c.key, lvl)));
          var done = el('button', 'ng2-pill', lvl >= 100 ? '👑 Master!' : 'Done! Next level');
          done.type = 'button';
          done.addEventListener('click', function () {
            var next = Math.min(100, creativeLevel(c.key) + 1);
            try { window.localStorage.setItem('ng2-creative-' + c.key, String(next)); } catch (e) {}
            banner.querySelector('.ng2-creativetext').textContent =
              creativeChallenge(c.key, next);
            beep(880, 0.15);
            speak(creativeChallenge(c.key, next));
          });
          banner.appendChild(done);
          host.insertBefore(banner, host.firstChild);
          return;
        }
      }
    });
  }

  /* ---------- one floating button only; games live once in the overlay ---------- */
  function removeInjectedCards() {
    document.querySelectorAll('[data-ng2]').forEach(function (n) { n.remove(); });
  }
  var fab = el('button', 'ng2-fab', 'Noah New Games');
  fab.type = 'button';
  fab.addEventListener('click', showMenu);
  document.body.appendChild(fab);

  var debounce = null;
  new MutationObserver(function (muts) {
    var outside = muts.some(function (mu) {
      return !(mu.target.closest && mu.target.closest('.ng2-overlay'));
    });
    if (!outside) return;
    clearTimeout(debounce);
    debounce = setTimeout(function () { removeInjectedCards(); injectCreative(); }, 250);
  }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      clearTimer();
      try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
    }
  });
  removeInjectedCards();
  injectCreative();
})();
