/* ── Canvas particle network ── */
(function(){
  const cvs=document.getElementById('bg-canvas'),ctx=cvs.getContext('2d');
  let W,H,pts=[];
  function resize(){W=cvs.width=window.innerWidth;H=cvs.height=window.innerHeight}
  resize();window.addEventListener('resize',resize);
  const isLight=()=>document.documentElement.getAttribute('data-theme')==='light';
  function Pt(){this.x=Math.random()*W;this.y=Math.random()*H;this.vx=(Math.random()-.5)*.28;this.vy=(Math.random()-.5)*.28;this.r=Math.random()*1.4+.3;this.a=Math.random()*.45+.1}
  Pt.prototype.tick=function(){this.x+=this.vx;this.y+=this.vy;if(this.x<0||this.x>W)this.vx*=-1;if(this.y<0||this.y>H)this.vy*=-1}
  for(let i=0;i<90;i++)pts.push(new Pt());
  let mx=W/2,my=H/2;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
  function draw(){
    ctx.clearRect(0,0,W,H);
    const col=isLight()?'0,196,174':'5,240,212';
    pts.forEach(p=>{
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(${col},${p.a})`;ctx.fill();p.tick();
    });
    pts.forEach((p,i)=>{
      const dx=p.x-mx,dy=p.y-my,md=Math.hypot(dx,dy);
      if(md<160){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mx,my);ctx.strokeStyle=`rgba(${col},${.12*(1-md/160)})`;ctx.lineWidth=.5;ctx.stroke()}
      for(let j=i+1;j<pts.length;j++){
        const q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);
        if(d<110){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(${col},${.07*(1-d/110)})`;ctx.lineWidth=.4;ctx.stroke()}
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── Custom cursor ── */
(function(){
  const cur=document.getElementById('cursor'),ring=document.getElementById('cursor-ring');
  let cx=0,cy=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{cx=e.clientX;cy=e.clientY});
  function loop(){
    rx+=(cx-rx)*.14;ry+=(cy-ry)*.14;
    cur.style.left=cx+'px';cur.style.top=cy+'px';
    ring.style.left=rx+'px';ring.style.top=ry+'px';
    requestAnimationFrame(loop);
  }
  loop();
  document.querySelectorAll('a,button,.pill,.tech-icon,.proj-card,.cert-card,.c-link').forEach(el=>{
    el.addEventListener('mouseenter',()=>{cur.style.width='18px';cur.style.height='18px';ring.style.width='52px';ring.style.height='52px';ring.style.opacity='1'});
    el.addEventListener('mouseleave',()=>{cur.style.width='10px';cur.style.height='10px';ring.style.width='36px';ring.style.height='36px';ring.style.opacity='.5'});
  });
})();

/* ── Typewriter ── */
(function(){
  const phrases=['Full Stack Developer','React & Django Engineer','Backend Architect','Problem Solver','CSE Student','API Craftsman'];
  let pi=0,ci=0,del=false;
  const el=document.getElementById('typed');
  function tick(){
    const cur=phrases[pi];
    if(!del){ci++;el.textContent=cur.slice(0,ci);if(ci===cur.length){del=true;setTimeout(tick,2000);return}}
    else{ci--;el.textContent=cur.slice(0,ci);if(ci===0){del=false;pi=(pi+1)%phrases.length}}
    setTimeout(tick,del?45:80);
  }
  setTimeout(tick,1200);
})();

/* ── Scroll reveal ── */
(function(){
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        e.target.querySelectorAll('.sk-fill').forEach(b=>{b.style.width=b.dataset.w+'%'});
      }
    });
  },{threshold:.1,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal,.reveal-left,.tl-item,.proj-card').forEach(el=>io.observe(el));
})();

/* ── Nav scroll ── */
window.addEventListener('scroll',()=>{
  document.getElementById('nav').classList.toggle('scrolled',window.scrollY>40);
  document.getElementById('btt').classList.toggle('visible',window.scrollY>400);
});

/* ── Theme ── */
function toggleTheme(){
  const h=document.documentElement,light=h.getAttribute('data-theme')==='light';
  h.setAttribute('data-theme',light?'':'light');
  document.getElementById('theme-btn').textContent=light?'☀':'◑';
}

/* ── Menu ── */
function toggleMenu(){document.getElementById('mob').classList.toggle('open')}
function closeMob(){document.getElementById('mob').classList.remove('open')}

/* ── Contact ── */
function sendMsg(){
  const n=document.getElementById('cn').value,em=document.getElementById('ce').value;
  const s=document.getElementById('cs').value||'Portfolio inquiry';
  const m=document.getElementById('cm').value||'Hi Ankit, I would like to connect about your portfolio.';
  if(!n||!em){alert('Please fill in name and email.');return}
  const body=encodeURIComponent(`Name: ${n}\nEmail: ${em}\n\n${m}`);
  const subject=encodeURIComponent(s);
  document.getElementById('fs').style.display='block';
  document.getElementById('fs').textContent='Opening your email app with a prefilled message.';
  window.location.href=`mailto:ankitchikhlonde@gmail.com?subject=${subject}&body=${body}`;
  setTimeout(()=>document.getElementById('fs').style.display='none',5000);
}

/* ── Hero reveal on load ── */
window.addEventListener('load',()=>{
  document.querySelectorAll('#hero .reveal').forEach((el,i)=>{
    setTimeout(()=>el.classList.add('in'),100+i*150);
  });
});