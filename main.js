
const slides=document.querySelectorAll('.slide');let si=0;
if(slides.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)let heroTimer=setInterval(nextSlide,6000);function nextSlide(){slides[si].classList.remove('on');si=(si+1)%slides.length;slides[si].classList.add('on')}const heroEl=document.querySelector('.hero');if(heroEl){heroEl.addEventListener('mouseenter',()=>clearInterval(heroTimer));heroEl.addEventListener('mouseleave',()=>{clearInterval(heroTimer);heroTimer=setInterval(nextSlide,6000)})}
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=((i%4)*80)+'ms';io.observe(el)});
// subtle parallax B&W band
const bw=document.querySelector('.bwband img');if(bw&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const r=bw.parentElement.getBoundingClientRect();const p=(r.top+r.height/2-innerHeight/2)/innerHeight;bw.style.transform=`scale(1.12) translateY(${p*-28}px)`;tick=false})},{passive:true})}
const bg=document.querySelector('.burger'),nv=document.querySelector('nav');
if(bg)bg.onclick=()=>nv.classList.toggle('open');
// lightbox
const figs=[...document.querySelectorAll('.masonry figure')];let li=0;
const lb=document.querySelector('.lb');
function show(i){li=(i+figs.length)%figs.length;lb.querySelector('img').src=figs[li].querySelector('img').src;lb.querySelector('.count').textContent=(li+1)+' / '+figs.length;lb.classList.add('open')}
figs.forEach((f,i)=>f.onclick=()=>show(i));
if(lb){lb.querySelector('.x').onclick=()=>lb.classList.remove('open');lb.querySelector('.prev').onclick=e=>{e.stopPropagation();show(li-1)};lb.querySelector('.next').onclick=e=>{e.stopPropagation();show(li+1)};lb.onclick=e=>{if(e.target===lb)lb.classList.remove('open')};
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowRight')show(li+1);if(e.key==='ArrowLeft')show(li-1)});}
// enquiry form -> WhatsApp
const form=document.querySelector('#enquiry');
if(form)form.onsubmit=e=>{e.preventDefault();const d=new FormData(form);
const msg=`Hello ML Digital Studio, I would like to check my date.%0AName: ${encodeURIComponent(d.get('name')||'')}%0APhone: ${encodeURIComponent(d.get('phone')||'')}%0ADate: ${encodeURIComponent(d.get('date')||'')}%0AService: ${encodeURIComponent(d.get('service')||'')}%0AMessage: ${encodeURIComponent(d.get('message')||'')}`;
window.open('https://wa.me/919783779421?text='+msg,'_blank')};

const hdr=document.querySelector('header');addEventListener('scroll',()=>{if(hdr)hdr.classList.toggle('scrolled',scrollY>80)},{passive:true});
