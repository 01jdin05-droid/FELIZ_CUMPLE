// ---------- ELEMENTOS ----------
const pantalla1 = document.getElementById('pantalla1');
const pantalla2 = document.getElementById('pantalla2');
const pantalla3 = document.getElementById('pantalla3');
const clickMe = document.getElementById('clickMe');

const barra = document.querySelector('.barra');
const porcentaje = document.getElementById('porcentaje');

// reproductor
const audio = document.getElementById('audio');
const barraAudio = document.getElementById('barraAudio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const portada = document.getElementById('portada');
const titulo = document.getElementById('titulo');

// carrusel
const orbitContainer = document.querySelector('.orbit-container');
const orbit = document.querySelector('.orbit');
const fotos = document.querySelectorAll('.orbit img');

// ---------- PANTALLA 1 ----------
let carga = 0;
const intervalo = setInterval(()=>{
  carga++;
  barra.style.width = carga + '%';
  porcentaje.textContent = `Cargando pastel de cumpleaños... ${carga}%`;
  if(carga >= 100){
    clearInterval(intervalo);
    pantalla1.classList.add('hidden');
    pantalla2.classList.remove('hidden');
  }
}, 35);

// ---------- PANTALLA 2 ----------
clickMe.addEventListener('click', ()=>{
  pantalla2.classList.add('hidden');
  pantalla3.classList.remove('hidden');
});

// ---------- REPRODUCTOR ----------
playBtn.addEventListener('click', ()=>{
  if(audio.paused){
    audio.play().catch(()=>{});
    playBtn.textContent = '⏸';
  } else {
    audio.pause();
    playBtn.textContent = '▶';
  }
});

audio.addEventListener('loadedmetadata', ()=>{
  barraAudio.max = Math.floor(audio.duration);
});

audio.addEventListener('timeupdate', ()=>{
  barraAudio.value = Math.floor(audio.currentTime);
});

barraAudio.addEventListener('input', ()=>{
  audio.currentTime = barraAudio.value;
});
// ---------- CARRUSEL 3D CON Z-INDEX ----------
const numFotos = fotos.length;
const stepAngle = 360 / numFotos;
let deg = 0;
let lastFront = -1;

// Posicionar imágenes inicialmente
fotos.forEach((img, i) => {
  img.dataset.index = i;
  const angle = i * stepAngle;
  img.style.transform = `rotateY(${angle}deg) translateZ(150px)`;
});

// Actualizar z-index y clase frontal
function marcarFront() {
  const degNorm = ((-deg % 360) + 360) % 360;
  let nearest = Math.round(degNorm / stepAngle) % numFotos;

  fotos.forEach((img, i) => {
    const offset = Math.abs(i - nearest);
    img.style.zIndex = numFotos - offset; // más cercano al frente tiene zIndex más alto
    if (i === nearest && lastFront !== nearest) {
      img.classList.add('front');
      setTimeout(() => img.classList.remove('front'), 1000);
    }
  });

  lastFront = nearest;
}

// Rotación continua
function autoRotate() {
  deg += 0.3; // velocidad ajustable
  fotos.forEach((img, i) => {
    const angle = i * stepAngle + deg;
    img.style.transform = `rotateY(${angle}deg) translateZ(150px)`;
  });
  marcarFront();
  requestAnimationFrame(autoRotate);
}

// Iniciar rotación
autoRotate();

// Drag / Touch
let dragging = false;
let startX = 0;
let startDeg = 0;

orbitContainer.addEventListener('pointerdown', e => {
  dragging = true;
  startX = e.clientX || e.touches?.[0].clientX;
  startDeg = deg;
});

orbitContainer.addEventListener('pointermove', e => {
  if (!dragging) return;
  const x = e.clientX || e.touches?.[0].clientX;
  const dx = x - startX;
  deg = startDeg + dx * 0.5;
  fotos.forEach((img, i) => {
    const angle = i * stepAngle + deg;
    img.style.transform = `rotateY(${angle}deg) translateZ(150px)`;
  });
  marcarFront();
});

function stopDrag() {
  dragging = false;
}

orbitContainer.addEventListener('pointerup', stopDrag);
orbitContainer.addEventListener('pointerleave', stopDrag);
orbitContainer.addEventListener('touchend', stopDrag);
orbitContainer.addEventListener('touchcancel', stopDrag);
