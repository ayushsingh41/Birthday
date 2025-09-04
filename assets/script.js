// ---------------------- Config / Assets ----------------------
const IMAGES = [
  "images/img1.jpg",
  "images/img2.jpg",
  "images/img3.jpg",
  "images/img4.jpg",
  "images/img5.jpg",
  "images/img6.jpg"
]; // add/remove as you like

const WISH_TEXT = `Dear Dada,\n\nHappy Birthday! May health, laughter and success follow you every day. Thank you for all your guidance and love — we celebrate you today and always. May your journey ahead be filled with endless laughter, glowing success, 
and all the happiness your heart can hold. 
You’ve been my guide, my cheerleader, and my biggest inspiration —
today, we celebrate YOU, your kindness, and everything that makes you amazing. 

Thank you for every smile you’ve brought into my life and for being the incredible person you are. 
This day is all about you — so laugh a little louder, smile a little brighter, 
and make memories that last forever.💖

बाते लिखल इतिहास में ए सब सिलसिला
प्रखंड हो या जिला बाबुआने से हिला 🦾

\n\nWith love,\n[Ayush]`;

// ---------------------- DOM ----------------------
const slidesEls = {
  landing: document.getElementById('slide-landing'),
  party: document.getElementById('slide-party'),
  slideshow: document.getElementById('slide-slideshow'),
  wish: document.getElementById('slide-wish'),
  gift: document.getElementById('slide-gift'),
  final: document.getElementById('slide-final')
};
const enterBtn = document.getElementById('enterBtn');
const openGalleryBtn = document.getElementById('openGallery');
const toSlideshow = document.getElementById('toSlideshow');
const toWish = document.getElementById('toWish');
const toWish2 = document.getElementById('toWish2');
const toGift = document.getElementById('toGift');
const toGiftBtn = document.getElementById('toGift'); // from wish
const playGiftBtn = document.getElementById('playGiftBtn');
const backToWish = document.getElementById('backToWish');
const backToParty = document.getElementById('backToParty') || document.getElementById('backToParty');
const toFinal = document.getElementById('toFinal') || document.getElementById('toFinal');
const restartBtn = document.getElementById('restart');

const bgSong = document.getElementById('bgSong');
const confettiBtn = document.getElementById('confettiBtn');
const musicToggle = document.getElementById('musicToggle');
const skipBtn = document.getElementById('skipBtn');

const slidesContainer = document.getElementById('slides');
const slideIndicator = document.getElementById('slideIndicator');

const typeTextEl = document.getElementById('typeText');

// ---------------------- Utilities ----------------------
function showSlide(name) {
  Object.values(slidesEls).forEach(el => el.classList.remove('active'));
  slidesEls[name].classList.add('active');
  // special triggers
  if (name === 'party') {
    // launch mild confetti
    launchConfetti(80);
  }
  if (name === 'gift') {
    // pause background song to avoid clashing
    pauseSong();
  }
  if (name === 'final') {
    fireworks(36);
    pauseSong();
  }
}

// ---------------------- Landing / Enter ----------------------
enterBtn.addEventListener('click', async () => {
  // user interaction allows autoplay of audio/video on many browsers
  try { await bgSong.play(); musicToggle.textContent = '🔊'; } catch (e) { }
  showSlide('party');
});

openGalleryBtn.addEventListener('click', () => showSlide('party'));

// ---------------------- Party -> Slideshow -> Wish navigation ----------------------
document.getElementById('toSlideshow').addEventListener('click', () => {
  buildSlides();
  startSlideshowAutoplay();
  showSlide('slideshow');
});
document.getElementById('toWish').addEventListener('click', () => {
  showSlide('wish');
  startTypewriter(WISH_TEXT, typeTextEl);
});

// Back to party from Wish
if (document.getElementById('backToParty')) document.getElementById('backToParty').addEventListener('click', () => showSlide('party'));

