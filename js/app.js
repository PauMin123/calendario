/* =========================================================
  LÓGICA DEL CALENDARIO DE PINGUINAVIDAD (MAGIA COMPLETA)
  ========================================================= */
(() => {
  const STORAGE_KEY = 'pinguinavidad_abiertos_v1';
  const STORAGE_EXTRA_KEY = 'pinguinavidad_extra_25_31_v1';
  const STORAGE_DAY3_SEEN_KEY = 'pinguinavidad_dia3_vistos_v1';
  const STORAGE_DAY3_GOLD_KEY = 'pinguinavidad_dia3_dorado_v1';
  const STORAGE_DAY4_FAV_KEY = 'pinguinavidad_dia4_favoritas_v1';
  const STORAGE_DAY4_TICKET_KEY = 'pinguinavidad_dia4_boleto_ojitos_v1';
  const STORAGE_DAY4_TICKET_SAVED_KEY = 'pinguinavidad_dia4_recuerdo_ojitos_v1';
  const DAY4_TICKET_CODE = 'PINGU-0412-OJITOS';
  const STORAGE_DAY5_VINYLS_KEY = 'pinguinavidad_dia5_vinilos_v1';
  const STORAGE_DAY5_PLANS_KEY = 'pinguinavidad_dia5_planes_v1';
  const STORAGE_DAY5_WISHES_KEY = 'pinguinavidad_dia5_deseos_v1';
  const STORAGE_KISS_COUNT_KEY = 'pinguinavidad_pinguibesitos_v1';
  const STORAGE_DAY6_WISHLIST_KEY = 'pinguinavidad_dia6_wishlist_v1';
  const STORAGE_DAY7_SENSES_KEY = 'pinguinavidad_dia7_sentidos_v1';
  const STORAGE_DAY7_ANSWER_KEY = 'pinguinavidad_dia7_respuesta_v1';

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
  const day4GoldenView = document.getElementById('day4-golden-view');
  const day4AudioBtn = document.getElementById('day4-audio-btn');
  const day4AudioIcon = document.getElementById('day4-audio-icon');
  const day4AudioLabel = document.getElementById('day4-audio-label');
  const day4SealedPanel = document.getElementById('day4-sealed-panel');
  const day4SealedCard = document.getElementById('day4-sealed-card');
  const day4KingPenguin = document.getElementById('day4-king-penguin');
  const day4LetterPanel = document.getElementById('day4-letter-panel');
  const day4MonthTabs = document.getElementById('day4-month-tabs');
  const day4LetterCard = document.getElementById('day4-letter-card');
  const day4CardKicker = document.getElementById('day4-card-kicker');
  const day4LetterBody = document.getElementById('day4-letter-body');
  const day4LetterMedia = document.getElementById('day4-letter-media');
  const day4PadlockSlot = document.getElementById('day4-padlock-slot');
  const day4PagePenguinBtn = document.getElementById('day4-page-penguin-btn');
  const day4PagePenguinSvg = document.getElementById('day4-page-penguin-svg');
  const day4LetterFooter = document.getElementById('day4-letter-footer');
  const day4LetterSignature = document.getElementById('day4-letter-signature');
  const day4PrevCardBtn = document.getElementById('day4-prev-card-btn');
  const day4CardDots = document.getElementById('day4-card-dots');
  const day4NextCardBtn = document.getElementById('day4-next-card-btn');
  const day4VinylTrigger = document.getElementById('day4-vinyl-trigger');
  const day4VinylPanel = document.getElementById('day4-vinyl-panel');
  const day4Turntable = document.getElementById('day4-turntable');
  const day4VinylDisc = document.getElementById('day4-vinyl-disc');
  const day4VinylLabelNum = document.getElementById('day4-vinyl-label-num');
  const day4VinylLabelTitle = document.getElementById('day4-vinyl-label-title');
  const day4VinylArm = document.getElementById('day4-vinyl-arm');
  const day4VinylLed = document.getElementById('day4-vinyl-led');
  const day4LedText = document.getElementById('day4-led-text');
  const day4VinylDancersBtn = document.getElementById('day4-vinyl-dancers-btn');
  const day4CoupleSvg = document.getElementById('day4-couple-svg');
  const day4DanceSnowLayer = document.getElementById('day4-dance-snow');
  const day4DanceHeartsLayer = document.getElementById('day4-dance-hearts');
  const day4VinylPhraseText = document.getElementById('day4-vinyl-phrase-text');
  const day4VinylTrackNum = document.getElementById('day4-vinyl-track-num');
  const day4VinylSpecialBadge = document.getElementById('day4-vinyl-special-badge');
  const day4VinylEq = document.getElementById('day4-vinyl-eq');
  const day4VinylNowTitle = document.getElementById('day4-vinyl-now-title');
  const day4VinylNowArtist = document.getElementById('day4-vinyl-now-artist');
  const day4VinylNowQuote = document.getElementById('day4-vinyl-now-quote');
  const day4VinylStatus = document.getElementById('day4-vinyl-status');
  const day4VinylTimeCur = document.getElementById('day4-vinyl-time-cur');
  const day4VinylSeek = document.getElementById('day4-vinyl-seek');
  const day4VinylTimeDur = document.getElementById('day4-vinyl-time-dur');
  const day4VinylRepeatBtn = document.getElementById('day4-vinyl-repeat-btn');
  const day4VinylPrevBtn = document.getElementById('day4-vinyl-prev-btn');
  const day4VinylPlayBtn = document.getElementById('day4-vinyl-play-btn');
  const day4VinylNextBtn = document.getElementById('day4-vinyl-next-btn');
  const day4VinylShuffleBtn = document.getElementById('day4-vinyl-shuffle-btn');
  const day4VinylVolume = document.getElementById('day4-vinyl-volume');
  const day4GoldenTicket = document.getElementById('day4-golden-ticket');
  const day4TicketSavedBadge = document.getElementById('day4-ticket-saved-badge');
  const day4TicketCopyBtn = document.getElementById('day4-ticket-copy-btn');
  const day4TicketSaveBtn = document.getElementById('day4-ticket-save-btn');
  const day4ShelfTabs = document.getElementById('day4-shelf-tabs');
  const day4FavCount = document.getElementById('day4-fav-count');
  const day4FavWaBtn = document.getElementById('day4-fav-wa-btn');
  const day4VinylList = document.getElementById('day4-vinyl-list');
  const day4BackLetterBtn = document.getElementById('day4-back-letter-btn');
  const day5WrappedView = document.getElementById('day5-wrapped-view');
  const day5AudioBtn = document.getElementById('day5-audio-btn');
  const day5AudioIcon = document.getElementById('day5-audio-icon');
  const day5AudioLabel = document.getElementById('day5-audio-label');
  const day5ProgressBar = document.getElementById('day5-progress-bar');
  const day5SlidesStage = document.getElementById('day5-slides-stage');
  const day5PenguinHeroBtn = document.getElementById('day5-penguin-hero-btn');
  const day5PenguinGreeting = document.getElementById('day5-penguin-greeting');
  const day5KissStatCard = document.getElementById('day5-kiss-stat-card');
  const day5KissStatNum = document.getElementById('day5-kiss-stat-num');
  const day5VinylsCount = document.getElementById('day5-vinyls-count');
  const day5VinylGrid = document.getElementById('day5-vinyl-grid');
  const day5VinylStatus = document.getElementById('day5-vinyl-status');
  const day5PlansCount = document.getElementById('day5-plans-count');
  const day5JumpingPenguin = document.getElementById('day5-jumping-penguin');
  const day5PlansGrid = document.getElementById('day5-plans-grid');
  const day5WishForm = document.getElementById('day5-wish-form');
  const day5WishInput = document.getElementById('day5-wish-input');
  const day5WaBtn = document.getElementById('day5-wa-btn');
  const day5PrevBtn = document.getElementById('day5-prev-btn');
  const day5SlideIndicator = document.getElementById('day5-slide-indicator');
  const day5NextBtn = document.getElementById('day5-next-btn');
  const day6WishlistView = document.getElementById('day6-wishlist-view');
  const day6MusicBar = document.getElementById('day6-music-bar');
  const day6NowSong = document.getElementById('day6-now-song');
  const day6PrevSongBtn = document.getElementById('day6-prev-song-btn');
  const day6PlaySongBtn = document.getElementById('day6-play-song-btn');
  const day6NextSongBtn = document.getElementById('day6-next-song-btn');
  const day6SongSelect = document.getElementById('day6-song-select');
  const day6SantaPenguin = document.getElementById('day6-santa-penguin');
  const day6TopFavStatus = document.getElementById('day6-top-fav-status');
  const day6PenguinNote = document.getElementById('day6-penguin-note');
  const day6WishForm = document.getElementById('day6-wish-form');
  const day6CatPills = document.getElementById('day6-cat-pills');
  const day6InspirationChips = document.getElementById('day6-inspiration-chips');
  const day6WishName = document.getElementById('day6-wish-name');
  const day6IllusionPills = document.getElementById('day6-illusion-pills');
  const day6WishDetails = document.getElementById('day6-wish-details');
  const day6WishlistCount = document.getElementById('day6-wishlist-count');
  const day6EmptyState = document.getElementById('day6-empty-state');
  const day6WishlistGrid = document.getElementById('day6-wishlist-grid');
  const day6DownloadPngBtn = document.getElementById('btn-descargar-carta');
  const day6PngPreviewWrap = document.getElementById('day6-png-preview-wrap');
  const day6PngPreviewImg = document.getElementById('preview-carta-img');
  const day6PngCloseBtn = document.getElementById('day6-png-close-btn');
  const day6PngStatus = document.getElementById('day6-png-status');
  const day6WaBtn = document.getElementById('day6-wa-btn');
  const day7SensesView = document.getElementById('day7-senses-view');
  const day7SantaPenguin = document.getElementById('day7-santa-penguin');
  const day7SensesProgress = document.getElementById('day7-senses-progress');
  const day7SensesGrid = document.getElementById('day7-senses-grid');
  const day7SenseToast = document.getElementById('day7-sense-toast');
  const day7FinaleLocked = document.getElementById('day7-finale-locked');
  const day7FinaleLockText = document.getElementById('day7-finale-lock-text');
  const day7FinaleCard = document.getElementById('day7-finale-card');
  const day7FinalePhotoBtn = document.getElementById('day7-finale-photo-btn');
  const day7Lightbox = document.getElementById('day7-lightbox');
  const day7LbBackdrop = document.getElementById('day7-lb-backdrop');
  const day7LbClose = document.getElementById('day7-lb-close');
  const day7LbImg = document.getElementById('day7-lb-img');
  const day7LbTitle = document.getElementById('day7-lb-title');
  const day7LbCounter = document.getElementById('day7-lb-counter');
  const day7LbMsg = document.getElementById('day7-lb-msg');
  const day7LbNav = document.getElementById('day7-lb-nav');
  const day7LbPrev = document.getElementById('day7-lb-prev');
  const day7LbNext = document.getElementById('day7-lb-next');
  const day7AnswerForm = document.getElementById('day7-answer-form');
  const day7AnswerInput = document.getElementById('day7-answer-input');
  const day7AnswerSavedMsg = document.getElementById('day7-answer-saved-msg');
  const day7WaBtn = document.getElementById('day7-wa-btn');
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
  let activeDay4Cards = [];
  let activeDay4CardIdx = 0;
  let pausedByDay4Video = false;
  let activeGoldenGift = null;
  let viewingGoldenGift = false;
  let goldenEmblemTimerId = null;
  let giftUnwrapTimerId = null;
  let giftUnwrapBellTimerId = null;
  let day4OpenTimerId = null;
  let day4DoorTimerId = null;
  let day4BubbleTimerId = null;
  let day4ClueIdx = -1;

  const WHATSAPP_PHONE = '50256210536';
  const DAY3_COLLAGE_KISS_MSG =
    'Hola mi amor 🐧💋 Acabo de abrir tu detalle del Día 3 y te mando un pinguibesito bien apretado ✨';
  const DAY3_GOLDEN_KISS_MSG =
    'Mi amor 🐧💋✨ Acabo de descubrir el regalo dorado del Día 3 y ya me muero de ganas de que llegue nuestro 4 de diciembre juntos 💛';
  const DAY4_KISS_MSG =
    'Mi amor 🐧💋💛 ¡Felices 3 meses mi vida! Acabo de leer tu carta dorada del 4 de diciembre y te pinguiamo con todo mi corazón ✨';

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

  // Canciones dedicadas por puerta (Puerta 6 y Puerta 7)
  const doorTracks = {
    door6: {
      titulo: 'Wi$h Li$t',
      title: 'Wi$h Li$t',
      src: 'musica/Wi$h%20Li$t.mp3',
      startAt: 0,
    },
    door7: {
      titulo: 'Honey — Taylor Swift',
      title: 'Honey — Taylor Swift',
      src: 'musica/Honey.mp3',
      startAt: 0,
    },
  };

  // Estructura lista para agregar una canción distinta a cada puerta
  const cancionesPorDia = {
    1: { titulo: 'Honeybee', src: 'musica/honeybee.mp3' },
    2: { titulo: 'Lover', src: 'musica/Lover.mp3' },
    3: { titulo: 'Sweet Nothing', src: 'musica/Sweet_Nothing.mp3' },
    4: { titulo: 'My One and Only Love', src: 'musica/My%20one%20and%20only%20love.mp3', startAt: 0 },
    5: { titulo: '23 - Morat', src: 'musica/23.mp3', startAt: 0 },
    6: doorTracks.door6,
    7: doorTracks.door7,
  };

  // Canción secreta al abrir el 12.º Regalo Dorado del Día 3
  const GOLDEN_SONG = {
    titulo: 'Ojitos Lindos',
    src: 'musica/Ojitos_Lindos.mp3',
    startAt: 0,
  };

  const DAY4_VINYL_TRACKS = [
    {
      num: '01',
      titulo: 'Ojitos Lindos',
      artista: 'Bad Bunny',
      quote: '“No hay otros ojitos lindos que quisiera ver el resto de mi vida que no sean los tuyos”',
      src: 'musica/Ojitos_Lindos.mp3',
      startAt: 0,
    },
    {
      num: '02',
      titulo: '23',
      artista: 'Morat',
      quote: '“Porque este día quiero brindar porque después de tanto te encontré y no me importa si la vida es corta yo te tengo a ti ❤️”',
      src: 'musica/23.mp3',
      startAt: 0,
    },
    {
      num: '03',
      titulo: 'My one and only love',
      artista: 'Mon Laferte',
      quote: '“Mi único amor verdadero y la compañía que quiero tener toda mi vida ❤️”',
      src: 'musica/My%20one%20and%20only%20love.mp3',
      startAt: 0,
    },
    {
      num: '04',
      titulo: 'Honeybee',
      artista: 'Olivia Rodrigo',
      quote: '“Mi amor como amo la forma en que me miras incluso cuando estoy callado te amo mi vida lo prometo ❤️”',
      src: 'musica/Olivia%20Rodrigo%20-%20honeybee.mp3',
      startAt: 0,
    },
    {
      num: '05',
      titulo: 'Me mata',
      artista: 'Morat',
      quote: '“Me mata tu mirada y el acento de tu voz mi amor ❤️”',
      src: 'musica/Me%20Mata.mp3',
      startAt: 0,
    },
    {
      num: '06',
      titulo: 'Cleveland',
      artista: 'Taylor Swift',
      quote: '“Dicen que hay que buscar a la persona que te ame tal y como eres y tengo una maravillosa noticia que hacer encontré a la mía ❤️😍”',
      src: 'musica/Cleveland.mp3',
      startAt: 0,
    },
    {
      num: '07',
      titulo: 'Enséñame a bailar',
      artista: 'Bad Bunny',
      quote: '“Quiero que me enseñes a bailar para que seas mi baile inolvidable ❤️”',
      src: 'musica/Ense%C3%B1ame%20a%20bailar.mp3',
      startAt: 0,
    },
    {
      num: '08',
      titulo: 'U + Me',
      artista: 'Olivia Rodrigo',
      quote: '“Se que todo el mundo cambia pero espero que nosotros no, tu y yo sumamos un corazon para siempre 🐧+🐧=❤️”',
      src: 'musica/Olivia%20Rodrigo%20-%20u%20%2B%20me.mp3',
      startAt: 0,
    },
    {
      num: '09',
      titulo: 'A dónde vamos',
      artista: 'Morat',
      quote: '“que siendo un extraño te dije te amo y te estado buscando por mas de mil años y hoy somos la prueba de que dos extraños con algo de suerte por mas de mil años se siguen diciendo a donde vamos ❤️”',
      src: 'musica/A%20D%C3%B3nde%20Vamos.mp3',
      startAt: 0,
    },
    {
      num: '10',
      titulo: 'Sweet Nothing',
      artista: 'Taylor Swift',
      quote: '“Cuando estas a mi lado siento que no necesito nada mas que tenerte a mi lado y se siente tan dulce cuando me dices que me amas ❤️”',
      src: 'musica/Taylor%20Swift%20-%20Sweet%20Nothing.mp3',
      startAt: 0,
    },
    {
      num: '11',
      titulo: 'Die For You',
      artista: 'The Weeknd',
      quote: '“La distancia y el tiempo entre nosotros nunca me harían cambiar de idea porque mi amor yo moriría por ti ❤️”',
      src: 'musica/Die%20For%20You.mp3',
      startAt: 0,
    },
    {
      num: '12',
      titulo: 'Te quiero tanto',
      artista: 'Kevin Kaarl',
      quote: '“Cuando te vi a los ojos bien amor sentí cariño fiel y creeme que esperaría por ti porque te he visto en vestido blanco y te quiero tanto ❤️”',
      src: 'musica/Te%20quiero%20tanto.mp3',
      startAt: 0,
    },
    {
      num: '13',
      titulo: 'En un solo día',
      artista: 'Morat',
      quote: '“en un solo día me acostumbre a ti y te ando extrañando como si hace años te conocía ❤️”',
      src: 'musica/En%20un%20solo%20dia.mp3',
      startAt: 0,
    },
    {
      num: '14',
      titulo: 'Stupid Song',
      artista: 'Olivia Rodrigo',
      quote: '“Tu eres una estrella en la oscuridad y te deseo mas de lo que cualquier estúpida canción puede decir, dile a tus amigos que soy tuyo y tu eres mia con la mano en el corazon lo juro ❤️”',
      src: 'musica/stupid%20song.mp3',
      startAt: 0,
    },
    {
      num: '15',
      titulo: 'Feels Like',
      artista: 'Gracie Abrams',
      quote: '“te extraño en las noches pero se que estaremos bien porque te conocí en el momento correcto asi es como se siente ❤️”',
      src: 'musica/Gracie%20Abrams%20-%20Feels%20Like.mp3',
      startAt: 0,
    },
    {
      num: '16',
      titulo: 'Chocolate',
      artista: 'Jesse & Joy',
      quote: '“Tu endulzas mi vida, le das un buen sabor a cada situación siempre y contigo sale el sol, se me derrite el corazon tan solo con una mirada porque nuestro amor sabe a chocolate ❤️”',
      src: 'musica/Chocolate.mp3',
      startAt: 0,
    },
    {
      num: '17',
      titulo: 'Suerte',
      artista: 'Paty Cantú',
      quote: '“Dije por un rato voy a estar soltero y apareciste tu para cambiar mi suerte, ya me esta encantando conocerte dime todo de ti nada me aburre yo soy adicto a tu amor ❤️”',
      src: 'musica/Suerte.mp3',
      startAt: 0,
    },
    {
      num: '18',
      titulo: 'Daylight',
      artista: 'Taylor Swift',
      quote: '“Puedo ver todo entrelazado entre tu y yo, una vez pensé que el amor era blanco y negro, pero contigo es dorado como luz de día ❤️”',
      src: 'musica/Daylight.mp3',
      startAt: 0,
    },
    {
      num: '19',
      titulo: 'Drop Dead',
      artista: 'Olivia Rodrigo',
      quote: '“Pareces un ángel en los muros de Versalles y si me besas podría morir ❤️”',
      src: 'musica/Drop%20Dead.mp3',
      startAt: 0,
    },
    {
      num: '20',
      titulo: 'Lover',
      artista: 'Taylor Swift',
      quote: '“Este es nuestro lugar nosotros hacemos las reglas, te conozco desde hace 20 segundos o desde hace 20 años, puedo ir a donde sea que tu vayas y podemos estar siempre tan cerca por siempre y para siempre por tu eres mi amada ❤️”',
      src: 'musica/Taylor%20Swift%20-%20Lover.mp3',
      startAt: 0,
    },
  ];

  const DAY4_DANCING_PHRASES = [
    'Te pinguiamo ❤️',
    'Eres el amor de mi vida ❤️',
    'Contigo bailaría todos los días de mi vida ❤️',
    'Tú eres la indicada para mí ❤️',
    'Te amo con todo mi pinguicorazoncito ❤️',
    'Quiero envejecer contigo ❤️',
    'Te amo más de lo que cualquier estúpida canción podría decir ❤️',
    'La distancia solo me hace querer estar contigo por siempre ❤️',
    'Tú eres mi tesoro y cada día te adoro más ❤️',
    'Me enamoro cada día más de ti ❤️',
    'Sé que este amor es verdadero porque a tu lado todo es hermoso ❤️',
    'Solo bésame y bailemos juntos toda la vida ❤️',
    'Quiero ser tu baile inolvidable ❤️',
  ];

  // =========================================================
  // PUERTA 5 · ARREGLO EDITABLE DE LOS 10 VINILOS (21 AL 30)
  // Edita aquí el título o asigna la ruta en audioSrc (ej. "musica/MonaLisa.mp3")
  // =========================================================
  const DAY5_WRAPPED_VINYLS = [
    { num: 21, titulo: 'Mona Lisa', audioSrc: 'musica/Mona%20Lisa.mp3' },
    { num: 22, titulo: 'Gone gone gone', audioSrc: 'musica/Gone%20gone%20gone.mp3' },
    { num: 23, titulo: 'Love me like you do', audioSrc: 'musica/Love%20me%20like%20you%20do.mp3' },
    { num: 24, titulo: 'Agosto', audioSrc: 'musica/Agosto.mp3' },
    { num: 25, titulo: 'Blank Space', audioSrc: 'musica/Blank%20Space.mp3' },
    { num: 26, titulo: 'Si supieras', audioSrc: 'musica/Si%20supieras.mp3' },
    { num: 27, titulo: 'Delicate', audioSrc: 'musica/Delicate.mp3' },
    { num: 28, titulo: 'Ours', audioSrc: 'musica/Ours.mp3' },
    { num: 29, titulo: 'Endgame', audioSrc: 'musica/Endgame.mp3' },
    { num: 30, titulo: "They don't know about us", audioSrc: 'musica/They%20don%27t%20know%20about%20us.mp3' },
  ];

  const DAY5_DEFAULT_PLANS = [
    { id: 'plan-peliculas', titulo: 'Noche de películas', icono: '🎬' },
    { id: 'plan-mirador', titulo: 'Mirador al atardecer', icono: '🌅' },
    { id: 'plan-avengers', titulo: 'Avengers: Doomsday', icono: '🦸‍♂️' },
    { id: 'plan-espontanea', titulo: 'Cita espontánea', icono: '✨' },
    { id: 'plan-romantica', titulo: 'Cita romántica', icono: '🕯️' },
    { id: 'plan-playa', titulo: 'Viaje a la playa', icono: '🏖️' },
  ];

  const DAY5_PENGUIN_GREETINGS = [
    '¡Hola, mi pinguicolochita! 👋💛',
    '¡Listo nuestro Pingüi-Wrapped! 🐧✨',
    '¡Te pinguiamo con todo mi corazón! 💋',
    '¡Desliza para descubrir cada sorpresa! 📀',
  ];

  const TARGET_VOLUME = 0.3;
  let userVolume = TARGET_VOLUME;
  let activeVinylIdx = 0;
  let activeVinylShelfFilter = 'all';
  let activeVinylPhraseIdx = 0;
  let isVinylRepeatOne = false;
  let day4Favorites = loadDay4Favorites();
  let day4TicketUnlocked = loadDay4TicketUnlocked();
  let day4TicketSaved = loadDay4TicketSaved();
  let day5SlideIdx = 0;
  let day5RevealedVinyls = loadDay5RevealedVinyls();
  let day5MarkedPlans = loadDay5MarkedPlans();
  let day5CustomWishes = loadDay5CustomWishes();
  let pinguibesitosCount = loadPinguibesitosCount();
  let day5PlayingVinylNum = null;
  let day5FirstTapAudioBound = false;
  let day5JumpTimerId = null;
  let day5GreetingIdx = 0;
  let day6WishlistItems = loadDay6Wishlist();
  let day6SelectedCategory = 'Para lucir';
  let day6SelectedIllusion = 'Súper deseo ✨';
  let day7DiscoveredSenses = loadDay7Senses();
  let day7SavedAnswer = loadDay7Answer();
  let activeDay7LightboxIdx = 0;
  let day4CopyTimerId = null;
  let day4PhraseTimerId = null;
  let day4DanceHeartsTimerId = null;
  let day4DanceSnowTimerId = null;
  let danceAnalyserCtx = null;
  let danceMediaSource = null;
  let danceAnalyser = null;
  let danceFreqData = null;
  let danceBeatRafId = null;
  let danceSmoothedBeat = 0;
  let isVinylPanelOpen = false;
  let isSeekingVinyl = false;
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
      bgMusic.volume = Number((userVolume * progress).toFixed(3));
      if (progress < 1 && !bgMusic.paused) {
        fadeFrameId = requestAnimationFrame(step);
      } else {
        fadeFrameId = null;
      }
    }

    fadeFrameId = requestAnimationFrame(step);
  }

  function formatTrackTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const whole = Math.floor(seconds);
    const mins = Math.floor(whole / 60);
    const secs = String(whole % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }

  function syncVinylProgress() {
    if (!bgMusic || !day4VinylSeek) return;
    const dur = Number.isFinite(bgMusic.duration) && bgMusic.duration > 0 ? bgMusic.duration : 0;
    const cur = Number.isFinite(bgMusic.currentTime) ? bgMusic.currentTime : 0;
    if (day4VinylTimeCur) day4VinylTimeCur.textContent = formatTrackTime(cur);
    if (day4VinylTimeDur) day4VinylTimeDur.textContent = formatTrackTime(dur);
    if (!isSeekingVinyl) {
      day4VinylSeek.value = dur > 0 ? Math.min(100, Math.round((cur / dur) * 100)) : 0;
    }
  }

  function setVinylStatus(messageText = '') {
    if (!day4VinylStatus) return;
    if (messageText) {
      day4VinylStatus.textContent = messageText;
      day4VinylStatus.classList.remove('hidden');
    } else {
      day4VinylStatus.textContent = '';
      day4VinylStatus.classList.add('hidden');
    }
  }

  function buildDancingCoupleSVG() {
    return `
      <svg viewBox="0 0 220 144" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="dpFeatherGrad" cx="44%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#606f85"/>
            <stop offset="52%" stop-color="#445266"/>
            <stop offset="100%" stop-color="#2b3442"/>
          </radialGradient>
          <radialGradient id="dpBellyGrad" cx="50%" cy="38%" r="66%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="72%" stop-color="#fbf8f3"/>
            <stop offset="100%" stop-color="#dfe6f0"/>
          </radialGradient>
          <radialGradient id="dpFaceGrad" cx="50%" cy="42%" r="65%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="78%" stop-color="#fcf9f4"/>
            <stop offset="100%" stop-color="#eae3db"/>
          </radialGradient>
          <radialGradient id="dpCheekBlush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#f688a2" stop-opacity="0.72"/>
            <stop offset="55%" stop-color="#f698ae" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#f698ae" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="dpBeakGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffc870"/>
            <stop offset="55%" stop-color="#f49736"/>
            <stop offset="100%" stop-color="#d87018"/>
          </linearGradient>
          <linearGradient id="dpBlaugranaBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2b64ad"/>
            <stop offset="100%" stop-color="#173c72"/>
          </linearGradient>
          <linearGradient id="dpBlaugranaRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ce3145"/>
            <stop offset="100%" stop-color="#961c2d"/>
          </linearGradient>
          <linearGradient id="dpSlytherinGreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2a845d"/>
            <stop offset="100%" stop-color="#154d35"/>
          </linearGradient>
          <linearGradient id="dpSlytherinShield" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#217852"/>
            <stop offset="100%" stop-color="#0f3e29"/>
          </linearGradient>
          <linearGradient id="dpSilverRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f2f7f4"/>
            <stop offset="50%" stop-color="#b8cbc0"/>
            <stop offset="100%" stop-color="#87a193"/>
          </linearGradient>
        </defs>

        <!-- Sombra invernal suave bajo las patitas -->
        <ellipse cx="72" cy="133.5" rx="35" ry="6" fill="rgba(136, 160, 194, 0.25)"/>
        <ellipse cx="148" cy="133.5" rx="35" ry="6" fill="rgba(136, 160, 194, 0.25)"/>

        <!-- ================= PINGÜINO IZQUIERDO (CHIBI · BARÇA) ================= -->
        <g class="dp-penguin dp-p1">
          <!-- Patitas gorditas naranjas con dedos redondeados -->
          <g class="dp-foot dp-p1-foot-l">
            <path d="M47 125.5c0-3.2 3.8-5.4 8.6-5.2 4.8.2 8.4 2.6 8.2 5.4-.2 2.8-3.6 4.4-8.4 4.2-4.8-.2-8.4-1.8-8.4-4.4z" fill="url(#dpBeakGrad)" stroke="#bf6613" stroke-width="0.95"/>
            <path d="M51 129.2c.3-1.4.8-2.4 1.3-3M56.2 129.5c.2-1.4.4-2.4.6-3.1" stroke="#bf6613" stroke-width="0.95" stroke-linecap="round"/>
          </g>
          <g class="dp-foot dp-p1-foot-r">
            <path d="M71.5 126.2c0-2.8 4-5 8.8-5s8.5 2.1 8.5 5c0 2.7-3.8 4.4-8.6 4.4-4.9 0-8.7-1.6-8.7-4.4z" fill="url(#dpBeakGrad)" stroke="#bf6613" stroke-width="0.95"/>
            <path d="M77.5 130c.2-1.4.4-2.4.6-3.1M82.8 129.8c-.2-1.4-.4-2.4-.7-3" stroke="#bf6613" stroke-width="0.95" stroke-linecap="round"/>
          </g>

          <!-- Extremo suelto de bufanda azulgrana con caída curva y flecos ordenados -->
          <g class="dp-scarf-tail dp-p1-scarf-tail">
            <path d="M48 74.5c-13.5 3.8-24.5 10.5-30.5 18.8 3.2 3.2 7.2 5.6 11.4 7.2 5.6-7.4 14-12.8 23.2-16.4z" fill="url(#dpBlaugranaBlue)" stroke="#232d3b" stroke-width="1.15" stroke-linejoin="round"/>
            <path d="M35.5 79.4l7.2 5.2-5 5-7.2-5.1z" fill="url(#dpBlaugranaRed)"/>
            <path d="M24 88l7.3 5.3-4.3 4.5-7.3-5.2z" fill="url(#dpBlaugranaRed)"/>
            <path d="M18.6 93.8l-3.4 3.8M21.2 95.6l-3.4 4M23.8 97.3l-3.3 4.1M26.5 98.8l-3.2 4.1M29.1 100.1l-3 4" stroke="#8f1e2e" stroke-width="1.35" stroke-linecap="round"/>
          </g>

          <!-- Silueta continua chibi: mechón integrado + cabecita grande redondeada + cuerpo + colita -->
          <path d="M68.2 24.4c-1.1-3.4-4-3.1-4.2 0-1.6-2.1-4.1-.7-3.2 1.8-9.8 3.5-16.8 12.2-17.2 22.8-.2 6.8 2.4 13 6.7 17.5-4.7 6-7.5 13.8-7.5 22.5 0 7.2 1.6 13.8 4.4 19-3.6.3-6.7-.9-8.5-2.8-1 3.7 1.2 7.4 5.8 8.3.9.2 1.9.2 2.9.1 5.6 8.3 14.5 13.4 24.8 13.4 16.5 0 29.8-14.2 29.8-37.5 0-8.8-2.8-16.8-7.4-22.8 4.3-4.6 6.8-10.8 6.6-17.6-.4-14.2-12.5-25.2-28.4-25.2-1.6 0-3.1.2-4.6.5z" fill="url(#dpFeatherGrad)" stroke="#2c3543" stroke-width="1.3" stroke-linejoin="round"/>
          <!-- Brillo suave de plumaje superior -->
          <path d="M55 32c5.5-3.4 12.4-4.6 19.5-3.5" stroke="rgba(255,255,255,0.16)" stroke-width="2.4" stroke-linecap="round"/>

          <!-- Pancita blanca con sombra suave -->
          <path d="M51 91.5c0-13.2 6.8-20.5 13.2-20.5 3.6 0 6.1 2.2 7.8 4.8 1.7-2.6 4.2-4.8 7.8-4.8 6.4 0 13.2 7.3 13.2 20.5 0 15.2-9.2 26.8-21 26.8s-21-11.6-21-26.8z" fill="url(#dpBellyGrad)"/>

          <!-- Rostro blanco en forma de corazón suave integrado al plumaje -->
          <path d="M49.5 52.8c0-11 7.2-17.6 13.6-17.6 3.7 0 6.5 2.2 8.9 5.2 2.4-3 5.2-5.2 8.9-5.2 6.4 0 13.6 6.6 13.6 17.6 0 12.2-9.6 19.8-22.5 19.8s-22.5-7.6-22.5-19.8z" fill="url(#dpFaceGrad)"/>

          <!-- Expresión suave: ojitos curvos alegres + mejillas difuminadas + piquito redondeado con brillo -->
          <path d="M59.4 51.2c2-3.1 5.6-3.1 7.6 0" stroke="#28303b" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M78.6 51.2c2-3.1 5.6-3.1 7.6 0" stroke="#28303b" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M60.2 46.5c1.5-.8 3.2-.8 4.5-.2M81 46.3c1.3-.6 3-.6 4.5.2" stroke="#28303b" stroke-width="1.25" stroke-linecap="round"/>
          <circle cx="56.8" cy="56.5" r="5.6" fill="url(#dpCheekBlush)"/>
          <circle cx="88.8" cy="56.5" r="5.6" fill="url(#dpCheekBlush)"/>
          <!-- Piquito con sombra inferior, brillo y sonrisa feliz -->
          <ellipse cx="72.8" cy="60.4" rx="4.8" ry="1.8" fill="rgba(165, 92, 24, 0.24)"/>
          <path d="M67.6 55.2c0-1.6 2.3-2.9 5.2-2.9s5.2 1.3 5.2 2.9c0 1.7-2.4 3.2-5.2 3.2s-5.2-1.5-5.2-3.2z" fill="url(#dpBeakGrad)" stroke="#c26914" stroke-width="0.9"/>
          <path d="M69.2 57.1c.9 2 2.2 3 3.6 3s2.7-1 3.6-3z" fill="#c94b58"/>
          <ellipse cx="71.4" cy="53.9" rx="1.7" ry="0.65" fill="#fff7e2" opacity="0.88"/>

          <!-- Sombra de bufanda en el cuello -->
          <path d="M48.5 74.5c7.5 4.2 15.5 5.8 24.5 5.8s17-1.6 24.5-5.8l-1 8.8c-7 3.4-15 5-23.5 5s-16.5-1.6-23.5-5z" fill="rgba(26, 33, 44, 0.16)"/>

          <!-- Bufanda curva blaugrana alrededor del cuello -->
          <path d="M46.5 70.6c7.6 4.4 16.4 6.2 25.5 6.2s17.9-1.8 25.5-6.2c2.1 2.9 1.7 7.3-.6 9.8-7.4 3.6-15.8 5.2-24.9 5.2s-17.5-1.6-24.9-5.2c-2.3-2.5-2.7-6.9-.6-9.8z" fill="url(#dpBlaugranaBlue)" stroke="#222b38" stroke-width="1.15"/>
          <path d="M52.5 73.2l5.8 1.4-1.3 8.8-5.8-1.4zM68.8 76.2h6.4v9.1h-6.4zM85.7 74.6l5.8-1.4 1.3 8.8-5.8 1.4z" fill="url(#dpBlaugranaRed)"/>
          <path d="M50 72.5c7 3.6 14.5 5 22 5s15-1.4 22-5" stroke="rgba(255,255,255,0.2)" stroke-width="1.2" stroke-linecap="round"/>

          <!-- Aleta exterior izquierda suave y redondeada -->
          <g class="dp-wing dp-p1-wing-l">
            <path d="M44 79.8c-7 5-8.5 13.8-3.8 18.2 4.2 3.8 10.6-1.2 11.2-9.5z" fill="url(#dpFeatherGrad)" stroke="#2b3442" stroke-width="1.15"/>
          </g>

          <!-- Caída curva frontal de bufanda con escudo estilizado del Barça -->
          <g class="dp-scarf-front dp-p1-scarf-front">
            <path d="M59 80c6.6 1 13.2 1 19.8 0 1.4 13.5 1.1 26.2-.5 38.2-6.2.8-12.6.8-18.8 0-1.6-12-1.9-24.7-.5-38.2z" fill="url(#dpBlaugranaRed)" stroke="#232c3a" stroke-width="1.15" stroke-linejoin="round"/>
            <path d="M58.8 83.2h20.2v5.4H58.8zM58.4 93.8h21v5.8h-21zM58.7 106.2h20.4v6.2H58.7z" fill="url(#dpBlaugranaBlue)"/>
            <!-- Flecos finos y ordenados -->
            <path d="M60.8 118.4v4.8M63.4 118.6v5.1M66 118.8v5.2M68.6 118.8v5.2M71.2 118.8v5.2M73.8 118.6v5.1M76.4 118.4v4.8" stroke="#183b70" stroke-width="1.35" stroke-linecap="round"/>
            <!-- Escudo estilizado del Barça bien proporcionado -->
            <g transform="translate(68.8 102.5) scale(1.06)">
              <path d="M-7.8-8.6h15.6v5.8c0 5.3-3.2 8.7-7.8 10.8-4.6-2.1-7.8-5.5-7.8-10.8z" fill="#f3c548" stroke="#5e3e0c" stroke-width="0.95" stroke-linejoin="round"/>
              <rect x="-6.6" y="-7.4" width="6.5" height="5" fill="#fffdf8"/>
              <path d="M-3.35-7.4v5M-6.6-4.9h6.5" stroke="#c81e30" stroke-width="1.5"/>
              <rect x="0.1" y="-7.4" width="6.5" height="5" fill="#f7d044"/>
              <path d="M1.4-7.4v5M3.35-7.4v5M5.3-7.4v5" stroke="#c81e30" stroke-width="1"/>
              <rect x="-6.6" y="-2.2" width="13.2" height="2.4" fill="#f5cb50"/>
              <text x="0" y="-0.2" text-anchor="middle" font-size="2.2" font-weight="900" fill="#2d1d06" font-family="sans-serif">FCB</text>
              <path d="M-6.5.4H6.5c-.4 3.2-2.9 5.4-6.5 6.9-3.6-1.5-6.1-3.7-6.5-6.9z" fill="#1a4e99"/>
              <path d="M-3.5.4v5.1M0 .4v6.7M3.5.4v5.1" stroke="#b62134" stroke-width="1.75"/>
              <circle cx="0" cy="3.6" r="1.85" fill="#f5ca50" stroke="#5e3e0c" stroke-width="0.45"/>
            </g>
          </g>

          <!-- Aleta derecha redondeada alcanzando el abrazo central -->
          <g class="dp-wing dp-p1-wing-r">
            <path d="M90.5 83.2c11 0 18.8 2.4 22.8 6.4 2.8 2.8.8 7.5-5.6 7.4-6.5-.1-13-2.6-17.6-6.8z" fill="url(#dpFeatherGrad)" stroke="#2b3442" stroke-width="1.15" stroke-linejoin="round"/>
          </g>
        </g>

        <!-- ================= PINGÜINA DERECHA (CHIBI · SLYTHERIN) ================= -->
        <g class="dp-penguin dp-p2">
          <!-- Patitas gorditas naranjas con dedos redondeados -->
          <g class="dp-foot dp-p2-foot-l">
            <path d="M131.2 126.2c0-2.9 3.7-5 8.5-5 4.8 0 8.8 2.2 8.8 5 0 2.8-3.8 4.4-8.7 4.4-4.8 0-8.6-1.7-8.6-4.4z" fill="url(#dpBeakGrad)" stroke="#bf6613" stroke-width="0.95"/>
            <path d="M137.2 129.8c.3-.6.5-1.6.7-3M142.5 130c-.2-1.4-.4-2.4-.6-3.1" stroke="#bf6613" stroke-width="0.95" stroke-linecap="round"/>
          </g>
          <g class="dp-foot dp-p2-foot-r">
            <path d="M156.2 125.7c-.2-2.8 3.4-5.2 8.2-5.4 4.8-.2 8.6 2 8.6 5.2 0 2.6-3.6 4.2-8.4 4.4-4.8.2-8.2-1.4-8.4-4.2z" fill="url(#dpBeakGrad)" stroke="#bf6613" stroke-width="0.95"/>
            <path d="M163.2 129.5c-.2-.7-.4-1.7-.6-3.1M167.7 129.2c.5-.6 1-1.6 1.3-3" stroke="#bf6613" stroke-width="0.95" stroke-linecap="round"/>
          </g>

          <!-- Extremo suelto de bufanda Slytherin con caída curva y flecos ordenados -->
          <g class="dp-scarf-tail dp-p2-scarf-tail">
            <path d="M172 74.5c13.5 3.8 24.5 10.5 30.5 18.8-3.2 3.2-7.2 5.6-11.4 7.2-5.6-7.4-14-12.8-23.2-16.4z" fill="url(#dpSlytherinGreen)" stroke="#1b3528" stroke-width="1.15" stroke-linejoin="round"/>
            <path d="M184.5 79.4l-7.2 5.2 5 5 7.2-5.1z" fill="#eef6f1"/>
            <path d="M196 88l-7.3 5.3 4.3 4.5 7.3-5.2z" fill="#eef6f1"/>
            <path d="M201.4 93.8l3.4 3.8M198.8 95.6l3.4 4M196.2 97.3l3.3 4.1M193.5 98.8l3.2 4.1M190.9 100.1l3 4" stroke="#154d35" stroke-width="1.35" stroke-linecap="round"/>
          </g>

          <!-- Silueta continua chibi derecha: cabecita grande redondeada + cuerpo + colita -->
          <path d="M148 24c-15.9 0-28 11-28.4 25.2-.2 6.8 2.3 13 6.6 17.6-4.6 6-7.4 14-7.4 22.8 0 23.3 13.3 37.5 29.8 37.5 10.3 0 19.2-5.1 24.8-13.4 1 .1 2 .1 2.9-.1 4.6-.9 6.8-4.6 5.8-8.3-1.8 1.9-4.9 3.1-8.5 2.8 2.8-5.2 4.4-11.8 4.4-19 0-8.7-2.8-16.5-7.5-22.5 4.3-4.5 6.9-10.7 6.7-17.5-.4-14.2-12.9-25.1-29.2-25.1z" fill="url(#dpFeatherGrad)" stroke="#2c3543" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M135 30c6.2-2.2 13.2-2.8 19.8-1.4" stroke="rgba(255,255,255,0.16)" stroke-width="2.4" stroke-linecap="round"/>

          <!-- Pancita blanca con volumen suave -->
          <path d="M127 91.5c0-13.2 6.8-20.5 13.2-20.5 3.6 0 6.1 2.2 7.8 4.8 1.7-2.6 4.2-4.8 7.8-4.8 6.4 0 13.2 7.3 13.2 20.5 0 15.2-9.2 26.8-21 26.8s-21-11.6-21-26.8z" fill="url(#dpBellyGrad)"/>

          <!-- Rostro blanco en forma de corazón suave integrado al plumaje -->
          <path d="M125.5 52.8c0-11 7.2-17.6 13.6-17.6 3.7 0 6.5 2.2 8.9 5.2 2.4-3 5.2-5.2 8.9-5.2 6.4 0 13.6 6.6 13.6 17.6 0 12.2-9.6 19.8-22.5 19.8s-22.5-7.6-22.5-19.8z" fill="url(#dpFaceGrad)"/>

          <!-- Moño verde bien asentado sobre su cabeza con sombrita de contacto -->
          <ellipse cx="157.5" cy="31.5" rx="9" ry="2.6" fill="rgba(20, 28, 36, 0.28)"/>
          <g class="dp-bow dp-p2-bow">
            <path d="M158 28.4c-5.8-6-12.8-4.4-11.2 1.8 1 4 6.8 3.2 11.2.4 4.4 2.8 10.2 3.6 11.2-.4 1.6-6.2-5.4-7.8-11.2-1.8z" fill="url(#dpSlytherinGreen)" stroke="#123d2a" stroke-width="1.15" stroke-linejoin="round"/>
            <path d="M150.2 27.4c2 0 3.6 1 5 2M165.8 27.4c-2 0-3.6 1-5 2" stroke="#76b898" stroke-width="1" stroke-linecap="round"/>
            <circle cx="158" cy="29.5" r="2.7" fill="#3a966b" stroke="#123d2a" stroke-width="0.95"/>
          </g>

          <!-- Expresión dulce con pestañitas + mejillas difuminadas + piquito con brillo -->
          <path d="M133.2 51.2c2-3.1 5.6-3.1 7.6 0" stroke="#28303b" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M152.4 51.2c2-3.1 5.6-3.1 7.6 0" stroke="#28303b" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M131.5 48.7l2 1.4M132.7 46.5l1.6 1.6M161.7 48.7l-2 1.4M160.5 46.5l-1.6 1.6" stroke="#28303b" stroke-width="1.3" stroke-linecap="round"/>
          <circle cx="130.8" cy="56.5" r="5.6" fill="url(#dpCheekBlush)"/>
          <circle cx="162.8" cy="56.5" r="5.6" fill="url(#dpCheekBlush)"/>
          <ellipse cx="146.8" cy="59.6" rx="4.5" ry="1.6" fill="rgba(165, 92, 24, 0.24)"/>
          <path d="M141.8 55.4c0-1.6 2.2-2.8 5-2.8s5 1.2 5 2.8c0 1.8-2.3 3.9-5 3.9s-5-2.1-5-3.9z" fill="url(#dpBeakGrad)" stroke="#c26914" stroke-width="0.9"/>
          <ellipse cx="145.6" cy="54.1" rx="1.6" ry="0.6" fill="#fff7e2" opacity="0.88"/>

          <!-- Sombra de bufanda en el cuello -->
          <path d="M122.5 74.5c7.5 4.2 15.5 5.8 24.5 5.8s17-1.6 24.5-5.8l-1 8.8c-7 3.4-15 5-23.5 5s-16.5-1.6-23.5-5z" fill="rgba(26, 33, 44, 0.16)"/>

          <!-- Bufanda curva Slytherin alrededor del cuello -->
          <path d="M122.5 70.6c7.6 4.4 16.4 6.2 25.5 6.2s17.9-1.8 25.5-6.2c2.1 2.9 1.7 7.3-.6 9.8-7.4 3.6-15.8 5.2-24.9 5.2s-17.5-1.6-24.9-5.2c-2.3-2.5-2.7-6.9-.6-9.8z" fill="url(#dpSlytherinGreen)" stroke="#183527" stroke-width="1.15"/>
          <path d="M128.5 73.2l5.8 1.4-1.3 8.8-5.8-1.4zM144.8 76.2h6.4v9.1h-6.4zM161.7 74.6l5.8-1.4 1.3 8.8-5.8 1.4z" fill="#eef6f1"/>
          <path d="M126 72.5c7 3.6 14.5 5 22 5s15-1.4 22-5" stroke="rgba(255,255,255,0.2)" stroke-width="1.2" stroke-linecap="round"/>

          <!-- Aleta exterior derecha suave y redondeada -->
          <g class="dp-wing dp-p2-wing-r">
            <path d="M176 79.8c7 5 8.5 13.8 3.8 18.2-4.2 3.8-10.6-1.2-11.2-9.5z" fill="url(#dpFeatherGrad)" stroke="#2b3442" stroke-width="1.15"/>
          </g>

          <!-- Caída curva frontal de bufanda con escudo detallado de Slytherin -->
          <g class="dp-scarf-front dp-p2-scarf-front">
            <path d="M141.2 80c6.6 1 13.2 1 19.8 0 1.4 13.5 1.1 26.2-.5 38.2-6.2.8-12.6.8-18.8 0-1.6-12-1.9-24.7-.5-38.2z" fill="url(#dpSlytherinGreen)" stroke="#183527" stroke-width="1.15" stroke-linejoin="round"/>
            <path d="M141 83.2h20.2v5.4H141zM140.6 93.8h21v5.8h-21zM140.9 106.2h20.4v6.2h-20.4z" fill="#eef6f1"/>
            <!-- Flecos finos y ordenados -->
            <path d="M143.2 118.4v4.8M145.8 118.6v5.1M148.4 118.8v5.2M151 118.8v5.2M153.6 118.8v5.2M156.2 118.6v5.1M158.8 118.4v4.8" stroke="#154d35" stroke-width="1.35" stroke-linecap="round"/>
            <!-- Escudo detallado de Slytherin: marco plateado + fondo esmeralda + serpiente enroscada completa -->
            <g transform="translate(151.1 102.5) scale(1.06)">
              <path d="M-7.6-8.6h15.2v5.8c0 5.3-3.1 8.7-7.6 10.8-4.5-2.1-7.6-5.5-7.6-10.8z" fill="url(#dpSilverRim)" stroke="#1b3a2b" stroke-width="0.8" stroke-linejoin="round"/>
              <path d="M-6.2-7.3h12.4v4.6c0 4.2-2.4 7-6.2 8.7-3.8-1.7-6.2-4.5-6.2-8.7z" fill="url(#dpSlytherinShield)" stroke="#88a395" stroke-width="0.45"/>
              <!-- Serpiente plateada/blanca enroscada con cabeza, cuello y cola -->
              <path d="M-2.2 4.6c2.6.5 4.8-.6 4.7-2.2-.1-1.5-2.3-1.8-4.2-2.3-1.9-.5-2.4-1.6-1.6-2.8.8-1.1 2.7-1.5 4.4-.9" fill="none" stroke="#eef5f1" stroke-width="1.65" stroke-linecap="round"/>
              <path d="M-2 4.4c1.2-.8 2.4-1.7 2.4-2.5 0-1.1-2.5-1.3-3-2.5" fill="none" stroke="#b9cec2" stroke-width="0.7" stroke-linecap="round"/>
              <!-- Cabeza de serpiente -->
              <path d="M.4-4.2c1.1-.6 2.5-.3 3.1.5.4.5-.1 1.3-1.1 1.4-1 .1-1.8-.4-2-1.9z" fill="#f7fbf9" stroke="#9eb5a8" stroke-width="0.35"/>
              <circle cx="2.1" cy="-3.5" r="0.38" fill="#103824"/>
              <path d="M3.5-3.4l.9-.2M3.5-3.4l.8.3" stroke="#d5dde0" stroke-width="0.35" stroke-linecap="round"/>
              <!-- Listón inferior -->
              <rect x="-4.8" y="4.8" width="9.6" height="1.9" rx="0.8" fill="#d9e4de" stroke="#244a38" stroke-width="0.3"/>
            </g>
          </g>

          <!-- Aleta izquierda redondeada alcanzando el abrazo central -->
          <g class="dp-wing dp-p2-wing-l">
            <path d="M129.5 83.2c-11 0-18.8 2.4-22.8 6.4-2.8 2.8-.8 7.5 5.6 7.4 6.5-.1 13-2.6 17.6-6.8z" fill="url(#dpFeatherGrad)" stroke="#2b3442" stroke-width="1.15" stroke-linejoin="round"/>
          </g>
        </g>
      </svg>
    `;
  }

  function ensureVinylAudioAnalyser() {
    if (!bgMusic || danceAnalyser || window.location.protocol === 'file:') return Boolean(danceAnalyser);
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      danceAnalyserCtx = new AudioCtx();
      danceMediaSource = danceAnalyserCtx.createMediaElementSource(bgMusic);
      danceAnalyser = danceAnalyserCtx.createAnalyser();
      danceAnalyser.fftSize = 64;
      danceAnalyser.smoothingTimeConstant = 0.78;
      danceMediaSource.connect(danceAnalyser);
      danceAnalyser.connect(danceAnalyserCtx.destination);
      danceFreqData = new Uint8Array(danceAnalyser.frequencyBinCount);
      return true;
    } catch {
      danceAnalyser = null;
      return false;
    }
  }

  function stopVinylBeatLoop() {
    if (danceBeatRafId !== null) {
      cancelAnimationFrame(danceBeatRafId);
      danceBeatRafId = null;
    }
    danceSmoothedBeat = 0;
    if (day4VinylDancersBtn) {
      day4VinylDancersBtn.style.setProperty('--beat-lift', '0px');
      day4VinylDancersBtn.style.setProperty('--beat-scale', '1');
    }
    if (day4VinylEq) {
      day4VinylEq.querySelectorAll('.day4-eq-bar').forEach((bar) => {
        bar.style.height = '';
      });
    }
  }

  function resumeDanceAudioContext() {
    if (danceAnalyserCtx && danceAnalyserCtx.state === 'suspended') {
      danceAnalyserCtx.resume().catch(() => { });
    }
  }

  function syncVinylBeatAnalyser(isPlaying) {
    if (!isVinylPanelOpen || !isPlaying) {
      stopVinylBeatLoop();
      return;
    }

    const hasAnalyser = ensureVinylAudioAnalyser();
    resumeDanceAudioContext();

    if (!hasAnalyser || !danceAnalyser || !danceFreqData) {
      return;
    }

    if (danceBeatRafId !== null) return;

    function tickBeat() {
      if (!isVinylPanelOpen || !bgMusic || bgMusic.paused || bgMusic.muted) {
        stopVinylBeatLoop();
        return;
      }
      danceAnalyser.getByteFrequencyData(danceFreqData);
      let sum = 0;
      const bins = Math.min(7, danceFreqData.length);
      for (let i = 0; i < bins; i++) {
        sum += danceFreqData[i];
      }
      const rawEnergy = bins > 0 ? sum / (bins * 255) : 0;
      danceSmoothedBeat = danceSmoothedBeat * 0.72 + rawEnergy * 0.28;

      if (day4VinylDancersBtn) {
        const liftPx = -(danceSmoothedBeat * 4.5);
        const scaleVal = 1 + danceSmoothedBeat * 0.04;
        day4VinylDancersBtn.style.setProperty('--beat-lift', `${liftPx.toFixed(2)}px`);
        day4VinylDancersBtn.style.setProperty('--beat-scale', scaleVal.toFixed(3));
      }
      if (day4VinylEq && danceFreqData.length >= 5) {
        const eqBars = day4VinylEq.querySelectorAll('.day4-eq-bar');
        eqBars.forEach((bar, i) => {
          const val = (danceFreqData[i] || 0) / 255;
          const h = 3 + Math.round(val * 9);
          bar.style.height = `${h}px`;
        });
      }
      danceBeatRafId = requestAnimationFrame(tickBeat);
    }

    danceBeatRafId = requestAnimationFrame(tickBeat);
  }

  function clearDay4PhraseTimer() {
    if (day4PhraseTimerId) {
      clearInterval(day4PhraseTimerId);
      day4PhraseTimerId = null;
    }
  }

  function clearDay4DanceHeartsTimer() {
    if (day4DanceHeartsTimerId) {
      clearInterval(day4DanceHeartsTimerId);
      day4DanceHeartsTimerId = null;
    }
  }

  function clearDay4DanceSnowTimer() {
    if (day4DanceSnowTimerId) {
      clearInterval(day4DanceSnowTimerId);
      day4DanceSnowTimerId = null;
    }
  }

  function emitDanceHeart() {
    if (!day4DanceHeartsLayer || !isVinylPanelOpen) return;
    const heart = document.createElement('span');
    heart.className = 'day4-dance-heart';
    heart.textContent = '❤️';
    heart.style.left = `${22 + Math.round(Math.random() * 56)}%`;
    heart.style.setProperty('--drift', `${Math.round((Math.random() - 0.5) * 28)}px`);
    day4DanceHeartsLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 1600);
  }

  function emitDanceSnowFlake() {
    if (!day4DanceSnowLayer || !isVinylPanelOpen) return;
    const flake = document.createElement('span');
    flake.className = 'day4-dance-flake';
    const size = 3 + Math.random() * 3.5;
    flake.style.width = `${size.toFixed(1)}px`;
    flake.style.height = `${size.toFixed(1)}px`;
    flake.style.left = `${4 + Math.round(Math.random() * 92)}%`;
    flake.style.setProperty('--snow-drift', `${Math.round((Math.random() - 0.5) * 20)}px`);
    flake.style.setProperty('--snow-dur', `${(1.9 + Math.random() * 1.1).toFixed(2)}s`);
    day4DanceSnowLayer.appendChild(flake);
    setTimeout(() => flake.remove(), 3100);
  }

  function syncDay4DanceHearts(isPlaying) {
    if (isVinylPanelOpen && isPlaying) {
      if (!day4DanceHeartsTimerId) {
        emitDanceHeart();
        day4DanceHeartsTimerId = setInterval(emitDanceHeart, 1150);
      }
    } else {
      clearDay4DanceHeartsTimer();
    }
  }

  function syncDay4DanceSnow(isPlaying) {
    if (isVinylPanelOpen && isPlaying) {
      if (!day4DanceSnowTimerId) {
        emitDanceSnowFlake();
        day4DanceSnowTimerId = setInterval(emitDanceSnowFlake, 360);
      }
    } else {
      clearDay4DanceSnowTimer();
    }
  }

  function renderVinylPhrase(idx, animate = true) {
    activeVinylPhraseIdx = (idx + DAY4_DANCING_PHRASES.length) % DAY4_DANCING_PHRASES.length;
    if (!day4VinylPhraseText) return;
    day4VinylPhraseText.textContent = DAY4_DANCING_PHRASES[activeVinylPhraseIdx];
    day4VinylPhraseText.classList.remove('is-updating');
    if (animate) {
      void day4VinylPhraseText.offsetWidth;
      day4VinylPhraseText.classList.add('is-updating');
    }
  }

  function syncDay4PhraseRotation(isPlaying) {
    if (isVinylPanelOpen && isPlaying) {
      if (!day4PhraseTimerId) {
        day4PhraseTimerId = setInterval(() => {
          renderVinylPhrase(activeVinylPhraseIdx + 1, true);
        }, 4200);
      }
    } else {
      clearDay4PhraseTimer();
    }
  }

  function syncDay4VinylUI(isPlaying) {
    if (currentSong) {
      const matchedIdx = DAY4_VINYL_TRACKS.findIndex((t) => t.src === currentSong.src);
      if (matchedIdx !== -1) {
        activeVinylIdx = matchedIdx;
      }
    }
    const track = DAY4_VINYL_TRACKS[activeVinylIdx] || DAY4_VINYL_TRACKS[0];
    if (day4VinylDisc) day4VinylDisc.classList.toggle('is-spinning', Boolean(isPlaying));
    if (day4VinylArm) day4VinylArm.classList.toggle('is-playing', Boolean(isPlaying));
    if (day4VinylLed) day4VinylLed.classList.toggle('is-on', Boolean(isPlaying));
    if (day4LedText) day4LedText.textContent = isPlaying ? 'SONANDO' : 'PAUSA';
    if (day4VinylEq) day4VinylEq.classList.toggle('is-playing', Boolean(isPlaying));
    if (day4CoupleSvg && !day4CoupleSvg.innerHTML) {
      day4CoupleSvg.innerHTML = buildDancingCoupleSVG();
    }
    if (day4VinylDancersBtn) {
      day4VinylDancersBtn.classList.toggle('is-dancing', Boolean(isPlaying));
    }
    syncVinylBeatAnalyser(Boolean(isPlaying));
    syncDay4DanceHearts(Boolean(isPlaying));
    syncDay4DanceSnow(Boolean(isPlaying));
    syncDay4PhraseRotation(Boolean(isPlaying));
    if (day4VinylLabelNum) day4VinylLabelNum.textContent = track.num;
    if (day4VinylLabelTitle) day4VinylLabelTitle.textContent = track.titulo;
    if (day4VinylTrackNum) day4VinylTrackNum.textContent = `${track.num} / 20`;
    if (day4VinylSpecialBadge) {
      day4VinylSpecialBadge.classList.toggle('hidden', activeVinylIdx !== 0);
    }
    if (day4VinylNowTitle) day4VinylNowTitle.textContent = track.titulo;
    if (day4VinylNowArtist) day4VinylNowArtist.textContent = track.artista;
    if (day4VinylNowQuote) day4VinylNowQuote.textContent = track.quote;
    if (day4VinylPlayBtn) {
      day4VinylPlayBtn.textContent = isPlaying ? '❚❚ Pausar' : '▶ Reproducir';
    }
    if (day4VinylRepeatBtn) {
      day4VinylRepeatBtn.classList.toggle('is-active', isVinylRepeatOne);
      day4VinylRepeatBtn.setAttribute('aria-pressed', isVinylRepeatOne ? 'true' : 'false');
    }
    if (day4VinylVolume) {
      day4VinylVolume.value = String(userVolume);
    }
    syncDay4GoldenTicketUI();
    syncDay4FavoritesMetaUI();
    if (day4VinylList) {
      day4VinylList.querySelectorAll('.day4-vinyl-track').forEach((card) => {
        const idx = Number(card.dataset.trackIdx);
        const active = idx === activeVinylIdx;
        const playing = active && Boolean(isPlaying);
        card.classList.toggle('is-active', active);
        card.classList.toggle('is-playing', playing);
        const pill = card.querySelector('.day4-vinyl-playing-pill');
        if (pill) {
          pill.hidden = !active;
          pill.textContent = playing ? '♪ Sonando' : '❚❚ Elegido';
        }
        const orn = card.querySelector('.day4-vinyl-track-ornament');
        if (orn) {
          orn.textContent = playing
            ? '♪ ❤️ ✦'
            : idx % 3 === 0
              ? '❤️ ✦'
              : idx % 3 === 1
                ? '❄️ ❤️'
                : '✦ ❄️';
        }
      });
    }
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
    if (day4AudioBtn && day4AudioIcon && day4AudioLabel && currentSong) {
      day4AudioBtn.classList.toggle('is-paused', !isPlaying);
      day4AudioIcon.textContent = isPlaying ? '♪' : '❚❚';
      day4AudioLabel.textContent = isPlaying ? currentSong.titulo : `${currentSong.titulo} (pausa)`;
    }
    if (day5AudioBtn && day5AudioIcon && day5AudioLabel && activeModalDay === 5) {
      const labelTitle = (currentSong && currentSong.titulo) || '23 - Morat';
      day5AudioBtn.classList.toggle('is-paused', !isPlaying);
      day5AudioIcon.textContent = isPlaying ? '♪' : '❚❚';
      day5AudioLabel.textContent = isPlaying ? labelTitle : `${labelTitle} (pausa)`;
      syncDay5VinylPlayingState();
    }
    syncDay4VinylUI(isPlaying);
    syncDay6MusicUI(isPlaying);
  }

  function toggleBackgroundMusic() {
    if (!currentSong || !bgMusic) return;
    if (bgMusic.paused || bgMusic.muted) {
      resumeDanceAudioContext();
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
        }).catch(() => { });
      }
    }
  }

  function playSongConfig(song, fadeDurationMs = 1600) {
    if (!song || !bgMusic) return;

    resumeDanceAudioContext();

    const isSameSong = currentSong && currentSong.src === song.src;
    currentSong = song;
    bgMusic.loop = isVinylPanelOpen ? isVinylRepeatOne : true;
    setVinylStatus('');

    if (isSameSong && !bgMusic.paused) {
      updateMusicUI(true);
      return;
    }

    if (!isSameSong) {
      cancelFade();
      bgMusic.pause();
      try {
        bgMusic.currentTime = 0;
      } catch {}
      bgMusic.src = song.src;
      bgMusic.load();
      updateMusicUI(false);
      syncVinylProgress();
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
          fadeInAudio(fadeDurationMs);
          updateMusicUI(true);
        })
        .catch(() => {
          updateMusicUI(false);
        });
    } else {
      if (!isSameSong) seekStart();
      fadeInAudio(fadeDurationMs);
      updateMusicUI(true);
    }
  }

  function playSongForDay(dayNumber) {
    const song = getSongForDay(dayNumber);
    playSongConfig(song, 1600);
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

  function loadDay4Favorites() {
    try {
      const saved = localStorage.getItem(STORAGE_DAY4_FAV_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveDay4Favorites() {
    try {
      localStorage.setItem(STORAGE_DAY4_FAV_KEY, JSON.stringify(day4Favorites));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function loadDay4TicketUnlocked() {
    try {
      return localStorage.getItem(STORAGE_DAY4_TICKET_KEY) === '1';
    } catch {
      return false;
    }
  }

  function saveDay4TicketUnlocked() {
    try {
      localStorage.setItem(STORAGE_DAY4_TICKET_KEY, '1');
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function loadDay4TicketSaved() {
    try {
      return localStorage.getItem(STORAGE_DAY4_TICKET_SAVED_KEY) === '1';
    } catch {
      return false;
    }
  }

  function saveDay4TicketSaved(isSaved) {
    try {
      if (isSaved) {
        localStorage.setItem(STORAGE_DAY4_TICKET_SAVED_KEY, '1');
      } else {
        localStorage.removeItem(STORAGE_DAY4_TICKET_SAVED_KEY);
      }
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function loadDay5RevealedVinyls() {
    try {
      const saved = localStorage.getItem(STORAGE_DAY5_VINYLS_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveDay5RevealedVinyls() {
    try {
      localStorage.setItem(STORAGE_DAY5_VINYLS_KEY, JSON.stringify(day5RevealedVinyls));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function loadDay5MarkedPlans() {
    try {
      const saved = localStorage.getItem(STORAGE_DAY5_PLANS_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveDay5MarkedPlans() {
    try {
      localStorage.setItem(STORAGE_DAY5_PLANS_KEY, JSON.stringify(day5MarkedPlans));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function loadDay5CustomWishes() {
    try {
      const saved = localStorage.getItem(STORAGE_DAY5_WISHES_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveDay5CustomWishes() {
    try {
      localStorage.setItem(STORAGE_DAY5_WISHES_KEY, JSON.stringify(day5CustomWishes));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function loadPinguibesitosCount() {
    try {
      const raw = localStorage.getItem(STORAGE_KISS_COUNT_KEY);
      const parsed = Number.parseInt(raw || '0', 10);
      return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
    } catch {
      return 0;
    }
  }

  function savePinguibesitosCount() {
    try {
      localStorage.setItem(STORAGE_KISS_COUNT_KEY, String(pinguibesitosCount));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function loadDay6Wishlist() {
    try {
      const saved = localStorage.getItem(STORAGE_DAY6_WISHLIST_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveDay6Wishlist() {
    try {
      localStorage.setItem(STORAGE_DAY6_WISHLIST_KEY, JSON.stringify(day6WishlistItems));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function loadDay7Senses() {
    try {
      const saved = localStorage.getItem(STORAGE_DAY7_SENSES_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveDay7Senses() {
    try {
      localStorage.setItem(STORAGE_DAY7_SENSES_KEY, JSON.stringify(day7DiscoveredSenses));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function loadDay7Answer() {
    try {
      return localStorage.getItem(STORAGE_DAY7_ANSWER_KEY) || '';
    } catch {
      return '';
    }
  }

  function saveDay7Answer(text) {
    try {
      localStorage.setItem(STORAGE_DAY7_ANSWER_KEY, text);
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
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

      const doorImg = item.dia === 5
        ? 'image_9d2be4.jpg'
        : item.imagen && item.imagen.trim() !== ''
          ? item.imagen
          : item.dia === 4
            ? 'img/foto10.jpeg'
            : '';
      const day4Sparkles = item.dia === 4
        ? `<span class="day4-interior-sparkle is-tl" aria-hidden="true">✦</span>
           <span class="day4-interior-sparkle is-tr" aria-hidden="true">✦</span>
           <span class="day4-interior-sparkle is-bl" aria-hidden="true">✦</span>
           <span class="day4-interior-sparkle is-br" aria-hidden="true">✦</span>`
        : '';
      const interiorHTML = doorImg
        ? `<img class="ice-interior-img" src="${doorImg}" alt="Día ${item.dia}" />${day4Sparkles}`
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
          <div class="ice-door-front">
            ${frostEngrave}
            <span class="door-number">${item.dia}</span>
            ${specialLabel}
            ${day4CountdownEl}
            ${!opened ? ICE_LOCK_SVG(unlocked) : ''}
          </div>
          <div class="ice-door-back" aria-hidden="true"></div>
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

  function syncDay4GoldenTicketUI() {
    if (day4GoldenTicket) {
      const isSpecialTrack = activeVinylIdx === 0;
      const shouldShow = isVinylPanelOpen && (isSpecialTrack || day4TicketUnlocked || day4TicketSaved);
      day4GoldenTicket.classList.toggle('hidden', !shouldShow);
      day4GoldenTicket.classList.toggle('is-saved', day4TicketSaved);
    }
    if (day4TicketSavedBadge) {
      day4TicketSavedBadge.classList.toggle('hidden', !day4TicketSaved);
    }
    if (day4TicketSaveBtn) {
      day4TicketSaveBtn.classList.toggle('is-saved', day4TicketSaved);
      day4TicketSaveBtn.setAttribute('aria-pressed', day4TicketSaved ? 'true' : 'false');
      day4TicketSaveBtn.textContent = day4TicketSaved ? '✓ Recuerdo guardado' : '💖 Guardar recuerdo';
    }
  }

  function syncDay4FavoritesMetaUI() {
    const count = day4Favorites.length;
    if (day4FavCount) {
      day4FavCount.textContent = count > 0 ? `❤️ ${count} favorita${count === 1 ? '' : 's'}` : '♡ 0 favoritas';
    }
    if (day4FavWaBtn) {
      day4FavWaBtn.textContent = count > 0 ? `Enviar ${count} favorita${count === 1 ? '' : 's'} 💌` : 'Enviar favoritas 💌';
    }
  }

  function toggleDay4Favorite(trackNum, favBtn) {
    const exists = day4Favorites.includes(trackNum);
    day4Favorites = exists
      ? day4Favorites.filter((num) => num !== trackNum)
      : [...day4Favorites, trackNum];
    saveDay4Favorites();
    syncDay4FavoritesMetaUI();

    if (favBtn) {
      const nowFav = !exists;
      favBtn.classList.toggle('is-fav', nowFav);
      favBtn.textContent = nowFav ? '❤️' : '♡';
      favBtn.setAttribute('aria-pressed', nowFav ? 'true' : 'false');
      favBtn.setAttribute(
        'aria-label',
        nowFav ? `Quitar disco ${trackNum} de favoritas` : `Marcar disco ${trackNum} como favorita`
      );
      if (nowFav) {
        favBtn.classList.remove('is-fav-pop');
        void favBtn.offsetWidth;
        favBtn.classList.add('is-fav-pop');
        const rect = favBtn.getBoundingClientRect();
        spawnDay4PenguinParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
    }
  }

  function syncDay4ShelfTabsUI() {
    if (!day4ShelfTabs) return;
    day4ShelfTabs.querySelectorAll('.day4-shelf-tab').forEach((tab) => {
      const isSelected = tab.dataset.shelfFilter === activeVinylShelfFilter;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });
  }

  function selectDay4VinylTrack(idx, autoPlay = true) {
    if (!DAY4_VINYL_TRACKS.length) return;
    activeVinylIdx = (idx + DAY4_VINYL_TRACKS.length) % DAY4_VINYL_TRACKS.length;
    const track = DAY4_VINYL_TRACKS[activeVinylIdx];
    setVinylStatus('');

    if (activeVinylIdx === 0 && !day4TicketUnlocked) {
      day4TicketUnlocked = true;
      saveDay4TicketUnlocked();
    }

    const matchesFilter =
      activeVinylShelfFilter === 'all' ||
      (activeVinylShelfFilter === 'a' && activeVinylIdx < 10) ||
      (activeVinylShelfFilter === 'b' && activeVinylIdx >= 10);
    if (!matchesFilter) {
      activeVinylShelfFilter = activeVinylIdx < 10 ? 'a' : 'b';
      renderDay4VinylList();
    }

    if (autoPlay) {
      playSongConfig({ titulo: track.titulo, src: track.src, startAt: track.startAt || 0 }, 900);
    } else {
      currentSong = { titulo: track.titulo, src: track.src, startAt: track.startAt || 0 };
      if (bgMusic && bgMusic.getAttribute('src') !== track.src) {
        cancelFade();
        bgMusic.pause();
        bgMusic.src = track.src;
      }
      updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
    }

    syncDay4VinylUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
    if (day4VinylList) {
      const activeCard = day4VinylList.querySelector(`[data-track-idx="${activeVinylIdx}"]`);
      if (activeCard && typeof activeCard.scrollIntoView === 'function') {
        activeCard.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }

  function renderDay4VinylList() {
    if (!day4VinylList) return;
    syncDay4ShelfTabsUI();
    syncDay4FavoritesMetaUI();
    day4VinylList.innerHTML = '';
    const isPlaying = Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted);

    DAY4_VINYL_TRACKS.forEach((track, idx) => {
      if (activeVinylShelfFilter === 'a' && idx >= 10) return;
      if (activeVinylShelfFilter === 'b' && idx < 10) return;

      const card = document.createElement('div');
      const isSpecial = idx === 0;
      const isCurrent = idx === activeVinylIdx;
      const playing = isCurrent && isPlaying;
      const isFav = day4Favorites.includes(track.num);

      card.className = 'day4-vinyl-track';
      if (isSpecial) card.classList.add('is-finale');
      if (isCurrent) card.classList.add('is-active');
      if (playing) card.classList.add('is-playing');

      card.dataset.src = track.src;
      card.dataset.trackIdx = String(idx);
      card.setAttribute('role', 'listitem');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `Disco ${track.num}: ${track.titulo} - ${track.artista}`);

      const ornament = playing
        ? '♪ ❤️ ✦'
        : idx % 3 === 0
          ? '❤️ ✦'
          : idx % 3 === 1
            ? '❄️ ❤️'
            : '✦ ❄️';

      card.innerHTML = `
        <span class="day4-vinyl-mini-disc" aria-hidden="true">
          <span class="day4-vinyl-mini-disc-rotor">
            <span class="day4-vinyl-mini-label">
              <span class="day4-vinyl-mini-hole"></span>
            </span>
          </span>
        </span>
        <span class="day4-vinyl-sleeve">
          <span class="day4-vinyl-sleeve-top">
            <span class="day4-vinyl-sleeve-num">Disco ${track.num}</span>
            ${isSpecial ? '<span class="day4-vinyl-finale-badge">✦ 3 Meses · 04/12/2026</span>' : ''}
            <span class="day4-vinyl-playing-pill"${isCurrent ? '' : ' hidden'}>${playing ? '♪ Sonando' : '❚❚ Elegido'}</span>
            <span class="day4-vinyl-track-ornament" aria-hidden="true">${ornament}</span>
            <button type="button" class="day4-vinyl-fav-btn${isFav ? ' is-fav' : ''}"
              aria-pressed="${isFav ? 'true' : 'false'}"
              aria-label="${isFav ? `Quitar disco ${track.num} de favoritas` : `Marcar disco ${track.num} como favorita`}">${isFav ? '❤️' : '♡'}</button>
          </span>
          <span class="day4-vinyl-track-info">
            <span class="day4-vinyl-track-name">${track.titulo}</span>
            <span class="day4-vinyl-track-sub">${track.artista}</span>
          </span>
        </span>
      `;

      const favBtn = card.querySelector('.day4-vinyl-fav-btn');
      if (favBtn) {
        favBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          playSparkleTap();
          toggleDay4Favorite(track.num, favBtn);
        });
      }

      const playTrackCard = () => {
        playSparkleTap();
        if (currentSong && currentSong.src === track.src && bgMusic && !bgMusic.paused && !bgMusic.muted) {
          return;
        }
        selectDay4VinylTrack(idx, true);
      };

      card.addEventListener('click', (e) => {
        if (e.target && e.target.closest('.day4-vinyl-fav-btn')) return;
        playTrackCard();
      });

      card.addEventListener('keydown', (e) => {
        if (e.target !== card) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          playTrackCard();
        }
      });

      day4VinylList.appendChild(card);
    });
  }

  function buildDay4KingPenguinSVG() {
    return `
      <svg viewBox="0 0 112 124" fill="none" aria-hidden="true">
        <ellipse cx="56" cy="116" rx="34" ry="6" fill="rgba(124, 84, 20, 0.16)"/>
        <g class="king-penguin-actor">
          <!-- Patitas -->
          <ellipse cx="44" cy="111" rx="8" ry="4.2" fill="#f29b3f"/>
          <ellipse cx="68" cy="111" rx="8" ry="4.2" fill="#f29b3f"/>

          <!-- Cola de la bufanda/cinturón dorado atrás -->
          <g class="king-scarf-tail">
            <path d="M31 76c-10 3.5-14 11-11.5 18l8.5-2.2c-1-5.2 1-9.4 7-11.4z" fill="#d4a24c"/>
            <path d="M22 86.5l7.2-1.8" stroke="#f3d285" stroke-width="2.8" stroke-linecap="round"/>
          </g>

          <!-- Cuerpo completo redondeado -->
          <ellipse cx="56" cy="74" rx="30" ry="33" fill="#3a4554"/>
          <path d="M35.5 77c0-11.5 7-18.5 12.8-18.5 3.4 0 5.8 2.2 7.7 4.8 1.9-2.6 4.3-4.8 7.7-4.8 5.8 0 12.8 7 12.8 18.5 0 12.8-9.2 20.6-20.5 20.6S35.5 89.8 35.5 77z" fill="#fffdf9"/>

          <!-- Carita dulce con ojitos brillantes y mejillas rosadas -->
          <circle cx="44.8" cy="65.8" r="2.9" fill="#2e2518"/>
          <circle cx="67.2" cy="65.8" r="2.9" fill="#2e2518"/>
          <circle cx="43.8" cy="64.6" r="1.05" fill="#ffffff"/>
          <circle cx="66.2" cy="64.6" r="1.05" fill="#ffffff"/>
          <ellipse cx="39.5" cy="71.2" rx="4.4" ry="2.5" fill="#f49fb1" fill-opacity="0.82"/>
          <ellipse cx="72.5" cy="71.2" rx="4.4" ry="2.5" fill="#f49fb1" fill-opacity="0.82"/>
          <path d="M50.6 70c0-1.5 2.4-2.5 5.4-2.5s5.4 1 5.4 2.5c0 1.7-2.8 4.2-5.4 4.2s-5.4-2.5-5.4-4.2z" fill="#f29b3f"/>

          <!-- Corona real dorada del pingüinito rey -->
          <path d="M38 45.5l6.8-14.5 11.2 9.5 11.2-9.5 6.8 14.5z" fill="#f3d285" stroke="#b87e24" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="44.8" cy="30" r="2.4" fill="#d4a24c" stroke="#9e6718" stroke-width="0.9"/>
          <circle cx="56" cy="39.2" r="2.6" fill="#c41e2a" stroke="#fffdf9" stroke-width="1"/>
          <circle cx="67.2" cy="30" r="2.4" fill="#d4a24c" stroke="#9e6718" stroke-width="0.9"/>

          <!-- Bracito / aleta izquierda animada -->
          <g class="king-flipper-left">
            <path d="M29 70c-8 3.4-12 12.2-8.2 17.5 3.4 4.8 10.6 0.2 12.6-7.2z" fill="#3a4554"/>
          </g>

          <!-- Bracito / aleta derecha alcanzando la solapa del sobre -->
          <g class="king-flipper-right">
            <path d="M81 71c10.5-2.6 18.8-8.8 20-14.5 1.1-5-5.6-6.8-13-1.5-4 2.9-7.2 7.2-9 12z" fill="#3a4554"/>
            <circle cx="97.5" cy="57" r="2.6" fill="#f3d285" stroke="#b87e24" stroke-width="1"/>
          </g>

          <!-- Cinturón / bufanda dorada real -->
          <rect x="33" y="81.5" width="46" height="9.2" rx="4.6" fill="#d4a24c" stroke="#b87e24" stroke-width="1"/>
          <rect x="41" y="81.5" width="7" height="9.2" fill="#f3d285"/>
          <rect x="64" y="81.5" width="7" height="9.2" fill="#f3d285"/>
          <rect x="51.5" y="80.8" width="9" height="10.6" rx="2.5" fill="#f3d285" stroke="#9e6718" stroke-width="1.1"/>
          <circle cx="56" cy="86.1" r="2.1" fill="#c41e2a"/>
        </g>
      </svg>
    `;
  }

  function showDay4LetterPanel(withUnfold = true) {
    isVinylPanelOpen = false;
    stopVinylBeatLoop();
    clearDay4PhraseTimer();
    clearDay4DanceHeartsTimer();
    clearDay4DanceSnowTimer();
    if (bgMusic) bgMusic.loop = true;
    const modalCardEl = dayModal ? dayModal.querySelector('.modal-card') : null;
    if (modalCardEl) modalCardEl.classList.remove('is-vinyl-open');

    if (day4SealedPanel) day4SealedPanel.classList.add('hidden');
    if (day4VinylPanel) day4VinylPanel.classList.add('hidden');
    if (day4LetterPanel) {
      day4LetterPanel.classList.remove('hidden', 'is-unfolding');
      if (withUnfold) {
        void day4LetterPanel.offsetWidth;
        day4LetterPanel.classList.add('is-unfolding');
      }
    }
    if (modalCardEl) modalCardEl.scrollTop = 0;
  }

  function showDay4SealedPanel() {
    isVinylPanelOpen = false;
    stopVinylBeatLoop();
    clearDay4PhraseTimer();
    clearDay4DanceHeartsTimer();
    clearDay4DanceSnowTimer();
    if (bgMusic) bgMusic.loop = true;
    clearDay4OpenTimer();
    if (day4KingPenguin && !day4KingPenguin.innerHTML) {
      day4KingPenguin.innerHTML = buildDay4KingPenguinSVG();
    }
    if (day4LetterPanel) day4LetterPanel.classList.add('hidden');
    if (day4VinylPanel) day4VinylPanel.classList.add('hidden');
    if (day4SealedPanel) day4SealedPanel.classList.remove('hidden');
    const modalCardEl = dayModal ? dayModal.querySelector('.modal-card') : null;
    if (modalCardEl) {
      modalCardEl.classList.remove('is-vinyl-open');
      modalCardEl.scrollTop = 0;
    }
  }

  function stopDay4Video(resumeBgMusic = false) {
    if (!day4LetterMedia) return;
    const vid = day4LetterMedia.querySelector('video');
    if (vid && !vid.paused) {
      vid.pause();
    }
    if (resumeBgMusic && pausedByDay4Video) {
      pausedByDay4Video = false;
      playSongConfig(currentSong || getSongForDay(4), 900);
    }
  }

  function showDay4VinylExperience() {
    stopDay4Video(true);
    isVinylPanelOpen = true;
    if (bgMusic) bgMusic.loop = isVinylRepeatOne;
    setVinylStatus('');
    renderDay4VinylList();
    renderVinylPhrase(activeVinylPhraseIdx, false);
    if (day4SealedPanel) day4SealedPanel.classList.add('hidden');
    if (day4LetterPanel) day4LetterPanel.classList.add('hidden');
    if (day4VinylPanel) day4VinylPanel.classList.remove('hidden');
    syncDay4VinylUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
    syncVinylProgress();
    const modalCardEl = dayModal ? dayModal.querySelector('.modal-card') : null;
    if (modalCardEl) {
      modalCardEl.classList.add('is-vinyl-open');
      modalCardEl.scrollTop = 0;
    }
  }

  function clearDay4OpenTimer() {
    if (day4OpenTimerId) {
      clearTimeout(day4OpenTimerId);
      day4OpenTimerId = null;
    }
    if (day4SealedCard) {
      day4SealedCard.classList.remove('is-opening');
    }
  }

  function spawnDay4GoldenBurst(originX, originY) {
    if (!fxLayer) return;
    const total = 21;

    for (let i = 0; i < total; i++) {
      const el = document.createElement('span');
      const kind = i % 3;
      if (kind === 0) {
        el.className = 'day4-burst-particle is-heart';
        el.textContent = '❤️';
      } else if (kind === 1) {
        el.className = 'day4-burst-particle is-penguin';
        el.innerHTML = GOLDEN_GIFT_PENGUIN_SVG;
      } else {
        el.className = 'day4-burst-particle is-sparkle';
        el.textContent = '✦';
      }

      const spreadSide = i % 2 === 0 ? -1 : 1;
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.15;
      const dist1 = 44 + Math.random() * 52;
      const dist2 = 128 + Math.random() * 115;
      const tx1 = Math.cos(angle) * dist1 + spreadSide * 12;
      const ty1 = Math.sin(angle) * dist1 - 14;
      const tx2 = Math.cos(angle) * dist2 + spreadSide * (24 + Math.random() * 34);
      const ty2 = Math.sin(angle) * dist2 - (48 + Math.random() * 68);
      const rot1 = `${Math.round((Math.random() - 0.5) * 28)}deg`;
      const rot2 = `${Math.round((Math.random() - 0.5) * 52)}deg`;
      const dur = `${(1.4 + Math.random() * 0.45).toFixed(2)}s`;

      el.style.left = `${originX}px`;
      el.style.top = `${originY}px`;
      el.style.setProperty('--tx1', `${tx1.toFixed(1)}px`);
      el.style.setProperty('--ty1', `${ty1.toFixed(1)}px`);
      el.style.setProperty('--tx2', `${tx2.toFixed(1)}px`);
      el.style.setProperty('--ty2', `${ty2.toFixed(1)}px`);
      el.style.setProperty('--rot1', rot1);
      el.style.setProperty('--rot2', rot2);
      el.style.setProperty('--dur', dur);

      fxLayer.appendChild(el);
      setTimeout(() => el.remove(), 1950);
    }
  }

  function spawnDay4PenguinParticles(originX, originY, customGlyphs = null, count = 9) {
    if (!fxLayer) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      const glyph = customGlyphs
        ? customGlyphs[i % customGlyphs.length]
        : i % 2 === 0
          ? '❤️'
          : '✦';
      const isHeart = glyph === '❤️' || glyph === '💖';
      el.className = `day4-burst-particle ${isHeart ? 'is-heart' : 'is-sparkle'}`;
      el.textContent = glyph;

      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
      const dist1 = 22 + Math.random() * 28;
      const dist2 = 64 + Math.random() * 68;
      const tx1 = Math.cos(angle) * dist1;
      const ty1 = Math.sin(angle) * dist1 - 8;
      const tx2 = Math.cos(angle) * dist2;
      const ty2 = Math.sin(angle) * dist2 - 28;

      el.style.left = `${originX}px`;
      el.style.top = `${originY}px`;
      el.style.setProperty('--tx1', `${tx1.toFixed(1)}px`);
      el.style.setProperty('--ty1', `${ty1.toFixed(1)}px`);
      el.style.setProperty('--tx2', `${tx2.toFixed(1)}px`);
      el.style.setProperty('--ty2', `${ty2.toFixed(1)}px`);
      el.style.setProperty('--rot1', `${Math.round((Math.random() - 0.5) * 26)}deg`);
      el.style.setProperty('--rot2', `${Math.round((Math.random() - 0.5) * 52)}deg`);
      el.style.setProperty('--dur', `${(1.05 + Math.random() * 0.35).toFixed(2)}s`);

      fxLayer.appendChild(el);
      setTimeout(() => el.remove(), 1450);
    }
  }

  function triggerDay4PenguinReaction(btn) {
    if (!btn) return;
    playSparkleTap();
    btn.classList.remove('is-cheering');
    void btn.offsetWidth;
    btn.classList.add('is-cheering');
    const rect = btn.getBoundingClientRect();
    spawnDay4PenguinParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  function buildGoldenPadlockHTML(title, value, isFuture = false) {
    const innerGlyph = isFuture
      ? '<path d="M12 14.5l1 2.1 2.1 1-2.1 1-1 2.1-1-2.1-2.1-1 2.1-1z" fill="#fffdf8"/>'
      : '<circle cx="12" cy="17.2" r="1.7" fill="#fffdf8"/><path d="M12 18.2v2.2" stroke="#fffdf8" stroke-width="1.4" stroke-linecap="round"/>';
    return `
      <div class="day4-padlock-badge">
        <svg class="day4-padlock-icon" viewBox="0 0 24 26" fill="none" aria-hidden="true">
          <path d="M7.2 11.5V8.2a4.8 4.8 0 0 1 9.6 0v3.3" stroke="#9e6b16" stroke-width="2.2" stroke-linecap="round"/>
          <rect x="4" y="11.2" width="16" height="12.5" rx="3.4" fill="url(#padlock-gold)" stroke="#8f6216" stroke-width="1.3"/>
          ${innerGlyph}
          <defs>
            <linearGradient id="padlock-gold" x1="4" y1="11" x2="20" y2="24" gradientUnits="userSpaceOnUse">
              <stop stop-color="#f3d285"/>
              <stop offset="1" stop-color="#d4a24c"/>
            </linearGradient>
          </defs>
        </svg>
        <span class="day4-padlock-text">
          <span class="day4-padlock-title">${title}</span>
          <span class="day4-padlock-value">${value}</span>
        </span>
      </div>
    `;
  }

  function populateDay4FrameCorners() {
    if (!day4GoldenView) return;
    const cornerPairs = [
      { sel: '.day4-corner-tl', html: `${GOLDEN_GIFT_PENGUIN_SVG}<span class="day4-corner-heart">❤️</span>` },
      { sel: '.day4-corner-tr', html: `<span class="day4-corner-heart">❤️</span>${GOLDEN_GIFT_PENGUIN_SVG}` },
      { sel: '.day4-corner-bl', html: `<span class="day4-corner-heart">❤️</span>${GOLDEN_GIFT_PENGUIN_SVG}` },
      { sel: '.day4-corner-br', html: `${GOLDEN_GIFT_PENGUIN_SVG}<span class="day4-corner-heart">❤️</span>` },
    ];
    cornerPairs.forEach(({ sel, html }) => {
      const node = day4GoldenView.querySelector(sel);
      if (node && !node.innerHTML) {
        node.innerHTML = html;
      }
    });
    if (day4PagePenguinSvg && !day4PagePenguinSvg.innerHTML) {
      day4PagePenguinSvg.innerHTML = GOLDEN_GIFT_PENGUIN_SVG;
    }
  }

  function buildDay4MonthCards(paragraphs) {
    if (!Array.isArray(paragraphs) || !paragraphs.length) return [];
    if (paragraphs.length >= 5) {
      return [
        {
          kicker: 'MES 1 DE 3 · ✦',
          greeting: paragraphs[0],
          body: paragraphs[1],
          media: { type: 'video', src: 'musica/amor.mp4' },
          padlock: null,
          signature: '',
        },
        {
          kicker: 'MES 2 DE 3 · ✦',
          greeting: '',
          body: paragraphs[2],
          media: { type: 'image', src: 'img/foto10.jpeg', alt: 'Recuerdo especial del Mes 2' },
          padlock: { title: 'Aniversario', value: '04-09-2026', isFuture: false },
          signature: '',
        },
        {
          kicker: 'MES 3 · FUTURO · ✦',
          greeting: '',
          body: paragraphs[3],
          media: { type: 'image', src: 'img/foto16.jpg', alt: 'Nuestro futuro juntos' },
          padlock: { title: 'Nuestro futuro', value: 'Para siempre ✨', isFuture: true },
          signature: paragraphs[4],
        },
      ];
    }
    return [{ kicker: '3 MESES · ✦', greeting: paragraphs[0] || '', body: paragraphs.slice(1).join('\n\n'), media: null, padlock: null, signature: '' }];
  }

  function renderDay4Card(index, withAnimation = true) {
    if (!activeDay4Cards.length) return;
    stopDay4Video(true);
    activeDay4CardIdx = Math.max(0, Math.min(activeDay4Cards.length - 1, index));
    const card = activeDay4Cards[activeDay4CardIdx];

    if (day4CardKicker) {
      day4CardKicker.textContent = card.kicker;
    }

    if (day4LetterCard) {
      day4LetterCard.classList.remove('is-card-switching');
      if (withAnimation) {
        void day4LetterCard.offsetWidth;
        day4LetterCard.classList.add('is-card-switching');
      }
    }

    if (day4LetterBody) {
      day4LetterBody.innerHTML = '';
      if (card.greeting) {
        const greetEl = document.createElement('p');
        greetEl.className = 'day4-letter-greeting';
        greetEl.textContent = card.greeting;
        day4LetterBody.appendChild(greetEl);
      }
      if (card.body) {
        const p = document.createElement('p');
        p.className = 'day4-letter-paragraph';
        p.textContent = card.body;
        day4LetterBody.appendChild(p);
      }
    }

    if (day4LetterMedia) {
      day4LetterMedia.innerHTML = '';
      if (card.media && card.media.type === 'video') {
        const wrap = document.createElement('div');
        wrap.className = 'day4-media-frame is-video';
        const video = document.createElement('video');
        video.src = card.media.src;
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        video.setAttribute('aria-label', 'Video especial del primer mes');
        video.addEventListener('play', () => {
          if (!video.muted && bgMusic && !bgMusic.paused) {
            pausedByDay4Video = true;
            cancelFade();
            bgMusic.pause();
            updateMusicUI(false);
          }
        });
        video.addEventListener('ended', () => {
          if (pausedByDay4Video) {
            pausedByDay4Video = false;
            playSongConfig(currentSong || getSongForDay(4), 900);
          }
        });
        wrap.appendChild(video);
        day4LetterMedia.appendChild(wrap);
        day4LetterMedia.classList.remove('hidden');
      } else if (card.media && card.media.type === 'image') {
        const wrap = document.createElement('div');
        wrap.className = 'day4-media-frame is-photo';
        const img = document.createElement('img');
        img.src = card.media.src;
        img.alt = card.media.alt || 'Recuerdo especial';
        img.loading = 'lazy';
        wrap.appendChild(img);
        day4LetterMedia.appendChild(wrap);
        day4LetterMedia.classList.remove('hidden');
      } else {
        day4LetterMedia.classList.add('hidden');
      }
    }

    if (day4PadlockSlot) {
      if (card.padlock) {
        day4PadlockSlot.innerHTML = buildGoldenPadlockHTML(
          card.padlock.title,
          card.padlock.value,
          card.padlock.isFuture
        );
        day4PadlockSlot.classList.remove('hidden');
      } else {
        day4PadlockSlot.innerHTML = '';
        day4PadlockSlot.classList.add('hidden');
      }
    }

    if (day4LetterFooter) {
      const hasFooter = Boolean(card.signature);
      day4LetterFooter.classList.toggle('hidden', !hasFooter);
      if (day4LetterSignature && hasFooter) {
        day4LetterSignature.textContent = card.signature;
      }
    }

    if (day4MonthTabs) {
      day4MonthTabs.querySelectorAll('.day4-month-tab').forEach((tab) => {
        const idx = Number(tab.dataset.monthIdx);
        const active = idx === activeDay4CardIdx;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    if (day4CardDots) {
      day4CardDots.querySelectorAll('.day4-card-dot').forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === activeDay4CardIdx);
      });
    }

    if (day4PrevCardBtn) {
      day4PrevCardBtn.disabled = activeDay4CardIdx === 0;
    }
    if (day4NextCardBtn) {
      day4NextCardBtn.disabled = activeDay4CardIdx === activeDay4Cards.length - 1;
    }
  }

  function renderDay4GoldenView(item) {
    populateDay4FrameCorners();
    activeDay4Cards = buildDay4MonthCards(item.parrafos);
    activeDay4CardIdx = 0;
    renderDay4Card(0, false);
    showDay4SealedPanel();
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  /* =========================================================
     PUERTA 5 · NUESTRO PINGÜI-WRAPPED (4 SLIDES)
     ========================================================= */
  function syncPinguibesitosUI() {
    if (day5KissStatNum) {
      day5KissStatNum.textContent = String(pinguibesitosCount);
    }
    if (kissBtn) {
      kissBtn.textContent =
        pinguibesitosCount > 0
          ? `Mandar un pinguibesito 🐧💋 (${pinguibesitosCount})`
          : 'Mandar un pinguibesito 🐧💋';
    }
  }

  function incrementPinguibesitos(triggerEl = null) {
    pinguibesitosCount += 1;
    savePinguibesitosCount();
    syncPinguibesitosUI();
    if (triggerEl) {
      triggerEl.classList.remove('is-bumping');
      void triggerEl.offsetWidth;
      triggerEl.classList.add('is-bumping');
    }
  }

  function getDay5AllPlans() {
    return [...DAY5_DEFAULT_PLANS, ...day5CustomWishes];
  }

  function syncDay5VinylPlayingState() {
    if (!day5VinylGrid) return;
    day5VinylGrid.querySelectorAll('.day5-vinyl-card').forEach((card) => {
      const num = Number(card.dataset.vinylNum);
      const isPlayingThis =
        day5PlayingVinylNum === num &&
        Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted);
      card.classList.toggle('is-playing', isPlayingThis);
    });
  }

  function setDay5VinylCardMarkup(cardBtn, vinyl, revealed) {
    if (revealed) {
      cardBtn.innerHTML = `
        <div class="day5-vinyl-d4-top">
          <span class="day5-vinyl-num-tag">#${vinyl.num}</span>
          <span class="day5-vinyl-d4-rotor" aria-hidden="true">
            <span class="day5-vinyl-d4-sheen"></span>
            <span class="day5-vinyl-d4-label">
              <span class="day5-vinyl-d4-hole"></span>
            </span>
          </span>
        </div>
        <h5 class="day5-vinyl-song-title"></h5>
      `;
      cardBtn.querySelector('.day5-vinyl-song-title').textContent = vinyl.titulo;
      cardBtn.setAttribute('aria-label', `Vinilo ${vinyl.num}: ${vinyl.titulo}`);
    } else {
      cardBtn.innerHTML = `
        <span class="day5-vinyl-seal">
          <span>#${vinyl.num}</span>
          <span class="day5-vinyl-seal-sub">VINILO</span>
        </span>
        <span class="day5-vinyl-front-hint">Toca para revelar</span>
      `;
      cardBtn.setAttribute(
        'aria-label',
        `Vinilo ${vinyl.num} cubierto con sello dorado, toca para revelar`
      );
    }
  }

  function renderDay5VinylsGrid() {
    if (!day5VinylGrid) return;
    day5VinylGrid.innerHTML = '';

    DAY5_WRAPPED_VINYLS.forEach((vinyl) => {
      const revealed = day5RevealedVinyls.includes(vinyl.num);
      const isPlayingThis =
        day5PlayingVinylNum === vinyl.num &&
        Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted);
      const cardBtn = document.createElement('button');
      cardBtn.type = 'button';
      cardBtn.className = `day5-vinyl-card${revealed ? ' is-revealed' : ''}${isPlayingThis ? ' is-playing' : ''}`;
      cardBtn.setAttribute('role', 'listitem');
      cardBtn.dataset.vinylNum = String(vinyl.num);

      setDay5VinylCardMarkup(cardBtn, vinyl, revealed);

      cardBtn.addEventListener('click', () => {
        const isAlreadyRevealed = day5RevealedVinyls.includes(vinyl.num);
        playSparkleTap();

        if (!isAlreadyRevealed) {
          day5RevealedVinyls.push(vinyl.num);
          saveDay5RevealedVinyls();
          cardBtn.classList.add('is-revealed');
          setDay5VinylCardMarkup(cardBtn, vinyl, true);
          const rect = cardBtn.getBoundingClientRect();
          spawnBurstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
          syncDay5VinylsCount();
        } else {
          cardBtn.classList.remove('is-pulsing');
          void cardBtn.offsetWidth;
          cardBtn.classList.add('is-pulsing');
        }

        if (vinyl.audioSrc && vinyl.audioSrc.trim() !== '') {
          if (day5VinylStatus) {
            day5VinylStatus.textContent = '';
            day5VinylStatus.classList.add('hidden');
          }
          day5PlayingVinylNum = vinyl.num;
          playSongConfig({ titulo: vinyl.titulo, src: vinyl.audioSrc.trim(), startAt: 0 }, 900);
          syncDay5VinylPlayingState();
        }
      });

      day5VinylGrid.appendChild(cardBtn);
    });

    syncDay5VinylsCount();
  }

  function syncDay5VinylsCount() {
    if (!day5VinylsCount) return;
    const count = day5RevealedVinyls.filter((num) =>
      DAY5_WRAPPED_VINYLS.some((item) => item.num === num)
    ).length;
    day5VinylsCount.textContent = `${count} / ${DAY5_WRAPPED_VINYLS.length} revelados`;
  }

  function animateJumpingPenguinToCard(cardEl) {
    if (!day5JumpingPenguin || !day5PlansGrid || !cardEl) return;
    const stageRect = day5PlansGrid.getBoundingClientRect();
    const cardRect = cardEl.getBoundingClientRect();
    const targetX = Math.max(4, cardRect.left - stageRect.left + cardRect.width - 42);
    const targetY = Math.max(-10, cardRect.top - stageRect.top - 10);

    day5JumpingPenguin.style.setProperty('--jp-x', `${Math.round(targetX)}px`);
    day5JumpingPenguin.style.setProperty('--jp-y', `${Math.round(targetY)}px`);
    day5JumpingPenguin.classList.remove('hidden', 'is-jumping');
    void day5JumpingPenguin.offsetWidth;
    day5JumpingPenguin.classList.add('is-jumping');

    if (day5JumpTimerId) clearTimeout(day5JumpTimerId);
    day5JumpTimerId = setTimeout(() => {
      day5JumpingPenguin.classList.add('hidden');
      day5JumpingPenguin.classList.remove('is-jumping');
      day5JumpTimerId = null;
    }, 640);
  }

  function syncDay5PlansCount() {
    if (!day5PlansCount) return;
    const validIds = new Set(getDay5AllPlans().map((p) => p.id));
    const count = day5MarkedPlans.filter((id) => validIds.has(id)).length;
    day5PlansCount.textContent =
      count === 1 ? '1 favorito elegido' : `${count} favoritos elegidos`;
  }

  function renderDay5PlansGrid() {
    if (!day5PlansGrid) return;
    day5PlansGrid.innerHTML = '';
    const allPlans = getDay5AllPlans();

    allPlans.forEach((plan) => {
      const isFav = day5MarkedPlans.includes(plan.id);
      const isCustom = Boolean(plan.custom);

      const cardEl = document.createElement('div');
      cardEl.className = `day5-plan-card${isFav ? ' is-favorite' : ''}`;
      cardEl.setAttribute('role', 'listitem');
      cardEl.setAttribute('tabindex', '0');
      cardEl.setAttribute('aria-pressed', isFav ? 'true' : 'false');

      const badgeHTML = isFav
        ? '<span class="day5-fav-badge">★ Favorito</span>'
        : '';

      cardEl.innerHTML = `
        <div class="day5-plan-top">
          <span class="day5-plan-icon" aria-hidden="true">${plan.icono || '🌟'}</span>
          ${badgeHTML}
        </div>
        <p class="day5-plan-title"></p>
      `;

      cardEl.querySelector('.day5-plan-title').textContent = plan.titulo;

      if (isCustom) {
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'day5-plan-remove';
        removeBtn.setAttribute('aria-label', `Quitar deseo ${plan.titulo}`);
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          day5CustomWishes = day5CustomWishes.filter((w) => w.id !== plan.id);
          day5MarkedPlans = day5MarkedPlans.filter((id) => id !== plan.id);
          saveDay5CustomWishes();
          saveDay5MarkedPlans();
          renderDay5PlansGrid();
        });
        cardEl.appendChild(removeBtn);
      }

      const togglePlan = () => {
        const idx = day5MarkedPlans.indexOf(plan.id);
        const nowFav = idx === -1;
        if (nowFav) {
          day5MarkedPlans.push(plan.id);
          playMagicBell();
        } else {
          day5MarkedPlans.splice(idx, 1);
          playSparkleTap();
        }
        saveDay5MarkedPlans();
        renderDay5PlansGrid();

        if (nowFav) {
          const updatedCard = day5PlansGrid.querySelector(`[data-plan-id="${plan.id}"]`);
          if (updatedCard) {
            animateJumpingPenguinToCard(updatedCard);
            const rect = updatedCard.getBoundingClientRect();
            spawnBurstParticles(rect.left + rect.width * 0.78, rect.top + 14);
          }
        }
      };

      cardEl.dataset.planId = plan.id;
      cardEl.addEventListener('click', togglePlan);
      cardEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          togglePlan();
        }
      });

      day5PlansGrid.appendChild(cardEl);
    });

    syncDay5PlansCount();
  }

  function setDay5Slide(targetIdx) {
    if (!day5WrappedView) return;
    const totalSlides = 4;
    day5SlideIdx = Math.max(0, Math.min(totalSlides - 1, targetIdx));

    const slides = day5WrappedView.querySelectorAll('.day5-slide');
    slides.forEach((slideEl, idx) => {
      const isActive = idx === day5SlideIdx;
      slideEl.classList.toggle('is-active', isActive);
      slideEl.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });

    if (day5ProgressBar) {
      day5ProgressBar.querySelectorAll('.day5-progress-seg').forEach((seg, idx) => {
        seg.classList.toggle('is-active', idx === day5SlideIdx);
        seg.classList.toggle('is-complete', idx < day5SlideIdx);
        seg.setAttribute('aria-selected', idx === day5SlideIdx ? 'true' : 'false');
      });
    }

    if (day5PrevBtn) day5PrevBtn.disabled = day5SlideIdx === 0;
    if (day5NextBtn) day5NextBtn.disabled = day5SlideIdx === totalSlides - 1;
    if (day5SlideIndicator) {
      day5SlideIndicator.textContent = `${day5SlideIdx + 1} / ${totalSlides}`;
    }

    const modalCardEl = dayModal ? dayModal.querySelector('.modal-card') : null;
    if (modalCardEl) modalCardEl.scrollTop = 0;
  }

  function handleDay5FirstInteractionAudio(e) {
    if (activeModalDay !== 5 || !bgMusic) {
      unbindDay5FirstInteractionAudio();
      return;
    }
    if (e && e.target && e.target.closest && e.target.closest('#day5-audio-btn')) {
      unbindDay5FirstInteractionAudio();
      return;
    }
    if (bgMusic.paused || bgMusic.muted) {
      playSongForDay(5);
    }
    unbindDay5FirstInteractionAudio();
  }

  function bindDay5FirstInteractionAudio() {
    if (day5FirstTapAudioBound) return;
    day5FirstTapAudioBound = true;
    document.addEventListener('pointerdown', handleDay5FirstInteractionAudio, { capture: true, once: true });
    document.addEventListener('keydown', handleDay5FirstInteractionAudio, { capture: true, once: true });
  }

  function unbindDay5FirstInteractionAudio() {
    if (!day5FirstTapAudioBound) return;
    day5FirstTapAudioBound = false;
    document.removeEventListener('pointerdown', handleDay5FirstInteractionAudio, { capture: true });
    document.removeEventListener('keydown', handleDay5FirstInteractionAudio, { capture: true });
  }

  function openDay5WrappedView() {
    const coverImg = document.querySelector('#day5-wrapped-view .day5-cover-photo');
    if (coverImg) {
      coverImg.src = 'image_9d2be4.jpg';
    }
    day5SlideIdx = 0;
    day5PlayingVinylNum = null;
    setDay5Slide(0);
    syncPinguibesitosUI();
    renderDay5VinylsGrid();
    renderDay5PlansGrid();
    playSongForDay(5);
    if (!bgMusic || bgMusic.paused || bgMusic.muted) {
      bindDay5FirstInteractionAudio();
    }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  /* =========================================================
     PUERTA 6 · MI WISH LIST DE NAVIDAD
     ========================================================= */
  const DAY6_INSPIRATIONS = {
    'Para lucir': ['Suéter calentito', 'Aretes dorados', 'Pijama navideña', 'Bufanda suave'],
    Hobbies: ['Libro nuevo', 'Set de acuarelas', 'Audífonos', 'Libreta bonita'],
    Antojos: ['Chocolates artesanales', 'Matcha o café', 'Postre favorito', 'Gomitas'],
    'Planes juntos': ['Noche de películas', 'Cena romántica', 'Picnic al atardecer', 'Escapada de finde'],
  };

  const DAY6_CAT_REACTIONS = {
    'Para lucir': '¡Algo hermoso para que brilles aún más! ✨👗',
    Hobbies: '¡Me encanta apoyar lo que disfrutas hacer! 🎨📚',
    Antojos: '¡Mmm, qué rico! Anota tu antojo favorito 🍫☕',
    'Planes juntos': '¡Los mejores regalos son momentos juntos! 🐧💛',
  };

  function setDay6PenguinNote(message) {
    if (!day6PenguinNote) return;
    day6PenguinNote.textContent = message;
    day6PenguinNote.classList.remove('is-reacting');
    void day6PenguinNote.offsetWidth;
    day6PenguinNote.classList.add('is-reacting');
  }

  function renderDay6InspirationChips() {
    if (!day6InspirationChips) return;
    day6InspirationChips.innerHTML = '';
    const ideas = DAY6_INSPIRATIONS[day6SelectedCategory] || [];
    ideas.forEach((idea) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'day6-chip-btn';
      chip.textContent = `+ ${idea}`;
      chip.addEventListener('click', () => {
        playSparkleTap();
        if (day6WishName) {
          day6WishName.value = idea;
          day6WishName.focus();
        }
      });
      day6InspirationChips.appendChild(chip);
    });
  }

  function celebrateDay6SantaPenguin() {
    if (!day6SantaPenguin) return;
    day6SantaPenguin.classList.remove('is-celebrating');
    void day6SantaPenguin.offsetWidth;
    day6SantaPenguin.classList.add('is-celebrating');
    const rect = day6SantaPenguin.getBoundingClientRect();
    spawnBurstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  function renderDay6Wishlist() {
    if (!day6WishlistGrid) return;
    day6WishlistGrid.innerHTML = '';

    const count = day6WishlistItems.length;
    if (day6WishlistCount) {
      day6WishlistCount.textContent = count === 1 ? '1 deseo' : `${count} deseos`;
    }
    if (day6TopFavStatus) {
      const topFav = day6WishlistItems.find((w) => w.isTopFav);
      day6TopFavStatus.textContent = topFav
        ? `⭐ Favorito #1: ${topFav.nombre}`
        : '⭐ Elige tu Favorito #1';
    }
    if (day6EmptyState) {
      day6EmptyState.classList.toggle('hidden', count > 0);
    }

    day6WishlistItems.forEach((wish) => {
      const card = document.createElement('article');
      card.className = `day6-wish-card${wish.isTopFav ? ' is-top-fav' : ''}`;
      card.setAttribute('role', 'listitem');

      card.innerHTML = `
        <div class="day6-wish-top">
          <span class="day6-wish-cat"></span>
          <button type="button" class="day6-wish-del-btn" aria-label="Eliminar deseo">×</button>
        </div>
        <h5 class="day6-wish-title"></h5>
        <p class="day6-wish-illusion"></p>
        <p class="day6-wish-details"></p>
        <button type="button" class="day6-fav-btn"></button>
      `;

      card.querySelector('.day6-wish-cat').textContent = wish.categoria;
      card.querySelector('.day6-wish-title').textContent = wish.nombre;
      card.querySelector('.day6-wish-illusion').textContent = wish.ilusion;

      const detailsEl = card.querySelector('.day6-wish-details');
      if (wish.detalles && wish.detalles.trim() !== '') {
        detailsEl.textContent = wish.detalles;
      } else {
        detailsEl.classList.add('hidden');
      }

      const favBtn = card.querySelector('.day6-fav-btn');
      favBtn.textContent = wish.isTopFav ? '👑 Favorito #1' : '☆ Elegir Favorito #1';
      favBtn.addEventListener('click', () => {
        const nextState = !wish.isTopFav;
        day6WishlistItems = day6WishlistItems.map((item) => ({
          ...item,
          isTopFav: item.id === wish.id ? nextState : false,
        }));
        saveDay6Wishlist();
        renderDay6Wishlist();
        if (nextState) {
          playMagicBell();
          setDay6PenguinNote(`👑 ¡"${wish.nombre}" es oficialmente tu Favorito #1! ✨`);
          const rect = card.getBoundingClientRect();
          spawnBurstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
        } else {
          playSparkleTap();
        }
      });

      card.querySelector('.day6-wish-del-btn').addEventListener('click', () => {
        playSparkleTap();
        day6WishlistItems = day6WishlistItems.filter((item) => item.id !== wish.id);
        saveDay6Wishlist();
        renderDay6Wishlist();
      });

      day6WishlistGrid.appendChild(card);
    });
  }

  function getAll30Tracks() {
    const first20 = DAY4_VINYL_TRACKS.map((t) => ({
      num: String(t.num).padStart(2, '0'),
      titulo: t.titulo,
      artista: t.artista || '',
      src: t.src,
      startAt: t.startAt || 0,
    }));
    const next10 = DAY5_WRAPPED_VINYLS.map((t) => ({
      num: String(t.num).padStart(2, '0'),
      titulo: t.titulo,
      artista: '',
      src: t.audioSrc,
      startAt: 0,
    }));
    const doorExtras = [
      { num: '31', titulo: doorTracks.door6.titulo, artista: 'Taylor Swift', src: doorTracks.door6.src, startAt: 0 },
      { num: '32', titulo: 'Honey', artista: 'Taylor Swift', src: doorTracks.door7.src, startAt: 0 },
    ];
    return [...first20, ...next10, ...doorExtras];
  }

  function populateDay6SongSelect() {
    if (!day6SongSelect || day6SongSelect.options.length > 0) return;
    const allTracks = getAll30Tracks();
    allTracks.forEach((track, idx) => {
      const opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = track.artista
        ? `${track.num}. ${track.titulo} — ${track.artista}`
        : `${track.num}. ${track.titulo}`;
      day6SongSelect.appendChild(opt);
    });
  }

  function getActiveDay6TrackIndex() {
    const allTracks = getAll30Tracks();
    if (!currentSong) return 0;
    const idx = allTracks.findIndex((t) => t.src === currentSong.src);
    return idx !== -1 ? idx : 0;
  }

  function syncDay6MusicUI(isPlaying) {
    if (!day6MusicBar) return;
    populateDay6SongSelect();
    const allTracks = getAll30Tracks();
    const activeIdx = getActiveDay6TrackIndex();
    const matched = allTracks[activeIdx];

    day6MusicBar.classList.toggle('is-playing', Boolean(isPlaying));
    if (day6PlaySongBtn) {
      day6PlaySongBtn.textContent = isPlaying ? '❚❚' : '▶';
      day6PlaySongBtn.setAttribute('aria-label', isPlaying ? 'Pausar canción' : 'Reproducir canción');
    }
    if (day6NowSong) {
      if (currentSong && currentSong.titulo) {
        day6NowSong.textContent = isPlaying
          ? `♪ ${currentSong.titulo}`
          : `${currentSong.titulo} (en pausa)`;
      } else if (matched) {
        day6NowSong.textContent = `${matched.num}. ${matched.titulo}`;
      }
    }
    if (day6SongSelect && currentSong) {
      const idx = allTracks.findIndex((t) => t.src === currentSong.src);
      if (idx !== -1) {
        day6SongSelect.value = String(idx);
      }
    }
  }

  function selectDay6TrackByIndex(idx) {
    const allTracks = getAll30Tracks();
    if (!allTracks.length) return;
    const safeIdx = (idx + allTracks.length) % allTracks.length;
    const track = allTracks[safeIdx];
    playSongConfig({ titulo: track.titulo, src: track.src, startAt: track.startAt || 0 }, 900);
    syncDay6MusicUI(true);
  }

  function openDay6WishlistView() {
    populateDay6SongSelect();
    renderDay6InspirationChips();
    renderDay6Wishlist();
    playSongForDay(6);
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  /* =========================================================
     PUERTA 7 · LOS 5 SENTIDOS DE NOSOTROS (EDITABLE)
     ========================================================= */
  const DAY7_SENSES = [
    {
      id: 'vista',
      nombre: 'Vista',
      icono: '👀',
      foto: 'image_734aa0.jpg',
      mensaje: 'Amo perderme en tus ojitos lindos y en esa sonrisa que me ilumina hasta el día más largo ✨',
    },
    {
      id: 'tacto',
      nombre: 'Tacto',
      icono: '🤍',
      foto: 'image_7364ac.jpg',
      mensaje: 'Tomarte de la mano, abrazarte fuerte y sentir tu calor cerca de mí es mi lugar seguro en el mundo 🐧',
    },
    {
      id: 'olfato',
      nombre: 'Olfato',
      icono: '🌹',
      foto: 'image_736941.jpg',
      mensaje: 'Tu aroma mezclado con flores y momentos juntos se queda grabado en mi memoria para siempre 💐',
    },
    {
      id: 'gusto',
      nombre: 'Gusto',
      icono: '💋',
      foto: 'image_736965.jpg',
      mensaje: 'Desde nuestros panqueques de oreo hasta cada pinguibesito tuyo, contigo todo sabe más dulce ❤️',
    },
    {
      id: 'oido',
      nombre: 'Oído',
      icono: '🎶',
      foto: 'image_736985.jpg',
      mensaje: 'Tu risa, el acento de tu voz y nuestras canciones favoritas son mi melodía preferida de todo el año 🎵',
    },
  ];

  function celebrateDay7SantaPenguin() {
    if (!day7SantaPenguin) return;
    day7SantaPenguin.classList.remove('is-celebrating');
    void day7SantaPenguin.offsetWidth;
    day7SantaPenguin.classList.add('is-celebrating');
    const rect = day7SantaPenguin.getBoundingClientRect();
    spawnBurstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  const DAY7_FINALE_TEXT =
    'Lo descubriste amorcito cada vez que estoy contigo siento todo eso con mis 5 sentidos y me encanta porque siempre cada vez que veo tus fotos o te veo por llamada recuerdo lo hermoso que es estar a tu lado y lo mucho que me encantaría que te quedes toda mi vida\n\nte amo mi pinguicolochita ❤️';

  function syncDay7Progress(justUnlocked = false) {
    const count = day7DiscoveredSenses.length;
    const total = DAY7_SENSES.length;
    const allDone = count >= total;

    if (day7SensesProgress) {
      day7SensesProgress.textContent = `${count} / ${total} sentidos descubiertos`;
    }
    if (day7FinaleLocked) {
      day7FinaleLocked.classList.toggle('hidden', allDone);
    }
    if (day7FinaleLockText) {
      day7FinaleLockText.textContent = `Sorpresa final bloqueada (${count} / ${total} sentidos)`;
    }
    if (day7FinaleCard) {
      day7FinaleCard.classList.toggle('hidden', !allDone);
      if (allDone && justUnlocked) {
        day7FinaleCard.classList.remove('is-just-unlocked');
        void day7FinaleCard.offsetWidth;
        day7FinaleCard.classList.add('is-just-unlocked');
        playMagicBell();
        celebrateDay7SantaPenguin();
      }
    }
  }

  function closeDay7Lightbox() {
    if (day7Lightbox) {
      day7Lightbox.classList.add('hidden');
    }
  }

  function openDay7Lightbox(idx) {
    if (!day7Lightbox || !DAY7_SENSES.length) return;
    activeDay7LightboxIdx = (idx + DAY7_SENSES.length) % DAY7_SENSES.length;
    const sense = DAY7_SENSES[activeDay7LightboxIdx];

    const wasAllDone = day7DiscoveredSenses.length >= DAY7_SENSES.length;
    const isNew = !day7DiscoveredSenses.includes(sense.id);
    if (isNew) {
      day7DiscoveredSenses.push(sense.id);
      saveDay7Senses();
      playMagicBell();
      celebrateDay7SantaPenguin();
      if (day7SenseToast) {
        const remaining = DAY7_SENSES.length - day7DiscoveredSenses.length;
        day7SenseToast.textContent =
          remaining > 0
            ? `✨ ¡Descubriste ${sense.nombre}! Te faltan ${remaining} para tu sorpresa dorada 💛`
            : '🌟 ¡Completaste los 5 sentidos! Desbloqueaste tu Sorpresa Dorada Final 💛';
        day7SenseToast.classList.remove('hidden');
      }
    } else {
      playSparkleTap();
      celebrateDay7SantaPenguin();
    }

    const justUnlocked = !wasAllDone && day7DiscoveredSenses.length >= DAY7_SENSES.length;
    if (justUnlocked && day7FinaleCard) {
      const rect = day7FinaleCard.getBoundingClientRect();
      spawnDay4GoldenBurst(rect.left + rect.width / 2 || window.innerWidth / 2, rect.top || window.innerHeight / 2);
    }
    renderDay7SensesGrid(justUnlocked);

    if (day7LbImg) {
      day7LbImg.src = sense.foto;
      day7LbImg.alt = `${sense.nombre} - Nosotros`;
    }
    if (day7LbTitle) {
      day7LbTitle.textContent = `${sense.icono} ${sense.nombre}`;
    }
    if (day7LbCounter) {
      day7LbCounter.textContent = `${activeDay7LightboxIdx + 1} / ${DAY7_SENSES.length}`;
      day7LbCounter.classList.remove('hidden');
    }
    if (day7LbMsg) {
      day7LbMsg.textContent = sense.mensaje;
    }
    if (day7LbNav) {
      day7LbNav.classList.remove('hidden');
    }
    day7Lightbox.classList.remove('hidden');
  }

  function openDay7FinaleLightbox() {
    if (!day7Lightbox) return;
    playSparkleTap();
    if (day7LbImg) {
      day7LbImg.src = 'image_933304.jpg';
      day7LbImg.alt = 'Nosotros - Sorpresa Dorada Final';
    }
    if (day7LbTitle) {
      day7LbTitle.textContent = '✦ Sorpresa Dorada Final';
    }
    if (day7LbCounter) {
      day7LbCounter.classList.add('hidden');
    }
    if (day7LbMsg) {
      day7LbMsg.textContent = DAY7_FINALE_TEXT;
    }
    if (day7LbNav) {
      day7LbNav.classList.add('hidden');
    }
    day7Lightbox.classList.remove('hidden');
  }

  function renderDay7SensesGrid(justUnlocked = false) {
    if (!day7SensesGrid) return;
    day7SensesGrid.innerHTML = '';

    DAY7_SENSES.forEach((sense, idx) => {
      const discovered = day7DiscoveredSenses.includes(sense.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `day7-sense-card${discovered ? ' is-discovered' : ''}`;
      card.setAttribute('role', 'listitem');
      card.setAttribute('aria-label', `${sense.nombre}: ${discovered ? 'Descubierto' : 'Tocar para abrir'}`);

      card.innerHTML = `
        <div class="day7-sense-media">
          <img class="day7-sense-img" src="${sense.foto}" alt="${sense.nombre} - Nosotros" loading="lazy" />
          <div class="day7-sense-scrim" aria-hidden="true"></div>
          <span class="day7-sense-badge">${sense.icono} ${sense.nombre}</span>
        </div>
        <div class="day7-sense-body">
          <span class="day7-sense-seal">${discovered ? 'Descubierto ✦' : 'Tocar para abrir'}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        openDay7Lightbox(idx);
      });

      day7SensesGrid.appendChild(card);
    });

    syncDay7Progress(justUnlocked);
  }

  function openDay7SensesView() {
    renderDay7SensesGrid();
    if (day7AnswerInput) {
      day7AnswerInput.value = day7SavedAnswer;
    }
    if (day7AnswerSavedMsg) {
      day7AnswerSavedMsg.classList.add('hidden');
    }
    playSongForDay(7);
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  function openDayModal(item) {
    activeModalDay = item.dia;
    const hasTitle = item.titulo && item.titulo.trim() !== '';
    const hasMessage = item.mensaje && item.mensaje.trim() !== '';
    const hasImage = item.imagen && item.imagen.trim() !== '';
    const hasLink = item.link && item.link.trim() !== '';
    const hasScrapbook = Array.isArray(item.tarjetas) && item.tarjetas.length > 0;
    const hasDay4Golden =
      item.tema === 'golden-letter' ||
      (item.dia === 4 && Array.isArray(item.parrafos) && item.parrafos.length > 0);
    const hasDay5Wrapped = item.tema === 'wrapped' || item.dia === 5;
    const hasDay6Wishlist = item.tema === 'wishlist' || item.dia === 6;
    const hasDay7Senses = item.tema === 'senses' || item.dia === 7;
    const hasPages = Array.isArray(item.paginas) && item.paginas.length > 0;

    document.body.classList.toggle('modal-scrapbook-open', hasScrapbook);

    const modalCardEl = dayModal.querySelector('.modal-card');
    if (modalCardEl) {
      modalCardEl.classList.toggle('theme-scrapbook', hasScrapbook);
      modalCardEl.classList.toggle('theme-day4-golden', hasDay4Golden);
      modalCardEl.classList.toggle('theme-day5-wrapped', hasDay5Wrapped);
      modalCardEl.classList.toggle('theme-day6-wishlist', hasDay6Wishlist);
      modalCardEl.classList.toggle('theme-day7-senses', hasDay7Senses);
    }

    modalDayBadge.textContent = hasScrapbook
      ? `Día ${item.dia} · ${item.dia} de diciembre`
      : item.etiqueta
        ? `Día ${item.dia} · ${item.dia} de diciembre · ${item.etiqueta}`
        : `Día ${item.dia} · ${item.dia} de diciembre`;

    modalTitle.textContent = hasTitle ? item.titulo : `Sorpresa del Día ${item.dia}`;

    if (hasDay7Senses && day7SensesView) {
      stopGoldenEmblemTimer();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day7SensesView.classList.remove('hidden');
      openDay7SensesView();
    } else if (hasDay6Wishlist && day6WishlistView) {
      stopGoldenEmblemTimer();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day6WishlistView.classList.remove('hidden');
      openDay6WishlistView();
    } else if (hasDay5Wrapped && day5WrappedView) {
      stopGoldenEmblemTimer();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day5WrappedView.classList.remove('hidden');
      openDay5WrappedView();
    } else if (hasDay4Golden && day4GoldenView) {
      stopGoldenEmblemTimer();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day4GoldenView.classList.remove('hidden');
      renderDay4GoldenView(item);
    } else if (hasScrapbook && scrapbookGallery) {
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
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
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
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
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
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
    clearDay4OpenTimer();
    stopDay4Video(false);
    pausedByDay4Video = false;
    isVinylPanelOpen = false;
    stopVinylBeatLoop();
    clearDay4PhraseTimer();
    clearDay4DanceHeartsTimer();
    clearDay4DanceSnowTimer();
    unbindDay5FirstInteractionAudio();
    day5PlayingVinylNum = null;
    if (day5JumpTimerId) {
      clearTimeout(day5JumpTimerId);
      day5JumpTimerId = null;
    }
    if (day5JumpingPenguin) {
      day5JumpingPenguin.classList.add('hidden');
      day5JumpingPenguin.classList.remove('is-jumping');
    }
    if (bgMusic) bgMusic.loop = true;
    stopGoldenEmblemTimer();
    activeModalDay = null;
    viewingGoldenGift = false;
    activeScrapItems = null;
    activeGoldenGift = null;
    if (day4GoldenView) day4GoldenView.classList.add('hidden');
    if (day5WrappedView) day5WrappedView.classList.add('hidden');
    if (day6WishlistView) day6WishlistView.classList.add('hidden');
    if (day7SensesView) day7SensesView.classList.add('hidden');
    document.body.classList.remove('modal-scrapbook-open');
    const modalCardEl = dayModal.querySelector('.modal-card');
    if (modalCardEl) {
      modalCardEl.classList.remove(
        'theme-scrapbook',
        'theme-day4-golden',
        'theme-day5-wrapped',
        'theme-day6-wishlist',
        'theme-day7-senses',
        'is-vinyl-open'
      );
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
      incrementPinguibesitos(day5KissStatCard);

      if (activeModalDay === 3 || activeModalDay === 4) {
        const waMsg =
          activeModalDay === 4
            ? DAY4_KISS_MSG
            : viewingGoldenGift || loadDay3GoldenOpened()
              ? DAY3_GOLDEN_KISS_MSG
              : DAY3_COLLAGE_KISS_MSG;
        const waUrl = buildWhatsAppUrl(waMsg);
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

  if (day4AudioBtn && bgMusic) {
    day4AudioBtn.addEventListener('click', toggleBackgroundMusic);
  }

  if (day5AudioBtn && bgMusic) {
    day5AudioBtn.addEventListener('click', () => {
      unbindDay5FirstInteractionAudio();
      if (!currentSong || currentSong.src !== cancionesPorDia[5].src) {
        day5PlayingVinylNum = null;
        playSongForDay(5);
        syncDay5VinylPlayingState();
      } else {
        toggleBackgroundMusic();
      }
    });
  }

  if (day5ProgressBar) {
    day5ProgressBar.addEventListener('click', (e) => {
      const seg = e.target.closest('.day5-progress-seg');
      if (!seg) return;
      const idx = Number(seg.dataset.slideTarget);
      if (Number.isInteger(idx) && idx !== day5SlideIdx) {
        playSparkleTap();
        setDay5Slide(idx);
      }
    });
  }

  if (day5PrevBtn) {
    day5PrevBtn.addEventListener('click', () => {
      if (day5SlideIdx > 0) {
        playSparkleTap();
        setDay5Slide(day5SlideIdx - 1);
      }
    });
  }

  if (day5NextBtn) {
    day5NextBtn.addEventListener('click', () => {
      if (day5SlideIdx < 3) {
        playSparkleTap();
        setDay5Slide(day5SlideIdx + 1);
      }
    });
  }

  if (day5SlidesStage) {
    let day5SwipeStartX = 0;
    day5SlidesStage.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        day5SwipeStartX = e.touches[0].clientX;
      }
    }, { passive: true });

    day5SlidesStage.addEventListener('touchend', (e) => {
      if (activeModalDay !== 5 || !e.changedTouches || !e.changedTouches.length) return;
      if (e.target && e.target.closest && e.target.closest('input, button, form')) return;
      const diffX = e.changedTouches[0].clientX - day5SwipeStartX;
      if (Math.abs(diffX) < 48) return;
      if (diffX < 0 && day5SlideIdx < 3) {
        playSparkleTap();
        setDay5Slide(day5SlideIdx + 1);
      } else if (diffX > 0 && day5SlideIdx > 0) {
        playSparkleTap();
        setDay5Slide(day5SlideIdx - 1);
      }
    }, { passive: true });
  }

  if (day5PenguinHeroBtn) {
    day5PenguinHeroBtn.addEventListener('click', () => {
      playSparkleTap();
      day5GreetingIdx = (day5GreetingIdx + 1) % DAY5_PENGUIN_GREETINGS.length;
      if (day5PenguinGreeting) {
        day5PenguinGreeting.textContent = DAY5_PENGUIN_GREETINGS[day5GreetingIdx];
      }
      day5PenguinHeroBtn.classList.add('is-excited');
      setTimeout(() => day5PenguinHeroBtn.classList.remove('is-excited'), 900);
      const rect = day5PenguinHeroBtn.getBoundingClientRect();
      spawnBurstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
    });
  }

  if (day5KissStatCard) {
    const triggerStatKiss = () => {
      playMagicBell();
      spawnKissShower();
      incrementPinguibesitos(day5KissStatCard);
    };
    day5KissStatCard.addEventListener('click', triggerStatKiss);
    day5KissStatCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerStatKiss();
      }
    });
  }

  if (day5WishForm && day5WishInput) {
    day5WishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = day5WishInput.value.trim();
      if (!text) return;

      const newWish = {
        id: `wish-${Date.now()}`,
        titulo: text,
        icono: '💫',
        custom: true,
      };
      day5CustomWishes.push(newWish);
      day5MarkedPlans.push(newWish.id);
      saveDay5CustomWishes();
      saveDay5MarkedPlans();
      day5WishInput.value = '';

      playMagicBell();
      renderDay5PlansGrid();

      const addedCard = day5PlansGrid
        ? day5PlansGrid.querySelector(`[data-plan-id="${newWish.id}"]`)
        : null;
      if (addedCard) {
        animateJumpingPenguinToCard(addedCard);
        const rect = addedCard.getBoundingClientRect();
        spawnBurstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
    });
  }

  if (day5WaBtn) {
    day5WaBtn.addEventListener('click', () => {
      playMagicBell();
      const allPlans = getDay5AllPlans();
      const selectedPlans = allPlans.filter((p) => day5MarkedPlans.includes(p.id));
      const customWishesOnly = day5CustomWishes.filter((w) => !day5MarkedPlans.includes(w.id));

      const lines = [
        'Hola mi amor 🐧💛 Acabo de ver nuestra Puerta 5 · Pingüi-Wrapped y estas son mis elecciones:',
        '',
      ];

      if (selectedPlans.length > 0) {
        lines.push('✨ Planes favoritos:');
        selectedPlans.forEach((p) => {
          lines.push(`• ${p.icono || '🌟'} ${p.titulo}`);
        });
      } else {
        lines.push('✨ Todavía quiero elegir mis planes contigo (¡todos suenan increíbles!)');
      }

      if (customWishesOnly.length > 0) {
        lines.push('');
        lines.push('💫 Deseos que agregué:');
        customWishesOnly.forEach((w) => {
          lines.push(`• ${w.titulo}`);
        });
      }

      lines.push('');
      lines.push(`📀 Vinilos revelados: ${day5RevealedVinyls.length} / ${DAY5_WRAPPED_VINYLS.length}`);
      lines.push(`💋 Pinguibesitos acumulados: ${pinguibesitosCount}`);

      const waUrl = buildWhatsAppUrl(lines.join('\n'));
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (day6CatPills) {
    day6CatPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.day6-pill-btn');
      if (!btn) return;
      day6SelectedCategory = btn.dataset.cat || 'Para lucir';
      day6CatPills.querySelectorAll('.day6-pill-btn').forEach((pill) => {
        const selected = pill === btn;
        pill.classList.toggle('is-selected', selected);
        pill.setAttribute('aria-checked', selected ? 'true' : 'false');
      });
      renderDay6InspirationChips();
      setDay6PenguinNote(DAY6_CAT_REACTIONS[day6SelectedCategory] || '¡Qué buena elección! 🐧✨');
      playSparkleTap();
    });
  }

  if (day6IllusionPills) {
    day6IllusionPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.day6-pill-btn');
      if (!btn) return;
      day6SelectedIllusion = btn.dataset.illusion || 'Súper deseo ✨';
      day6IllusionPills.querySelectorAll('.day6-pill-btn').forEach((pill) => {
        const selected = pill === btn;
        pill.classList.toggle('is-selected', selected);
        pill.setAttribute('aria-checked', selected ? 'true' : 'false');
      });
      playSparkleTap();
    });
  }

  if (day6WishForm && day6WishName) {
    day6WishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = day6WishName.value.trim();
      if (!nombre) return;
      const detalles = day6WishDetails ? day6WishDetails.value.trim() : '';

      day6WishlistItems.unshift({
        id: `d6-${Date.now()}`,
        categoria: day6SelectedCategory,
        nombre,
        ilusion: day6SelectedIllusion,
        detalles,
        isTopFav: day6WishlistItems.length === 0,
      });
      saveDay6Wishlist();
      day6WishName.value = '';
      if (day6WishDetails) day6WishDetails.value = '';

      playMagicBell();
      celebrateDay6SantaPenguin();
      setDay6PenguinNote(`¡Anotado! "${nombre}" ya brilla en tu Wish List ✨🐧`);
      renderDay6Wishlist();
    });
  }

  if (day6SongSelect) {
    day6SongSelect.addEventListener('change', () => {
      playSparkleTap();
      selectDay6TrackByIndex(Number(day6SongSelect.value));
    });
  }

  if (day6PlaySongBtn) {
    day6PlaySongBtn.addEventListener('click', () => {
      playSparkleTap();
      if (currentSong && bgMusic && bgMusic.getAttribute('src')) {
        toggleBackgroundMusic();
      } else {
        const idx = day6SongSelect ? Number(day6SongSelect.value) || 0 : 0;
        selectDay6TrackByIndex(idx);
      }
    });
  }

  if (day6PrevSongBtn) {
    day6PrevSongBtn.addEventListener('click', () => {
      playSparkleTap();
      selectDay6TrackByIndex(getActiveDay6TrackIndex() - 1);
    });
  }

  if (day6NextSongBtn) {
    day6NextSongBtn.addEventListener('click', () => {
      playSparkleTap();
      selectDay6TrackByIndex(getActiveDay6TrackIndex() + 1);
    });
  }

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function loadLocalImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = (err) => reject(err || new Error(`No se pudo cargar ${src}`));
      img.src = src;
    });
  }

  function drawCanvasSantaBaby(ctx, cx, cy, scale = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // Sombra suave
    ctx.fillStyle = 'rgba(74, 53, 32, 0.14)';
    ctx.beginPath();
    ctx.ellipse(0, 40, 24, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Patitas
    ctx.fillStyle = '#E5A238';
    ctx.strokeStyle = '#4A3520';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(-11, 36, 8, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(11, 36, 8, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cuerpo café y pancita crema
    ctx.fillStyle = '#4A3520';
    ctx.beginPath();
    ctx.ellipse(0, 12, 24, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FDF8EE';
    ctx.beginPath();
    ctx.ellipse(0, 15, 16, 19, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cabecita
    ctx.fillStyle = '#4A3520';
    ctx.beginPath();
    ctx.arc(0, -11, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FDF8EE';
    ctx.beginPath();
    ctx.ellipse(0, -8, 15, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Gorrito navideño rojo
    ctx.fillStyle = '#B6343B';
    ctx.strokeStyle = '#4A3520';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-16, -24);
    ctx.quadraticCurveTo(-4, -44, 18, -30);
    ctx.lineTo(15, -22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Borde crema y pompón del gorrito
    drawRoundedRectPath(ctx, -18, -26, 34, 7, 3.5);
    ctx.fillStyle = '#FDF8EE';
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(19, -29, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bufanda dorada
    drawRoundedRectPath(ctx, -16, 4, 32, 7.5, 3.5);
    ctx.fillStyle = '#C59B27';
    ctx.fill();
    ctx.stroke();

    // Ojitos, mejillas y piquito
    ctx.fillStyle = '#2f2012';
    ctx.beginPath();
    ctx.arc(-7, -10, 2.7, 0, Math.PI * 2);
    ctx.arc(7, -10, 2.7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(232, 140, 148, 0.65)';
    ctx.beginPath();
    ctx.ellipse(-13, -5, 4, 2.3, 0, 0, Math.PI * 2);
    ctx.ellipse(13, -5, 4, 2.3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#E5A238';
    ctx.beginPath();
    ctx.moveTo(-4, -6);
    ctx.lineTo(4, -6);
    ctx.lineTo(0, -1);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  async function renderDay6WishlistCanvas() {
    const latestItems = loadDay6Wishlist();
    const sourceItems = latestItems.length ? latestItems : day6WishlistItems;
    const sorted = [...sourceItems].sort((a, b) => Number(b.isTopFav) - Number(a.isTopFav));
    const width = 1080;
    const height = 1440;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let templateImg = null;
    try {
      templateImg = await loadLocalImage('./plantilla-carta.jpg');
    } catch (imgErr) {
      console.warn('[Puerta 6] No se pudo cargar ./plantilla-carta.jpg, usando fondo navideño de respaldo:', imgErr);
    }

    if (templateImg) {
      ctx.drawImage(templateImg, 0, 0, width, height);
    } else {
      // Fondo crema cálido de respaldo
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#FFFDF8');
      bgGrad.addColorStop(0.55, '#FDF8EE');
      bgGrad.addColorStop(1, '#F3E3BE');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      drawRoundedRectPath(ctx, 36, 36, width - 72, height - 72, 34);
      ctx.fillStyle = 'rgba(255, 253, 248, 0.78)';
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#C59B27';
      ctx.stroke();

      drawCanvasSantaBaby(ctx, 152, 174, 1.35);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = '800 20px "Segoe UI", system-ui, sans-serif';
      ctx.fillStyle = '#9e7715';
      ctx.fillText('POLO NORTE · DICIEMBRE 2026', 238, 134);
      ctx.font = 'italic 700 46px Georgia, "Times New Roman", serif';
      ctx.fillStyle = '#4A3520';
      ctx.fillText('Querido Santa & Pingüinito...', 238, 188);
    }

    // Zona limpia de escritura sobre plantilla-carta.jpg (evita encabezado arriba y Santa Pingüibaby + 25 DIC abajo-derecha)
    const startY = 395;
    if (!sorted.length) {
      drawRoundedRectPath(ctx, 118, startY + 24, width - 236, 150, 24);
      ctx.fillStyle = 'rgba(255, 253, 248, 0.92)';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(197, 155, 39, 0.65)';
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'italic 700 32px Georgia, "Times New Roman", serif';
      ctx.fillStyle = '#4A3520';
      ctx.fillText('Mi regalo favorito esta Navidad eres tú 💛', width / 2, startY + 99);
    } else {
      const compact = sorted.length > 4;
      let y = startY;
      const maxVisible = 8;
      const visibleWishes = sorted.slice(0, maxVisible);

      visibleWishes.forEach((wish, index) => {
        const cardH = compact ? (index >= 4 ? 88 : 98) : 106;
        const gap = compact ? 12 : 16;
        const hitsPenguinZone = y + cardH > 885;
        const cardX = 115;
        const cardW = hitsPenguinZone ? 405 : (width - 230);

        drawRoundedRectPath(ctx, cardX, y, cardW, cardH, 20);
        if (wish.isTopFav) {
          const favGrad = ctx.createLinearGradient(cardX, y, cardX + cardW, y + cardH);
          favGrad.addColorStop(0, 'rgba(255, 253, 246, 0.96)');
          favGrad.addColorStop(1, 'rgba(247, 229, 181, 0.95)');
          ctx.fillStyle = favGrad;
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#C59B27';
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(255, 253, 248, 0.90)';
          ctx.fill();
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = 'rgba(197, 155, 39, 0.48)';
          ctx.stroke();
        }

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';

        const cleanIllusion = String(wish.ilusion || '').trim();
        const metaLine = wish.isTopFav
          ? `★ FAVORITO #1  ·  ${wish.categoria}  ·  ${cleanIllusion}`
          : `${wish.categoria}  ·  ${cleanIllusion}`;
        ctx.font = hitsPenguinZone
          ? '800 14px "Segoe UI", system-ui, sans-serif'
          : '800 17px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = wish.isTopFav ? '#9e7715' : '#8d6914';
        ctx.fillText(metaLine, cardX + 22, y + 24, cardW - 44);

        ctx.font = hitsPenguinZone
          ? '700 22px Georgia, "Times New Roman", serif'
          : '700 27px Georgia, "Times New Roman", serif';
        ctx.fillStyle = '#4A3520';
        ctx.fillText(wish.nombre, cardX + 22, y + (wish.detalles ? 54 : 60), cardW - 44);

        if (wish.detalles) {
          ctx.font = hitsPenguinZone
            ? 'italic 16px Georgia, "Times New Roman", serif'
            : 'italic 19px Georgia, "Times New Roman", serif';
          ctx.fillStyle = '#6f512e';
          ctx.fillText(wish.detalles, cardX + 22, y + (cardH - 20), cardW - 44);
        }

        y += cardH + gap;
      });
    }

    // Fecha discreta abajo a la izquierda (sin tapar a Santa Pingüibaby)
    const todayStr = new Date().toLocaleDateString('es-GT', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '700 18px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = '#8d6914';
    ctx.fillText(`PINGUINAVIDAD · ${todayStr.toUpperCase()}`, 120, height - 108);

    return canvas;
  }

  async function generarYDescargarCarta() {
    console.log('[Puerta 6] Clic en "Descargar foto de mi carta": generando PNG con plantilla-carta.jpg...');
    if (day6PngPreviewWrap) day6PngPreviewWrap.classList.remove('hidden');
    if (day6PngStatus) {
      day6PngStatus.textContent = 'Generando foto de tu carta navideña... ✨';
    }

    try {
      const canvas = await renderDay6WishlistCanvas();
      if (!canvas) {
        throw new Error('No se pudo inicializar el lienzo 2D.');
      }

      const finishExport = (url, isObjectUrl) => {
        if (day6PngPreviewImg && day6PngPreviewWrap) {
          day6PngPreviewImg.src = url;
          day6PngPreviewWrap.classList.remove('hidden');
        }
        try {
          const link = document.createElement('a');
          link.href = url;
          link.download = 'mi-wishlist-navidad.png';
          link.rel = 'noopener';
          document.body.appendChild(link);
          link.click();
          link.remove();
          console.log('[Puerta 6] Carta navideña descargada correctamente: mi-wishlist-navidad.png');
          if (day6PngStatus) {
            day6PngStatus.textContent = '¡Carta descargada! (mi-wishlist-navidad.png) · Lista para WhatsApp 💛';
          }
        } catch (downloadErr) {
          console.warn('[Puerta 6] Descarga automática bloqueada, vista previa lista:', downloadErr);
          if (day6PngStatus) {
            day6PngStatus.textContent = `Mantén presionada la imagen de arriba para guardarla (${downloadErr?.message || 'descarga bloqueada'}) 💛`;
          }
        } finally {
          if (isObjectUrl) {
            setTimeout(() => {
              try {
                URL.revokeObjectURL(url);
              } catch {}
            }, 60000);
          }
        }
      };

      if (typeof canvas.toBlob === 'function') {
        canvas.toBlob((blob) => {
          if (blob && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
            finishExport(URL.createObjectURL(blob), true);
          } else {
            finishExport(canvas.toDataURL('image/png'), false);
          }
        }, 'image/png');
      } else {
        finishExport(canvas.toDataURL('image/png'), false);
      }
    } catch (err) {
      console.error('[Puerta 6] Error al generar o descargar la carta:', err);
      if (day6PngPreviewWrap) day6PngPreviewWrap.classList.remove('hidden');
      if (day6PngStatus) {
        day6PngStatus.textContent = `Error al generar la carta: ${err?.message || 'Error desconocido'}`;
      }
    }
  }

  window.generarYDescargarCarta = generarYDescargarCarta;

  if (day6DownloadPngBtn) {
    day6DownloadPngBtn.addEventListener('click', () => {
      playMagicBell();
      celebrateDay6SantaPenguin();
      generarYDescargarCarta();
    });
  }

  if (day6PngCloseBtn && day6PngPreviewWrap) {
    day6PngCloseBtn.addEventListener('click', () => {
      playSparkleTap();
      day6PngPreviewWrap.classList.add('hidden');
    });
  }

  if (day6WaBtn) {
    day6WaBtn.addEventListener('click', () => {
      playMagicBell();
      const lines = [
        'Hola mi amor 🐧🎄 Aquí tienes mi Wish List de Navidad de la Puerta 6:',
        '',
      ];

      if (!day6WishlistItems.length) {
        lines.push('✨ Todavía estoy armando mi lista, pero mi regalo favorito eres tú ❤️');
      } else {
        const topFav = day6WishlistItems.find((w) => w.isTopFav);
        if (topFav) {
          lines.push(`⭐ FAVORITO #1: ${topFav.nombre} (${topFav.categoria} · ${topFav.ilusion})`);
          if (topFav.detalles) lines.push(`   Notas: ${topFav.detalles}`);
          lines.push('');
        }

        const categories = ['Para lucir', 'Hobbies', 'Antojos', 'Planes juntos'];
        categories.forEach((cat) => {
          const items = day6WishlistItems.filter((w) => w.categoria === cat);
          if (!items.length) return;
          lines.push(`📌 ${cat}:`);
          items.forEach((item) => {
            const favMark = item.isTopFav ? ' ★' : '';
            const detailPart = item.detalles ? ` — ${item.detalles}` : '';
            lines.push(`• ${item.nombre}${favMark} [${item.ilusion}]${detailPart}`);
          });
          lines.push('');
        });
      }

      const waUrl = buildWhatsAppUrl(lines.join('\n').trim());
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (day7AnswerForm && day7AnswerInput) {
    day7AnswerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      day7SavedAnswer = day7AnswerInput.value.trim();
      saveDay7Answer(day7SavedAnswer);
      playMagicBell();
      celebrateDay7SantaPenguin();
      if (day7AnswerSavedMsg) {
        day7AnswerSavedMsg.classList.remove('hidden');
      }
    });
  }

  if (day7WaBtn) {
    day7WaBtn.addEventListener('click', () => {
      playMagicBell();
      const currentAnswer = day7AnswerInput ? day7AnswerInput.value.trim() : day7SavedAnswer;
      if (currentAnswer !== day7SavedAnswer) {
        day7SavedAnswer = currentAnswer;
        saveDay7Answer(day7SavedAnswer);
      }

      const discoveredNames = DAY7_SENSES
        .filter((s) => day7DiscoveredSenses.includes(s.id))
        .map((s) => `${s.icono} ${s.nombre}`);
      const unlockedFinale = day7DiscoveredSenses.length >= DAY7_SENSES.length;

      const lines = [
        'Hola mi amor 🐧💛 Acabo de abrir nuestra Puerta 7 · Los 5 Sentidos de Nosotros:',
        '',
        `✨ Sentidos descubiertos (${discoveredNames.length}/5): ${discoveredNames.length ? discoveredNames.join(', ') : 'Aún por descubrir'}`,
        unlockedFinale
          ? '🌟 Sorpresa Dorada Final (5/5): ¡Desbloqueada! 💛'
          : `🔒 Sorpresa Dorada Final: Aún bloqueada (${discoveredNames.length}/5)`,
      ];

      if (day7SavedAnswer) {
        lines.push('');
        lines.push(`💭 Mi respuesta: "${day7SavedAnswer}"`);
      }

      const waUrl = buildWhatsAppUrl(lines.join('\n'));
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (day7FinalePhotoBtn) {
    day7FinalePhotoBtn.addEventListener('click', openDay7FinaleLightbox);
  }

  if (day7LbClose) {
    day7LbClose.addEventListener('click', closeDay7Lightbox);
  }

  if (day7LbBackdrop) {
    day7LbBackdrop.addEventListener('click', closeDay7Lightbox);
  }

  if (day7LbPrev) {
    day7LbPrev.addEventListener('click', () => {
      openDay7Lightbox(activeDay7LightboxIdx - 1);
    });
  }

  if (day7LbNext) {
    day7LbNext.addEventListener('click', () => {
      openDay7Lightbox(activeDay7LightboxIdx + 1);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && day7Lightbox && !day7Lightbox.classList.contains('hidden')) {
      closeDay7Lightbox();
    }
  });

  if (day4SealedCard) {
    day4SealedCard.addEventListener('click', () => {
      if (day4OpenTimerId) return;
      playSparkleTap();
      playMagicBell();
      playSongForDay(4);
      day4SealedCard.classList.add('is-opening');

      const rect = day4SealedCard.getBoundingClientRect();
      spawnDay4GoldenBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);

      day4OpenTimerId = setTimeout(() => {
        day4OpenTimerId = null;
        day4SealedCard.classList.remove('is-opening');
        renderDay4Card(0, false);
        showDay4LetterPanel(true);
      }, 820);
    });
  }

  if (day4PagePenguinBtn) {
    day4PagePenguinBtn.addEventListener('click', () => {
      triggerDay4PenguinReaction(day4PagePenguinBtn);
    });
  }

  if (day4LetterCard) {
    day4LetterCard.querySelectorAll('.day4-corner-btn').forEach((cornerBtn) => {
      cornerBtn.addEventListener('click', () => {
        triggerDay4PenguinReaction(cornerBtn);
      });
    });
  }

  if (day4MonthTabs) {
    day4MonthTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.day4-month-tab');
      if (!tab) return;
      const idx = Number(tab.dataset.monthIdx);
      if (Number.isInteger(idx) && idx !== activeDay4CardIdx) {
        playSparkleTap();
        renderDay4Card(idx, true);
      }
    });
  }

  if (day4PrevCardBtn) {
    day4PrevCardBtn.addEventListener('click', () => {
      if (activeDay4CardIdx > 0) {
        playSparkleTap();
        renderDay4Card(activeDay4CardIdx - 1, true);
      }
    });
  }

  if (day4NextCardBtn) {
    day4NextCardBtn.addEventListener('click', () => {
      if (activeDay4CardIdx < activeDay4Cards.length - 1) {
        playSparkleTap();
        renderDay4Card(activeDay4CardIdx + 1, true);
      }
    });
  }

  if (day4LetterCard) {
    let day4SwipeStartX = 0;
    day4LetterCard.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        day4SwipeStartX = e.touches[0].clientX;
      }
    }, { passive: true });

    day4LetterCard.addEventListener('touchend', (e) => {
      if (!activeDay4Cards.length || !e.changedTouches || !e.changedTouches.length) return;
      if (e.target && e.target.closest('button, video')) return;
      const diffX = e.changedTouches[0].clientX - day4SwipeStartX;
      if (Math.abs(diffX) < 42) return;
      if (diffX < 0 && activeDay4CardIdx < activeDay4Cards.length - 1) {
        playSparkleTap();
        renderDay4Card(activeDay4CardIdx + 1, true);
      } else if (diffX > 0 && activeDay4CardIdx > 0) {
        playSparkleTap();
        renderDay4Card(activeDay4CardIdx - 1, true);
      }
    }, { passive: true });
  }

  if (day4VinylTrigger) {
    day4VinylTrigger.addEventListener('click', () => {
      playMagicBell();
      showDay4VinylExperience();
    });
  }

  if (day4ShelfTabs) {
    day4ShelfTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.day4-shelf-tab');
      if (!tab) return;
      const nextFilter = tab.dataset.shelfFilter;
      if (!nextFilter || nextFilter === activeVinylShelfFilter) return;
      playSparkleTap();
      activeVinylShelfFilter = nextFilter;
      renderDay4VinylList();
    });
  }

  if (day4BackLetterBtn) {
    day4BackLetterBtn.addEventListener('click', () => {
      playSparkleTap();
      showDay4LetterPanel(false);
    });
  }

  function handleVinylDancerTap(btn) {
    if (!btn) return;
    playSparkleTap();
    btn.classList.remove('is-tapped');
    void btn.offsetWidth;
    btn.classList.add('is-tapped');
    const rect = btn.getBoundingClientRect();
    spawnDay4PenguinParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
    renderVinylPhrase(activeVinylPhraseIdx + 1, true);
    if (isVinylPanelOpen && bgMusic && !bgMusic.paused && !bgMusic.muted) {
      clearDay4PhraseTimer();
      syncDay4PhraseRotation(true);
    }
  }

  function handleTurntableTap() {
    if (!day4Turntable) return;
    playSparkleTap();
    day4Turntable.classList.remove('is-vinyl-tapped');
    void day4Turntable.offsetWidth;
    day4Turntable.classList.add('is-vinyl-tapped');
    const rect = day4Turntable.getBoundingClientRect();
    spawnDay4PenguinParticles(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      ['✨', '✦', '♪', '♫', '❤️', '💖'],
      15
    );
    renderVinylPhrase(activeVinylPhraseIdx + 1, true);
    if (isVinylPanelOpen && bgMusic && !bgMusic.paused && !bgMusic.muted) {
      clearDay4PhraseTimer();
      syncDay4PhraseRotation(true);
    }
  }

  if (day4Turntable) {
    day4Turntable.addEventListener('click', handleTurntableTap);
    day4Turntable.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleTurntableTap();
      }
    });
  }

  if (day4VinylDancersBtn) {
    day4VinylDancersBtn.addEventListener('click', () => handleVinylDancerTap(day4VinylDancersBtn));
  }

  if (day4VinylRepeatBtn) {
    day4VinylRepeatBtn.addEventListener('click', () => {
      playSparkleTap();
      isVinylRepeatOne = !isVinylRepeatOne;
      if (bgMusic && isVinylPanelOpen) {
        bgMusic.loop = isVinylRepeatOne;
      }
      syncDay4VinylUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
    });
  }

  if (day4VinylShuffleBtn) {
    day4VinylShuffleBtn.addEventListener('click', () => {
      if (DAY4_VINYL_TRACKS.length < 2) return;
      playMagicBell();
      let nextIdx = activeVinylIdx;
      while (nextIdx === activeVinylIdx) {
        nextIdx = Math.floor(Math.random() * DAY4_VINYL_TRACKS.length);
      }
      selectDay4VinylTrack(nextIdx, true);
    });
  }

  if (day4FavWaBtn) {
    day4FavWaBtn.addEventListener('click', () => {
      const favTracks = DAY4_VINYL_TRACKS.filter((track) => day4Favorites.includes(track.num));
      if (!favTracks.length) {
        playLockedTap();
        setVinylStatus('Toca el ♡ en tus discos favoritos para enviármelos por WhatsApp ❤️');
        return;
      }
      playMagicBell();
      spawnKissShower();
      const lines = favTracks.map((t) => `• ${t.num}. ${t.titulo} - ${t.artista}`).join('\n');
      const waMsg = `🐧❤️ ¡Feliz 3 meses mi amor! Estas son mis canciones favoritas de nuestros 20 vinilos:\n${lines}\n\nTe pinguiamo mucho ✨`;
      window.open(buildWhatsAppUrl(waMsg), '_blank', 'noopener,noreferrer');
    });
  }

  function copyTextFallback(text) {
    try {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
      return true;
    } catch {
      return false;
    }
  }

  function showTicketCopyConfirmation() {
    if (!day4TicketCopyBtn) return;
    if (day4CopyTimerId) clearTimeout(day4CopyTimerId);
    day4TicketCopyBtn.classList.add('is-copied');
    day4TicketCopyBtn.textContent = '✓ ¡Código copiado!';
    const rect = day4TicketCopyBtn.getBoundingClientRect();
    spawnDay4PenguinParticles(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      ['✨', '✦', '💛', '🎫'],
      10
    );
    day4CopyTimerId = setTimeout(() => {
      day4CopyTimerId = null;
      if (day4TicketCopyBtn) {
        day4TicketCopyBtn.classList.remove('is-copied');
        day4TicketCopyBtn.textContent = '📋 Copiar código de boleto';
      }
    }, 2400);
  }

  if (day4TicketCopyBtn) {
    day4TicketCopyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playSparkleTap();
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard
          .writeText(DAY4_TICKET_CODE)
          .then(() => showTicketCopyConfirmation())
          .catch(() => {
            if (copyTextFallback(DAY4_TICKET_CODE)) {
              showTicketCopyConfirmation();
            }
          });
      } else if (copyTextFallback(DAY4_TICKET_CODE)) {
        showTicketCopyConfirmation();
      }
    });
  }

  if (day4TicketSaveBtn) {
    day4TicketSaveBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      day4TicketSaved = !day4TicketSaved;
      saveDay4TicketSaved(day4TicketSaved);
      syncDay4GoldenTicketUI();
      if (day4TicketSaved) {
        playMagicBell();
        const rect = day4TicketSaveBtn.getBoundingClientRect();
        spawnDay4PenguinParticles(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          ['❤️', '💖', '✨', '✦', '🎫'],
          14
        );
      } else {
        playSparkleTap();
      }
    });
  }

  if (day4GoldenTicket) {
    day4GoldenTicket.addEventListener('click', (e) => {
      if (e.target && e.target.closest('button')) return;
      playMagicBell();
      const rect = day4GoldenTicket.getBoundingClientRect();
      spawnDay4PenguinParticles(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        ['✨', '✦', '❤️', '🎫', '💛'],
        14
      );
    });
  }

  if (day4VinylPlayBtn && bgMusic) {
    day4VinylPlayBtn.addEventListener('click', () => {
      const track = DAY4_VINYL_TRACKS[activeVinylIdx];
      if (!currentSong || (track && currentSong.src !== track.src)) {
        selectDay4VinylTrack(activeVinylIdx, true);
      } else {
        toggleBackgroundMusic();
      }
    });
  }

  if (day4VinylPrevBtn) {
    day4VinylPrevBtn.addEventListener('click', () => {
      playSparkleTap();
      selectDay4VinylTrack(activeVinylIdx - 1, true);
    });
  }

  if (day4VinylNextBtn) {
    day4VinylNextBtn.addEventListener('click', () => {
      playSparkleTap();
      selectDay4VinylTrack(activeVinylIdx + 1, true);
    });
  }

  if (day4VinylSeek && bgMusic) {
    day4VinylSeek.addEventListener('input', () => {
      isSeekingVinyl = true;
      const dur = Number.isFinite(bgMusic.duration) && bgMusic.duration > 0 ? bgMusic.duration : 0;
      if (dur > 0 && day4VinylTimeCur) {
        day4VinylTimeCur.textContent = formatTrackTime((Number(day4VinylSeek.value) / 100) * dur);
      }
    });
    day4VinylSeek.addEventListener('change', () => {
      const dur = Number.isFinite(bgMusic.duration) && bgMusic.duration > 0 ? bgMusic.duration : 0;
      if (dur > 0) {
        bgMusic.currentTime = (Number(day4VinylSeek.value) / 100) * dur;
      }
      isSeekingVinyl = false;
      syncVinylProgress();
    });
  }

  if (day4VinylVolume && bgMusic) {
    day4VinylVolume.addEventListener('input', () => {
      userVolume = Math.max(0, Math.min(1, Number(day4VinylVolume.value)));
      cancelFade();
      bgMusic.muted = userVolume === 0;
      bgMusic.volume = userVolume;
    });
  }

  if (bgMusic) {
    bgMusic.addEventListener('timeupdate', syncVinylProgress);
    bgMusic.addEventListener('loadedmetadata', syncVinylProgress);
    bgMusic.addEventListener('ended', () => {
      if (isVinylPanelOpen) {
        if (activeVinylIdx === 0 && !day4TicketUnlocked) {
          day4TicketUnlocked = true;
          saveDay4TicketUnlocked();
          syncDay4GoldenTicketUI();
        }
        if (isVinylRepeatOne) {
          selectDay4VinylTrack(activeVinylIdx, true);
        } else {
          selectDay4VinylTrack(activeVinylIdx + 1, true);
        }
      }
    });
    bgMusic.addEventListener('error', () => {
      if (isVinylPanelOpen) {
        cancelFade();
        updateMusicUI(false);
        syncVinylProgress();
        const track = DAY4_VINYL_TRACKS[activeVinylIdx];
        if (track) {
          setVinylStatus(`Agrega "${track.titulo}" en musica/ para escucharla 🎵`);
        }
      } else if (activeModalDay === 5 && day5PlayingVinylNum !== null) {
        cancelFade();
        updateMusicUI(false);
        const vinyl = DAY5_WRAPPED_VINYLS.find((v) => v.num === day5PlayingVinylNum);
        if (vinyl && day5VinylStatus) {
          day5VinylStatus.textContent = `Agrega "${vinyl.titulo}.mp3" en musica/ para escucharla 🎵`;
          day5VinylStatus.classList.remove('hidden');
        }
      }
    });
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
    if (dayModal.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (activeModalDay === 5) {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' && day5SlideIdx < 3) {
        playSparkleTap();
        setDay5Slide(day5SlideIdx + 1);
      } else if (e.key === 'ArrowLeft' && day5SlideIdx > 0) {
        playSparkleTap();
        setDay5Slide(day5SlideIdx - 1);
      }
    }
  });

  async function init() {
    if (isTestMode) {
      testBanner.classList.remove('hidden');
    }

    try {
      const response = await fetch('dias.json?v=20261207e', { cache: 'no-store' });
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
        if (dia === 4) {
          return {
            dia: 4,
            tema: 'golden-letter',
            titulo: 'Nuestros 3 meses juntos',
            mensaje: '',
            imagen: 'img/foto10.jpeg',
            link: '',
            especial: true,
            etiqueta: '3 meses',
            parrafos: [
              'Mi amor, felices 3 meses mi vida ❤️',
              'El dorado en esta puerta no es casualidad, porque una canción dice que el amor es dorado como la luz del día… y la verdad, mi amor, yo creí que era blanco y negro, pero me di cuenta de que contigo a mi lado es dorado como luz de día. Hoy brindo por nosotros, porque en estos 3 meses hemos demostrado el amor que nos tenemos. Sé que no es fácil no vernos todos los días, pero créeme cuando te digo que mi corazón siempre te escoge todo el tiempo.',
              'Cuando te veo y no digo nada, mi amor, estoy diciendo te amo. No hay otros ojitos lindos que quisiera ver el resto de mi vida que no sean los tuyos, porque me mata tu mirada y el acento de tu voz es mi sonido favorito. No me pienso ir nunca de tu vida, porque créeme, amorcito, que yo moriría por ti. No hay ninguna estúpida canción que pueda explicar lo que siento cuando estoy cerca de ti; siento que tú apareciste para cambiar mi suerte, me está encantando conocerte mi vida y siento que tú y yo somos un para siempre. Quiero que me enseñes a bailar para que seas mi baile inolvidable. ❤️',
              'Te amo con todo mi corazón, mi amor, y sé que tú eres la persona indicada para mí, porque cuando te veo siento que no necesito nada más dulce que tenerte a mi lado y quiero hacerte feliz por el resto de mi vida. Tu presencia en mi vida me hace sentir como en varias canciones de amor, mi vida.',
              'Te pinguiamooo mi amor 🐧❤️',
            ],
          };
        }
        if (dia === 5) {
          return {
            dia: 5,
            tema: 'wrapped',
            titulo: 'Nuestro Pingüi-Wrapped',
            mensaje: '',
            imagen: 'image_9d2be4.jpg',
            link: '',
            especial: true,
            etiqueta: 'Wrapped',
          };
        }
        if (dia === 6) {
          return {
            dia: 6,
            tema: 'wishlist',
            titulo: 'Mi Wish List de Navidad',
            mensaje: '',
            imagen: 'img/pinguinos.jpg',
            link: '',
            especial: true,
            etiqueta: 'Wish List',
          };
        }
        if (dia === 7) {
          return {
            dia: 7,
            tema: 'senses',
            titulo: 'Los 5 Sentidos de Nosotros',
            mensaje: '',
            imagen: 'image_734aa0.jpg',
            link: '',
            especial: true,
            etiqueta: '5 Sentidos',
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

    syncPinguibesitosUI();
    renderCalendar();
  }

  init();
})();
