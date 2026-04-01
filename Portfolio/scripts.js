// ── CURSOR ──────────────────────────────────────────────
const dot = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.left = mouseX + 'px';
  dot.style.top  = mouseY + 'px';
});

// Smooth ring follow
function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top  = ringY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Scale ring on interactive elements
document.querySelectorAll('a, button, .cover-wrap').forEach(el => {
  el.addEventListener('mouseenter', () => ring.style.transform = 'translate(-50%,-50%) scale(2)');
  el.addEventListener('mouseleave', () => ring.style.transform = 'translate(-50%,-50%) scale(1)');
});

// ── NAVBAR SCROLL ────────────────────────────────────────
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ── HERO ANIMATION ───────────────────────────────────────
const heroTitle = document.querySelector('.hero-title');
const heroSubtitle = document.querySelector('.hero-subtitle');
const rolesWrapper = document.querySelector('.roles-wrapper');

setTimeout(() => heroTitle.classList.add('visible'), 100);
setTimeout(() => heroSubtitle.classList.add('visible'), 400);
setTimeout(() => rolesWrapper.classList.add('visible'), 600);

// ── ROLE CYCLER ──────────────────────────────────────────
const roles = ['Developer', 'Artist', 'Model'];
let roleIndex = 0;
const track = document.querySelector('.roles-track');

setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  track.style.transform = `translateY(-${roleIndex * 2}rem)`;
}, 2200);

// ── WAVESURFER ───────────────────────────────────────────
const wavesurfer = WaveSurfer.create({
  container: '#waveform',
  waveColor: 'rgba(167,139,250,0.35)',
  progressColor: '#7c3aed',
  height: 64,
  barWidth: 2,
  barGap: 2,
  barRadius: 2,
  cursorWidth: 0,
  interact: true,
});

wavesurfer.load('music.mp3');

const playBtn  = document.getElementById('play-btn');
const timeEl   = document.getElementById('time-display');

playBtn.addEventListener('click', () => wavesurfer.playPause());

wavesurfer.on('play',  () => { playBtn.innerHTML = '⏸'; });
wavesurfer.on('pause', () => { playBtn.innerHTML = '▶'; });
wavesurfer.on('finish',() => { playBtn.innerHTML = '▶'; });

wavesurfer.on('audioprocess', (t) => {
  const dur = wavesurfer.getDuration() || 0;
  timeEl.textContent = fmt(t) + ' / ' + fmt(dur);
});
wavesurfer.on('ready', () => {
  timeEl.textContent = '0:00 / ' + fmt(wavesurfer.getDuration());
});

function fmt(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

// ── TYPEWRITER ───────────────────────────────────────────
const lines = [
  '~ samman --info',
  '> Name   : Samman Shrestha',
  '> Role   : Developer · Artist · Model',
  '> Stack  : HTML  CSS  JS  Python',
  '> Music  : tmi lai samjhera — streaming now',
  '> Status : Building something beautiful...',
];

const output = document.getElementById('typewriter-code');
let li = 0, ci = 0;

function type() {
  if (li >= lines.length) return;
  if (ci < lines[li].length) {
    const char = lines[li][ci];
    const span = output.lastElementChild;
    if (span) span.querySelector('.text').textContent += char;
    ci++;
    setTimeout(type, ci === 1 ? 0 : 28);
  } else {
    // New line
    li++; ci = 0;
    if (li < lines.length) {
      const lineEl = document.createElement('div');
      lineEl.className = 'terminal-line';
      const isCmd = lines[li]?.startsWith('~');
      lineEl.innerHTML = `<span class="terminal-prompt">${isCmd ? '$' : ' '}</span><span class="text"></span>`;
      output.appendChild(lineEl);
      setTimeout(type, li === 1 ? 300 : 120);
    }
  }
}

// Init first line
window.addEventListener('load', () => {
  const firstLine = document.createElement('div');
  firstLine.className = 'terminal-line';
  firstLine.innerHTML = `<span class="terminal-prompt">$</span><span class="text"></span>`;
  output.appendChild(firstLine);
  setTimeout(type, 800);
});

// ── SCROLL REVEAL ────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));
