/* ========== Typing effect (hero) ========== */
const typingPhrases = [
  "AI/ML Engineer",
  "Software Developer",
  "Computer Vision Enthusiast",
  "Data Science Practitioner",
  "Backend (Next.js) Developer"
];
const typingEl = document.querySelector(".typing");
let pi = 0, ci = 0, erasing=false;
function typeTick(){
  if(!typingEl) return;
  const word = typingPhrases[pi];
  if(!erasing){
    typingEl.textContent = word.slice(0, ++ci);
    if(ci === word.length){ erasing=true; setTimeout(typeTick, 1400); return; }
  } else {
    typingEl.textContent = word.slice(0, --ci);
    if(ci===0){ erasing=false; pi=(pi+1)%typingPhrases.length; }
  }
  setTimeout(typeTick, erasing?35:80);
}
typeTick();

/* ========== Reveal on scroll & counters ========== */
const revealEls = document.querySelectorAll(".reveal");
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(ent=>{
    if(ent.isIntersecting){
      ent.target.classList.add("visible");
      obs.unobserve(ent.target);
    }
  });
},{threshold:0.18});
revealEls.forEach(e=>obs.observe(e));

const nums = document.querySelectorAll('.num');
const numObs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const el = e.target;
      const tgt = +el.dataset.target || 0;
      let cur = 0;
      const step = Math.max(1, Math.round(tgt/60));
      const t = setInterval(()=>{
        cur += step;
        if(cur >= tgt){ cur = tgt; clearInterval(t); }
        el.textContent = cur;
      }, 16);
      numObs.unobserve(el);
    }
  });
},{threshold:0.6});
nums.forEach(n=>numObs.observe(n));

/* ========== Mobile nav toggle ========== */
const hb = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if(hb){
  hb.addEventListener('click', ()=>{
    navLinks.classList.toggle('open');
    hb.classList.toggle('active');
    // simple animation for hamburger lines
    const spans = hb.querySelectorAll('span');
    if(hb.classList.contains('active')){
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '1';
      spans[2].style.transform = '';
    }
  });
}

/* ========== Certificate carousel (simple) ========== */
const track = document.querySelector('.cert-track');
const prev = document.querySelector('.cert-nav.prev');
const next = document.querySelector('.cert-nav.next');
if(track && prev && next){
  let offset = 0;
  const step = 280 + 12; // cert width + gap (tune if needed)
  prev.addEventListener('click', ()=>{ offset = Math.max(offset - step, 0); track.style.transform = `translateX(-${offset}px)`; });
  next.addEventListener('click', ()=>{ offset = Math.min(offset + step, (track.scrollWidth - track.clientWidth)); track.style.transform = `translateX(-${offset}px)`; });
  // enable wheel to scroll
  track.addEventListener('wheel', e=>{
    e.preventDefault();
    offset = Math.min(Math.max(0, offset + e.deltaY), track.scrollWidth - track.clientWidth);
    track.style.transform = `translateX(-${offset}px)`;
  });
}

/* ========== Contact form (client-side demo) ========== */
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
if(form){
  form.addEventListener('submit', (ev)=>{
    ev.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){
      formMsg.textContent = '⚠️ Please fill all fields.';
      formMsg.style.color = '#ffb3b3';
      return;
    }
    // demo success — integrate EmailJS / backend to send real messages
    formMsg.textContent = '✅ Message received (demo). I will get back to you.';
    formMsg.style.color = '#bfffd9';
    form.reset();
  });
}

/* ========== Footer year ========== */
document.getElementById('yr').textContent = new Date().getFullYear();

/* ========== Particles background (canvas) ========== */
const canvas = document.getElementById('particles');
if(canvas){
  const ctx = canvas.getContext('2d');
  let W = canvas.width = innerWidth, H = canvas.height = innerHeight;
  const pts = [];
  const count = Math.min(120, Math.round((W*H)/14000));
  function initPts(){ pts.length=0; for(let i=0;i<count;i++){ pts.push({x:Math.random()*W,y:Math.random()*H, vx:(Math.random()-0.5)*0.6, vy:(Math.random()-0.5)*0.6, r:Math.random()*1.8+0.6, a:Math.random()*0.6+0.2 }) } }
  initPts();
  window.addEventListener('resize', ()=>{ W=canvas.width=innerWidth; H=canvas.height=innerHeight; initPts(); });

  function draw(){
    ctx.clearRect(0,0,W,H);
    ctx.globalCompositeOperation = 'lighter';
    pts.forEach(p=>{
      p.x += p.vx; p.y += p.vy;
      if(p.x < -50) p.x = W+50; if(p.x > W+50) p.x = -50;
      if(p.y < -50) p.y = H+50; if(p.y > H+50) p.y = -50;
      // glow
      const g = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*10);
      g.addColorStop(0, `rgba(156,255,208,${p.a*0.28})`);
      g.addColorStop(1, `rgba(110,139,255,0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x,p.y,p.r*10,0,Math.PI*2); ctx.fill();
      // core dot
      ctx.globalAlpha = p.a;
      ctx.fillStyle = '#9cffd0'; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
      ctx.globalAlpha = 1;
    });
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* ========== Reveal visible on load for already-in-view elements ========== */
window.addEventListener('load', ()=>{ document.querySelectorAll('.reveal').forEach(el=>{ const r = el.getBoundingClientRect(); if(r.top < innerHeight) el.classList.add('visible'); }); });

