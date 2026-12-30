(function(){
'use strict';
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Hero slideshow (isolated so a failure never kills reveal/header) */
try{
  var slides=[].slice.call(document.querySelectorAll('.slide')),si=0,heroTimer=null;
  function nextSlide(){if(slides.length<2)return;slides[si].classList.remove('on');si=(si+1)%slides.length;slides[si].classList.add('on');}
  function startHero(){if(slides.length>1&&!reduced&&!heroTimer)heroTimer=setInterval(nextSlide,5500);}
  function stopHero(){if(heroTimer){clearInterval(heroTimer);heroTimer=null;}}
  slides.forEach(function(el,i){el.classList.toggle('on',i===0);});si=0;startHero();
  var heroEl=document.querySelector('.hero');
  if(heroEl){heroEl.addEventListener('mouseenter',stopHero);heroEl.addEventListener('mouseleave',startHero);}
}catch(e){}
/* Reveal-on-scroll: visible by default in CSS. JS hides ONLY if
   IntersectionObserver exists, observes immediately, and a 1.2s
   fallback reveals everything regardless. No-JS/noscript = visible. */
try{
  var reveals=[].slice.call(document.querySelectorAll('.reveal'));
  function revealAll(){reveals.forEach(function(el){el.classList.add('in');});}
  if(reveals.length&&'IntersectionObserver' in window&&!reduced){
    /* js-reveal hiding removed: content always visible */
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});
    },{threshold:0.08,rootMargin:'0px 0px -4% 0px'});
    reveals.forEach(function(el,i){el.style.transitionDelay=((i%4)*70)+'ms';io.observe(el);});
    setTimeout(revealAll,1200); /* fallback: never leave page blank */
  }else{
    revealAll();
  }
}catch(e){
  document.documentElement.classList.remove('js-reveal');
  [].slice.call(document.querySelectorAll('.reveal')).forEach(function(el){el.classList.add('in');});
}
/* Header scrolled state */
try{
  var hdr=document.querySelector('header');
  function onScroll(){if(hdr)hdr.classList.toggle('scrolled',window.scrollY>80);}
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('pageshow',onScroll);window.addEventListener('load',onScroll);onScroll();requestAnimationFrame(onScroll);
}catch(e){}
/* Mobile nav */
try{
  var bg=document.querySelector('.burger'),nv=document.querySelector('nav');
  if(bg&&nv)bg.onclick=function(){nv.classList.toggle('open');};
}catch(e){}
/* Lightbox */
try{
  var figs=[].slice.call(document.querySelectorAll('.masonry figure')),li=0,lb=document.querySelector('.lb');
  function show(i){if(!lb||!figs.length)return;li=(i+figs.length)%figs.length;lb.querySelector('img').src=figs[li].querySelector('img').src;lb.querySelector('.count').textContent=(li+1)+' / '+figs.length;lb.classList.add('open');}
  figs.forEach(function(f,i){f.onclick=function(){show(i);};});
  if(lb){
    lb.querySelector('.x').onclick=function(){lb.classList.remove('open');};
    lb.querySelector('.prev').onclick=function(e){e.stopPropagation();show(li-1);};
    lb.querySelector('.next').onclick=function(e){e.stopPropagation();show(li+1);};
    lb.onclick=function(e){if(e.target===lb)lb.classList.remove('open');};
    document.addEventListener('keydown',function(e){
      if(!lb.classList.contains('open'))return;
      if(e.key==='Escape')lb.classList.remove('open');
      if(e.key==='ArrowRight')show(li+1);
      if(e.key==='ArrowLeft')show(li-1);
    });
  }
}catch(e){}
/* Enquiry form -> WhatsApp */
try{
  var form=document.querySelector('#enquiry');
  if(form)form.onsubmit=function(e){
    e.preventDefault();var d=new FormData(form);
    var msg='Hello ML Digital Studio, I would like to check my date.%0AName: '+encodeURIComponent(d.get('name')||'')+'%0APhone: '+encodeURIComponent(d.get('phone')||'')+'%0ADate: '+encodeURIComponent(d.get('date')||'')+'%0AService: '+encodeURIComponent(d.get('service')||'')+'%0AMessage: '+encodeURIComponent(d.get('message')||'');
    window.open('https://wa.me/919783779421?text='+msg,'_blank');
  };
}catch(e){}
})();
