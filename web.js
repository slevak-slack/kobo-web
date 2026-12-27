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

// ===== BOŽIĆNO IZDANJE (bozic.py) =====
(function(){
  var H=document.documentElement;if(!H.classList.contains('bozic'))return;
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var k=document.getElementById('cestitka'),zap=function(){try{sessionStorage.setItem('kobo-cest','1')}catch(e){}};
  function naWeb(e){if(e)e.preventDefault();zap();var y=k.offsetTop+k.offsetHeight;window.scrollTo({top:y,behavior:rm?'auto':'smooth'});}
  if(k){
    var b=k.querySelector('.bz-upali'),lab=b.querySelector('span'),dirnuto=false;
    function pal(on){k.classList.toggle('upaljeno',on);lab.textContent=on?b.dataset.off:b.dataset.on;}
    b.addEventListener('click',function(){dirnuto=true;pal(!k.classList.contains('upaljeno'));});
    setTimeout(function(){if(!dirnuto)pal(true);},rm?0:3800);
    k.querySelectorAll('.bz-preskoci,.bz-dalje').forEach(function(a){a.addEventListener('click',naWeb);});
    if('IntersectionObserver' in window){new IntersectionObserver(function(en){en.forEach(function(e){if(!e.isIntersecting&&e.boundingClientRect.bottom<0)zap();});}).observe(k);}
  }
  document.querySelectorAll('.bz-chip').forEach(function(c){c.addEventListener('click',function(e){
    e.preventDefault();H.classList.remove('cest-skr');try{sessionStorage.removeItem('kobo-cest')}catch(x){}
    window.scrollTo({top:0,behavior:'auto'});if(k&&!k.classList.contains('upaljeno'))setTimeout(function(){k.querySelector('.bz-upali').click();},900);});});
  if(rm)return;
  // Djed Mraz povremeno proleti preko ostatka weba (ne dok je čestitka na zaslonu – tamo leti svoj)
  var dw=document.querySelector('.bz-djed-web');
  if(dw){
    var cestVidljiva=function(){if(!k||!k.offsetParent)return false;var r=k.getBoundingClientRect();return r.bottom>innerHeight*.35;};
    var leti=function(){
      if(document.hidden||cestVidljiva()){sljedeci(6000+Math.random()*6000);return;}
      dw.classList.remove('leti');void dw.offsetWidth;dw.classList.add('leti');sljedeci(40000+Math.random()*35000);};
    var sljedeci=function(ms){setTimeout(leti,ms);};
    dw.addEventListener('animationend',function(e){if(e.target===dw)dw.classList.remove('leti');});
    sljedeci(/[?&]djed=1/.test(location.search)?1500:9000+Math.random()*7000);
  }
  // pahulje: guste i bijele preko čestitke, rijetke i nježne po ostatku stranice
  var cv=document.createElement('canvas');cv.className='bz-snijeg';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
  var c=cv.getContext('2d'),W,Hh,dpr=Math.min(window.devicePixelRatio||1,2),P=[],N=110;
  function vel(){W=innerWidth;Hh=innerHeight;cv.width=W*dpr;cv.height=Hh*dpr;c.setTransform(dpr,0,0,dpr,0,0);}
  vel();addEventListener('resize',vel);
  function nova(p,vrh){p=p||{};p.x=Math.random()*W;p.y=vrh?-10:Math.random()*Hh;p.r=Math.random()*2.6+1;p.v=p.r*.22+.25;
    p.f=Math.random()*6.3;p.a=Math.random()*.5+.5;p.z=Math.random()<.3;return p;}
  for(var i=0;i<N;i++)P.push(nova());
  function zvj(x,y,r){c.beginPath();for(var j=0;j<3;j++){var a=j*Math.PI/3;c.moveTo(x-Math.cos(a)*r,y-Math.sin(a)*r);c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}c.stroke();}
  var zadnje=0;
  function kadar(t){
    requestAnimationFrame(kadar);if(document.hidden||t-zadnje<30)return;zadnje=t;
    c.clearRect(0,0,W,Hh);
    var dno=(k&&k.offsetParent)?k.getBoundingClientRect().bottom:-1,tam=H.classList.contains('tamno');
    for(var i=0;i<N;i++){var p=P[i];p.y+=p.v;p.f+=.012;p.x+=Math.sin(p.f)*.35;
      if(p.y>Hh+10)nova(p,true);
      var u=p.y<dno;if(!u&&i%4)continue;
      var col=u?'rgba(255,255,255,'+p.a+')':(tam?'rgba(255,255,255,'+(p.a*.45)+')':'rgba(150,168,205,'+(p.a*.55)+')');
      if(p.z&&p.r>2.2){c.strokeStyle=col;c.lineWidth=1.2;zvj(p.x,p.y,p.r*2);}
      else{c.fillStyle=col;c.beginPath();c.arc(p.x,p.y,p.r*(u?1:.8),0,6.283);c.fill();}}
  }
  requestAnimationFrame(kadar);
})();
