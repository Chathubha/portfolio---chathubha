
  (function(){
    var t=null; try{ t=window.localStorage.getItem('cv-theme'); }catch(e){}
    if(t!=='dark'&&t!=='light'){ t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'; }
    if(t==='dark') document.documentElement.classList.add('dark');
    document.documentElement.setAttribute('data-theme',t);
  })();



(function(){
  document.getElementById('yr').textContent=new Date().getFullYear();
  var rootEl=document.documentElement, tBtn=document.getElementById('themeToggle'), tIcon=document.getElementById('themeIcon'), tLabel=document.getElementById('themeLabel');
  function paintTheme(){ var dark=rootEl.classList.contains('dark'); tIcon.textContent=dark?'☀️':'🌙'; if(tLabel) tLabel.textContent=dark?'Light':'Dark'; tBtn.setAttribute('aria-pressed',dark?'true':'false'); tBtn.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme'); rootEl.setAttribute('data-theme',dark?'dark':'light'); }
  paintTheme();
  tBtn.addEventListener('click',function(){ var dark=rootEl.classList.toggle('dark'); try{window.localStorage.setItem('cv-theme',dark?'dark':'light');}catch(e){} paintTheme(); });
  var burger=document.getElementById('burger'), mobileNav=document.getElementById('navLinksMobile');
  burger.addEventListener('click',function(){ var hidden=mobileNav.classList.toggle('hidden'); var open=!hidden; burger.setAttribute('aria-expanded',open?'true':'false'); burger.setAttribute('aria-label',open?'Close menu':'Open menu'); burger.textContent=open?'✕':'☰'; });
  mobileNav.addEventListener('click',function(e){ if(e.target.tagName==='A'){ mobileNav.classList.add('hidden'); burger.textContent='☰'; burger.setAttribute('aria-expanded','false'); }});
  var note=document.getElementById('copyNote');
  document.getElementById('copyEmail').addEventListener('click',function(){
    var email='2021sp008@univ.jfn.ac.lk';
    function done(){ note.textContent='✓ Email copied — '+email; }
    function fallback(){ var ta=document.createElement('textarea'); ta.value=email; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy'); done();}catch(e){ note.textContent=email; } document.body.removeChild(ta); }
    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(email).then(done).catch(fallback); } else { fallback(); }
  });
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els=document.querySelectorAll('.reveal');
  if(reduce||!('IntersectionObserver' in window)){ els.forEach(function(el){el.classList.add('in');}); }
  else { var io=new IntersectionObserver(function(entries){ entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }}); },{threshold:.08}); els.forEach(function(el){io.observe(el);}); }
})();
