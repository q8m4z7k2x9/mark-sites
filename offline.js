// Shared offline setup for all Mark sites (v64).
// Registers the one root service worker (sw.js), which precaches every
// site, so opening any one site online saves them all for offline use.
(function () {
  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/offline\.js(\?.*)?$/, '') : './';
  var badge = document.getElementById('offline');
  if (!badge) {
    badge = document.createElement('div');
    badge.id = 'offline';
    badge.style.cssText = 'position:fixed;right:10px;bottom:10px;z-index:99999;' +
      'background:rgba(17,24,39,.88);color:#fff;font:600 13px system-ui,sans-serif;' +
      'padding:6px 10px;border-radius:999px;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,.35)';
    (document.body || document.documentElement).appendChild(badge);
  }
  if (!('serviceWorker' in navigator)) { badge.textContent = ''; return; }
  badge.textContent = 'Saving offline copy\u2026';
  var done = false;
  setTimeout(function () {
    if (!done) badge.textContent = 'Offline copy could not save';
  }, 30000);
  navigator.serviceWorker.register(base + 'sw.js')
    .then(function () { return navigator.serviceWorker.ready; })
    .then(function () { done = true; badge.textContent = '\u2705 Offline ready'; })
    .catch(function () { done = true; badge.textContent = 'Offline copy could not save'; });
})();