// ---------------------- Build slideshow DOM ----------------------
function buildSlides() {
  slidesContainer.innerHTML = '';
  IMAGES.forEach((src, i) => {
    const item = document.createElement('div');
    item.className = 'slide-item';
    if (i === 0) item.classList.add('active');
    const img = document.createElement('img');
    img.src = src;
    img.alt = `Slide ${i + 1}`;
    item.appendChild(img);
    slidesContainer.appendChild(item);

    // indicator
    const dot = document.createElement('span');
    dot.textContent = `${i + 1}/${IMAGES.length}`;
  });
  updateSlideIndicator(0);
}

// ---------------------- Slideshow logic ----------------------
let slideIdx = 0;
let slideshowTimer = null;
let slideshowPlaying = true;
function updateSlideIndicator(i) {
  slideIndicator.textContent = `${i + 1} / ${IMAGES.length}`;
}
function showSlideIndex(i) {
  const items = document.querySelectorAll('.slide-item');
  items.forEach((it, idx) => {
    it.classList.toggle('active', idx === i);
  });
  slideIdx = i;
  updateSlideIndicator(i);
}
function nextSlideIndex() {
  showSlideIndex((slideIdx + 1) % IMAGES.length);
}
function prevSlideIndex() {
  showSlideIndex((slideIdx - 1 + IMAGES.length) % IMAGES.length);
}
document.getElementById('nextSlide').addEventListener('click', () => { stopSlideshowAutoplay(); nextSlideIndex(); });
document.getElementById('prevSlide').addEventListener('click', () => { stopSlideshowAutoplay(); prevSlideIndex(); });

function startSlideshowAutoplay(interval = 4200) {
  stopSlideshowAutoplay();
  slideshowPlaying = true;
  slideshowTimer = setInterval(() => { nextSlideIndex(); }, interval);
}
function stopSlideshowAutoplay() {
  slideshowPlaying = false;
  if (slideshowTimer) { clearInterval(slideshowTimer); slideshowTimer = null; }
}
document.getElementById('autoplayToggle').addEventListener('click', (e) => {
  if (slideshowPlaying) { stopSlideshowAutoplay(); e.target.textContent = 'Auto Play'; }
  else { startSlideshowAutoplay(); e.target.textContent = 'Pause Auto'; }
});

// clicking a thumbnail opens slideshow at that index
document.querySelectorAll('.thumb').forEach((t, idx) => {
  t.addEventListener('click', () => {
    buildSlides();
    showSlideIndex(Number(t.dataset.index || idx));
    showSlide('slideshow');
    stopSlideshowAutoplay();
  });
});

// ---------------------- Wish page typewriter ----------------------
function startTypewriter(text, el, speed = 20) {
  el.textContent = '';
  let i = 0;
  function step() {
    if (i >= text.length) return;
    el.textContent += text[i++];
    const delay = (text[i - 1] === '\n') ? 200 : speed;
    setTimeout(step, delay);
  }
  step();
}

// ---------------------- Gift (personal video) behaviors ----------------------
const playGiftBtnEl = document.getElementById('playGiftBtn');
const giftVideo = document.getElementById('giftVideo');
document.getElementById('toGift').addEventListener('click', () => {
  showSlide('gift');
});
// Play button triggers video play and confetti + maybe start background song quietly
if (playGiftBtnEl) playGiftBtnEl.addEventListener('click', async () => {
  try {
    await giftVideo.play();
    launchConfetti(160);
  } catch (e) {
    // autoplay blocked — instruct user
    alert('Tap the play icon on the video if playback is blocked by your browser.');
  }
});
if (document.getElementById('backToWish')) document.getElementById('backToWish').addEventListener('click', () => showSlide('wish'));

// ---------------------- Final slide / restart ----------------------
if (restartBtn) restartBtn.addEventListener('click', () => {
  showSlide('landing');
  // reset slideshow
  stopSlideshowAutoplay();
  slideIdx = 0;
});

// ---------------------- Surprise song & controls ----------------------
musicToggle.addEventListener('click', async () => {
  if (bgSong.paused) {
    try { await bgSong.play(); musicToggle.textContent = '🔊'; } catch (e) { alert('Click Enter first (user interaction needed).'); }
  } else {
    bgSong.pause(); musicToggle.textContent = '🔈';
  }
});
confettiBtn.addEventListener('click', () => launchConfetti(220));
skipBtn.addEventListener('click', () => showSlide('final'));

