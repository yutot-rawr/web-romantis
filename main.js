// ===================== Partikel Glow =====================
const particleCanvas = document.getElementById("particles");
const pCtx = particleCanvas.getContext("2d");
particleCanvas.width = window.innerWidth;
particleCanvas.height = window.innerHeight;

const colors = ["#ff6ec4", "#0ff", "#facc15", "#4ade80", "#fff"];
let particles = [];

class Particle {
  constructor() {
    this.x = Math.random() * particleCanvas.width;
    this.y = Math.random() * particleCanvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > particleCanvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > particleCanvas.height) this.speedY *= -1;
  }
  draw() {
    pCtx.beginPath();
    pCtx.arc(this.x, this.y, this.size, 0, Math.PI*2);
    pCtx.fillStyle = this.color;
    pCtx.shadowColor = this.color;
    pCtx.shadowBlur = 10;
    pCtx.fill();
  }
}

for(let i=0; i<80; i++){
  particles.push(new Particle());
}

function animateParticles() {
  pCtx.clearRect(0,0,particleCanvas.width,particleCanvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===================== Kembang Api Romantis =====================
const fireCanvas = document.getElementById("fireworks");
const fCtx = fireCanvas.getContext("2d");
fireCanvas.width = window.innerWidth;
fireCanvas.height = window.innerHeight;

let fireworks = [];

class Firework {
  constructor() {
    this.x = Math.random() * fireCanvas.width;
    this.y = fireCanvas.height + 10;
    this.targetY = Math.random() * fireCanvas.height / 2;
    this.particles = [];
    this.exploded = false;
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }
  update() {
    if(!this.exploded){
      this.y -= 3;
      if(this.y <= this.targetY) this.explode();
    }
    this.particles.forEach(p => p.update());
    this.particles = this.particles.filter(p => !p.done);
  }
  draw() {
    if(!this.exploded){
      fCtx.beginPath();
      fCtx.arc(this.x,this.y,3,0,Math.PI*2);
      fCtx.fillStyle = this.color;
      fCtx.fill();
    }
    this.particles.forEach(p => p.draw());
  }
  explode(){
    this.exploded = true;
    const count = 25 + Math.floor(Math.random()*25);
    for(let i=0;i<count;i++){
      this.particles.push(new ParticleFirework(this.x,this.y,this.color));
    }
  }
}

class ParticleFirework {
  constructor(x,y,color){
    this.x = x;
    this.y = y;
    const angle = Math.random()*Math.PI*2;
    const speed = Math.random()*4 + 1;
    this.vx = Math.cos(angle)*speed;
    this.vy = Math.sin(angle)*speed;
    this.life = 50 + Math.random()*30;
    this.done = false;
    this.color = color;
  }
  update(){
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.05; // gravity
    this.life--;
    if(this.life <= 0) this.done = true;
  }
  draw(){
    fCtx.beginPath();
    fCtx.arc(this.x,this.y,2,0,Math.PI*2);
    fCtx.fillStyle = this.color;
    fCtx.shadowBlur = 8;
    fCtx.shadowColor = this.color;
    fCtx.fill();
  }
}

function animateFireworks() {
  fCtx.clearRect(0,0,fireCanvas.width,fireCanvas.height);
  if(Math.random() < 0.02){ // kesempatan muncul firework
    fireworks.push(new Firework());
  }
  fireworks.forEach(fw => {
    fw.update();
    fw.draw();
  });
  fireworks = fireworks.filter(fw => !fw.exploded || fw.particles.length>0);
  requestAnimationFrame(animateFireworks);
}
animateFireworks();

// ================= Resize Canvas =================
window.addEventListener("resize",()=>{
  particleCanvas.width = fireCanvas.width = window.innerWidth;
  particleCanvas.height = fireCanvas.height = window.innerHeight;
});


// Tambahan di JS
document.addEventListener("click", function (e) {
  let ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.left = `${e.clientX - 25}px`;
  ripple.style.top = `${e.clientY - 25}px`;
  ripple.style.width = "50px";
  ripple.style.height = "50px";
  document.body.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 600);
});

//TAMBAHAN 
const meteorCanvas = document.getElementById("meteorCanvas");
const mCtx = meteorCanvas.getContext("2d");
meteorCanvas.width = window.innerWidth;
meteorCanvas.height = window.innerHeight;

let meteors = [];

function createMeteor() {
  meteors.push({
    x: Math.random() * window.innerWidth,
    y: -20,
    length: Math.random() * 80 + 20,
    speed: Math.random() * 4 + 2,
    opacity: Math.random() * 0.5 + 0.5
  });
}

function drawMeteors() {
  mCtx.clearRect(0, 0, meteorCanvas.width, meteorCanvas.height);
  meteors.forEach((m, i) => {
    mCtx.beginPath();
    let grad = mCtx.createLinearGradient(m.x, m.y, m.x - m.length, m.y - m.length);
    grad.addColorStop(0, `rgba(255,255,255,${m.opacity})`);
    grad.addColorStop(1, "transparent");
    mCtx.strokeStyle = grad;
    mCtx.lineWidth = 2;
    mCtx.moveTo(m.x, m.y);
    mCtx.lineTo(m.x - m.length, m.y - m.length);
    mCtx.stroke();

    m.x += m.speed;
    m.y += m.speed;

    if (m.y > window.innerHeight + 50) meteors.splice(i, 1);
  });
}

// setInterval(createMeteor, 1500); // Sesekali muncul meteor
// function animateMeteors() {
//   drawMeteors();
//   requestAnimationFrame(animateMeteors);
// }
// animateMeteors();

// TAMBAHAN 2
const texts = ["I LOVE YOU", "PINTUL", "❤️", "💕","🎀"];
const floatingContainer = document.getElementById("floatingTexts");

function createFloatingText() {
  const text = document.createElement("div");
  text.className = "floatingText";
  text.innerText = texts[Math.floor(Math.random() * texts.length)];
  text.style.left = Math.random() * window.innerWidth + "px";
  text.style.top = window.innerHeight + "px";
  floatingContainer.appendChild(text);

  setTimeout(() => {
    floatingContainer.removeChild(text);
  }, 9000);
}

setInterval(createFloatingText, 2000);

// LAGU
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

musicBtn.addEventListener("click", () => {
  if(bgMusic.paused){
    bgMusic.play();
    musicBtn.textContent = "🔊"; // ikon berubah saat dimainkan
  } else {
    bgMusic.pause();
    musicBtn.textContent = "🎵"; // ikon kembali saat dihentikan
  }
});
