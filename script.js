// Helper: show a page and trigger animations/generators
const pages = Array.from(document.querySelectorAll('.page'));
function showPage(id){
  pages.forEach(p=>p.classList.remove('active'));
  const el = document.getElementById(id);
  el.classList.add('active');

  // Start page-specific effects
  if(id==='page4'){ startParty(); }
  else stopParty();

  if(id==='page1'){ revealIntro(); }
}

// --- Page 1 : reveal sequence ---
function revealIntro(){
  // show button after lines typed
  setTimeout(()=> document.getElementById('surpriseBtn').classList.remove('hidden'), 1000);
}

// --- Navigation ---
document.getElementById('surpriseBtn').addEventListener('click',()=>showPage('page2'));
document.getElementById('memoryBox').addEventListener('click',()=>showPage('page3'));
document.getElementById('downloadBtn').addEventListener('click',()=>showPage('page4'));
document.getElementById('continueBtn').addEventListener('click',()=>showPage('page5'));
document.getElementById('lightsBtn').addEventListener('click',()=>{
  // Quick flash effect
  const p5 = document.getElementById('page5');
  p5.classList.add('flash');
  setTimeout(()=>{
    p5.classList.remove('flash');
    showPage('page6');
  }, 400);
});

// --- Party effects (balloons + confetti) on page4 ---
let partyTimer = null;
function startParty(){
  const layer = document.getElementById('partyLayer');
  layer.innerHTML = '';
  // generate balloons every 300ms
  partyTimer = setInterval(()=>{
    // Balloon
    const b = document.createElement('div');
    b.className = 'balloon';
    const colors = ['#ff6fa1','#ffb84d','#7ed957','#6cd4ff','#b388ff','#ff8fab','#ffa3a3','#ffcd4d'];
    b.style.setProperty('--bcolor', colors[Math.floor(Math.random()*colors.length)]);
    b.style.left = Math.random()*90 + 'vw';
    b.style.animationDuration = (8 + Math.random()*6) + 's';
    layer.appendChild(b);
    // auto-remove
    setTimeout(()=> b.remove(), 16000);

    // Confetti
    for(let i=0;i<4;i++){
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = Math.random()*100 + 'vw';
      c.style.top = '-10px';
      c.style.background = colors[Math.floor(Math.random()*colors.length)];
      c.style.width = (6+Math.random()*6)+'px';
      c.style.height = c.style.width;
      c.style.opacity = 0.8;
      c.style.animationDuration = (4 + Math.random()*5) + 's';
      layer.appendChild(c);
      setTimeout(()=> c.remove(), 10000);
    }
  }, 300);
}
function stopParty(){
  const layer = document.getElementById('partyLayer');
  if(layer) layer.innerHTML='';
  clearInterval(partyTimer);
  partyTimer = null;
}



document.getElementById('carousel').addEventListener('scroll', (e)=>{
  const items = Array.from(e.currentTarget.querySelectorAll('.memory'));
  const center = e.currentTarget.scrollLeft + e.currentTarget.clientWidth/2;
  let nearest = 0, dist = Infinity;
  items.forEach((node, i)=>{
    const boxStart = node.offsetLeft;
    const boxCenter = boxStart + node.clientWidth/2;
    const d = Math.abs(center - boxCenter);
    if(d < dist){ dist = d; nearest = i; }
  });
  const texts = ['This smile..','Perfect day','Our moment','Forever us'];
  document.getElementById('caption').textContent = texts[nearest] || 'This memory';
});








// --- Carousel arrow scroll ---
document.getElementById('nextArrow').addEventListener('click', ()=>{
  const carousel = document.getElementById('carousel');
  carousel.scrollBy({ left: 220, behavior: 'smooth' });
});

// --- Kickstart ---
showPage('page1');