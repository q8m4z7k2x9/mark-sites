// Review Later — one saved queue for every wrong ASVAB answer (v368).
// Study, Flashcards, Test, Vocabulary and ASVAB Home quizzes all add here.
// Retry in ASVAB Home > Review Later; correct removes it and marks learned.
(function () {
  var KEY = 'asvab-review-later-v1';
  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (!Array.isArray(d)) return [];
      // Drop corrupt entries so one bad record cannot crash every tab.
      return d.filter(function (x) {
        return x && typeof x === 'object' && typeof x.q === 'string' && x.q &&
          typeof x.a === 'string' && x.a;
      }).map(function (x) {
        if (!x.id) x.id = idFor(x);
        if (!Array.isArray(x.choices)) x.choices = [];
        x.choices = x.choices.filter(function (c) { return typeof c === 'string' && c; });
        // A choice list without the answer can never be answered right:
        // drop it so retry falls back to show-answer.
        if (x.choices.length < 2 || x.choices.indexOf(x.a) < 0) x.choices = [];
        return x;
      });
    } catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('review-later-changed', { detail: { count: list.length } })); } catch (e) {}
    // Same-origin parent (ASVAB Home) updates its badge live.
    try { if (window.parent && window.parent !== window) window.parent.postMessage({ type: 'review-later-changed', count: list.length }, location.protocol.indexOf('http') === 0 ? location.origin : '*'); } catch (e) {}
  }
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  function idFor(item) {
    return item.id || ('rl-' + hash((item.source || '') + '|' + (item.subject || '') + '|' + (item.q || '')));
  }
  function add(item) {
    if (!item || !item.q || !item.a) return null;
    var list = load();
    var id = idFor(item);
    var found = null;
    list.forEach(function (x) { if (x.id === id) found = x; });
    if (found) {
      found.misses = (found.misses || 1) + 1;
      // Keep the stored answer in sync if question data was corrected,
      // otherwise the retry can become impossible to answer correctly.
      found.q = String(item.q); found.a = String(item.a);
      if (item.subject) found.subject = item.subject;
      if (item.source) found.source = item.source;
      found.ts = Date.now();
      if (item.choices && item.choices.length) found.choices = item.choices;
      if (item.why) found.why = item.why;
      if (item.tip) found.tip = item.tip;
      if (item.ex) found.ex = item.ex;
      if (item.root) found.root = item.root;
      if (item.ref) found.ref = item.ref;
    } else {
      found = {
        id: id, source: item.source || 'ASVAB', subject: item.subject || '',
        q: String(item.q), a: String(item.a),
        choices: Array.isArray(item.choices) ? item.choices.map(String) : [],
        why: item.why || '', tip: item.tip || '', ex: item.ex || '', root: item.root || '',
        ref: item.ref || '', misses: item.misses || 1, ts: Date.now()
      };
      list.unshift(found);
    }
    save(list);
    return found;
  }
  function remove(id) {
    var list = load().filter(function (x) { return x.id !== id; });
    save(list);
    return list;
  }
  function markLearned(item) {
    // Vocabulary: asv2 done[] + weak{}; Flashcards: asvab-flashcards-v1 progress.
    try {
      if (item && item.ref && item.source === 'Vocabulary') {
        var s = JSON.parse(localStorage.getItem('asv2') || '{}');
        if (!s || typeof s !== 'object' || Array.isArray(s)) s = {};
        s.done = Array.isArray(s.done) ? s.done : [];
        if (s.done.indexOf(item.ref) < 0) s.done.push(item.ref);
        if (s.weak) delete s.weak[item.ref];
        localStorage.setItem('asv2', JSON.stringify(s));
      }
      if (item && item.ref && item.source === 'Flashcards') {
        var p = JSON.parse(localStorage.getItem('asvab-flashcards-v1') || '{}');
        if (!p || typeof p !== 'object' || Array.isArray(p)) p = {};
        p[item.ref] = 'known';
        localStorage.setItem('asvab-flashcards-v1', JSON.stringify(p));
      }
    } catch (e) {}
  }
  window.ReviewLater = {
    KEY: KEY,
    list: load,
    count: function () { return load().length; },
    add: add,
    remove: remove,
    markLearned: markLearned,
    clear: function () { save([]); }
  };
})();
