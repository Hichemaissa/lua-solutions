const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();

(function(){
  const bar=$('#nav'),menu=$('nav',bar);
  const btn=document.createElement('button');
  btn.className='dots';btn.type='button';
  btn.setAttribute('aria-label','القائمة');btn.setAttribute('aria-expanded','false');
  btn.innerHTML='<i></i><i></i><i></i>';
  bar.appendChild(btn);
  btn.addEventListener('click',e=>{
    e.stopPropagation();
    btn.setAttribute('aria-expanded',menu.classList.toggle('open'));
  });
  document.addEventListener('click',()=>{menu.classList.remove('open');btn.setAttribute('aria-expanded','false')});
})();

$$('.split').forEach(h=>{
  h.innerHTML=h.dataset.text.split(' ').map((w,i)=>`<span class="word" style="animation-delay:${i*0.12+0.2}s">${w}</span>`).join(' ');
});

const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
}),{threshold:.15});
$$('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%4)*0.08+'s';io.observe(el)});

const co=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target,to=+el.dataset.count;let n=0;
  const t=setInterval(()=>{n+=Math.ceil(to/50);if(n>=to){n=to;clearInterval(t)}el.textContent=n+(to>=100&&to!==99?'+':'')},30);
  co.unobserve(el);
}),{threshold:.6});
$$('[data-count]').forEach(el=>co.observe(el));

addEventListener('scroll',()=>{
  const h=document.documentElement,p=scrollY/(h.scrollHeight-innerHeight);
  $('#progress').style.width=(p*100)+'%';
  $('#nav').classList.toggle('solid',scrollY>40);
});

const cur=$('#cursor');
addEventListener('mousemove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px'});
$$('a,button,.card').forEach(el=>{
  el.addEventListener('mouseenter',()=>cur.classList.add('big'));
  el.addEventListener('mouseleave',()=>cur.classList.remove('big'));
});

$$('.tilt').forEach(c=>{
  c.addEventListener('mousemove',e=>{
    const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`perspective(700px) rotateY(${x*12}deg) rotateX(${-y*12}deg) translateY(-4px)`;
  });
  c.addEventListener('mouseleave',()=>c.style.transform='');
});

$$('.magnetic').forEach(b=>{
  b.addEventListener('mousemove',e=>{
    const r=b.getBoundingClientRect();
    b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`;
  });
  b.addEventListener('mouseleave',()=>b.style.transform='');
});

const cv=$('#bg');
if(cv){
  const cx=cv.getContext('2d');let W,H,P=[];
  function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(70,W/18)|0},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))}
  size();addEventListener('resize',size);
  (function draw(){
    cx.clearRect(0,0,W,H);
    P.forEach((p,i)=>{
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      cx.fillStyle='#01b4c9';cx.beginPath();cx.arc(p.x,p.y,1.8,0,7);cx.fill();
      for(let j=i+1;j<P.length;j++){
        const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);
        if(d<120){cx.strokeStyle=`rgba(1,180,201,${.25*(1-d/120)})`;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}
      }
    });
    requestAnimationFrame(draw);
  })();
}

const form=$('#form');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    $('#msg').textContent='شكرًا! وصلتنا رسالتك وسنتواصل معك قريبًا.';
    e.target.reset();
  });
}