// ---------------------- Floating balloons & hearts (random emoji floats) ----------------------
const floatLayer = document.getElementById('floatLayer');
const EMOJIS = ['🎈', '❤️', '💖', '💛', '🎊', '✨', '🎉'];
function spawnFloat() {
  const el = document.createElement('div');
  el.className = 'float-emoji';
  el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
  const size = Math.random() * 28 + 18;
  el.style.position = 'fixed';
  el.style.left = Math.random() * 95 + 'vw';
  el.style.top = '110vh';
  el.style.fontSize = size + 'px';
  el.style.pointerEvents = 'none';
  el.style.zIndex = 30;
  const dur = Math.random() * 4 + 6;
  el.style.transition = `transform ${dur}s linear, opacity ${dur}s linear`;
  document.body.appendChild(el);
  requestAnimationFrame(() => {
    el.style.transform = `translateY(-140vh) rotate(${Math.random() * 720 - 360}deg)`;
    el.style.opacity = '0.95';
  });
  setTimeout(() => el.remove(), (dur * 1000) + 800);
}
setInterval(spawnFloat, 650); // spawns new emoji frequently

// ---------------------- Confetti function (emoji confetti) ----------------------
function launchConfetti(count = 100) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'confetti';
    p.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    const size = Math.random() * 18 + 8;
    p.style.position = 'fixed';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.top = '-10vh';
    p.style.fontSize = size + 'px';
    p.style.zIndex = 100;
    p.style.pointerEvents = 'none';
    const duration = (Math.random() * 2.4 + 1.6) * 1000;
    document.body.appendChild(p);
    p.animate([
      { transform: `translateY(0) rotate(0)`, opacity: 1 },
      { transform: `translate(${(Math.random() - .5) * 60}vw, 120vh) rotate(${Math.random() * 720 - 360}deg)`, opacity: 0.9 }
    ], { duration: duration, easing: 'cubic-bezier(.2,.8,.2,1)' });
    setTimeout(() => p.remove(), duration + 300);
  }
}

// ---------------------- Fireworks (final) ----------------------
function fireworks(count = 40) {
  for (let i = 0; i < count; i++) {
    const fw = document.createElement('div');
    fw.className = 'fire';
    fw.textContent = '✨';
    fw.style.position = 'fixed';
    fw.style.left = Math.random() * 90 + 'vw';
    fw.style.top = Math.random() * 70 + 'vh';
    fw.style.fontSize = Math.random() * 32 + 18 + 'px';
    fw.style.opacity = '0';
    fw.style.pointerEvents = 'none';
    document.body.appendChild(fw);
    fw.animate([
      { transform: 'scale(.3)', opacity: 0 },
      { transform: 'scale(1.3)', opacity: 1, offset: 0.5 },
      { transform: 'scale(.1)', opacity: 0 }
    ], { duration: 1200 + Math.random() * 1200, easing: 'ease-out' });
    setTimeout(() => fw.remove(), 2200 + Math.random() * 1200);
  }
}

// ---------------------- Misc helpers ----------------------
function pauseSong() { if (!bgSong.paused) bgSong.pause(); musicToggle.textContent = '🔈'; }

// ---------------------- Init: populate thumbnails and hooks ----------------------
(function init() {
  // show thumbnails automatically uses HTML grid imgs already present
  // make thumbnails clickable (already wired when page loads)
  // preload images
  IMAGES.forEach(s => { const img = new Image(); img.src = s; });

  // ensure first slide visible if page reload
  showSlide('landing');

  // hook other navs not already found (defensive)
  const toGiftBtns = document.querySelectorAll('#toGift, #toGiftBtn');
  toGiftBtns.forEach(b => b.addEventListener('click', () => showSlide('gift')));

  // small safety: if gift video is clicked (user gesture), allow background song
  if (giftVideo) {
    giftVideo.addEventListener('play', () => {
      // optionally keep ambient song off; we already pause before gift
      pauseSong();
    });
  }
})();
