/* =========================================================
   LÓGICA DEL CALENDARIO DE PINGUINAVIDAD (MAGIA COMPLETA)
   ========================================================= */
(() => {
  const STORAGE_KEY = 'pinguinavidad_abiertos_v1';
  const STORAGE_EXTRA_KEY = 'pinguinavidad_extra_25_31_v1';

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
  const carouselImg = document.getElementById('carousel-img');
  const carouselText = document.getElementById('carousel-text');
  const carouselSignature = document.getElementById('carousel-signature');
  const prevPageBtn = document.getElementById('prev-page-btn');
  const nextPageBtn = document.getElementById('next-page-btn');
  const carouselCounter = document.getElementById('carousel-counter');
  const carouselDots = document.getElementById('carousel-dots');

  let activePages = null;
  let activePageIdx = 0;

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
    if (!musicWidget || !musicLabel || !musicIcon || !currentSong) return;
    musicWidget.classList.remove('hidden');
    musicWidget.classList.toggle('is-paused', !isPlaying);
    musicIcon.textContent = isPlaying ? '🔊' : '🔇';
    musicLabel.textContent = isPlaying ? `🎵 ${currentSong.titulo}` : `${currentSong.titulo} (pausa)`;
  }

  function primeAudioForDay(dayNumber) {
    const song = cancionesPorDia[dayNumber];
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
    const song = cancionesPorDia[dayNumber];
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

    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          fadeInAudio(1600);
          updateMusicUI(true);
        })
        .catch(() => {
          updateMusicUI(false);
        });
    } else {
      fadeInAudio(1600);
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

  /* =========================================================
     AVISO CON EL PINGÜINO DE SLYTHERIN PARA PUERTAS BLOQUEADAS
     ========================================================= */
  function hideHelperSmooth() {
    if (!slytherinHelper) return;
    slytherinHelper.classList.add('is-leaving');
    setTimeout(() => {
      if (slytherinHelper.classList.contains('is-leaving')) {
        slytherinHelper.classList.add('hidden');
        slytherinHelper.classList.remove('is-casting', 'is-leaving', 'is-locked-msg');
      }
    }, 280);
  }

  function showLockedAlert(item, slot) {
    slot.classList.remove('is-shaking');
    void slot.offsetWidth;
    slot.classList.add('is-shaking');
    playLockedTap();

    const todayDec = getCurrentDecemberDay();
    let messageText = '';

    if (item.dia === 4) {
      messageText =
        '¡Shhh! Todavía no es 4 de diciembre 🤫 Esta guarda nuestros 3 meses ✨🐧';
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
      slytherinHelper.classList.remove('hidden', 'is-leaving', 'is-casting', 'is-locked-msg');
      void slytherinHelper.offsetWidth;
      slytherinHelper.classList.add('is-locked-msg');
    }

    helperHideTimer = setTimeout(() => {
      hideHelperSmooth();
      helperHideTimer = null;
    }, 2800);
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
        slytherinHelper.classList.remove('is-casting', 'is-leaving');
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
      slytherinHelper.classList.remove('hidden', 'is-leaving', 'is-casting', 'is-locked-msg');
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

    if (extraDaysSection) {
      extraDaysSection.classList.toggle('hidden', !extraDaysUnlocked);
    }

    updateHeaderStats();
  }

  /* =========================================================
     MODAL DE CARTA, CARRUSEL DE PÁGINAS Y BOTÓN PINGUIBESITO
     ========================================================= */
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

    if (carouselImg) {
      const updateOrientationClass = () => {
        const isPortrait = carouselImg.naturalHeight > carouselImg.naturalWidth;
        carouselImg.classList.toggle('is-portrait', isPortrait);
      };
      carouselImg.classList.remove('is-portrait');
      carouselImg.onload = updateOrientationClass;
      carouselImg.src = page.imagen || '';
      carouselImg.alt = `Página ${activePageIdx + 1} de ${activePages.length}`;
      if (carouselImg.complete && carouselImg.naturalWidth > 0) {
        updateOrientationClass();
      }
    }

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

  function openDayModal(item) {
    const hasTitle = item.titulo && item.titulo.trim() !== '';
    const hasMessage = item.mensaje && item.mensaje.trim() !== '';
    const hasImage = item.imagen && item.imagen.trim() !== '';
    const hasLink = item.link && item.link.trim() !== '';
    const hasPages = Array.isArray(item.paginas) && item.paginas.length > 0;

    modalDayBadge.textContent = item.etiqueta
      ? `Día ${item.dia} · ${item.dia} de diciembre · ${item.etiqueta}`
      : `Día ${item.dia} · ${item.dia} de diciembre`;

    modalTitle.textContent = hasTitle ? item.titulo : `Sorpresa del Día ${item.dia}`;

    if (hasPages && letterCarousel) {
      activePages = item.paginas;
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      letterCarousel.classList.remove('hidden');
      renderCarouselPage(0, false);
    } else {
      activePages = null;
      if (letterCarousel) letterCarousel.classList.add('hidden');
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

    const modalCardEl = dayModal.querySelector('.modal-card');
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
    musicToggle.addEventListener('click', () => {
      if (!currentSong) return;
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
    });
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
