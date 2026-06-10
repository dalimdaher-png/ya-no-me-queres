/* ============================================================
   CORAZONES FLOTANTES DE FONDO
   ============================================================ */
const emojis = ['💕','🌸','💗','✨','🩷','💖','🌷','💝'];

function spawnBgHeart() {
  const container = document.getElementById('bg-hearts');
  const el = document.createElement('div');
  el.className = 'bg-heart';
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  el.style.left = Math.random() * 100 + '%';
  el.style.fontSize = (Math.random() * 0.8 + 0.8) + 'rem';
  const dur = Math.random() * 8 + 7;
  el.style.animationDuration = dur + 's';
  el.style.animationDelay = Math.random() * 4 + 's';
  container.appendChild(el);
  setTimeout(() => el.remove(), (dur + 4) * 1000);
}

// Arrancar corazones de fondo
for (let i = 0; i < 12; i++) spawnBgHeart();
setInterval(spawnBgHeart, 1200);

/* ============================================================
   PANTALLAS
   ============================================================ */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.add('hidden');
    s.classList.remove('active', 'pop-in');
  });
  const target = document.getElementById(id);
  target.classList.remove('hidden');
  target.classList.add('active', 'pop-in');
  window.scrollTo(0, 0);
}

/* ============================================================
   EXPLOSIÓN DE CORAZONES (pantalla Sí)
   ============================================================ */
function burstHearts() {
  const container = document.getElementById('hearts-burst');
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const burst = ['💕','💗','💖','🌸','✨','🩷','💝','🌷'];

  for (let i = 0; i < 28; i++) {
    const el = document.createElement('div');
    el.className = 'burst-heart';
    el.textContent = burst[Math.floor(Math.random() * burst.length)];

    const angle = (Math.PI * 2 / 28) * i + (Math.random() * 0.4);
    const dist  = Math.random() * 160 + 80;
    const tx    = Math.cos(angle) * dist;
    const ty    = Math.sin(angle) * dist;
    const dur   = Math.random() * 0.5 + 0.7;

    el.style.left = cx + 'px';
    el.style.top  = cy + 'px';
    el.style.fontSize = (Math.random() * 1 + 1.1) + 'rem';
    el.style.animationDuration = dur + 's';
    el.style.animationDelay   = Math.random() * 0.15 + 's';
    el.style.setProperty('--tx', tx + 'px');
    el.style.setProperty('--ty', ty + 'px');
    el.style.animationName = 'burstOut';

    // Override transform via inline style trick
    el.style.animation = `burstOut ${dur}s ease-out ${Math.random() * 0.15}s forwards`;
    el.style.transform = `translate(0,0) scale(0)`;

    container.appendChild(el);

    // Animar manualmente con Web Animations API para poder usar coordenadas dinámicas
    el.animate([
      { transform: `translate(0px, 0px) scale(0)`, opacity: 1 },
      { transform: `translate(${tx * 0.6}px, ${ty * 0.6}px) scale(1.2)`, opacity: 1, offset: 0.4 },
      { transform: `translate(${tx}px, ${ty}px) scale(0.7)`, opacity: 0 }
    ], {
      duration: dur * 1000,
      delay: Math.random() * 150,
      easing: 'ease-out',
      fill: 'forwards'
    });
  }

  setTimeout(() => { container.innerHTML = ''; }, 2000);
}

/* ============================================================
   TRANSICIÓN CON CORAZONES FLOTANDO HACIA ARRIBA
   ============================================================ */
function playTransition(callback) {
  // Lanzamos unos corazones rápidos como feedback visual del toque
  const container = document.getElementById('bg-hearts');
  for (let i = 0; i < 5; i++) {
    setTimeout(() => spawnBgHeart(), i * 80);
  }
  setTimeout(callback, 300);
}

/* ============================================================
   EVENTOS
   ============================================================ */
document.getElementById('btn-open').addEventListener('click', () => {
  playTransition(() => showScreen('screen-question'));
});

document.getElementById('btn-yes').addEventListener('click', () => {
  showScreen('screen-yes');
  setTimeout(burstHearts, 200);
});

document.getElementById('btn-no').addEventListener('click', () => {
  showScreen('screen-no');
});

document.getElementById('btn-reconsider').addEventListener('click', () => {
  showScreen('screen-question');
});
