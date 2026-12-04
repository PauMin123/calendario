/* =========================================================
   LÓGICA DEL CALENDARIO DE PINGUINAVIDAD (MAGIA COMPLETA)
   ========================================================= */
(() => {
  const STORAGE_KEY = 'pinguinavidad_abiertos_v1';
  const STORAGE_EXTRA_KEY = 'pinguinavidad_extra_25_31_v1';
  const STORAGE_DAY3_SEEN_KEY = 'pinguinavidad_dia3_vistos_v1';
  const STORAGE_DAY3_GOLD_KEY = 'pinguinavidad_dia3_dorado_v1';

  const params = new URLSearchParams(window.location.search);
  const isTestMode = params.get('test') === '1';

  const welcomeScreen = document.getElementById('welcome-screen');
  const envelopeScene = document.getElementById('envelope-scene');
  const waxSealBtn = document.getElementById('wax-seal-btn');
  const enterBtn = document.getElementById('enter-btn');
  const calendarScreen = document.getElementById('calendar-screen');
  const calendarGrid = document.getElementById('calendar-grid');
  const extraDaysSection = document.getElementById('extra-days-section');
  const extraCalendarGrid = document.getElementById('extra-calendar-grid');
  const countdownText = document.getElementById('countdown-text');
  const progressText = document.getElementById('progress-text');
  const testBanner = document.getElementById('test-banner');

  const dayModal = document.getElementById('day-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBackBtn = document.getElementById('modal-back-btn');
  const kissBtn = document.getElementById('kiss-btn');
  const day24SurpriseBox = document.getElementById('day24-surprise-box');
  const revealExtraBtn = document.getElementById('reveal-extra-btn');
  const modalDayBadge = document.getElementById('modal-day-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalImageWrap = document.getElementById('modal-image-wrap');
  const modalImage = document.getElementById('modal-image');
  const modalMessage = document.getElementById('modal-message');
  const modalLinkWrap = document.getElementById('modal-link-wrap');
  const modalLink = document.getElementById('modal-link');

  const letterCarousel = document.getElementById('letter-carousel');
  const carouselStage = document.getElementById('carousel-stage');
  const carouselPage = document.getElementById('carousel-page');
  const carouselPhotoFrame = document.getElementById('carousel-photo-frame');
  const carouselImg = document.getElementById('carousel-img');
  const prevPhotoBtn = document.getElementById('prev-photo-btn');
  const nextPhotoBtn = document.getElementById('next-photo-btn');
  const photoStripControls = document.getElementById('photo-strip-controls');
  const photoCounter = document.getElementById('photo-counter');
  const photoDots = document.getElementById('photo-dots');
  const carouselText = document.getElementById('carousel-text');
  const carouselSignature = document.getElementById('carousel-signature');
  const prevPageBtn = document.getElementById('prev-page-btn');
  const nextPageBtn = document.getElementById('next-page-btn');
  const carouselCounter = document.getElementById('carousel-counter');
  const carouselDots = document.getElementById('carousel-dots');

  const scrapbookGallery = document.getElementById('scrapbook-gallery');
  const scrapbookAudioBtn = document.getElementById('scrapbook-audio-btn');
  const scrapbookAudioIcon = document.getElementById('scrapbook-audio-icon');
  const scrapbookAudioLabel = document.getElementById('scrapbook-audio-label');
  const scrapbookWall = document.getElementById('scrapbook-wall');
  const scrapbookWallStatus = document.getElementById('scrapbook-wall-status');
  const scrapbookGrid = document.getElementById('scrapbook-grid');
  const scrapbookViewer = document.getElementById('scrapbook-viewer');
  const scrapbookPhotoStage = document.getElementById('scrapbook-photo-stage');
  const scrapbookMainImg = document.getElementById('scrapbook-main-img');
  const scrapbookNoteCard = document.getElementById('scrapbook-note-card');
  const scrapbookNoteLabel = document.getElementById('scrapbook-note-label');
  const scrapbookNoteCounter = document.getElementById('scrapbook-note-counter');
  const scrapbookNoteText = document.getElementById('scrapbook-note-text');
  const scrapbookPrevBtn = document.getElementById('scrapbook-prev-btn');
  const scrapbookBackBtn = document.getElementById('scrapbook-back-btn');
  const scrapbookNextBtn = document.getElementById('scrapbook-next-btn');
  const scrapbookViewerControls = scrapbookBackBtn ? scrapbookBackBtn.parentElement : null;
  const goldenGiftSlot = document.getElementById('golden-gift-slot');
  const goldenGiftEmblem = document.getElementById('golden-gift-emblem');
  const goldenEmblemPenguin = document.getElementById('golden-emblem-penguin');
  const goldenEmblemTimer = document.getElementById('golden-emblem-timer');
  const giftUnwrapStage = document.getElementById('gift-unwrap-stage');
  const giftUnwrapCard = document.getElementById('gift-unwrap-card');
  const giftUnwrapScene = document.getElementById('gift-unwrap-scene');
  const giftUnwrapCaption = document.getElementById('gift-unwrap-caption');

  const DAY4_CLUES = [
    'Faltan {tiempo} para que se abra la puerta que más ilusión me hace que veas… 🐧',
    'Cada segundo que pasa nos acerca a algo que preparé con todo mi corazón para ti… ¿te imaginas qué será? ✨',
    'Mañana brilla distinto el calendario… y hay un detalle escondido esperando que lo descubras 💛',
    'Paciencia, mi pinguicolochita… mañana es nuestro día y no querrás perdértelo ni un segundo 🥺',
  ];

  let activePages = null;
  let activePageIdx = 0;
  let activePagePhotos = [];
  let activePhotoIdx = 0;
  let activeScrapItems = null;
  let activeScrapIdx = 0;
  let activeModalDay = null;
  let activeGoldenGift = null;
  let viewingGoldenGift = false;
  let goldenEmblemTimerId = null;
  let giftUnwrapTimerId = null;
  let giftUnwrapBellTimerId = null;
  let day4DoorTimerId = null;
  let day4BubbleTimerId = null;
  let day4ClueIdx = -1;

  const WHATSAPP_PHONE = '50256210536';
  const DAY3_COLLAGE_KISS_MSG =
    'Hola mi amor 🐧💋 Acabo de abrir tu detalle del Día 3 y te mando un pinguibesito bien apretado ✨';
  const DAY3_GOLDEN_KISS_MSG =
    'Mi amor 🐧💋✨ Acabo de descubrir el regalo dorado del Día 3 y ya me muero de ganas de que llegue nuestro 4 de diciembre juntos 💛';

  const fxLayer = document.getElementById('fx-layer');
  const slytherinHelper = document.getElementById('slytherin-helper');
  const slytherinBubble = document.getElementById('slytherin-bubble');

  const SLYTHERIN_PHRASES = [
    '¡Alohomora para mi amor! ✨',
    'Un poquito de magia Slytherin para ti 🪄💚',
    '¡Abierta la puerta de hoy, pinguicolochita! 🐧❤️',
    'Con magia y cariño para ti ✨',
  ];

  const bgMusic = document.getElementById('bg-music');
  const musicWidget = document.getElementById('music-widget');
  const musicLabel = document.getElementById('music-label');
  const musicToggle = document.getElementById('music-toggle');
  const musicIcon = document.getElementById('music-icon');

  // Estructura lista para agregar una canción distinta a cada puerta
  const cancionesPorDia = {
    1: { titulo: 'Honeybee', src: 'musica/honeybee.mp3' },
    2: { titulo: 'Lover', src: 'musica/Lover.mp3' },
    3: { titulo: 'Sweet Nothing', src: 'musica/Sweet_Nothing.mp3' },
  };

  // Canción secreta al abrir el 12.º Regalo Dorado del Día 3
  const GOLDEN_SONG = {
    titulo: 'Ojitos Lindos',
    src: 'musica/Ojitos_Lindos.mp3',
    startAt: 0,
  };

  const TARGET_VOLUME = 0.3;
  let currentSong = null;
  let fadeFrameId = null;
  let sfxCtx = null;
  let isCastingSpell = false;
  let helperHideTimer = null;

  let daysData = [];
  let openedDays = loadOpenedDays();
  let extraDaysUnlocked = loadExtraUnlocked();

  const ICE_LOCK_SVG = (ready = false) => `
    <svg class="door-lock-icon ${ready ? 'is-ready-lock' : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2.5" fill="rgba(225, 240, 255, 0.28)"></rect>
      <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
    </svg>
  `;

  // Corazón dorado/blanco translúcido grabado suavemente detrás del número 4
  const DAY4_HEART_ENGRAVE = `
    <svg class="frost-engrave frost-engrave-day4" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      <path d="M32 54C16 43 8 33 8 22a13 13 0 0 1 24-7 13 13 0 0 1 24 7c0 11-8 21-24 32z"/>
    </svg>
  `;

  // Estrella dorada grabada detrás del número 31 (Fin de Año)
  const DAY31_STAR_ENGRAVE = `
    <svg class="frost-engrave frost-engrave-day4" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      <path d="M32 6l7.5 16.5L57 25l-13 12 3.5 18L32 46l-15.5 9L20 37 7 25l17.5-2.5z"/>
    </svg>
  `;

  // Grabados sutiles en la escarcha alternando corazones, copos, pinitos y estrellas
  const FROST_ENGRAVES = [
    // Corazón
    `<svg class="frost-engrave" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><path d="M32 54C16 43 8 33 8 22a13 13 0 0 1 24-7 13 13 0 0 1 24 7c0 11-8 21-24 32z"/></svg>`,
    // Copo de nieve
    `<svg class="frost-engrave" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" aria-hidden="true"><path d="M32 8v48M11 20l42 24M53 20L11 44M26 14l6 6 6-6M26 50l6-6 6 6M14 27l7-2-2-7M43 46l2-7 7-2M50 27l-7-2 2-7M21 46l-2-7-7-2"/></svg>`,
    // Pinito
    `<svg class="frost-engrave" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><path d="M32 6L16 26h8L12 42h10L10 54h44L42 42h10L40 26h8z"/><rect x="28" y="54" width="8" height="6" rx="1"/></svg>`,
    // Estrella
    `<svg class="frost-engrave" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><path d="M32 6l7.5 16.5L57 25l-13 12 3.5 18L32 46l-15.5 9L20 37 7 25l17.5-2.5z"/></svg>`,
  ];

  /* =========================================================
     SONIDOS MÁGICOS SUAVES (CAMPANITA / CHISPA CON WEB AUDIO)
     ========================================================= */
  function getSfxContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sfxCtx) sfxCtx = new AudioCtx();
    if (sfxCtx.state === 'suspended') sfxCtx.resume();
    return sfxCtx;
  }

  function playTone(freq, delay, duration, peak = 0.08) {
    const ctx = getSfxContext();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  function playSparkleTap() {
    playTone(1046.5, 0, 0.16, 0.05);
    playTone(1318.5, 0.06, 0.2, 0.045);
  }

  function playMagicBell() {
    playTone(987.77, 0, 0.28, 0.075);
    playTone(1318.51, 0.07, 0.34, 0.08);
    playTone(1567.98, 0.14, 0.45, 0.07);
  }

  function playLockedTap() {
    playTone(440, 0, 0.12, 0.045);
    playTone(349.23, 0.08, 0.18, 0.045);
  }

  /* =========================================================
     PARTÍCULAS MÁGICAS Y LLUVIA DE PINGUIBESITOS
     ========================================================= */
  function spawnBurstParticles(originX, originY) {
    if (!fxLayer) return;
    const glyphs = ['❤️', '💖', '✨', '⭐', '❄️', '🐧'];
    const count = 14;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'burst-particle';
      el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = 48 + Math.random() * 68;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 14;
      const rot = `${Math.round((Math.random() - 0.5) * 90)}deg`;

      el.style.left = `${originX}px`;
      el.style.top = `${originY}px`;
      el.style.setProperty('--tx', `${tx.toFixed(1)}px`);
      el.style.setProperty('--ty', `${ty.toFixed(1)}px`);
      el.style.setProperty('--rot', rot);

      fxLayer.appendChild(el);
      setTimeout(() => el.remove(), 1000);
    }
  }

  function spawnKissShower() {
    if (!fxLayer) return;
    const glyphs = ['💋', '🐧', '❤️', '💖', '😘'];
    const total = 32;

    for (let i = 0; i < total; i++) {
      setTimeout(() => {
        const el = document.createElement('span');
        el.className = 'kiss-float';
        el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        el.style.left = `${4 + Math.random() * 92}vw`;
        el.style.fontSize = `${1.25 + Math.random() * 1.15}rem`;
        el.style.setProperty('--dur', `${2.6 + Math.random() * 1.8}s`);
        el.style.setProperty('--sway', `${(Math.random() - 0.5) * 90}px`);
        el.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 60)}deg`);
        fxLayer.appendChild(el);
        setTimeout(() => el.remove(), 4600);
      }, i * 55);
    }
  }

  function spawnSideEdgeKisses(cardEl) {
    if (!fxLayer || !cardEl) return;
    const rect = cardEl.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const glyphs = ['🐧', '💋', '❤️', '💋'];

    glyphs.forEach((glyph, i) => {
      setTimeout(() => {
        const el = document.createElement('span');
        el.className = 'edge-kiss-float';
        el.textContent = glyph;

        const isLeft = i % 2 === 0;
        const startX = isLeft
          ? Math.max(10, rect.left - 4)
          : Math.min(window.innerWidth - 10, rect.right + 4);
        const startY = rect.bottom - 26 - Math.random() * 24;

        // Salen suavemente hacia afuera para no tapar nunca foto ni texto
        const dir = isLeft ? -1 : 1;
        const sway1 = dir * (10 + Math.random() * 10);
        const sway2 = dir * (14 + Math.random() * 12);
        const riseY = -(70 + Math.random() * 40);

        el.style.left = `${startX.toFixed(1)}px`;
        el.style.top = `${startY.toFixed(1)}px`;
        el.style.setProperty('--sway1', `${sway1.toFixed(1)}px`);
        el.style.setProperty('--sway2', `${sway2.toFixed(1)}px`);
        el.style.setProperty('--riseY', `${riseY.toFixed(1)}px`);
        el.style.setProperty('--rot1', `${Math.round(dir * 8)}deg`);
        el.style.setProperty('--rot2', `${Math.round(-dir * 6)}deg`);

        fxLayer.appendChild(el);
        setTimeout(() => el.remove(), 1550);
      }, i * 120);
    });
  }

  function spawnMagicDust(startX, startY, targetX, targetY, isGoldDominant) {
    if (!fxLayer) return;
    const colors = isGoldDominant
      ? ['#ffd700', '#ffe97d', '#fff4b8', '#ffd700', '#ffffff', '#52e58c']
      : ['#2ecc71', '#52e58c', '#ffffff', '#ffd700', '#7ef7ad', '#ffffff'];

    const count = 24;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'magic-dust';
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = `${4 + Math.random() * 6}px`;
      const tx = targetX - startX + (Math.random() - 0.5) * 56;
      const ty = targetY - startY + (Math.random() - 0.5) * 56;
      const dur = `${0.48 + Math.random() * 0.42}s`;

      dot.style.left = `${startX}px`;
      dot.style.top = `${startY}px`;
      dot.style.setProperty('--sz', size);
      dot.style.setProperty('--clr', color);
      dot.style.setProperty('--tx', `${tx.toFixed(1)}px`);
      dot.style.setProperty('--ty', `${ty.toFixed(1)}px`);
      dot.style.setProperty('--dur', dur);

      fxLayer.appendChild(dot);
      setTimeout(() => dot.remove(), 950);
    }
  }

  function positionSlytherinHelper(slot) {
    if (!slytherinHelper) return { pointingLeft: false };
    const rect = slot.getBoundingClientRect();
    const helperW = 112;
    const helperH = 165;

    // Si hay espacio suficiente a la izquierda de la puerta, colócalo ahí apuntando a la derecha
    // Si está muy pegado al borde izquierdo (columna 1), colócalo a la derecha apuntando a la izquierda
    let pointingLeft = false;
    let leftPos = rect.left - helperW + 14;
    if (leftPos < 10) {
      pointingLeft = true;
      leftPos = rect.right - 14;
    }
    leftPos = Math.max(8, Math.min(window.innerWidth - helperW - 8, leftPos));

    let topPos = rect.bottom - helperH + 14;
    topPos = Math.max(12, Math.min(window.innerHeight - helperH - 12, topPos));

    slytherinHelper.classList.toggle('is-pointing-left', pointingLeft);
    slytherinHelper.style.left = `${Math.round(leftPos)}px`;
    slytherinHelper.style.top = `${Math.round(topPos)}px`;
    return { pointingLeft };
  }

  /* =========================================================
     MÚSICA DE FONDO CON FADE-IN SUAVE
     ========================================================= */
  function cancelFade() {
    if (fadeFrameId !== null) {
      cancelAnimationFrame(fadeFrameId);
      fadeFrameId = null;
    }
  }

  function fadeInAudio(durationMs = 1500) {
    if (!bgMusic) return;
    cancelFade();
    bgMusic.volume = 0;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      bgMusic.volume = Number((TARGET_VOLUME * progress).toFixed(3));
      if (progress < 1 && !bgMusic.paused) {
        fadeFrameId = requestAnimationFrame(step);
      } else {
        fadeFrameId = null;
      }
    }

    fadeFrameId = requestAnimationFrame(step);
  }

  function updateMusicUI(isPlaying) {
    if (musicWidget && musicLabel && musicIcon && currentSong) {
      musicWidget.classList.remove('hidden');
      musicWidget.classList.toggle('is-paused', !isPlaying);
      musicIcon.textContent = isPlaying ? '🔊' : '🔇';
      musicLabel.textContent = isPlaying ? `🎵 ${currentSong.titulo}` : `${currentSong.titulo} (pausa)`;
    }
    if (scrapbookAudioBtn && scrapbookAudioIcon && scrapbookAudioLabel && currentSong) {
      scrapbookAudioBtn.classList.toggle('is-paused', !isPlaying);
      scrapbookAudioIcon.textContent = isPlaying ? '♪' : '❚❚';
      scrapbookAudioLabel.textContent = isPlaying ? currentSong.titulo : `${currentSong.titulo} (pausa)`;
    }
  }

  function toggleBackgroundMusic() {
    if (!currentSong || !bgMusic) return;
    if (bgMusic.paused || bgMusic.muted) {
      bgMusic.muted = false;
      const playPromise = bgMusic.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => {
          fadeInAudio(800);
          updateMusicUI(true);
        });
      } else {
        fadeInAudio(800);
        updateMusicUI(true);
      }
    } else {
      cancelFade();
      bgMusic.pause();
      updateMusicUI(false);
    }
  }

  function getSongForDay(dayNumber) {
    if (dayNumber === 3 && loadDay3GoldenOpened()) {
      return GOLDEN_SONG;
    }
    return cancionesPorDia[dayNumber] || null;
  }

  function primeAudioForDay(dayNumber) {
    const song = getSongForDay(dayNumber);
    if (!song || !bgMusic) return;
    if (currentSong && !bgMusic.paused) return;

    if (!bgMusic.getAttribute('src')) {
      bgMusic.src = song.src;
      bgMusic.loop = true;
      bgMusic.muted = true;
      const p = bgMusic.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          bgMusic.pause();
          bgMusic.currentTime = 0;
          bgMusic.muted = false;
        }).catch(() => {});
      }
    }
  }

  function playSongForDay(dayNumber) {
    const song = getSongForDay(dayNumber);
    if (!song || !bgMusic) return;

    const isSameSong = currentSong && currentSong.src === song.src;
    currentSong = song;
    bgMusic.loop = true;

    if (isSameSong && !bgMusic.paused) {
      updateMusicUI(true);
      return;
    }

    if (!isSameSong) {
      bgMusic.src = song.src;
    }

    bgMusic.muted = false;
    bgMusic.volume = 0;

    const seekStart = () => {
      if (song.startAt && song.startAt > 0) {
        try {
          bgMusic.currentTime = song.startAt;
        } catch {
          // Ignorar si aún no permite seek
        }
      }
    };

    if (!isSameSong && song.startAt && song.startAt > 0) {
      bgMusic.addEventListener('loadedmetadata', seekStart, { once: true });
    }

    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (!isSameSong) seekStart();
          fadeInAudio(1600);
          updateMusicUI(true);
        })
        .catch(() => {
          updateMusicUI(false);
        });
    } else {
      if (!isSameSong) seekStart();
      fadeInAudio(1600);
      updateMusicUI(true);
    }
  }

  function activateGoldenGiftAudio() {
    if (!bgMusic) return;
    const alreadyPlayingGolden =
      currentSong && currentSong.src === GOLDEN_SONG.src && !bgMusic.paused && !bgMusic.muted;
    if (alreadyPlayingGolden) {
      updateMusicUI(true);
      return;
    }

    // Detiene por completo Sweet Nothing y reinicia su posición antes del relevo
    cancelFade();
    bgMusic.pause();
    try {
      bgMusic.currentTime = 0;
    } catch {
      // Ignorar si aún no hay metadata
    }

    currentSong = GOLDEN_SONG;
    bgMusic.loop = true;
    bgMusic.src = GOLDEN_SONG.src;
    bgMusic.muted = false;
    bgMusic.volume = 0;

    const seekStart = () => {
      if (GOLDEN_SONG.startAt > 0) {
        try {
          bgMusic.currentTime = GOLDEN_SONG.startAt;
        } catch {
          // Ignorar si aún no permite seek
        }
      }
    };

    if (GOLDEN_SONG.startAt > 0) {
      bgMusic.addEventListener('loadedmetadata', seekStart, { once: true });
    }

    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          seekStart();
          fadeInAudio(1000);
          updateMusicUI(true);
        })
        .catch(() => {
          updateMusicUI(false);
        });
    } else {
      seekStart();
      fadeInAudio(1000);
      updateMusicUI(true);
    }
  }

  /* =========================================================
     ESTADO DEL CALENDARIO Y FECHAS
     ========================================================= */
  function loadOpenedDays() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveOpenedDays() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(openedDays));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function loadExtraUnlocked() {
    try {
      return localStorage.getItem(STORAGE_EXTRA_KEY) === '1';
    } catch {
      return false;
    }
  }

  function saveExtraUnlocked() {
    try {
      localStorage.setItem(STORAGE_EXTRA_KEY, '1');
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function getCurrentDecemberDay() {
    const now = new Date();
    const month = now.getMonth();
    const date = now.getDate();
    if (month === 11) return date;
    if (month < 11) return 0;
    return 31;
  }

  function updateHeaderStats() {
    const now = new Date();
    const decDay = getCurrentDecemberDay();

    if (decDay === 25) {
      countdownText.textContent = '¡Hoy es Navidad! 🎄';
    } else if (decDay >= 26 && decDay <= 30) {
      const toNewYear = 31 - decDay;
      countdownText.textContent = toNewYear === 1
        ? 'Falta 1 día para Fin de Año'
        : `Faltan ${toNewYear} días para Fin de Año`;
    } else if (decDay >= 31) {
      countdownText.textContent = '¡Feliz Fin de Año! ✨🥂';
    } else {
      const christmas = new Date(now.getFullYear(), 11, 25);
      if (now > christmas) {
        christmas.setFullYear(now.getFullYear() + 1);
      }
      const diffMs = christmas.setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0);
      const diffDays = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));

      if (diffDays === 1) {
        countdownText.textContent = 'Falta 1 día';
      } else {
        countdownText.textContent = `Faltan ${diffDays} días`;
      }
    }

    const totalDays = extraDaysUnlocked ? 31 : 24;
    const openedCount = openedDays.filter((d) => d <= totalDays).length;
    progressText.textContent = `${openedCount} / ${totalDays} abiertas`;
  }

  function isDayUnlocked(dayNumber) {
    if (isTestMode) return true;
    return dayNumber <= getCurrentDecemberDay();
  }

  function isToday(dayNumber) {
    return getCurrentDecemberDay() === dayNumber;
  }

  function getDay4Remaining() {
    const now = new Date();
    const target = new Date(now.getFullYear(), 11, 4, 0, 0, 0, 0);
    const diffMs = target.getTime() - now.getTime();
    if (diffMs <= 0) {
      return {
        arrived: true,
        doorText: '¡Llegó el día! ✨',
        clock: '¡Llegó el día! Ya puedes abrir la puerta dorada ✨',
        inline: '',
      };
    }
    const totalSec = Math.floor(diffMs / 1000);
    const hours = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const hh = String(hours).padStart(2, '0');
    const mm = String(mins).padStart(2, '0');
    const ss = String(secs).padStart(2, '0');
    return {
      arrived: false,
      doorText: `${hh}:${mm}:${ss}`,
      clock: `${hh}:${mm}:${ss}`,
      inline: `${hh}:${mm}:${ss}`,
    };
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex || '').replace('#', '');
    if (clean.length !== 6) return `rgba(164, 138, 106, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  /* =========================================================
     AVISO Y PISTAS CON EL PINGÜINO DE SLYTHERIN PARA PUERTAS BLOQUEADAS
     ========================================================= */
  function clearDay4BubbleTimer() {
    if (day4BubbleTimerId) {
      clearInterval(day4BubbleTimerId);
      day4BubbleTimerId = null;
    }
  }

  function hideHelperSmooth() {
    clearDay4BubbleTimer();
    if (!slytherinHelper) return;
    slytherinHelper.classList.add('is-leaving');
    setTimeout(() => {
      if (slytherinHelper.classList.contains('is-leaving')) {
        slytherinHelper.classList.add('hidden');
        slytherinHelper.classList.remove('is-casting', 'is-leaving', 'is-locked-msg', 'is-day4-clue');
      }
    }, 280);
  }

  function formatDay4ClueText(clueTemplate) {
    const rem = getDay4Remaining();
    if (rem.arrived) {
      return '¡Llegó el día! Ya puedes abrir la puerta dorada ✨';
    }
    if (clueTemplate.includes('{tiempo}')) {
      return clueTemplate.replace('{tiempo}', rem.inline);
    }
    return clueTemplate;
  }

  function showLockedAlert(item, slot) {
    slot.classList.remove('is-shaking');
    void slot.offsetWidth;
    slot.classList.add('is-shaking');
    playLockedTap();
    clearDay4BubbleTimer();

    const todayDec = getCurrentDecemberDay();
    let messageText = '';
    const isDay4Clue = item.dia === 4;

    if (isDay4Clue) {
      day4ClueIdx = (day4ClueIdx + 1) % DAY4_CLUES.length;
      const clueTemplate = DAY4_CLUES[day4ClueIdx];
      messageText = formatDay4ClueText(clueTemplate);

      if (clueTemplate.includes('{tiempo}')) {
        day4BubbleTimerId = setInterval(() => {
          if (!slytherinBubble || !slytherinHelper || slytherinHelper.classList.contains('hidden')) {
            clearDay4BubbleTimer();
            return;
          }
          slytherinBubble.textContent = formatDay4ClueText(clueTemplate);
        }, 1000);
      }
    } else if (item.dia === 24) {
      messageText =
        '¡Aún falta para Nochebuena! Esta puerta abre el 24 de diciembre 🎄🐧';
    } else if (item.dia === 25) {
      messageText =
        '¡Todavía no llega Navidad! Se descongela el 25 de diciembre 🎁❄️';
    } else if (item.dia === 31) {
      messageText =
        '¡Paciencia! Esta puerta de Fin de Año abre el 31 de diciembre 🥂✨';
    } else if (todayDec < 1) {
      messageText =
        `¡Todavía no empieza diciembre! Esta puerta abre el ${item.dia} de diciembre ❄️🐧`;
    } else {
      const lockedMessages = [
        `¡Todavía no, pinguicolochita! Hoy es ${todayDec} y esta abre el ${item.dia} de diciembre ❄️🐧`,
        `¡Sin hacer trampa! Esta puerta se descongela hasta el ${item.dia} de diciembre 🤫❤️`,
        `Me encanta tu emoción, pero aún falta para el ${item.dia} de diciembre 💛🐧`,
      ];
      messageText = lockedMessages[Math.floor(Math.random() * lockedMessages.length)];
    }

    if (helperHideTimer) {
      clearTimeout(helperHideTimer);
      helperHideTimer = null;
    }

    if (slytherinBubble) {
      slytherinBubble.textContent = messageText;
    }

    positionSlytherinHelper(slot);

    if (slytherinHelper) {
      slytherinHelper.classList.remove('hidden', 'is-leaving', 'is-casting', 'is-locked-msg', 'is-day4-clue');
      void slytherinHelper.offsetWidth;
      slytherinHelper.classList.add('is-locked-msg');
      if (isDay4Clue) slytherinHelper.classList.add('is-day4-clue');
    }

    helperHideTimer = setTimeout(() => {
      hideHelperSmooth();
      helperHideTimer = null;
    }, isDay4Clue ? 4400 : 2800);
  }

  /* =========================================================
     ANIMACIÓN MÁGICA DE SLYTHERIN + APERTURA DE PUERTAS
     ========================================================= */
  function finishDoorOpen(item, slot) {
    playMagicBell();

    const rect = slot.getBoundingClientRect();
    spawnBurstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);

    const wasAlreadyOpened = openedDays.includes(item.dia);
    if (!wasAlreadyOpened) {
      openedDays.push(item.dia);
      saveOpenedDays();
      slot.classList.add('is-opened');
      slot.classList.remove('is-current');
      updateHeaderStats();
    }

    playSongForDay(item.dia);

    if (slytherinHelper) {
      slytherinHelper.classList.add('is-leaving');
      setTimeout(() => {
        slytherinHelper.classList.add('hidden');
        slytherinHelper.classList.remove('is-casting', 'is-leaving', 'is-day4-clue');
      }, 280);
    }

    setTimeout(() => {
      isCastingSpell = false;
      openDayModal(item);
    }, wasAlreadyOpened ? 120 : 480);
  }

  function triggerSlytherinUnlock(item, slot) {
    if (isCastingSpell) return;
    isCastingSpell = true;
    clearDay4BubbleTimer();

    if (helperHideTimer) {
      clearTimeout(helperHideTimer);
      helperHideTimer = null;
    }

    primeAudioForDay(item.dia);
    playSparkleTap();

    if (slytherinBubble) {
      const phrase = SLYTHERIN_PHRASES[Math.floor(Math.random() * SLYTHERIN_PHRASES.length)];
      slytherinBubble.textContent = phrase;
    }

    const { pointingLeft } = positionSlytherinHelper(slot);

    if (slytherinHelper) {
      slytherinHelper.classList.remove('hidden', 'is-leaving', 'is-casting', 'is-locked-msg', 'is-day4-clue');
      void slytherinHelper.offsetWidth;
      slytherinHelper.classList.add('is-casting');
    }

    // Al agitar la varita (~280ms): abre el candado y lanza polvos mágicos hacia la puerta
    setTimeout(() => {
      const lockEl = slot.querySelector('.door-lock-icon');
      if (lockEl) {
        lockEl.classList.add('is-unlocking');
      }

      const slotRect = slot.getBoundingClientRect();
      const lockX = lockEl
        ? lockEl.getBoundingClientRect().left + 8
        : slotRect.right - slotRect.width * 0.14;
      const lockY = lockEl
        ? lockEl.getBoundingClientRect().top + 8
        : slotRect.top + slotRect.height * 0.52;

      const helperRect = slytherinHelper ? slytherinHelper.getBoundingClientRect() : slotRect;
      const wandTipX = pointingLeft ? helperRect.left + 8 : helperRect.right - 6;
      const wandTipY = helperRect.bottom - 68;

      spawnMagicDust(wandTipX, wandTipY, lockX, lockY, item.dia === 4);
    }, 280);

    // Tras ~850 ms: abre la puerta, reproduce música y muestra el modal
    setTimeout(() => {
      finishDoorOpen(item, slot);
    }, 850);
  }

  function attachDoorInteractions(slot, item) {
    slot.addEventListener('contextmenu', (e) => e.preventDefault());

    function onActivate() {
      if (isCastingSpell) return;

      if (!isDayUnlocked(item.dia)) {
        showLockedAlert(item, slot);
        return;
      }

      // Si ya fue abierta antes, muestra el modal directo y asegura la música
      if (openedDays.includes(item.dia)) {
        playMagicBell();
        playSongForDay(item.dia);
        openDayModal(item);
        return;
      }

      triggerSlytherinUnlock(item, slot);
    }

    slot.addEventListener('click', onActivate);
    slot.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      onActivate();
    });
  }

  function renderCalendar() {
    calendarGrid.innerHTML = '';
    if (extraCalendarGrid) extraCalendarGrid.innerHTML = '';

    daysData.forEach((item, idx) => {
      const unlocked = isDayUnlocked(item.dia);
      const opened = openedDays.includes(item.dia);
      const current = isToday(item.dia) && !opened;

      const slot = document.createElement('div');
      slot.className = 'ice-slot';
      slot.setAttribute('role', 'listitem');
      slot.setAttribute('tabindex', '0');
      slot.setAttribute('aria-label', `Día ${item.dia} de diciembre`);

      if ([4, 10, 15, 20, 24, 25, 31].includes(item.dia)) slot.classList.add('is-crimson');
      if (item.dia === 4) slot.classList.add('is-day4');
      if (item.dia === 24) slot.classList.add('is-day24');
      if (item.dia === 31) slot.classList.add('is-day31');
      if (opened) slot.classList.add('is-opened');
      if (current) slot.classList.add('is-current');
      if (!unlocked) slot.classList.add('is-locked');

      const hasImage = item.imagen && item.imagen.trim() !== '';
      const interiorHTML = hasImage
        ? `<img class="ice-interior-img" src="${item.imagen}" alt="Día ${item.dia}" />`
        : `<span class="ice-interior-empty">✨</span>`;

      const specialLabel = item.etiqueta
        ? `<span class="door-special-text">${item.etiqueta}</span>`
        : '';

      const day4CountdownEl =
        item.dia === 4 && !opened && !unlocked
          ? `<span id="day4-door-timer" class="day4-door-timer">${getDay4Remaining().doorText}</span>`
          : '';

      const frostEngrave = item.dia === 4
        ? DAY4_HEART_ENGRAVE
        : item.dia === 31
        ? DAY31_STAR_ENGRAVE
        : FROST_ENGRAVES[idx % FROST_ENGRAVES.length];

      slot.innerHTML = `
        <div class="ice-interior">
          ${interiorHTML}
        </div>
        <div class="ice-door">
          ${frostEngrave}
          <span class="door-number">${item.dia}</span>
          ${specialLabel}
          ${day4CountdownEl}
          ${!opened ? ICE_LOCK_SVG(unlocked) : ''}
        </div>
      `;

      attachDoorInteractions(slot, item);
      if (item.dia <= 24 || !extraCalendarGrid) {
        calendarGrid.appendChild(slot);
      } else {
        extraCalendarGrid.appendChild(slot);
      }
    });

    if (day4DoorTimerId) {
      clearInterval(day4DoorTimerId);
      day4DoorTimerId = null;
    }

    const day4DoorTimerEl = document.getElementById('day4-door-timer');
    if (day4DoorTimerEl) {
      const syncDoor4Timer = () => {
        const rem = getDay4Remaining();
        if (rem.arrived) {
          day4DoorTimerEl.textContent = rem.doorText;
          day4DoorTimerEl.classList.add('is-arrived');
          clearInterval(day4DoorTimerId);
          day4DoorTimerId = null;
          if (!isTestMode && isDayUnlocked(4)) {
            renderCalendar();
          }
        } else {
          day4DoorTimerEl.textContent = rem.doorText;
        }
      };
      syncDoor4Timer();
      day4DoorTimerId = setInterval(syncDoor4Timer, 1000);
    }

    if (extraDaysSection) {
      extraDaysSection.classList.toggle('hidden', !extraDaysUnlocked);
    }

    updateHeaderStats();
  }

  /* =========================================================
     MODAL DE CARTA, CARRUSEL DE PÁGINAS Y BOTÓN PINGUIBESITO
     ========================================================= */
  function getPagePhotos(page) {
    if (!page) return [];
    if (Array.isArray(page.imagenes) && page.imagenes.length > 0) {
      return page.imagenes
        .filter(Boolean)
        .map((entry) =>
          typeof entry === 'string'
            ? { src: entry, pie: '', contain: false }
            : { src: entry.src || '', pie: entry.pie || '', contain: Boolean(entry.contain) }
        );
    }
    if (page.imagen) {
      return [{ src: page.imagen, pie: '', contain: false }];
    }
    return [];
  }

  function renderCarouselPhoto(photoIndex, withFade = true) {
    if (!activePagePhotos.length) {
      if (carouselImg) {
        carouselImg.src = '';
        carouselImg.classList.remove('is-portrait', 'is-photo-fading');
      }
      if (prevPhotoBtn) prevPhotoBtn.classList.add('hidden');
      if (nextPhotoBtn) nextPhotoBtn.classList.add('hidden');
      if (photoStripControls) photoStripControls.classList.add('hidden');
      return;
    }

    activePhotoIdx = Math.max(0, Math.min(activePagePhotos.length - 1, photoIndex));
    const currentPhoto = activePagePhotos[activePhotoIdx];
    const photoSrc = currentPhoto.src || '';
    const forceContain =
      Boolean(currentPhoto.contain) || /regalo|oreo/i.test(photoSrc);

    if (carouselImg) {
      const updateOrientationClass = () => {
        const isPortrait = carouselImg.naturalHeight > carouselImg.naturalWidth;
        carouselImg.classList.toggle('is-portrait', forceContain || isPortrait);
      };

      carouselImg.classList.remove('is-portrait', 'is-photo-fading');
      carouselImg.onload = updateOrientationClass;
      carouselImg.src = photoSrc;
      carouselImg.alt = `Página ${activePageIdx + 1}, foto ${activePhotoIdx + 1} de ${activePagePhotos.length}`;

      if (withFade) {
        void carouselImg.offsetWidth;
        carouselImg.classList.add('is-photo-fading');
      }

      if (carouselImg.complete && carouselImg.naturalWidth > 0) {
        updateOrientationClass();
      }
    }

    const hasMultiple = activePagePhotos.length > 1;
    if (prevPhotoBtn) {
      prevPhotoBtn.classList.toggle('hidden', !hasMultiple);
      prevPhotoBtn.disabled = activePhotoIdx === 0;
    }
    if (nextPhotoBtn) {
      nextPhotoBtn.classList.toggle('hidden', !hasMultiple);
      nextPhotoBtn.disabled = activePhotoIdx === activePagePhotos.length - 1;
    }
    if (photoStripControls) {
      photoStripControls.classList.toggle('hidden', !hasMultiple);
    }
    if (photoCounter && hasMultiple) {
      photoCounter.textContent = `Foto ${activePhotoIdx + 1} / ${activePagePhotos.length}`;
    }
    if (photoDots) {
      photoDots.innerHTML = '';
      if (hasMultiple) {
        activePagePhotos.forEach((_, idx) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = `photo-dot${idx === activePhotoIdx ? ' is-active' : ''}`;
          dot.setAttribute('aria-label', `Ver foto ${idx + 1}`);
          dot.addEventListener('click', () => renderCarouselPhoto(idx, true));
          photoDots.appendChild(dot);
        });
      }
    }
  }

  function renderCarouselPage(index, withFade = true) {
    if (!activePages || !activePages.length) return;
    activePageIdx = Math.max(0, Math.min(activePages.length - 1, index));
    const page = activePages[activePageIdx];

    if (carouselPage) {
      carouselPage.classList.remove('is-fading');
      if (withFade) {
        void carouselPage.offsetWidth;
        carouselPage.classList.add('is-fading');
      }
    }

    activePagePhotos = getPagePhotos(page);
    renderCarouselPhoto(0, false);

    if (carouselText) {
      carouselText.textContent = page.texto || '';
    }

    if (carouselSignature) {
      carouselSignature.classList.remove('is-glowing');
      if (page.firma) {
        carouselSignature.textContent = page.firma;
        carouselSignature.classList.remove('hidden');
        void carouselSignature.offsetWidth;
        carouselSignature.classList.add('is-glowing');
      } else {
        carouselSignature.textContent = '';
        carouselSignature.classList.add('hidden');
      }
    }

    if (carouselCounter) {
      carouselCounter.textContent = `${activePageIdx + 1} / ${activePages.length}`;
    }

    if (prevPageBtn) prevPageBtn.disabled = activePageIdx === 0;
    if (nextPageBtn) nextPageBtn.disabled = activePageIdx === activePages.length - 1;

    if (carouselDots) {
      carouselDots.innerHTML = '';
      activePages.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `carousel-dot${idx === activePageIdx ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', `Ir a página ${idx + 1}`);
        dot.addEventListener('click', () => renderCarouselPage(idx, true));
        carouselDots.appendChild(dot);
      });
    }
  }

  function loadDay3Seen() {
    try {
      const saved = localStorage.getItem(STORAGE_DAY3_SEEN_KEY);
      return Array.isArray(JSON.parse(saved)) ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveDay3Seen(seenList) {
    try {
      localStorage.setItem(STORAGE_DAY3_SEEN_KEY, JSON.stringify(seenList));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function loadDay3GoldenOpened() {
    try {
      return localStorage.getItem(STORAGE_DAY3_GOLD_KEY) === '1';
    } catch {
      return false;
    }
  }

  function saveDay3GoldenOpened() {
    try {
      localStorage.setItem(STORAGE_DAY3_GOLD_KEY, '1');
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function stopGoldenEmblemTimer() {
    if (goldenEmblemTimerId) {
      clearInterval(goldenEmblemTimerId);
      goldenEmblemTimerId = null;
    }
  }

  const GOLDEN_GIFT_PENGUIN_SVG = `
    <svg viewBox="0 0 44 42" fill="none" aria-hidden="true">
      <ellipse cx="22" cy="24" rx="15" ry="13.5" fill="#3a4554"/>
      <path d="M11.5 25.5c0-6 3.5-9.5 6.5-9.5 1.7 0 3 1.1 4 2.6 1-1.5 2.3-2.6 4-2.6 3 0 6.5 3.5 6.5 9.5 0 6.2-4.6 10-10.5 10s-10.5-3.8-10.5-10z" fill="#fffdf9"/>
      <circle cx="16.6" cy="22.6" r="1.65" fill="#2e2518"/>
      <circle cx="27.4" cy="22.6" r="1.65" fill="#2e2518"/>
      <circle cx="16" cy="21.9" r="0.55" fill="#ffffff"/>
      <circle cx="26.8" cy="21.9" r="0.55" fill="#ffffff"/>
      <ellipse cx="14" cy="25.8" rx="2.3" ry="1.35" fill="#f49fb1" fill-opacity="0.78"/>
      <ellipse cx="30" cy="25.8" rx="2.3" ry="1.35" fill="#f49fb1" fill-opacity="0.78"/>
      <path d="M19.2 25c0-.75 1.2-1.3 2.8-1.3s2.8.55 2.8 1.3c0 .85-1.5 2.2-2.8 2.2s-2.8-1.35-2.8-2.2z" fill="#f29b3f"/>
      <path d="M16 11.2l3-4.2 3 3 3-3 3 4.2z" fill="#f3d285" stroke="#d4a24c" stroke-width="1.2" stroke-linejoin="round"/>
      <rect x="11" y="31.5" width="22" height="4.4" rx="2.2" fill="#d4a24c"/>
      <rect x="16" y="31.5" width="4" height="4.4" fill="#f3d285"/>
      <rect x="24" y="31.5" width="4" height="4.4" fill="#f3d285"/>
      <circle cx="22" cy="33.7" r="1.5" fill="#fffdf9"/>
    </svg>
  `;

  const SLYTHERIN_GIFT_PENGUIN_SVG = `
    <svg viewBox="0 0 44 40" fill="none" aria-hidden="true">
      <ellipse cx="22" cy="22" rx="15" ry="13.5" fill="#3a4554"/>
      <path d="M11.5 23.5c0-6 3.5-9.5 6.5-9.5 1.7 0 3 1.1 4 2.6 1-1.5 2.3-2.6 4-2.6 3 0 6.5 3.5 6.5 9.5 0 6.2-4.6 10-10.5 10s-10.5-3.8-10.5-10z" fill="#fffdf8"/>
      <circle cx="16.6" cy="20.6" r="1.65" fill="#2b2e34"/>
      <circle cx="27.4" cy="20.6" r="1.65" fill="#2b2e34"/>
      <circle cx="16" cy="19.9" r="0.55" fill="#ffffff"/>
      <circle cx="26.8" cy="19.9" r="0.55" fill="#ffffff"/>
      <ellipse cx="14" cy="23.8" rx="2.3" ry="1.35" fill="#f49fb1" fill-opacity="0.78"/>
      <ellipse cx="30" cy="23.8" rx="2.3" ry="1.35" fill="#f49fb1" fill-opacity="0.78"/>
      <path d="M19.2 23c0-.75 1.2-1.3 2.8-1.3s2.8.55 2.8 1.3c0 .85-1.5 2.2-2.8 2.2s-2.8-1.35-2.8-2.2z" fill="#f29b3f"/>
      <path d="M12.5 13c1.6-5.2 5.4-7.5 9.5-7.5s7.9 2.3 9.5 7.5z" fill="#2b6650"/>
      <rect x="11.5" y="11.5" width="21" height="3.1" rx="1.55" fill="#eef6f2" stroke="#2b6650" stroke-width="0.75"/>
      <circle cx="22" cy="4.4" r="2.3" fill="#eef6f2" stroke="#2b6650" stroke-width="0.75"/>
      <rect x="11" y="29.5" width="22" height="4.4" rx="2.2" fill="#2b6650"/>
      <rect x="15.5" y="29.5" width="3.8" height="4.4" fill="#eef6f2"/>
      <rect x="24.7" y="29.5" width="3.8" height="4.4" fill="#eef6f2"/>
      <circle cx="22" cy="31.7" r="1.3" fill="#eef6f2"/>
    </svg>
  `;

  const BARCA_GIFT_PENGUIN_SVG = `
    <svg viewBox="0 0 44 40" fill="none" aria-hidden="true">
      <ellipse cx="22" cy="22" rx="15" ry="13.5" fill="#3a4554"/>
      <path d="M11.5 23.5c0-6 3.5-9.5 6.5-9.5 1.7 0 3 1.1 4 2.6 1-1.5 2.3-2.6 4-2.6 3 0 6.5 3.5 6.5 9.5 0 6.2-4.6 10-10.5 10s-10.5-3.8-10.5-10z" fill="#fffdf8"/>
      <circle cx="16.6" cy="20.6" r="1.65" fill="#2b2e34"/>
      <circle cx="27.4" cy="20.6" r="1.65" fill="#2b2e34"/>
      <circle cx="16" cy="19.9" r="0.55" fill="#ffffff"/>
      <circle cx="26.8" cy="19.9" r="0.55" fill="#ffffff"/>
      <ellipse cx="14" cy="23.8" rx="2.3" ry="1.35" fill="#f49fb1" fill-opacity="0.78"/>
      <ellipse cx="30" cy="23.8" rx="2.3" ry="1.35" fill="#f49fb1" fill-opacity="0.78"/>
      <path d="M19.2 23c0-.75 1.2-1.3 2.8-1.3s2.8.55 2.8 1.3c0 .85-1.5 2.2-2.8 2.2s-2.8-1.35-2.8-2.2z" fill="#f29b3f"/>
      <path d="M12.5 13c1.6-5.2 5.4-7.5 9.5-7.5s7.9 2.3 9.5 7.5z" fill="#26466d"/>
      <rect x="11.5" y="11.5" width="21" height="3.2" rx="1.6" fill="#9e2a3b"/>
      <circle cx="22" cy="4.4" r="2.3" fill="#c8963e"/>
      <rect x="11" y="29.5" width="22" height="4.2" rx="2.1" fill="#26466d"/>
      <rect x="15.5" y="29.5" width="4" height="4.2" fill="#9e2a3b"/>
      <rect x="24.5" y="29.5" width="4" height="4.2" fill="#9e2a3b"/>
      <circle cx="22" cy="31.6" r="1.4" fill="#c8963e"/>
    </svg>
  `;

  function getGiftTheme(entry, idx) {
    if (entry && (entry.tematica === 'slytherin' || entry.tematica === 'barcelona')) {
      return entry.tematica;
    }
    return idx % 2 === 1 ? 'barcelona' : 'slytherin';
  }

  const UNWRAP_THEMES = {
    slytherin: {
      primary: '#2b6650',
      secondary: '#eef6f2',
      crestOrTrim: '#eef6f2',
      outline: '#2b6650',
      boxBodyFill: '#eef6f2',
      boxLidFill: '#e3efe8',
      boxRibbon: '#2b6650',
      glowStop: '#b9decb',
      scarfStripe: '#eef6f2',
      hatSvg: `
        <path d="M44 53.5c3.2-10.5 10.8-15.2 20-15.2s16.8 4.7 20 15.2z" fill="#2b6650"/>
        <rect x="42" y="50.5" width="44" height="6.8" rx="3.4" fill="#eef6f2" stroke="#2b6650" stroke-width="1.2"/>
        <circle cx="64" cy="36.2" r="4.8" fill="#eef6f2" stroke="#2b6650" stroke-width="1.2"/>
      `,
    },
    barcelona: {
      primary: '#26466d',
      secondary: '#9e2a3b',
      crestOrTrim: '#c8963e',
      outline: '#26466d',
      boxBodyFill: '#f2f5f9',
      boxLidFill: '#e7edf5',
      boxRibbon: '#9e2a3b',
      glowStop: '#f0cf8b',
      scarfStripe: '#9e2a3b',
      hatSvg: `
        <path d="M44 53.5c3.2-10.5 10.8-15.2 20-15.2s16.8 4.7 20 15.2z" fill="#26466d"/>
        <rect x="42" y="50.5" width="44" height="6.8" rx="3.4" fill="#9e2a3b" stroke="#26466d" stroke-width="1.2"/>
        <circle cx="64" cy="36.2" r="4.8" fill="#c8963e" stroke="#26466d" stroke-width="1.2"/>
      `,
    },
    golden: {
      primary: '#d4a24c',
      secondary: '#f3d285',
      crestOrTrim: '#f3d285',
      outline: '#a4701a',
      boxBodyFill: '#fbf5e6',
      boxLidFill: '#f7e9c7',
      boxRibbon: '#d4a24c',
      glowStop: '#f3d285',
      scarfStripe: '#f3d285',
      hatSvg: `
        <path d="M47 52.5l6.5-13.5 10.5 9 10.5-9 6.5 13.5z" fill="#f3d285" stroke="#d4a24c" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="53.5" cy="38.2" r="2.2" fill="#d4a24c"/>
        <circle cx="64" cy="46.5" r="2.3" fill="#fffdf9" stroke="#d4a24c" stroke-width="1.1"/>
        <circle cx="74.5" cy="38.2" r="2.2" fill="#d4a24c"/>
      `,
    },
  };

  function buildGiftUnwrapSVG(theme) {
    const cfg = UNWRAP_THEMES[theme] || UNWRAP_THEMES.slytherin;
    const {
      primary,
      secondary,
      crestOrTrim,
      outline,
      boxBodyFill,
      boxLidFill,
      boxRibbon,
      glowStop,
      scarfStripe,
      hatSvg,
    } = cfg;

    return `
      <svg viewBox="0 0 196 132" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="unwrap-glow-${theme}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${glowStop}" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="${glowStop}" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- Sombra suave en el suelo -->
        <ellipse cx="64" cy="118" rx="34" ry="6.5" fill="rgba(45, 42, 46, 0.11)"/>
        <ellipse cx="136" cy="118" rx="36" ry="6.5" fill="rgba(45, 42, 46, 0.12)"/>

        <!-- Resplandor al abrir la caja -->
        <circle class="unwrap-box-glow" cx="136" cy="68" r="40" fill="url(#unwrap-glow-${theme})"/>

        <!-- Destellos temáticos saliendo de la caja -->
        <g class="unwrap-sparkles">
          <path class="unwrap-sparkle sp-1" d="M122 30l2.2 5.2 5.2 2.2-5.2 2.2-2.2 5.2-2.2-5.2-5.2-2.2 5.2-2.2z" fill="${crestOrTrim}" stroke="${outline}" stroke-width="0.9"/>
          <path class="unwrap-sparkle sp-2" d="M156 26l1.9 4.3 4.3 1.9-4.3 1.9-1.9 4.3-1.9-4.3-4.3-1.9 4.3-1.9z" fill="${primary}"/>
          <circle class="unwrap-sparkle sp-3" cx="139" cy="19" r="3" fill="${secondary}" stroke="${outline}" stroke-width="0.9"/>
        </g>

        <!-- Cajita de regalo (cuerpo + moño + tapa animada) -->
        <g class="unwrap-gift-box">
          <rect x="108" y="64" width="56" height="48" rx="8" fill="${boxBodyFill}" stroke="${outline}" stroke-width="2"/>
          <rect x="130" y="64" width="12" height="48" fill="${boxRibbon}"/>
          <rect x="108" y="83" width="56" height="10" fill="${primary}" fill-opacity="0.22"/>
          <circle cx="136" cy="88" r="4.2" fill="${crestOrTrim}" stroke="${outline}" stroke-width="1.1"/>

          <!-- Tapa que se levanta al abrir -->
          <g class="unwrap-box-lid">
            <rect x="104" y="51" width="64" height="15" rx="5.5" fill="${boxLidFill}" stroke="${outline}" stroke-width="2"/>
            <rect x="129.5" y="51" width="13" height="15" fill="${boxRibbon}"/>
            <path d="M136 51c-6-9-16-8-14-1.5 1.3 3.8 8.5 3 14 1.5z" fill="${boxRibbon}" stroke="${outline}" stroke-width="1"/>
            <path d="M136 51c6-9 16-8 14-1.5-1.3 3.8-8.5 3-14 1.5z" fill="${crestOrTrim}" stroke="${outline}" stroke-width="1"/>
            <circle cx="136" cy="50.5" r="3" fill="${primary}"/>
          </g>
        </g>

        <!-- Pingüinito temático realizando el gesto de abrir el regalo -->
        <g class="unwrap-penguin-actor">
          <!-- Patitas -->
          <ellipse cx="53" cy="112" rx="7.5" ry="4" fill="#f29b3f"/>
          <ellipse cx="75" cy="112" rx="7.5" ry="4" fill="#f29b3f"/>

          <!-- Cola de la bufanda flotando atrás -->
          <g class="unwrap-scarf-tail">
            <path d="M40 76c-10 3-14 10-12 17l8-2c-1-5 1-9 7-11z" fill="${primary}"/>
            <path d="M31 86l7-1.6" stroke="${scarfStripe}" stroke-width="2.6" stroke-linecap="round"/>
          </g>

          <!-- Cuerpo redondeado -->
          <ellipse cx="64" cy="76" rx="28" ry="31" fill="#3a4554"/>
          <path d="M44.5 79c0-11 6.5-17.5 12-17.5 3.2 0 5.5 2 7.5 4.6 2-2.6 4.3-4.6 7.5-4.6 5.5 0 12 6.5 12 17.5 0 12-8.6 19.5-19.5 19.5S44.5 91 44.5 79z" fill="#fffdf9"/>

          <!-- Carita feliz haciendo ilusión al abrir -->
          <path d="M51 69.5c1.6-2.4 4.6-2.4 6.2 0" stroke="#2b2e34" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M70.8 69.5c1.6-2.4 4.6-2.4 6.2 0" stroke="#2b2e34" stroke-width="2.2" stroke-linecap="round"/>
          <ellipse cx="48.5" cy="74.5" rx="4.2" ry="2.4" fill="#f49fb1" fill-opacity="0.82"/>
          <ellipse cx="79.5" cy="74.5" rx="4.2" ry="2.4" fill="#f49fb1" fill-opacity="0.82"/>
          <path d="M58.8 73.2c0-1.4 2.2-2.4 5.2-2.4s5.2 1 5.2 2.4c0 1.6-2.7 4.1-5.2 4.1s-5.2-2.5-5.2-4.1z" fill="#f29b3f"/>

          <!-- Gorrito / corona temática -->
          ${hatSvg}

          <!-- Aleta izquierda levantada celebrando -->
          <g class="unwrap-flipper-left">
            <path d="M38 72c-7.5 3.2-11.5 11.5-8 16.5 3.3 4.6 10.2 0.2 12.2-6.8z" fill="#3a4554"/>
          </g>

          <!-- Aleta derecha jalando el listón / levantando la tapa del regalo -->
          <g class="unwrap-flipper-right">
            <path d="M88 73c10-2.5 18-8.5 19-13.8 1-4.8-5.5-6.6-12.5-1.5-3.8 2.8-6.8 6.8-8.5 11.5z" fill="#3a4554"/>
            <circle cx="104" cy="59.5" r="2.6" fill="${crestOrTrim}" stroke="${outline}" stroke-width="0.9"/>
          </g>

          <!-- Bufanda a rayas al frente -->
          <rect x="43" y="83" width="42" height="8.5" rx="4.2" fill="${primary}"/>
          <rect x="50" y="83" width="6.5" height="8.5" fill="${scarfStripe}"/>
          <rect x="71.5" y="83" width="6.5" height="8.5" fill="${scarfStripe}"/>
          <circle cx="64" cy="87.2" r="2.6" fill="${crestOrTrim}"/>
        </g>
      </svg>
    `;
  }

  function clearGiftUnwrapAnimation() {
    if (giftUnwrapTimerId) {
      clearTimeout(giftUnwrapTimerId);
      giftUnwrapTimerId = null;
    }
    if (giftUnwrapBellTimerId) {
      clearTimeout(giftUnwrapBellTimerId);
      giftUnwrapBellTimerId = null;
    }
    if (giftUnwrapStage) {
      giftUnwrapStage.classList.add('hidden');
    }
    if (giftUnwrapCard) {
      giftUnwrapCard.classList.remove('is-theme-slytherin', 'is-theme-barcelona', 'is-theme-golden', 'is-playing');
    }
  }

  function playThemedGiftUnwrap(idx, theme, onComplete) {
    clearGiftUnwrapAnimation();
    if (!giftUnwrapStage || !giftUnwrapCard || !giftUnwrapScene) {
      onComplete();
      return;
    }

    const activeTheme = UNWRAP_THEMES[theme] ? theme : 'slytherin';
    giftUnwrapScene.innerHTML = buildGiftUnwrapSVG(activeTheme);
    if (giftUnwrapCaption) {
      giftUnwrapCaption.textContent =
        activeTheme === 'golden'
          ? 'Abriendo Regalo Dorado #12 ✨'
          : activeTheme === 'barcelona'
          ? `Abriendo regalo #${idx + 1} · FC Barcelona`
          : `Abriendo regalo #${idx + 1} · Slytherin`;
    }

    giftUnwrapTimerId = setTimeout(() => {
      if (scrapbookWall) scrapbookWall.classList.add('hidden');
      if (scrapbookViewer) scrapbookViewer.classList.add('hidden');
      giftUnwrapStage.classList.remove('hidden');
      giftUnwrapCard.classList.remove('is-theme-slytherin', 'is-theme-barcelona', 'is-theme-golden', 'is-playing');
      giftUnwrapCard.classList.add(`is-theme-${activeTheme}`);
      void giftUnwrapCard.offsetWidth;
      giftUnwrapCard.classList.add('is-playing');

      giftUnwrapBellTimerId = setTimeout(() => {
        playMagicBell();
      }, 220);

      giftUnwrapTimerId = setTimeout(() => {
        clearGiftUnwrapAnimation();
        onComplete();
      }, 780);
    }, 150);
  }

  function updateScrapbookWallStatus(seenList, total) {
    if (!scrapbookWallStatus) return;
    const count = seenList.length;
    scrapbookWallStatus.textContent =
      count >= total
        ? `¡Ya abriste los ${total} pingüi-regalos! ✨ Toca cualquiera para volver a verlo`
        : `Toca tu pingüi-regalo para abrirlo 🐧🎁 · ${count} / ${total} abiertos`;
  }

  function renderScrapbookWall() {
    if (!scrapbookGrid || !activeScrapItems) return;
    const seenList = loadDay3Seen();
    const total = activeScrapItems.length;
    let unwrapping = false;
    scrapbookGrid.innerHTML = '';

    activeScrapItems.forEach((entry, idx) => {
      const isSeen = seenList.includes(idx);
      const giftTheme = getGiftTheme(entry, idx);
      const isBarcaWrap = giftTheme === 'barcelona';
      const wrapClass = isBarcaWrap ? 'is-wrap-barca' : 'is-wrap-slytherin';
      const penguinSvg = isBarcaWrap ? BARCA_GIFT_PENGUIN_SVG : SLYTHERIN_GIFT_PENGUIN_SVG;
      const accent = entry.acento || '#8c324b';
      const bg = entry.bg || '#fffdf9';
      const textClr = entry.texto || '#4f3f31';

      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = `scrapbook-tile ${wrapClass}${isSeen ? ' is-seen' : ''}`;
      tile.setAttribute('role', 'listitem');
      tile.setAttribute(
        'aria-label',
        isSeen ? `Ver regalo ${idx + 1} de ${total} (abierto)` : `Abrir regalo ${idx + 1} de ${total}`
      );
      tile.style.setProperty('--tile-rot', entry.tilt || '0deg');
      tile.style.setProperty('--tile-pos', entry.foco || 'center 25%');
      tile.style.setProperty('--tile-accent', accent);
      tile.style.setProperty('--tile-bg', bg);
      tile.style.setProperty('--tile-text', textClr);
      tile.style.setProperty('--tile-border', hexToRgba(accent, 0.34));

      if (isSeen) {
        const img = document.createElement('img');
        img.src = entry.imagen || '';
        img.alt = `Regalo ${idx + 1} abierto`;
        img.loading = 'lazy';
        tile.appendChild(img);

        const badge = document.createElement('span');
        badge.className = 'scrapbook-tile-badge';
        badge.textContent = 'Abierto ✓';
        tile.appendChild(badge);

        tile.addEventListener('click', () => openScrapbookViewer(idx, true));
      } else {
        tile.innerHTML = `
          <div class="gift-box-wrap">
            <span class="gift-ribbon-h" aria-hidden="true"></span>
            <span class="gift-ribbon-v" aria-hidden="true"></span>
            <span class="gift-penguin">${penguinSvg}</span>
            <span class="gift-num">#${idx + 1}</span>
            <span class="gift-hint">Toca para abrir</span>
          </div>
        `;

        tile.addEventListener('click', () => {
          if (unwrapping) return;
          unwrapping = true;
          playSparkleTap();
          tile.classList.add('is-unwrapping');
          playThemedGiftUnwrap(idx, giftTheme, () => {
            openScrapbookViewer(idx, true);
          });
        });
      }

      scrapbookGrid.appendChild(tile);
    });

    updateScrapbookWallStatus(seenList, total);
    renderGoldenGiftSlot(seenList, total);
  }

  function renderGoldenGiftSlot(seenList, total) {
    if (!goldenGiftSlot) return;
    const unlocked = Boolean(activeGoldenGift) && seenList.length >= total;
    if (!unlocked) {
      goldenGiftSlot.classList.add('hidden');
      goldenGiftSlot.innerHTML = '';
      return;
    }

    const goldOpened = loadDay3GoldenOpened();
    const badgeLabel = activeGoldenGift.distintivo || 'Regalo Dorado · Rumbo al 4 de diciembre (3 meses)';

    goldenGiftSlot.innerHTML = '';
    const cardBtn = document.createElement('button');
    cardBtn.type = 'button';
    cardBtn.className = 'golden-gift-card';
    cardBtn.setAttribute('aria-label', 'Abrir Regalo Dorado secreto del Día 3');
    cardBtn.innerHTML = `
      <span class="golden-ribbon-h" aria-hidden="true"></span>
      <span class="golden-ribbon-v" aria-hidden="true"></span>
      <span class="golden-gift-badge">${badgeLabel}</span>
      <span class="golden-gift-penguin">${GOLDEN_GIFT_PENGUIN_SVG}</span>
      <span class="golden-gift-cta">${goldOpened ? 'Abierto ✓ · Volver a leer ✨' : '#12 · Toca tu Regalo Dorado ✨'}</span>
    `;

    let openingGold = false;
    cardBtn.addEventListener('click', () => {
      if (openingGold) return;
      openingGold = true;
      playSparkleTap();
      activateGoldenGiftAudio();
      cardBtn.classList.add('is-unwrapping');
      playThemedGiftUnwrap(11, 'golden', () => {
        openingGold = false;
        openGoldenGiftViewer(true);
      });
    });

    goldenGiftSlot.appendChild(cardBtn);
    goldenGiftSlot.classList.remove('hidden');
  }

  function showScrapbookWall() {
    clearGiftUnwrapAnimation();
    stopGoldenEmblemTimer();
    viewingGoldenGift = false;
    if (scrapbookViewer) scrapbookViewer.classList.add('hidden');
    if (scrapbookWall) scrapbookWall.classList.remove('hidden');
    renderScrapbookWall();
    const modalCardEl = dayModal ? dayModal.querySelector('.modal-card') : null;
    if (modalCardEl) modalCardEl.scrollTop = 0;
  }

  function areAllDay3GiftsOpened(seenList = loadDay3Seen()) {
    if (!activeScrapItems || !activeScrapItems.length) return false;
    const allRegularOpened = seenList.length >= activeScrapItems.length;
    const goldenDone = !activeGoldenGift || loadDay3GoldenOpened();
    return allRegularOpened && goldenDone;
  }

  function syncScrapbookNavVisibility(allOpened) {
    if (scrapbookPrevBtn) scrapbookPrevBtn.classList.toggle('hidden', !allOpened);
    if (scrapbookNextBtn) scrapbookNextBtn.classList.toggle('hidden', !allOpened);
    if (scrapbookViewerControls) {
      scrapbookViewerControls.classList.toggle('is-single-action', !allOpened);
    }
  }

  function openGoldenGiftViewer(withAnimation = true) {
    if (!activeGoldenGift) return;
    clearGiftUnwrapAnimation();
    viewingGoldenGift = true;
    saveDay3GoldenOpened();
    activateGoldenGiftAudio();
    stopGoldenEmblemTimer();

    if (scrapbookWall) scrapbookWall.classList.add('hidden');
    if (scrapbookViewer) scrapbookViewer.classList.remove('hidden');
    if (scrapbookPhotoStage) scrapbookPhotoStage.classList.add('hidden');
    if (goldenGiftEmblem) goldenGiftEmblem.classList.remove('hidden');
    if (goldenEmblemPenguin && !goldenEmblemPenguin.innerHTML) {
      goldenEmblemPenguin.innerHTML = GOLDEN_GIFT_PENGUIN_SVG;
    }

    const syncGoldenTimer = () => {
      if (!goldenEmblemTimer || !viewingGoldenGift) {
        stopGoldenEmblemTimer();
        return;
      }
      const rem = getDay4Remaining();
      goldenEmblemTimer.textContent = rem.arrived
        ? rem.clock
        : `Faltan ${rem.inline} para el 4 de diciembre ✨`;
    };
    syncGoldenTimer();
    goldenEmblemTimerId = setInterval(syncGoldenTimer, 1000);

    const accent = activeGoldenGift.acento || '#c8963e';
    const bg = activeGoldenGift.bg || '#fbf5e6';
    const textClr = activeGoldenGift.texto || '#2e2518';
    const borderSoft = hexToRgba(accent, 0.34);

    if (scrapbookNoteCard) {
      scrapbookNoteCard.style.setProperty('--note-bg', bg);
      scrapbookNoteCard.style.setProperty('--note-accent', accent);
      scrapbookNoteCard.style.setProperty('--note-text', textClr);
      scrapbookNoteCard.style.setProperty('--note-border', borderSoft);
      scrapbookNoteCard.classList.remove('is-updating');
      if (withAnimation) {
        void scrapbookNoteCard.offsetWidth;
        scrapbookNoteCard.classList.add('is-updating');
      }
    }

    if (scrapbookNoteLabel) {
      scrapbookNoteLabel.textContent = 'REGALO DORADO · 3 MESES';
      scrapbookNoteLabel.classList.add('is-single-line');
    }
    if (scrapbookNoteCounter) {
      scrapbookNoteCounter.textContent = '12 / 12';
    }
    if (scrapbookNoteText) {
      scrapbookNoteText.textContent = activeGoldenGift.nota || '';
    }

    const allOpened = areAllDay3GiftsOpened();
    syncScrapbookNavVisibility(allOpened);

    if (scrapbookPrevBtn) {
      scrapbookPrevBtn.disabled = false;
      scrapbookPrevBtn.textContent = '← Anterior';
      scrapbookPrevBtn.style.setProperty('--note-accent', accent);
      scrapbookPrevBtn.style.setProperty('--note-border', borderSoft);
    }
    if (scrapbookNextBtn) {
      scrapbookNextBtn.disabled = true;
      scrapbookNextBtn.textContent = 'Siguiente →';
      scrapbookNextBtn.style.setProperty('--note-accent', accent);
      scrapbookNextBtn.style.setProperty('--note-border', borderSoft);
    }
  }

  function openScrapbookViewer(index, withAnimation = true) {
    if (!activeScrapItems || !activeScrapItems.length) return;
    clearGiftUnwrapAnimation();
    stopGoldenEmblemTimer();
    viewingGoldenGift = false;
    activeScrapIdx = Math.max(0, Math.min(activeScrapItems.length - 1, index));
    const entry = activeScrapItems[activeScrapIdx];
    const total = activeScrapItems.length;

    const seenList = loadDay3Seen();
    if (!seenList.includes(activeScrapIdx)) {
      seenList.push(activeScrapIdx);
      saveDay3Seen(seenList);
    }

    if (scrapbookWall) scrapbookWall.classList.add('hidden');
    if (goldenGiftEmblem) goldenGiftEmblem.classList.add('hidden');
    if (scrapbookPhotoStage) scrapbookPhotoStage.classList.remove('hidden');
    if (scrapbookViewer) scrapbookViewer.classList.remove('hidden');

    const accent = entry.acento || '#8c324b';
    const bg = entry.bg || '#fdf5f6';
    const textClr = entry.texto || '#362429';
    const borderSoft = hexToRgba(accent, 0.24);

    if (scrapbookPhotoStage) {
      scrapbookPhotoStage.classList.remove('is-switching');
      if (withAnimation) {
        void scrapbookPhotoStage.offsetWidth;
        scrapbookPhotoStage.classList.add('is-switching');
      }
    }

    if (scrapbookMainImg) {
      scrapbookMainImg.src = entry.imagen || '';
      scrapbookMainImg.alt = `Recuerdo ${activeScrapIdx + 1} de ${total}`;
    }

    if (scrapbookNoteCard) {
      scrapbookNoteCard.style.setProperty('--note-bg', bg);
      scrapbookNoteCard.style.setProperty('--note-accent', accent);
      scrapbookNoteCard.style.setProperty('--note-text', textClr);
      scrapbookNoteCard.style.setProperty('--note-border', borderSoft);
      scrapbookNoteCard.classList.remove('is-updating');
      if (withAnimation) {
        void scrapbookNoteCard.offsetWidth;
        scrapbookNoteCard.classList.add('is-updating');
      }
    }

    if (scrapbookNoteLabel) {
      scrapbookNoteLabel.textContent = `Regalo ${activeScrapIdx + 1} de ${total}`;
      scrapbookNoteLabel.classList.remove('is-single-line');
    }
    if (scrapbookNoteCounter) {
      scrapbookNoteCounter.textContent = `${activeScrapIdx + 1} / ${total}`;
    }
    if (scrapbookNoteText) {
      scrapbookNoteText.textContent = entry.nota || '';
    }

    const allOpened = areAllDay3GiftsOpened(seenList);
    syncScrapbookNavVisibility(allOpened);

    if (scrapbookPrevBtn) {
      scrapbookPrevBtn.disabled = activeScrapIdx === 0;
      scrapbookPrevBtn.textContent = '← Anterior';
      scrapbookPrevBtn.style.setProperty('--note-accent', accent);
      scrapbookPrevBtn.style.setProperty('--note-border', borderSoft);
    }
    if (scrapbookNextBtn) {
      const canGoGolden = Boolean(activeGoldenGift) && activeScrapIdx === total - 1 && allOpened;
      scrapbookNextBtn.disabled = !canGoGolden && activeScrapIdx === total - 1;
      scrapbookNextBtn.textContent = canGoGolden ? 'Regalo Dorado ✨' : 'Siguiente →';
      scrapbookNextBtn.style.setProperty('--note-accent', canGoGolden ? '#9e6718' : accent);
      scrapbookNextBtn.style.setProperty('--note-border', borderSoft);
    }
  }

  function openDayModal(item) {
    activeModalDay = item.dia;
    const hasTitle = item.titulo && item.titulo.trim() !== '';
    const hasMessage = item.mensaje && item.mensaje.trim() !== '';
    const hasImage = item.imagen && item.imagen.trim() !== '';
    const hasLink = item.link && item.link.trim() !== '';
    const hasScrapbook = Array.isArray(item.tarjetas) && item.tarjetas.length > 0;
    const hasPages = Array.isArray(item.paginas) && item.paginas.length > 0;

    document.body.classList.toggle('modal-scrapbook-open', hasScrapbook);

    const modalCardEl = dayModal.querySelector('.modal-card');
    if (modalCardEl) {
      modalCardEl.classList.toggle('theme-scrapbook', hasScrapbook);
    }

    modalDayBadge.textContent = hasScrapbook
      ? `Día ${item.dia} · ${item.dia} de diciembre`
      : item.etiqueta
      ? `Día ${item.dia} · ${item.dia} de diciembre · ${item.etiqueta}`
      : `Día ${item.dia} · ${item.dia} de diciembre`;

    modalTitle.textContent = hasTitle ? item.titulo : `Sorpresa del Día ${item.dia}`;

    if (hasScrapbook && scrapbookGallery) {
      activeScrapItems = item.tarjetas;
      activeGoldenGift = item.regaloDorado || null;
      activePages = null;
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      scrapbookGallery.classList.remove('hidden');
      showScrapbookWall();
      updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
    } else if (hasPages && letterCarousel) {
      stopGoldenEmblemTimer();
      activePages = item.paginas;
      activeScrapItems = null;
      activeGoldenGift = null;
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      letterCarousel.classList.remove('hidden');
      renderCarouselPage(0, false);
    } else {
      stopGoldenEmblemTimer();
      activePages = null;
      activeScrapItems = null;
      activeGoldenGift = null;
      if (letterCarousel) letterCarousel.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      modalMessage.classList.remove('hidden');
      modalMessage.textContent = hasMessage
        ? item.mensaje
        : 'Esta puertita de hielo está lista para tu mensaje, foto o sorpresa especial de Pinguinavidad. ✨';

      if (hasImage) {
        modalImage.src = item.imagen;
        modalImageWrap.classList.remove('hidden');
      } else {
        modalImage.src = '';
        modalImageWrap.classList.add('hidden');
      }
    }

    if (hasLink) {
      modalLink.href = item.link;
      modalLinkWrap.classList.remove('hidden');
    } else {
      modalLink.href = '#';
      modalLinkWrap.classList.add('hidden');
    }

    if (day24SurpriseBox) {
      day24SurpriseBox.classList.toggle('hidden', item.dia !== 24);
    }

    if (modalCardEl) {
      modalCardEl.scrollTop = 0;
      modalCardEl.classList.remove('is-unfolding');
      void modalCardEl.offsetWidth;
      modalCardEl.classList.add('is-unfolding');
    }

    dayModal.classList.remove('hidden');

    if (item.dia === 2 && modalCardEl) {
      requestAnimationFrame(() => spawnSideEdgeKisses(modalCardEl));
    }
  }

  function closeModal() {
    dayModal.classList.add('hidden');
    clearGiftUnwrapAnimation();
    stopGoldenEmblemTimer();
    activeModalDay = null;
    viewingGoldenGift = false;
    activeScrapItems = null;
    activeGoldenGift = null;
    document.body.classList.remove('modal-scrapbook-open');
    const modalCardEl = dayModal.querySelector('.modal-card');
    if (modalCardEl) {
      modalCardEl.classList.remove('theme-scrapbook');
    }
  }

  function enterCalendar() {
    if (envelopeScene.classList.contains('opening')) return;
    envelopeScene.classList.add('opening');
    playSparkleTap();

    setTimeout(() => {
      welcomeScreen.classList.add('fade-out');
    }, 260);

    setTimeout(() => {
      welcomeScreen.classList.add('hidden');
      calendarScreen.classList.remove('hidden');
      calendarScreen.setAttribute('aria-hidden', 'false');
    }, 760);
  }

  if (waxSealBtn) waxSealBtn.addEventListener('click', enterCalendar);
  if (enterBtn) enterBtn.addEventListener('click', enterCalendar);

  if (kissBtn) {
    kissBtn.addEventListener('click', () => {
      playMagicBell();
      spawnKissShower();

      if (activeModalDay === 3) {
        const isGoldenUnlocked = viewingGoldenGift || loadDay3GoldenOpened();
        const waMsg = isGoldenUnlocked ? DAY3_GOLDEN_KISS_MSG : DAY3_COLLAGE_KISS_MSG;
        const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(waMsg)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }
    });
  }

  if (revealExtraBtn) {
    revealExtraBtn.addEventListener('click', () => {
      extraDaysUnlocked = true;
      saveExtraUnlocked();
      closeModal();
      playMagicBell();

      if (extraDaysSection) {
        extraDaysSection.classList.remove('hidden');
        updateHeaderStats();
        setTimeout(() => {
          extraDaysSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 180);
      }
    });
  }

  if (musicToggle && bgMusic) {
    musicToggle.addEventListener('click', toggleBackgroundMusic);
  }

  if (scrapbookAudioBtn && bgMusic) {
    scrapbookAudioBtn.addEventListener('click', toggleBackgroundMusic);
  }

  if (scrapbookBackBtn) {
    scrapbookBackBtn.addEventListener('click', showScrapbookWall);
  }

  if (scrapbookPrevBtn) {
    scrapbookPrevBtn.addEventListener('click', () => {
      if (!activeScrapItems || !areAllDay3GiftsOpened()) return;
      if (viewingGoldenGift) {
        openScrapbookViewer(activeScrapItems.length - 1, true);
      } else if (activeScrapIdx > 0) {
        openScrapbookViewer(activeScrapIdx - 1, true);
      }
    });
  }

  if (scrapbookNextBtn) {
    scrapbookNextBtn.addEventListener('click', () => {
      if (!activeScrapItems || viewingGoldenGift || !areAllDay3GiftsOpened()) return;
      if (activeScrapIdx < activeScrapItems.length - 1) {
        openScrapbookViewer(activeScrapIdx + 1, true);
      } else if (activeGoldenGift && loadDay3Seen().length >= activeScrapItems.length) {
        if (!loadDay3GoldenOpened()) {
          playSparkleTap();
          activateGoldenGiftAudio();
          playThemedGiftUnwrap(activeScrapItems.length, 'golden', () => {
            openGoldenGiftViewer(true);
          });
        } else {
          openGoldenGiftViewer(true);
        }
      }
    });
  }

  if (scrapbookPhotoStage) {
    let scrapSwipeStartX = 0;
    scrapbookPhotoStage.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        scrapSwipeStartX = e.touches[0].clientX;
      }
    }, { passive: true });

    scrapbookPhotoStage.addEventListener('touchend', (e) => {
      if (!activeScrapItems || !areAllDay3GiftsOpened() || !e.changedTouches || !e.changedTouches.length) return;
      const diffX = e.changedTouches[0].clientX - scrapSwipeStartX;
      if (Math.abs(diffX) < 40) return;
      if (diffX < 0) {
        if (activeScrapIdx < activeScrapItems.length - 1) {
          openScrapbookViewer(activeScrapIdx + 1, true);
        } else if (activeGoldenGift) {
          openGoldenGiftViewer(true);
        }
      } else if (diffX > 0 && activeScrapIdx > 0) {
        openScrapbookViewer(activeScrapIdx - 1, true);
      }
    }, { passive: true });
  }

  if (prevPhotoBtn) {
    prevPhotoBtn.addEventListener('click', () => {
      if (activePhotoIdx > 0) renderCarouselPhoto(activePhotoIdx - 1, true);
    });
  }

  if (nextPhotoBtn) {
    nextPhotoBtn.addEventListener('click', () => {
      if (activePhotoIdx < activePagePhotos.length - 1) {
        renderCarouselPhoto(activePhotoIdx + 1, true);
      }
    });
  }

  if (carouselPhotoFrame) {
    let photoSwipeX = 0;
    carouselPhotoFrame.addEventListener('touchstart', (e) => {
      if (activePagePhotos.length > 1 && e.touches && e.touches.length === 1) {
        photoSwipeX = e.touches[0].clientX;
        e.stopPropagation();
      }
    }, { passive: true });

    carouselPhotoFrame.addEventListener('touchend', (e) => {
      if (activePagePhotos.length <= 1 || !e.changedTouches || !e.changedTouches.length) return;
      e.stopPropagation();
      const diffX = e.changedTouches[0].clientX - photoSwipeX;
      if (Math.abs(diffX) < 30) return;
      if (diffX < 0 && activePhotoIdx < activePagePhotos.length - 1) {
        renderCarouselPhoto(activePhotoIdx + 1, true);
      } else if (diffX > 0 && activePhotoIdx > 0) {
        renderCarouselPhoto(activePhotoIdx - 1, true);
      }
    }, { passive: true });
  }

  if (prevPageBtn) {
    prevPageBtn.addEventListener('click', () => {
      if (activePageIdx > 0) renderCarouselPage(activePageIdx - 1, true);
    });
  }

  if (nextPageBtn) {
    nextPageBtn.addEventListener('click', () => {
      if (activePages && activePageIdx < activePages.length - 1) {
        renderCarouselPage(activePageIdx + 1, true);
      }
    });
  }

  if (carouselStage) {
    let swipeStartX = 0;
    carouselStage.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        swipeStartX = e.touches[0].clientX;
      }
    }, { passive: true });

    carouselStage.addEventListener('touchend', (e) => {
      if (!activePages || !e.changedTouches || !e.changedTouches.length) return;
      const diffX = e.changedTouches[0].clientX - swipeStartX;
      if (Math.abs(diffX) < 40) return;
      if (diffX < 0 && activePageIdx < activePages.length - 1) {
        renderCarouselPage(activePageIdx + 1, true);
      } else if (diffX > 0 && activePageIdx > 0) {
        renderCarouselPage(activePageIdx - 1, true);
      }
    }, { passive: true });
  }

  modalClose.addEventListener('click', closeModal);
  if (modalBackBtn) modalBackBtn.addEventListener('click', closeModal);
  dayModal.addEventListener('click', (e) => {
    if (e.target === dayModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dayModal.classList.contains('hidden')) {
      closeModal();
    }
  });

  async function init() {
    if (isTestMode) {
      testBanner.classList.remove('hidden');
    }

    try {
      const response = await fetch('dias.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('No se pudo cargar dias.json');
      daysData = await response.json();
    } catch {
      daysData = Array.from({ length: 31 }, (_, i) => {
        const dia = i + 1;
        if (dia === 1) {
          return {
            dia: 1,
            titulo: 'El inicio de nuestro mes mágico',
            mensaje:
              'Feliz 1 de diciembre, mi amor. Hoy abre el mes más mágico del año y mi regalo favorito eres tú. Me encanta cómo has iluminado mis días y lo bonito que se siente tenerte a mi lado. Que esta Primera Pinguinavidad, este llena de mucho amor planes juntos y un montón de pinguibesitos. Con mucho amor para mi Pinguicolochita 🐧❤️',
            imagen: 'img/dia1.jpg',
            link: '',
            especial: false,
            etiqueta: '',
          };
        }
        if (dia === 2) {
          return {
            dia: 2,
            titulo: 'Para mi pinguicolochita, el amor de mi vida.',
            mensaje: '',
            imagen: 'img/dia2-agosto.jpg',
            link: '',
            especial: false,
            etiqueta: '',
            paginas: [
              {
                imagen: 'img/dia2-agosto.jpg',
                texto:
                  'Mi amor, es increíble cómo han pasado ya casi 3 meses desde que me diste el honor de ser mi novia, y créeme, mi amor, que por ti haría lo que fuera. Nos conocimos de la manera más rara y hermosa posible, pero créeme, mi amor, cuando te digo que lo mejor de mi año fue conocerte; desde agosto me sentí el hombre más afortunado del mundo.',
              },
              {
                imagen: 'img/dia2-bolos.jpg',
                texto:
                  'Me encantas, mi amor. Recuerdo nuestra primera cita: tú estabas hermosa con esa sonrisa que ilumina mi día, esos ojitos que me encantan y esos colochitos que me vuelven loco. Recuerdo que no sabía ni manejar y aun así confiaste en mí; sabes, en la cita al hablar contigo, vernos a los ojos y esa cita en los bolos me hizo ver, mi amor, que contigo ya había encontrado lo que tanto buscaba...',
              },
              {
                imagen: 'img/dia2-manos.jpg',
                texto:
                  '...y me lo confirmaste en la segunda cita cuando al tomar tu mano sentí una paz y me sentí completamente enamorado de ti desde ese día.',
              },
              {
                imagen: 'img/dia2-spiderman.jpg',
                texto:
                  'Aún recuerdo que antes de que fuéramos novios tú hiciste un video por mi cumpleaños, y de verdad me sentí tan querido y supe que quería que te quedaras conmigo para siempre, mi amor. Tú me haces soñar con una familia a tu lado, mi vida, y créeme cuando te digo que quiero que seas la mami de nuestros pinguibabys. ❤️',
                firma: 'Te pinguiamo, mi amor. ❤️',
              },
            ],
          };
        }
        if (dia === 3) {
          return {
            dia: 3,
            tema: 'scrapbook',
            titulo: 'Detrás de cada foto contigo',
            mensaje: '',
            imagen: 'img/dia3-consentir-1.jpg',
            link: '',
            especial: false,
            etiqueta: '',
            tarjetas: [
              {
                tematica: 'slytherin',
                imagen: 'img/dia3-consentir-1.jpg',
                foco: 'center 45%',
                tilt: '-2deg',
                bg: '#fdf5f6',
                acento: '#8c324b',
                texto: '#362429',
                nota: 'Porque no tiene que ser un día especial para consentirte mi amor, si tu eres lo mas especial que tengo en mi vida y siempre quiero que te sientas amada ❤️',
              },
              {
                tematica: 'barcelona',
                imagen: 'img/dia3-consentir-2.jpg',
                foco: 'center 20%',
                tilt: '2deg',
                bg: '#fdf4f6',
                acento: '#942d4c',
                texto: '#362429',
                nota: 'Amo darte flores y consentirte mi amor porque en estos casi 3 meses que llevamos juntos tu me has echo sentir tan amado y yo quiero que tu todos los días de nuestra relacion te sientas amada, valorada y cuidada mi amor ❤️',
              },
              {
                tematica: 'slytherin',
                imagen: 'img/dia3-regalo-pinguino.jpg',
                foco: 'center 35%',
                tilt: '-1.9deg',
                bg: '#f3f8f5',
                acento: '#2b6650',
                texto: '#22302a',
                nota: 'Este regalo es especial porque me lo hiciste con tus manitas y creeme mi amor que lo guardo con mucho cariño y de verdad lo ame, tu me haces sentir tan amado mi amor, te amo 😘❤️',
              },
              {
                tematica: 'barcelona',
                imagen: 'img/dia3-regalo-hotwheels.jpg',
                foco: 'center 55%',
                tilt: '1.6deg',
                bg: '#f2f7f4',
                acento: '#2e6e55',
                texto: '#22302a',
                nota: 'Jamas me habian dado HotWheels y tu fuiste la primera en hacerlo y me encanta saber que lo hiciste tan especial que mi carro favorito es el que tiene nuestra foto y de verdad mi amor sé que eres la indicada ❤️',
              },
              {
                tematica: 'slytherin',
                imagen: 'img/dia3-regalo-barca.jpg',
                foco: 'center 45%',
                tilt: '-1.5deg',
                bg: '#f3f8f6',
                acento: '#265c49',
                texto: '#22302a',
                nota: 'Mi amor me sorprende de verdad cuanto me conoces y la atencion que le prestas a las cosas que me gustan de verdad mi vida me haces sentir tan amado y cuidado, no quiero que esto nunca termine. Te pinguiamo ❤️',
              },
              {
                tematica: 'barcelona',
                imagen: 'img/dia3-carretera-2meses-1.jpg',
                foco: 'center 65%',
                tilt: '-1.8deg',
                bg: '#f2f5f9',
                acento: '#294e7a',
                texto: '#232c38',
                nota: 'Este día fue muy especial mi amor porque tu me inspiraste a hacer mi primer viaje solo, para verte creeme mi amor que todo vale la pena cuando veo tu sonrisa tan linda y tus ojos iluminarse al verme ❤️🥺',
              },
              {
                tematica: 'slytherin',
                imagen: 'img/dia3-carretera-2meses-2.jpg',
                foco: 'center 25%',
                tilt: '2deg',
                bg: '#f1f5fa',
                acento: '#305b87',
                texto: '#232c38',
                nota: 'Tu me inspiras a ser un mejor hombre mi amor, me ayudas a enfrentar mis miedos y a valorar el tiempo que estamos juntos, haría lo que fuera porque te quedes a mi lado para siempre mi amor 🥺❤️',
              },
              {
                tematica: 'barcelona',
                imagen: 'img/dia3-xela-finales.jpg',
                foco: 'center 25%',
                tilt: '-2deg',
                bg: '#f7f3f9',
                acento: '#664070',
                texto: '#2f2633',
                nota: 'A pesar de estar estresado, agobiado y frustrado por el viaje que no pude hacer tu llegaste ese día mi amor y me arreglaste la semana entera, amo los momentos a tu lado mi amor y quiero que estes a mi lado por siempre porque tu eres el amor de mi vida ❤️',
              },
              {
                tematica: 'slytherin',
                imagen: 'img/dia3-antigua-1.jpg',
                foco: 'center 25%',
                tilt: '1.9deg',
                bg: '#fdf8ee',
                acento: '#996315',
                texto: '#332b1e',
                nota: 'Mi parte favorita del viaje fue cuando nos levantamos a mitad de la noche mi amor a cocinar panqueques de oreo, fue la mejor cita que hemos echo mi amor y de verdad que me encantó verte cocinar me hizo pensar en cuando estemos casados mi amor y hagamos panqueques para nuestros pinguibabys ❤️🥺',
              },
              {
                tematica: 'barcelona',
                imagen: 'img/dia3-antigua-oreo.jpg',
                foco: 'center 45%',
                tilt: '-2deg',
                bg: '#fcf6ea',
                acento: '#8a5710',
                texto: '#332b1e',
                nota: 'Fueron los mejores panqueques que he comido y me encanta que tu estuvieras ahi para cocinar conmigo y probaramos nuestros panqueques juntitos a las 3 de la mañana para despues dormir abrazaditos y sentir el calor de tu cuerpo en el mio me hizo sentir tanta paz y quiero que todas las noches durmamos asi mi amor ❤️',
              },
              {
                tematica: 'slytherin',
                imagen: 'img/dia3-antigua-arco.jpg',
                foco: 'center 60%',
                tilt: '1.7deg',
                bg: '#fdf7eb',
                acento: '#9e6718',
                texto: '#332b1e',
                nota: 'Esta foto me encanta porque eramos tu y yo tomando un recuerdo que en un futuro les mostraremos a nuestros pinguibabys que a pesar de la distancia y tantos obstaculos que tuvimos seguimos juntos y que de ese amor tan lindo nacieron ellos',
              },
            ],
            regaloDorado: {
              distintivo: 'Regalo Dorado · Rumbo al 4 de diciembre (3 meses)',
              bg: '#fbf5e6',
              acento: '#c8963e',
              texto: '#2e2518',
              nota: 'Descubriste el regalo dorado mi amor, ahora solo mirame con esos ojitos lindos y que pasa si brindamos otra vez porque despues de tanto te encontré y tal parece que yo me acostumbre a ti en un solo día y no hay ninguna estupida cancion que pueda expresar cuanto te amo y como ahora que te encontre no quiero ver a nadie mas porque crei que el amor era blanco y negro pero es dorado como la luz de día.',
            },
          };
        }
        return {
          dia,
          titulo: '',
          mensaje: '',
          imagen: '',
          link: '',
          especial: [4, 24, 25, 31].includes(dia),
          etiqueta:
            dia === 4
              ? '3 meses'
              : dia === 24
              ? 'Nochebuena'
              : dia === 25
              ? 'Navidad'
              : dia === 31
              ? 'Año Nuevo'
              : '',
        };
      });
    }

    renderCalendar();
  }

  init();
})();
