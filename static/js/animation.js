const canvas = document.getElementById('universe-bg');
const ctx = canvas.getContext('2d');

let W, H, mouse = { x: -9999, y: -9999 };
let nodes = [], edges = [], particles = [], floatSymbols = [], orbits = [], sideStreams = [];
let bgParticles = [], binaryRain = [];
let time = 0;

const COLORS = ['#00d4ff', '#3b82f6', '#22c55e', '#ef4444', '#8b5cf6', '#f59e0b'];

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  initScene();
}

// ==================== CREATIVE BACKGROUND (Blue, Red, Green) ====================
function initBackground() {
  bgParticles = [];
  binaryRain = [];

  // Floating particles
  for (let i = 0; i < 130; i++) {
    bgParticles.push({
      x: Math.random() * W,
      y: Math.random() * H,
      size: Math.random() * 2.6 + 0.8,
      speedX: Math.random() * 0.7 - 0.35,
      speedY: Math.random() * 0.5 + 0.25,
      color: ['#00d4ff', '#22c55e', '#ef4444'][Math.floor(Math.random()*3)],
      alpha: Math.random() * 0.4 + 0.2
    });
  }

  // Binary rain
  for (let i = 0; i < 50; i++) {
    binaryRain.push({
      x: Math.random() * W,
      y: Math.random() * H - H,
      speed: Math.random() * 2.6 + 1.3,
      text: Math.random() > 0.5 ? '1' : '0',
      alpha: Math.random() * 0.16 + 0.05,
      size: Math.random() * 12 + 10
    });
  }
}

