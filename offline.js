// Shared offline setup + lock code + backup + phone-friendly CSS (v333).
// Registers the one root service worker (sw.js), which precaches every
// site, so opening any one site online saves them all for offline use.
(function () {
  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/offline\.js(\?.*)?$/, '') : './';
  // Centered headers + Save PDF on every site (v109).
  var style=document.createElement('style');
  style.textContent=
   'h1,h2,h3,header,.eyebrow{text-align:center}'+
   'html,body{overflow-x:clip}img,canvas,video,table{max-width:100%}'+
   /* v333: tiny gear fixed top-right beside the page title/header label,
      stays visible while scrolling (like Task header). No top strip.
      44px transparent tap target, 27px visible circle, small cog. */
   '#mark-settings-gear{position:fixed;top:calc(8px + env(safe-area-inset-top,0px));right:calc(2px + env(safe-area-inset-right,0px));z-index:99998;width:44px;height:44px;min-width:44px;min-height:44px;margin:0;padding:0;border:0;border-radius:50%;background:transparent;color:#ece6d0;cursor:pointer;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}'+
   '#mark-settings-gear::before{content:"";position:absolute;inset:8.5px;border:1px solid rgba(236,230,208,.4);border-radius:50%;background:rgba(17,24,39,.62);box-shadow:0 1px 4px rgba(0,0,0,.2)}'+
   '#mark-settings-gear:active::before{background:rgba(17,24,39,.88)}'+
   '#mark-settings-gear:focus-visible{outline:2px solid #f59e0b;outline-offset:2px}'+
   '#mark-settings-gear svg{display:block;position:relative}'+
   /* Life Goal sun button now tiny like this gear at right:2px, same top:
      sit beside it, same row, matching 27px circles. */
   '#mark-settings-gear.shift{right:calc(36px + env(safe-area-inset-right,0px))}'+
   /* Stackhouse big-screen plan bar is fixed across the top. */
   '.bigscreen #mark-settings-gear{top:calc(68px + env(safe-area-inset-top,0px))}'+
   '.bigscreen #mark-settings-panel{top:calc(120px + env(safe-area-inset-top,0px))}'+
   '#mark-settings-panel{display:none;position:fixed;top:calc(52px + env(safe-area-inset-top,0px));right:calc(8px + env(safe-area-inset-right,0px));z-index:99998;width:min(350px,calc(100vw - 20px));max-height:calc(100dvh - 84px - env(safe-area-inset-top,0px));overflow-y:auto;box-sizing:border-box;background:#fffdf5;color:#1c2413;border:1px solid #d8d2bd;border-radius:18px;padding:18px;box-shadow:0 18px 50px rgba(0,0,0,.4);text-align:center;font-family:system-ui,sans-serif}'+
   '#mark-settings-panel.open{display:block}'+
   '#mark-settings-panel h2{font:800 20px system-ui,sans-serif;margin:0 0 12px;color:#1c2413;text-align:center}'+
   '#mark-settings-panel button{display:block;width:100%;margin:0 auto;font:700 16px system-ui,sans-serif;padding:12px 22px;border:0;border-radius:999px;background:#556b2f;color:#fff;cursor:pointer;box-sizing:border-box;min-height:48px}'+
   '#mark-settings-panel p{font:400 13px system-ui,sans-serif;color:#4b5563;margin:8px 0 0}'+
   '#mark-settings-panel .mark-lock-btn{background:#374151;margin-top:10px}'+
   '#mark-settings-panel .mark-backup-btn{background:#1d4ed8;margin-top:10px}'+
   '#mark-settings-panel .mark-backup-import{background:#fff;color:#1d4ed8;border:2px solid #1d4ed8;margin-top:10px}'+
   '#mark-settings-panel .mark-hide-btn{background:#e5e7eb;color:#111827;margin-top:14px}'+
   '#mark-settings-panel .mark-backup-h{font:800 17px system-ui,sans-serif;margin:20px 0 4px;color:#1c2413;text-align:center}'+
   '#mark-settings-panel .mark-backup-note{font:400 14px system-ui,sans-serif;color:#374151;margin:6px auto 0;line-height:1.45}'+
   '#mark-lock{position:fixed!important;inset:0!important;width:100%!important;height:100dvh!important;margin:0!important;background:#111827;color:#f9fafb;z-index:100000;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:8px;padding:20px;box-sizing:border-box;text-align:center;font-family:system-ui,sans-serif}'+
   '#mark-lock h1{margin:0!important;font-size:28px;color:#f9fafb;text-align:center}'+
   '#mark-lock p{color:#9ca3af;margin:0 0 10px!important;text-align:center}'+
   '#mark-lock-dots{display:flex!important;flex-direction:row!important;gap:14px;margin:12px 0 18px}'+
   '#mark-lock-dots span{display:block;width:17px;height:17px;border-radius:50%;border:2px solid #9ca3af;box-sizing:border-box}'+
   '#mark-lock-dots span.on{background:#f59e0b;border-color:#f59e0b}'+
   '.mark-pad{display:grid!important;grid-template-columns:repeat(3,76px);gap:12px}'+
   '.mark-pad button{width:76px;height:64px;min-height:64px;margin:0;padding:0;border:0;border-radius:18px;font-size:25px;background:#1f2937;color:#f9fafb;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
   '.mark-pad button:active{background:#f59e0b;color:#111827}'+
   '.mark-shake{animation:mark-shake .4s}'+
   '@keyframes mark-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-9px)}75%{transform:translateX(9px)}}'+
   '#mark-lock-sheet{position:fixed!important;inset:0!important;width:100%!important;height:100dvh!important;margin:0!important;background:rgba(0,0,0,.55);z-index:100001;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;padding:16px;box-sizing:border-box;font-family:system-ui,sans-serif}'+
   '#mark-lock-sheet .mark-lock-box{display:block!important;position:relative!important;width:100%!important;max-width:420px!important;height:auto!important;min-height:0!important;max-height:calc(100dvh - 32px);overflow-y:auto;overflow-x:hidden;flex:none!important;background:#fff;color:#111827;border:0;border-radius:18px;padding:22px 20px;box-sizing:border-box;text-align:left;box-shadow:0 18px 50px rgba(0,0,0,.35)}'+
   '#mark-lock-sheet h2{display:block;margin:0 0 6px!important;font-size:22px;line-height:1.25;color:#111827;text-align:left}'+
   '#mark-lock-sheet p{display:block;color:#4b5563;font-size:14px;line-height:1.45;margin:6px 0!important;text-align:left}'+
   '#mark-lock-sheet label{display:block!important;width:100%;font-size:13px;font-weight:700;color:#374151;margin:14px 0 5px!important;text-align:left}'+
   '#mark-lock-sheet input{display:block!important;width:100%!important;max-width:100%;box-sizing:border-box!important;min-height:48px;height:auto;margin:0;border:1px solid #d1d5db;border-radius:10px;background:#f9fafb;color:#111827;padding:10px 12px;font-size:18px;letter-spacing:3px}'+
   '#mark-lock-sheet .mark-lock-row{display:flex!important;flex-direction:column!important;gap:10px;margin-top:18px;width:100%}'+
   '#mark-lock-sheet button{display:block!important;width:100%!important;min-height:48px;margin:0;font:700 15px system-ui,sans-serif;padding:12px 16px;border:0;border-radius:999px;cursor:pointer;text-align:center}'+
   '#mark-lock-sheet .mark-lock-primary{background:#556b2f;color:#fff}'+
   '#mark-lock-sheet .mark-lock-plain{background:#e5e7eb;color:#111827}'+
   '#mark-lock-sheet .mark-lock-danger{background:#fee2e2;color:#991b1b}'+
   '#mark-lock-msg{font-weight:700;min-height:20px}'+
   '@media (max-width:700px){'+
   'html{-webkit-text-size-adjust:100%;text-size-adjust:100%}'+   'body{line-height:1.45;overflow-x:clip}'+   'h1,h2,h3,header{text-align:center;overflow-wrap:break-word}'+   'button,[role=button],summary,input[type=button],input[type=submit],input[type=reset]{min-height:48px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}'+   'input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=hidden]),select,textarea{font-size:16px;min-height:48px;max-width:100%;box-sizing:border-box}'+   'input[type=checkbox],input[type=radio]{width:24px;height:24px;vertical-align:middle}'+   'img,video{max-width:100%;height:auto}canvas,iframe,table{max-width:100%}'+   'pre,code{overflow-x:auto;max-width:100%}'+   'p,li,td,th{overflow-wrap:break-word}'+   'a{touch-action:manipulation}'+   '}'+
   '@media print{@page{margin:14mm}'+
   '#mark-back,#offline,#mark-save-pdf,#mark-settings-gear,#mark-settings-panel,#mark-lock,#mark-lock-sheet,nav,.no-print{display:none!important}'+
   '*{background:#fff!important;color:#000!important;box-shadow:none!important;text-shadow:none!important}'+
   'body{padding:0!important}img,canvas{max-width:100%!important;height:auto!important}'+
   'section,article,.card{break-inside:avoid}}';
  (document.head||document.documentElement).appendChild(style);

function markPdfBlob(title,lines){
 function clean(s){s=String(s==null?'':s)
  .replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"')
  .replace(/[\u2013\u2014]/g,'-').replace(/\u00B7/g,'-').replace(/\u2026/g,'...')
  .replace(/\u2192/g,'->').replace(/\u00A0/g,' ');
  var out='';for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);
   out+=(c>=32&&c<=255)?s[i]:''}return out}
 function esc(s){return clean(s).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)')}
 function wrap(text,size,bold){
  var max=Math.max(20,Math.floor(516/(size*(bold?0.56:0.52)))),rows=[];
  String(text).split('\n').forEach(function(part){
   if(!part){rows.push('');return}
   var words=part.split(/\s+/),line='';
   words.forEach(function(w){
    while(w.length>max){if(line){rows.push(line);line=''}rows.push(w.slice(0,max));w=w.slice(max)}
    if(!line)line=w;
    else if((line+' '+w).length<=max)line+=' '+w;
    else{rows.push(line);line=w}});
   if(line)rows.push(line)});
  return rows}
 var items=[];
 (lines||[]).forEach(function(l){
  if(typeof l==='string')l={t:l};
  var size=l.s||11,bold=!!l.b;
  wrap(l.t==null?'':l.t,size,bold).forEach(function(r,i){
   items.push({t:r,s:size,b:bold,c:!!l.c,gap:i===0?(l.gap||0):0})})});
 if(!items.length)items.push({t:'(no data)',s:11});
 var pages=[[]],y=744;
 items.forEach(function(it){
  var h=it.s*1.4+(it.gap||0);
  if(y-h<48&&pages[pages.length-1].length){pages.push([]);y=744}
  y-=h;it.y=y;pages[pages.length-1].push(it)});
 var objs=[];
 objs[1]='<< /Type /Catalog /Pages 2 0 R >>';
 objs[3]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
 objs[4]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
 var kids=[];
 pages.forEach(function(page,i){
  var pageObj=5+i*2,contentObj=6+i*2;kids.push(pageObj+' 0 R');
  var stream='';
  page.forEach(function(it){
   if(!it.t)return;
   var w=it.t.length*it.s*(it.b?0.56:0.52);
   var x=it.c?Math.max(48,(612-w)/2):48;
   stream+='BT /'+(it.b?'F2':'F1')+' '+it.s+' Tf 1 0 0 1 '+
    x.toFixed(1)+' '+it.y.toFixed(1)+' Tm ('+esc(it.t)+') Tj ET\n'});
  objs[pageObj]='<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] '+
   '/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+contentObj+' 0 R >>';
  objs[contentObj]='<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream'});
 objs[2]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+pages.length+' >>';
 var pdf='%PDF-1.4\n',offsets=[0];
 for(var n=1;n<objs.length;n++){offsets[n]=pdf.length;
  pdf+=n+' 0 obj\n'+objs[n]+'\nendobj\n'}
 var xref=pdf.length;
 pdf+='xref\n0 '+objs.length+'\n0000000000 65535 f \n';
 for(var m=1;m<objs.length;m++)
  pdf+=('0000000000'+offsets[m]).slice(-10)+' 00000 n \n';
 pdf+='trailer\n<< /Size '+objs.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF';
 return new Blob([pdf],{type:'application/pdf'})}
