/* LawSticker AI visit counter: one small beacon per page view.
   Sends the page, the referring site, screen size, language and time zone,
   plus a random visitor id kept on this device, and which notes are opened or
   downloaded. See /privacy.html. */
(function(){
  try{
    if(navigator.webdriver||/^(localhost|127\.)/.test(location.hostname))return;
    var rid=function(){return Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4)};
    var v,s;
    try{v=localStorage.getItem('ls_vid');if(!v){v=rid();localStorage.setItem('ls_vid',v)}}catch(e){v=''}
    try{s=sessionStorage.getItem('ls_sid');if(!s){s=rid();sessionStorage.setItem('ls_sid',s)}}catch(e){s=''}
    var q=new URLSearchParams(location.search);
    var d={p:location.pathname+(q.get('src')?'?src='+q.get('src'):''),t:document.title.slice(0,150),
      r:document.referrer&&document.referrer.indexOf(location.host)<0?document.referrer:'',
      v:v,s:s,w:screen.width+'x'+screen.height,l:navigator.language||'',
      z:(Intl.DateTimeFormat().resolvedOptions().timeZone)||'',u:q.get('utm_source')||q.get('src')||''};
    var post=function(o){var b=JSON.stringify(o),u='https://lawsticker-backend-494996217030.europe-west1.run.app/api/visit';
      if(navigator.sendBeacon){navigator.sendBeacon(u,new Blob([b],{type:'text/plain'}))}
      else{fetch(u,{method:'POST',body:b,keepalive:true,mode:'no-cors'})}};
    var send=function(){post(d)};
    /* Clicks on notes: a PDF read in the browser, a PDF download, or a share link.
       Also lets pages report an in-page action, such as opening a topic. No personal data. */
    var act=function(a,f,x){post({k:'act',a:a,f:f||'',x:(x||'').slice(0,80),p:location.pathname,v:v,s:s})};
    window.lsTrack=function(a,x){try{act(a,'',x)}catch(e){}};
    document.addEventListener('click',function(e){try{
      var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
      var l=new URL(a.href,location.href),ev=a.getAttribute('data-ev')||'';
      if(l.host===location.host&&/\.pdf$/i.test(l.pathname))act(a.hasAttribute('download')?'download':'read',l.pathname,ev);
      else if(/(^|\.)(wa\.me|whatsapp\.com|t\.me|telegram\.me)$/i.test(l.host))act('share',l.host,ev);
    }catch(x){}},true);
    var uad=navigator.userAgentData;
    if(uad&&uad.getHighEntropyValues){uad.getHighEntropyValues(['model']).then(function(h){if(h.model)d.m=h.model;send()},send)}
    else send();
  }catch(e){}
})();
