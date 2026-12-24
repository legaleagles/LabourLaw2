/* Abhyasa live counts: how many students are using Abhyasa right now and in total.
   Aggregate numbers only, from Google Analytics through the LawSticker AI backend.
   Semester I pages (abhyasa-sem1.html, abhyasa-s1-*.html) count only Semester I readers;
   every other Abhyasa page counts only Semester V readers.
   Fills #livebar, and any [data-live-key] badge (the subject cards on the hub). */
(function(){
  var S1=/abhyasa-(s1-|sem1)/.test(location.pathname);
  var API='https://lawsticker-backend-494996217030.europe-west1.run.app/api/section-stats?section='+(S1?'abhyasa1':'abhyasa5');
  var NAMES={cpc:'CPC',bnss:'BNSS',banking:'Banking',adr:'ADR',ethics:'Ethics',pairs:"Don't mix",
    s1contract:'Contract-I',s1family:'Family Law-I',s1constitution:'Constitutional Law-I',s1torts:'Torts',s1env:'Environmental Law'};
  function pagePath(k){return k.indexOf('s1')===0?'/abhyasa-s1-'+k.slice(2)+'.html':'/abhyasa-'+k+'.html';}
  function fmt(n){return Number(n||0).toLocaleString('en-IN');}
  function paint(d){
    if(!d||!d.ok)return;
    var bar=document.getElementById('livebar'), key=(document.body.getAttribute('data-sec')||'').replace(/-/g,'');
    var now=d.active_now||0, h=d.active_30min||0, tot=d.total_users||0, td=d.today_users||0, live=d.live||{};
    var parts=[];
    if(now>=2)parts.push('<span class="dot"></span><b>'+fmt(now)+'</b> studying Abhyasa right now');
    else if(h>=3)parts.push('<span class="dot"></span><b>'+fmt(h)+'</b> studied Abhyasa in the last 30 minutes');
    if(key&&NAMES[key]&&(live[key]||0)>=2)parts.push('<b>'+fmt(live[key])+'</b> on '+NAMES[key]+' now');
    if(tot>=30)parts.push('👥 <b>'+fmt(tot)+'</b> students so far'+(td>=10?' · <b>'+fmt(td)+'</b> today':''));
    if(bar){bar.innerHTML=parts.join('<span class="sep"> · </span>');bar.hidden=!parts.length;}
    var pages=d.pages||{};
    Array.prototype.forEach.call(document.querySelectorAll('[data-live-key]'),function(el){
      var k=el.getAttribute('data-live-key'), n=live[k]||0, u=pages[pagePath(k)]||0, t=[];
      if(n>=2)t.push('🟢 '+fmt(n)+' studying now');
      if(u>=20)t.push('👥 '+fmt(u)+' students');
      el.textContent=t.join(' · ');el.hidden=!t.length;
    });
  }
  function load(){
    try{fetch(API).then(function(r){return r.json();}).then(paint).catch(function(){});}catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load);else load();
  setInterval(function(){if(!document.hidden)load();},60000);
})();