function markSavePdf(filename,title,lines){
 var blob=markPdfBlob(title,lines);
 function download(){
  var a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=filename;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},4000)}
 try{
  var file=new File([blob],filename,{type:'application/pdf'});
  if(navigator.canShare&&navigator.canShare({files:[file]}))
   return navigator.share({files:[file],title:title}).catch(function(e){
    if(!e||e.name!=='AbortError')download()});
 }catch(e){}
 download();return Promise.resolve()}

  window.MarkPdf={blob:markPdfBlob,save:markSavePdf};

  /* Optional lock code, set separately on each site (v144).
     Code is stored only on this phone/browser (localStorage), hashed,
     never in the page. Privacy screen only, not real security.
     Pages with their own lock screen (Spin Wheel, Roll the Dice) skip this. */
  var lockOwnPage=!!document.getElementById('lock');
  var lockBasePath=new URL(base,location.href).pathname;
  var lockSite=location.pathname.indexOf(lockBasePath)===0?
    location.pathname.slice(lockBasePath.length):location.pathname;
  if(!lockSite)lockSite='index.html';
  if(lockSite.slice(-1)==='/')lockSite+='index.html';
  var LOCK_KEY='mark-lock-codes-v1';
  function lockCodes(){try{var o=JSON.parse(localStorage.getItem(LOCK_KEY)||'{}');
    return o&&typeof o==='object'?o:{}}catch(e){return{}}}
  function lockSaveCodes(o){try{localStorage.setItem(LOCK_KEY,JSON.stringify(o))}catch(e){}}
  function lockHash(code){var h=5381,s=lockSite+'|'+code;
    for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;
    return ('0000000'+h.toString(16)).slice(-8)}
  function lockEntry(){var e=lockCodes()[lockSite];
    return e&&typeof e.h==='string'&&e.l>=4&&e.l<=8?e:null}
  function lockSessionOk(){var e=lockEntry();if(!e)return true;
    try{return sessionStorage.getItem('mark-unlocked:'+lockSite)===e.h}catch(err){return false}}
  function lockMarkUnlocked(){var e=lockEntry();if(!e)return;
    try{sessionStorage.setItem('mark-unlocked:'+lockSite,e.h)}catch(err){}}
  var lockPin='';
  function lockDots(){var d=document.getElementById('mark-lock-dots');if(!d)return;
    for(var i=0;i<d.children.length;i++)
      d.children[i].className=i<lockPin.length?'on':''}
  function showLock(){
    var e=lockEntry();if(!e||document.getElementById('mark-lock'))return;
    lockPin='';
    var ov=document.createElement('div');ov.id='mark-lock';
    ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Locked. Enter code.');
    var dots='';for(var i=0;i<e.l;i++)dots+='<span></span>';
    ov.innerHTML='<h1>\uD83D\uDD12 '+((document.title||'Locked').replace(/[<>&"]/g,''))+'</h1>'+
      '<p>Enter code</p><div id="mark-lock-dots">'+dots+'</div><div class="mark-pad"></div>';
    var pad=ov.querySelector('.mark-pad');
    ['1','2','3','4','5','6','7','8','9','C','0','\u232B'].forEach(function(k){
      var b=document.createElement('button');b.type='button';b.textContent=k;
      b.setAttribute('aria-label',k==='\u232B'?'Backspace':(k==='C'?'Clear':k));
      b.addEventListener('click',function(){lockPress(k)});
      pad.appendChild(b)});
    (document.body||document.documentElement).appendChild(ov);
    document.addEventListener('keydown',lockKeys);
  }
  function hideLock(){var ov=document.getElementById('mark-lock');
    if(ov)ov.remove();document.removeEventListener('keydown',lockKeys);lockPin=''}
  function lockKeys(ev){if(!document.getElementById('mark-lock'))return;
    if(/^[0-9]$/.test(ev.key))lockPress(ev.key);
    else if(ev.key==='Backspace')lockPress('\u232B');
    else if(ev.key==='Escape')lockPress('C')}
  function lockPress(k){
    var e=lockEntry();if(!e)return;
    if(k==='C'){lockPin='';lockDots();return}
    if(k==='\u232B'){lockPin=lockPin.slice(0,-1);lockDots();return}
    if(lockPin.length>=e.l)return;
    lockPin+=k;lockDots();
    if(lockPin.length===e.l){
      if(lockHash(lockPin)===e.h){lockMarkUnlocked();hideLock()}
      else{var d=document.getElementById('mark-lock-dots');
        if(d){d.classList.remove('mark-shake');void d.offsetWidth;d.classList.add('mark-shake')}
        if(navigator.vibrate)navigator.vibrate(120);
        setTimeout(function(){lockPin='';lockDots()},420)}
    }
  }
  function openLockSettings(){
    if(document.getElementById('mark-lock-sheet'))return;
    var e=lockEntry();
    var sheet=document.createElement('div');sheet.id='mark-lock-sheet';
    sheet.innerHTML='<div class="mark-lock-box"><h2>\uD83D\uDD12 Lock code</h2>'+
      '<p id="mark-lock-status"></p>'+
      '<p>Optional, this site only, saved on this phone only. '+
      'Privacy screen only, not real security. If you forget the code, '+
      'clearing browser site data removes it (and saved data on this site).</p>'+
      (e?'<label>Current code</label><input id="ml-current" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off">':'')+
      '<label>'+(e?'New code':'Code')+' (4-8 numbers)</label>'+
      '<input id="ml-new" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off">'+
      '<label>Type it again</label>'+
      '<input id="ml-again" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off">'+
      '<p id="mark-lock-msg" aria-live="polite"></p>'+
      '<div class="mark-lock-row"><button type="button" class="mark-lock-primary" id="ml-set">'+
      (e?'Change code':'Set code')+'</button>'+
      (e?'<button type="button" class="mark-lock-plain" id="ml-locknow">Lock now</button>'+
         '<button type="button" class="mark-lock-danger" id="ml-remove">Remove code</button>':'')+
      '<button type="button" class="mark-lock-plain" id="ml-close">Close</button></div></div>';
    document.body.appendChild(sheet);
    function status(){var s=document.getElementById('mark-lock-status');
      if(s)s.textContent=lockEntry()?'A code is set for this site.':'No code set for this site yet.'}
    function msg(t,ok){var m=document.getElementById('mark-lock-msg');
      if(m){m.textContent=t;m.style.color=ok?'#2e7d4f':'#b91c1c'}}
    function val(id){var el=document.getElementById(id);return el?el.value.trim():''}
    function currentOk(){var cur=lockEntry();if(!cur)return true;
      return lockHash(val('ml-current'))===cur.h}
    status();
    document.getElementById('ml-close').addEventListener('click',function(){sheet.remove()});
    sheet.addEventListener('click',function(ev){if(ev.target===sheet)sheet.remove()});
    document.getElementById('ml-set').addEventListener('click',function(){
      if(!currentOk()){msg('Current code is wrong.');return}
      var n=val('ml-new');
      if(!/^[0-9]{4,8}$/.test(n)){msg('Use 4 to 8 numbers only.');return}
      if(n!==val('ml-again')){msg('Codes do not match. Type both again.');return}
      var all=lockCodes();all[lockSite]={h:lockHash(n),l:n.length};lockSaveCodes(all);
      lockMarkUnlocked();status();
      ['ml-current','ml-new','ml-again'].forEach(function(id){
        var el=document.getElementById(id);if(el)el.value=''});
      msg('Code set for this site. It will ask next time you open it.',true);
    });
    var rm=document.getElementById('ml-remove');
    if(rm)rm.addEventListener('click',function(){
      if(!currentOk()){msg('Current code is wrong.');return}
      var all=lockCodes();delete all[lockSite];lockSaveCodes(all);
      try{sessionStorage.removeItem('mark-unlocked:'+lockSite)}catch(err){}
      sheet.remove();openLockSettings();
    });
    var ln=document.getElementById('ml-locknow');
    if(ln)ln.addEventListener('click',function(){
      try{sessionStorage.removeItem('mark-unlocked:'+lockSite)}catch(err){}
      sheet.remove();showLock();
    });
  }
  if(!lockOwnPage&&lockEntry()&&!lockSessionOk()){
    if(document.readyState==='loading')
      document.addEventListener('DOMContentLoaded',showLock);
    else showLock();
  }


  var embedded=false;try{embedded=window.self!==window.top}catch(e){embedded=true}
  function markBackupExport(){
    var data={};
    try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);
      if(k!=null)data[k]=localStorage.getItem(k)}}catch(e){}
    var payload={app:'mark-sites-backup',version:1,
      exportedAt:new Date().toISOString(),page:lockSite,localStorage:data};
    var name='mark-sites-backup-'+new Date().toISOString().slice(0,10)+'.json';
    var blob=new Blob([JSON.stringify(payload)],{type:'application/json'});
    function download(){var a=document.createElement('a');
      a.href=URL.createObjectURL(blob);a.download=name;
      document.body.appendChild(a);a.click();
      setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},4000)}
    try{
      var file=new File([blob],name,{type:'application/json'});
      if(navigator.canShare&&navigator.canShare({files:[file]})){
        navigator.share({files:[file],title:'Mark Sites backup'})
          .catch(function(err){if(!err||err.name!=='AbortError')download()});
        return;
      }
    }catch(e){}
    download();
  }
  function markBackupImport(input){
    var file=input.files&&input.files[0];input.value='';
    if(!file)return;
    var r=new FileReader();
    r.onload=function(){
      try{
        var parsed=JSON.parse(String(r.result||''));
        if(parsed&&Array.isArray(parsed.tasks)){
          if(!confirm('Import Task backup?\n\nYour tasks will be restored on this phone. Only do this in the new empty Task.'))return;
          localStorage.setItem('tasks-v1',JSON.stringify(parsed));
          alert('Task backup imported. Your tasks are here.');
          location.reload();return;
        }
        if(!parsed||parsed.app!=='mark-sites-backup'||
           !parsed.localStorage||typeof parsed.localStorage!=='object')
          throw new Error('wrong file');
        var keys=Object.keys(parsed.localStorage).filter(function(k){
          return typeof parsed.localStorage[k]==='string'});
        if(!keys.length)throw new Error('empty');
        var when=parsed.exportedAt?String(parsed.exportedAt).slice(0,10):'';
        if(!confirm('Import backup'+(when?' from '+when:'')+'?\n\n'+
          keys.length+' saved items will be restored on this phone. '+
          'Only do this in the new empty icon.'))return;
        keys.forEach(function(k){
          localStorage.setItem(k,parsed.localStorage[k])});
        alert('Backup imported. Your saved data is here.');
        location.reload();
      }catch(e){
        alert('That file is not a Mark Sites backup. Nothing was changed.');
      }
    };
    r.readAsText(file);
  }
  function addSavePdf(){
    // v333: tiny gear fixed top-right beside title, stays while scrolling.
    // Embedded frames (Army Logbook tab) skip it: the parent page has one.
    if(!document.body||embedded||document.getElementById('mark-settings-gear'))return;
    var btn=document.createElement('button');btn.type='button';btn.textContent='Save PDF';
    btn.addEventListener('click',function(){
      try{
        var clone=document.body.cloneNode(true);
        clone.querySelectorAll('#mark-save-pdf,#mark-settings-gear,#mark-settings-panel,#offline,#mark-back,#mark-lock,#mark-lock-sheet,nav,script,style,button,input,select,textarea')
          .forEach(function(el){el.remove()});
        var title=(document.title||'Mark Sites').trim();
        var seen={},lines=[{t:title,s:18,b:1,c:1,gap:6}];
        (clone.innerText||'').split('\n').forEach(function(raw){
          var t=raw.trim();if(!t||t===title||seen[t])return;seen[t]=1;
          lines.push({t:t,s:11})});
        var slug=(location.pathname.split('/').filter(Boolean).pop()||'hub')
          .replace(/\.html$/,'').replace(/[^a-z0-9-]+/gi,'-');
        markSavePdf(slug+'-'+new Date().toISOString().slice(0,10)+'.pdf',title,lines);
      }catch(e){window.print()}
    });
    var help=document.createElement('p');
    help.textContent='Tap Save PDF, then Save to Files.';
    var setBtn=document.createElement('button');setBtn.type='button';
    setBtn.id='mark-settings-gear';
    // v335: one tiny gear only. Life Goal sun button removed; its
    // settings open from inside this panel (Site settings button).
    setBtn.setAttribute('aria-label','Settings: Save PDF, lock code, backup');
    setBtn.setAttribute('aria-expanded','false');
    setBtn.setAttribute('aria-controls','mark-settings-panel');
    setBtn.innerHTML='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">'+
      '<path fill="currentColor" fill-rule="evenodd" d="M10.29 4.59L10.58 1.90L13.42 1.90L13.71 4.59L14.91 4.98L16.03 5.55L18.14 3.85L20.15 5.86L18.45 7.97L19.02 9.09L19.41 10.29L22.10 10.58L22.10 13.42L19.41 13.71L19.02 14.91L18.45 16.03L20.15 18.14L18.14 20.15L16.03 18.45L14.91 19.02L13.71 19.41L13.42 22.10L10.58 22.10L10.29 19.41L9.09 19.02L7.97 18.45L5.86 20.15L3.85 18.14L5.55 16.03L4.98 14.91L4.59 13.71L1.90 13.42L1.90 10.58L4.59 10.29L4.98 9.09L5.55 7.97L3.85 5.86L5.86 3.85L7.97 5.55L9.09 4.98Z'+
      'M8.9 12a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0-6.2 0Z"/></svg>';
    var panel=document.createElement('div');panel.id='mark-settings-panel';
    panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Settings');
    function setOpen(open){
      panel.classList.toggle('open',open);
      setBtn.setAttribute('aria-expanded',open?'true':'false');
    }
    setBtn.addEventListener('click',function(){
      setOpen(!panel.classList.contains('open'));
    });
    document.addEventListener('click',function(ev){
      if(panel.classList.contains('open')&&
         !panel.contains(ev.target)&&!setBtn.contains(ev.target))setOpen(false);
    });
    document.addEventListener('keydown',function(ev){
      if(ev.key==='Escape')setOpen(false);
    });
    var head=document.createElement('h2');head.textContent='Settings';
    panel.appendChild(head);
    panel.appendChild(btn);
    if(typeof window.openSettings==='function'){
      var siteBtn=document.createElement('button');siteBtn.type='button';
      siteBtn.className='mark-lock-btn';siteBtn.textContent='Site settings';
      siteBtn.addEventListener('click',function(){setOpen(false);window.openSettings()});
      panel.appendChild(siteBtn);
    }
    if(!lockOwnPage){
      var lockBtn=document.createElement('button');lockBtn.type='button';
      lockBtn.className='mark-lock-btn';lockBtn.textContent='Lock code';
      lockBtn.addEventListener('click',openLockSettings);
      panel.appendChild(lockBtn);
    }

    {
      var bh=document.createElement('div');bh.className='mark-backup-h';bh.textContent='Backup';
      var bn=document.createElement('p');bn.className='mark-backup-note';
      bn.textContent='Export saves ALL your sites data on this phone to one file. '+
        'Import brings it back in a new icon. Keep the file safe and private.';
      var exp=document.createElement('button');exp.type='button';
      exp.className='mark-backup-btn';exp.textContent='Export backup';
      exp.addEventListener('click',markBackupExport);
      var imp=document.createElement('button');imp.type='button';
      imp.className='mark-backup-import';imp.textContent='Import backup';
      var fileIn=document.createElement('input');fileIn.type='file';
      fileIn.accept='.json,application/json,text/plain';fileIn.style.display='none';
      fileIn.addEventListener('change',function(){markBackupImport(fileIn)});
      imp.addEventListener('click',function(){fileIn.click()});
      panel.appendChild(bh);panel.appendChild(bn);
      panel.appendChild(exp);panel.appendChild(imp);panel.appendChild(fileIn);
    }
    panel.appendChild(help);
    var hideBtn=document.createElement('button');hideBtn.type='button';
    hideBtn.className='mark-hide-btn';hideBtn.textContent='Hide settings';
    hideBtn.addEventListener('click',function(){setOpen(false)});
    panel.appendChild(hideBtn);
    document.body.appendChild(setBtn);
    document.body.appendChild(panel);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addSavePdf);
  else addSavePdf();
  var badge = document.getElementById('offline');
  // No duplicate "Offline ready" badge inside a frame; parent shows its own.
  if (embedded && badge) badge.style.display = 'none';
  if (!badge && !embedded) {
    badge = document.createElement('div');
    badge.id = 'offline';
    badge.style.cssText = 'position:fixed;right:calc(10px + env(safe-area-inset-right,0px));bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:99999;' +
      'background:rgba(17,24,39,.88);color:#fff;font:600 13px system-ui,sans-serif;' +
      'padding:6px 10px;border-radius:999px;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,.35)';
    (document.body || document.documentElement).appendChild(badge);
  }
  function badgeText(t) { if (badge) { badge.textContent = t; badge.style.display = t ? '' : 'none'; if (t && t.indexOf('Offline ready') === 0) setTimeout(function(){badge.style.display='none'},4000); } }
  if (!('serviceWorker' in navigator)) { badgeText(''); return; }
  badgeText('Saving offline copy\u2026');
  var done = false;
  setTimeout(function () {
    if (!done) badgeText('Offline copy could not save');
  }, 30000);
  navigator.serviceWorker.register(base + 'sw.js')
    .then(function () { return navigator.serviceWorker.ready; })
    .then(function () { done = true; badgeText('Offline ready'); })
    .catch(function () { done = true; badgeText('Offline copy could not save'); });
})();
