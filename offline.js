// Shared offline setup + back arrow for all Mark sites (v109).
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

  // Centered headers + Save PDF on every site (v109).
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
  function addSavePdf(){
    if(!document.body||document.getElementById('mark-save-pdf'))return;
    var foot=document.createElement('footer');foot.id='mark-save-pdf';
    var btn=document.createElement('button');btn.type='button';btn.textContent='Save PDF';
    btn.addEventListener('click',function(){
      try{
        var clone=document.body.cloneNode(true);
        clone.querySelectorAll('#mark-save-pdf,#offline,#mark-back,nav,script,style,button,input,select,textarea')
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
