// Shared offline setup + back arrow for all Mark sites (v108).
// Registers the one root service worker (sw.js), which precaches every
// site, so opening any one site online saves them all for offline use.
(function () {
  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/offline\.js(\?.*)?$/, '') : './';
  // Small back arrow, top-left, on every page except the hub itself.
  var isHub = /(^|\/)(index\.html)?$/.test(location.pathname) &&
    location.pathname.replace(/index\.html$/, '') ===
      new URL(base, location.href).pathname;
  var standalone = window.navigator.standalone || window.matchMedia('(display-mode: standalone)').matches;
  if (!isHub && !standalone && !document.getElementById('mark-back')) {
    var back = document.createElement('button');
    back.id = 'mark-back';
    back.type = 'button';
    back.textContent = '\u2190';
    back.setAttribute('aria-label', 'Back');
    back.title = 'Back';
    back.style.cssText = 'position:fixed;left:10px;' +
      'top:calc(env(safe-area-inset-top,0px) + 10px);z-index:99999;' +
      'width:40px;height:40px;border:0;border-radius:50%;cursor:pointer;' +
      'background:rgba(17,24,39,.82);color:#fff;font:700 20px/40px system-ui,sans-serif;' +
      'text-align:center;padding:0;box-shadow:0 2px 8px rgba(0,0,0,.35);' +
      '-webkit-tap-highlight-color:transparent';
    back.addEventListener('click', function () {
      if (history.length > 1) history.back();
      else location.href = base;
    });
    (document.body || document.documentElement).appendChild(back);
  }

  // Centered headers + Save PDF on every site (v108).
  var style=document.createElement('style');
  style.textContent=
   'h1,h2,h3,header,.eyebrow{text-align:center}'+
   'html,body{overflow-x:clip}img,canvas,video,table{max-width:100%}'+
   '#mark-save-pdf{text-align:center;padding:28px 16px 90px}'+
   '#mark-save-pdf button{font:700 16px system-ui,sans-serif;padding:12px 22px;border:0;border-radius:999px;background:#556b2f;color:#fff;cursor:pointer}'+
   '#mark-save-pdf p{font:400 13px system-ui,sans-serif;opacity:.75;margin:8px 0 0}'+
   '@media print{@page{margin:14mm}'+
   '#mark-back,#offline,#mark-save-pdf,nav,.no-print{display:none!important}'+
   '*{background:#fff!important;color:#000!important;box-shadow:none!important;text-shadow:none!important}'+
   'body{padding:0!important}img,canvas{max-width:100%!important;height:auto!important}'+
   'section,article,.card{break-inside:avoid}}';
  (document.head||document.documentElement).appendChild(style);
  function addSavePdf(){
    if(!document.body||document.getElementById('mark-save-pdf'))return;
    var foot=document.createElement('footer');foot.id='mark-save-pdf';
    var btn=document.createElement('button');btn.type='button';btn.textContent='Save PDF';
    btn.addEventListener('click',function(){window.print()});
    var help=document.createElement('p');
    help.textContent='Tap Save PDF, then Share \u2192 Save to Files.';
    foot.appendChild(btn);foot.appendChild(help);document.body.appendChild(foot);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addSavePdf);
  else addSavePdf();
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