function drawBackgroundPattern() {
  ctx.fillStyle = 'rgba(255, 249, 235, 0.91)';
  ctx.fillRect(0, 0, W, H);

  // Soft colorful glows (Blue, Red, Green)
  ctx.globalAlpha = 0.13;
  const accents = ['#00d4ff', '#22c55e', '#ef4444'];
  for (let i = 0; i < 6; i++) {
    const color = accents[i % 3];
    const gx = W * (0.12 + i * 0.135);
    const gy = H * (0.28 + Math.sin(time * 0.0005 + i) * 0.3);
    
    const glow = ctx.createRadialGradient(gx, gy, 100, gx + 90, gy - 50, 620);
    glow.addColorStop(0, color);
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.globalAlpha = 1;

  // Twinkling colored dots
  for (let i = 0; i < 1800; i++) {
    const x = (i * 71 % W);
    const y = (i * 47 + time * 0.03) % H;
    const twinkle = Math.sin(time * 0.008 + i) * 0.3 + 0.75;
    
    const size = (i % 27 === 0) ? 2.1 : (i % 10 === 0 ? 1.3 : 0.8);
    ctx.globalAlpha = (i % 22 === 0 ? 0.75 : 0.26) * twinkle;
    
    if (i % 35 === 0) ctx.fillStyle = '#ef4444';
    else if (i % 21 === 0) ctx.fillStyle = '#22c55e';
    else ctx.fillStyle = '#00d4ff';
    
    ctx.fillRect(x, y, size, size);
  }

  // Floating particles
  bgParticles.forEach(p => {
    p.x += p.speedX;
    p.y += p.speedY;
    if (p.x < 0 || p.x > W) p.speedX *= -1;
    if (p.y > H) p.y = -10;

    ctx.globalAlpha = p.alpha + Math.sin(time * 0.01 + p.x) * 0.18;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });

  // Binary rain
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  binaryRain.forEach(b => {
    b.y += b.speed;
    if (b.y > H + 80) b.y = -80;
    ctx.globalAlpha = b.alpha;
    ctx.fillStyle = '#00d4ff';
    ctx.fillText(b.text, b.x, b.y);
  });

  // Energy rings
  ctx.strokeStyle = 'rgba(0, 212, 255, 0.09)';
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 4; i++) {
    const r = 170 + i * 105 + Math.sin(time * 0.001 + i) * 35;
    const cx = W * 0.5 + Math.sin(time * 0.0008 + i) * 70;
    const cy = H * 0.5;
    ctx.globalAlpha = 0.06 + Math.sin(time * 0.0025 + i) * 0.03;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Hexagonal grid
  ctx.strokeStyle = 'rgba(0, 212, 255, 0.12)';
  ctx.lineWidth = 0.75;
  const hexSize = 102;
  for (let x = -hexSize; x < W + hexSize; x += hexSize * 1.1) {
    for (let y = -hexSize*0.6; y < H + hexSize; y += hexSize * 0.88) {
      ctx.beginPath();
      for (let s = 0; s < 6; s++) {
        const ang = (Math.PI / 3) * s;
        const px = x + Math.cos(ang) * hexSize * 0.5;
        const py = y + Math.sin(ang) * hexSize * 0.5;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }

  ctx.globalAlpha = 1;
}
// =================================================================

function initScene() {
  nodes = []; edges = []; particles = []; floatSymbols = []; orbits = []; sideStreams = [];
  initBackground();

  // === Your original code from here (unchanged) ===
  const layers = [5, 9, 12, 9, 5];
  const startX = W * 0.13;
  const endX = W * 0.87;
  const stepX = (endX - startX) / (layers.length - 1);

  layers.forEach((count, li) => {
    const x = startX + li * stepX;
    const spacing = Math.min(52, H * 0.65 / count);
    const startY = H/2 - (count-1)*spacing/2;

    for (let i = 0; i < count; i++) {
      const node = {
        x: x + (Math.random()-0.5)*28,
        y: startY + i * spacing + (Math.random()-0.5)*18,
        ox: 0, oy: 0,
        r: 3.4 + Math.random() * 2.6,
        color: COLORS[li % COLORS.length],
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.009 + Math.random() * 0.014,
        layer: li
      };
      nodes.push(node);
      node.ox = node.x; node.oy = node.y;
    }
  });

  const byLayer = Array.from({length: layers.length}, () => []);
  nodes.forEach(n => byLayer[n.layer].push(n));

  for (let l = 0; l < byLayer.length - 1; l++) {
    byLayer[l].forEach(a => {
      byLayer[l+1].forEach(b => {
        if (Math.random() < 0.5) {
          edges.push({ a, b, alpha: 0.03 + Math.random() * 0.07, color: '#67e8f9' });
        }
      });
    });
  }

  const SYMBOLS = [
    'λ','∑','∇','π','∂','σ','∞','Δ','θ','ε','φ','Ψ',
    '≈','×','÷','±','√','∫','≠','≤','≥','→','⟶',
    'AI','ML','DL','NN','LLM','DS','NLP','CV','GPU','CPU',
    'DATA','SQL','API','JSON','CSV','ETL',
    'SEC','HACK','XSS','CSRF','SQLi','OSINT','SOC','VPN',
    'SSH','JWT','AES','RSA','🔒','🛡️','⚠️',
    'HTML','CSS','JS','TS','DOM','HTTP','HTTPS',
    'NODE','REACT','VUE','DJANGO','PHP','TAILWIND',
    'APP','MOBILE','UI','UX','DEV','DEVOPS',
    'GIT','CI/CD','DOCKER','K8S','CLOUD','☁',
    'PY','JAVA','C','C++','C#','GO','RUST',
    'PHP','RB','SWIFT','KOTLIN',
    'OS','DB','RAM','ROM','CACHE','ALGO',
    'OOP','TCP','IP','LINUX','KALI','CMD',
    '⚡','💻','📱','📊','🧠','⌨️','🖥️','🗄️',
    '🔗','🚀','⚙️','🛰️','⟡','01'
  ];

  for (let i = 0; i < 85; i++) {
    floatSymbols.push({
      x: Math.random() * W,
      y: Math.random() * H,
      text: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      alpha: 0.035 + Math.random() * 0.08,
      speed: 0.08 + Math.random() * 0.25,
      size: 13 + Math.random() * 17,
      color: COLORS[Math.floor(Math.random() * COLORS.length)]
    });
  }

  for (let side = 0; side < 2; side++) {
    const isLeft = side === 0;
    const baseX = isLeft ? 45 : W - 75;
    for (let i = 0; i < 22; i++) {
      sideStreams.push({
        x: baseX + Math.random() * 45,
        y: Math.random() * H * 1.5 - H*0.5,
        text: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        alpha: 0.1 + Math.random() * 0.15,
        speed: 1.2 + Math.random() * 2.2,
        size: 14 + Math.random() * 13,
        color: isLeft ? '#22d3ee' : '#4ade80'
      });
    }
  }

  nodes.forEach(node => {
    for (let i = 0; i < 4; i++) {
      orbits.push({
        node: node,
        angle: Math.random() * Math.PI * 2,
        radius: node.r + 14 + Math.random() * 22,
        speed: 0.012 + Math.random() * 0.028,
        color: node.color
      });
    }
  });

  for (let i = 0; i < 8; i++) spawnSignal();
}

function spawnSignal(burst = false) {
  const inputs = nodes.filter(n => n.layer === 0);
  if (!inputs.length) return;
  const start = inputs[Math.floor(Math.random() * inputs.length)];

  particles.push({
    x: start.x, y: start.y,
    node: start,
    progress: 0,
    edge: null,
    color: '#67e8f9',
    size: 2.9,
    trail: []
  });

  if (burst) {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => spawnSignal(), i * 70);
    }
  }
}

function draw() {
  time += 16;
  ctx.clearRect(0, 0, W, H);

  drawBackgroundPattern();

  // Original grid
  ctx.strokeStyle = 'rgba(100, 200, 255, 0.08)';
  ctx.lineWidth = 0.7;
  const grid = 65;
  for (let x = 0; x < W; x += grid) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 0; y < H; y += grid) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Side Streams
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  sideStreams.forEach(s => {
    s.y += s.speed;
    if (s.y > H + 80) s.y = -80;
    ctx.globalAlpha = s.alpha;
    ctx.fillStyle = s.color;
    ctx.font = `bold ${s.size}px monospace`;
    ctx.fillText(s.text, s.x, s.y);
  });

  // Center Floating Symbols
  floatSymbols.forEach(s => {
    s.y -= s.speed;
    if (s.y < -60) { 
      s.y = H + 60; 
      s.x = W * 0.15 + Math.random() * W * 0.7; 
    }
    ctx.globalAlpha = s.alpha;
    ctx.fillStyle = s.color;
    ctx.font = `${s.size}px monospace`;
    ctx.fillText(s.text, s.x, s.y);
  });
  ctx.globalAlpha = 1;

  // Edges
  ctx.lineWidth = 1.15;
  edges.forEach(e => {
    ctx.globalAlpha = e.alpha;
    ctx.strokeStyle = e.color;
    ctx.beginPath();
    ctx.moveTo(e.a.x, e.a.y);
    ctx.lineTo(e.b.x, e.b.y);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;

  // Nodes
  nodes.forEach(n => {
    n.pulse += n.pulseSpeed;
    const dx = n.x - mouse.x;
    const dy = n.y - mouse.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 175 && dist > 0) {
      const force = (175 - dist) / 175 * 3.2;
      n.x += (dx / dist) * force;
      n.y += (dy / dist) * force;
    } else {
      n.x += (n.ox - n.x) * 0.055;
      n.y += (n.oy - n.y) * 0.055;
    }

    const glow = 0.6 + 0.4 * Math.sin(n.pulse * 1.4);
    const grd = ctx.createRadialGradient(n.x, n.y, n.r*2, n.x, n.y, n.r*10);
    grd.addColorStop(0, n.color + 'cc');
    grd.addColorStop(1, 'transparent');
    ctx.fillStyle = grd;
    ctx.globalAlpha = 0.22 * glow;
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r*10, 0, Math.PI*2);
    ctx.fill();

    ctx.globalAlpha = 0.97;
    ctx.fillStyle = n.color;
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI*2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // Orbits
  orbits.forEach(o => {
    o.angle += o.speed;
    const ox = o.node.x + Math.cos(o.angle) * o.radius;
    const oy = o.node.y + Math.sin(o.angle) * o.radius;
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = o.color;
    ctx.beginPath();
    ctx.arc(ox, oy, 1.9, 0, Math.PI*2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // Signal Particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    if (!p.edge) {
      const candidates = edges.filter(e => e.a === p.node);
      if (!candidates.length) { particles.splice(i,1); continue; }
      p.edge = candidates[Math.floor(Math.random() * candidates.length)];
      p.progress = 0;
    }

    p.progress += 0.018 + Math.random() * 0.009;
    const e = p.edge;
    p.trail.push({x: p.x, y: p.y});
    if (p.trail.length > 18) p.trail.shift();

    p.x = e.a.x + (e.b.x - e.a.x) * p.progress;
    p.y = e.a.y + (e.b.y - e.a.y) * p.progress;

    if (p.progress >= 1) {
      p.node = e.b;
      p.edge = null;
      p.trail = [];
      if (p.node.layer === 4) particles.splice(i, 1);
    }
  }

  particles.forEach(p => {
    p.trail.forEach((pt, i) => {
      ctx.globalAlpha = (i / p.trail.length) * 0.45;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, p.size * (i/p.trail.length)*0.9, 0, Math.PI*2);
      ctx.fill();
    });

    ctx.globalAlpha = 0.95;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * 1.7, 0, Math.PI*2);
    ctx.fill();
  });

  if (Math.random() < 0.045) spawnSignal();
  if (Math.random() < 0.01) spawnSignal(true);

  requestAnimationFrame(draw);
}

window.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener('resize', resize);
resize();
requestAnimationFrame(draw);