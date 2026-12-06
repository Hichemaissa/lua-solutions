const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
document.documentElement.classList.add('js');
const WHATSAPP='';
const y=$('#y');if(y)y.textContent=new Date().getFullYear();
const hd=$('#top'),links=$('#links'),bg=$('#burger');
const onScroll=()=>hd.classList.toggle('solid',scrollY>30);
addEventListener('scroll',onScroll,{passive:true});onScroll();
bg.addEventListener('click',()=>{const o=links.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
$$('#links a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%4)*0.07+'s';io.observe(el)});
const f=$('#form');
if(f)f.addEventListener('submit',e=>{
  e.preventDefault();
  const d=new FormData(f),t=`الاسم: ${d.get('n')}\nالبريد: ${d.get('e')}\n${d.get('m')}`,m=$('#msg');
  if(WHATSAPP){open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`,'_blank');m.textContent='تم فتح واتساب لإرسال رسالتك.'}
  else{if(navigator.clipboard)navigator.clipboard.writeText(t).catch(()=>{});m.textContent='وسيلة الاستقبال قيد التفعيل. تم نسخ رسالتك، وسنضيف طريقة الإرسال قريبًا.'}
  f.reset();
});
