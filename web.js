// KOBO web (GitHub verzija): izbornik + animacija pojavljivanja
(function(){
  var z=document.querySelector('.zag'),h=document.getElementById('hamb');
  if(h)h.addEventListener('click',function(){var o=z.classList.toggle('otv');h.setAttribute('aria-expanded',o);});
  document.querySelectorAll('.nav-pod>button').forEach(function(b){b.addEventListener('click',function(){b.parentNode.classList.toggle('otv');});});
  document.addEventListener('click',function(e){if(!e.target.closest('.nav-pod'))document.querySelectorAll('.nav-pod.otv').forEach(function(p){p.classList.remove('otv');});});
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('vidljivo');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -30px 0px'});
    els.forEach(function(el){io.observe(el);});
  } else els.forEach(function(el){el.classList.add('vidljivo');});
})();

(function(){var t=document.getElementById('tema'),d=document.documentElement,m=document.querySelector('meta[name=theme-color]');
  function boja(){if(m)m.setAttribute('content',d.classList.contains('tamno')?'#161616':'#5B0F00');}
  boja();
  if(t)t.addEventListener('click',function(){var on=d.classList.toggle('tamno');try{localStorage.setItem('kobo-tema',on?'tamno':'svijetlo');}catch(e){}boja();});
})();
