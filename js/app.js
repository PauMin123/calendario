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
  const STORAGE_DAY8_CAPSULE_KEY = 'pinguinavidad_dia8_capsula_v1';
  const STORAGE_DAY9_TREE_KEY = 'pinguinavidad_dia9_arbol_v2';
  const STORAGE_DAY9_LIGHTS_KEY = 'pinguinavidad_dia9_luces_v2';
  const STORAGE_DAY9_WISH_KEY = 'pinguinavidad_dia9_estrella_v1';
  const STORAGE_DAY9_MAGIC_SNOW_KEY = 'pinguinavidad_dia9_nieve_magica_v1';
  const STORAGE_DAY10_CHEST_KEY = 'pinguinavidad_dia10_cofre_v2';
  const STORAGE_DAY11_PUZZLE_KEY = 'pinguinavidad_dia11_puzzle_v1';
  const STORAGE_DAY12_LIGHTS_KEY = 'pinguinavidad_dia12_luces_v1';
  const STORAGE_DAY13_SKY_KEY = 'pinguinavidad_dia13_cielo_v1';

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
  const day8CapsuleView = document.getElementById('day8-capsule-view');
  const day8CapsulePenguin = document.getElementById('day8-capsule-penguin');
  const day8GoldSeal = document.getElementById('day8-gold-seal');
  const day8SealState = document.getElementById('day8-seal-state');
  const day8CapsuleForm = document.getElementById('day8-capsule-form');
  const day8CapsuleInput = document.getElementById('day8-capsule-input');
  const day8VibeCustomInput = document.getElementById('day8-vibe-custom-input');
  const day8PlanInput = document.getElementById('day8-plan-input');
  const day8PhotoFileInput = document.getElementById('day8-photo-file-input');
  const day8PhotoEditThumb = document.getElementById('day8-photo-edit-thumb');
  const day8PhotoResetBtn = document.getElementById('day8-photo-reset-btn');
  const day8CaptionInput = document.getElementById('day8-caption-input');
  const day8PromiseInput = document.getElementById('day8-promise-input');
  const day8CharCount = document.getElementById('day8-char-count');
  const day8CapsuleSaveBtn = document.getElementById('day8-capsule-save-btn');
  const day8CapsuleCancelBtn = document.getElementById('day8-capsule-cancel-btn');
  const day8FormHint = document.getElementById('day8-form-hint');
  const day8CapsuleSavedCard = document.getElementById('day8-capsule-saved-card');
  const day8CapsuleSavedText = document.getElementById('day8-capsule-saved-text');
  const day8CapsuleSavedVibe = document.getElementById('day8-capsule-saved-vibe');
  const day8CapsuleSavedPlan = document.getElementById('day8-capsule-saved-plan');
  const day8CapsuleTimestamp = document.getElementById('day8-capsule-timestamp');
  const day8CapsuleEditBtn = document.getElementById('day8-capsule-edit-btn');
  const day8PolaroidGrid = document.getElementById('day8-polaroid-grid');
  const day8MiniPolaroidImg = document.getElementById('day8-mini-polaroid-img');
  const day8MiniPolaroidCap = document.getElementById('day8-mini-polaroid-cap');
  const day8DownloadPngBtn = document.getElementById('btn-descargar-capsula-day8');
  const day8PngPreviewWrap = document.getElementById('day8-png-preview-wrap');
  const day8PngPreviewImg = document.getElementById('preview-capsula-img');
  const day8PngCloseBtn = document.getElementById('day8-png-close-btn');
  const day8PngStatus = document.getElementById('day8-png-status');
  const day8WaReminder = document.getElementById('day8-wa-reminder');
  const day8WaBtn = document.getElementById('day8-wa-btn');
  const day8PromptButtons = document.querySelectorAll('#day8-capsule-view .day8-prompt-pill');
  const day8VibeButtons = document.querySelectorAll('#day8-vibe-group .day8-vibe-pill');
  const day9TreeView = document.getElementById('day9-tree-view');
  const day9TreePenguin = document.getElementById('day9-tree-penguin');
  const day9OrnamentCount = document.getElementById('day9-ornament-count');
  const day9SyncBadge = document.getElementById('day9-sync-badge');
  const day9SyncDetail = document.getElementById('day9-sync-detail');
  const day9SyncBtn = document.getElementById('day9-sync-btn');
  const day9DownloadBtn = document.getElementById('day9-download-btn');
  const day9ExportToast = document.getElementById('day9-export-toast');
  const day9FsBackBtn = document.getElementById('day9-fs-back-btn');
  const day9ActivityPill = document.getElementById('day9-activity-pill');
  const day9MagicSnowBtn = document.getElementById('day9-magic-snow-btn');
  const day9StarBtn = document.getElementById('day9-star-btn');
  const day9StarModal = document.getElementById('day9-star-modal');
  const day9StarBackdrop = document.getElementById('day9-star-backdrop');
  const day9StarCloseBtn = document.getElementById('day9-star-close-btn');
  const day9StarSavedBox = document.getElementById('day9-star-saved-box');
  const day9StarSavedText = document.getElementById('day9-star-saved-text');
  const day9StarSavedAuthor = document.getElementById('day9-star-saved-author');
  const day9StarSavedOrigin = document.getElementById('day9-star-saved-origin');
  const day9StarForm = document.getElementById('day9-star-form');
  const day9StarWishInput = document.getElementById('day9-star-wish-input');
  const day9StarStatus = document.getElementById('day9-star-status');
  const day9WishAuthorBtns = document.querySelectorAll('#day9-wish-author-group .day9-tag-pill');
  const day9GiftCard = document.getElementById('day9-gift-card');
  const day9GiftCardClose = document.getElementById('day9-gift-card-close');
  const day9GiftCardBadge = document.getElementById('day9-gift-card-badge');
  const day9GiftCardOrigin = document.getElementById('day9-gift-card-origin');
  const day9GiftCardNote = document.getElementById('day9-gift-card-note');
  const day9GiftCardTime = document.getElementById('day9-gift-card-time');
  const day9GiftCardAddMore = document.getElementById('day9-gift-card-add-more');
  const day9GiftCardRemove = document.getElementById('day9-gift-card-remove');
  const day10ChestView = document.getElementById('day10-chest-view');
  const day10Penguin = document.getElementById('day10-penguin');
  const day10FsBackBtn = document.getElementById('day10-fs-back-btn');
  const day10ResetBtn = document.getElementById('day10-reset-btn');
  const day10HeroScene = document.getElementById('day10-hero-scene');
  const day10ArtStage = document.getElementById('day10-art-stage');
  const day10HeroCtaWrap = document.getElementById('day10-hero-cta-wrap');
  const day10LiveSparkles = document.getElementById('day10-live-sparkles');
  const day10ArtToast = document.getElementById('day10-art-toast');
  const day10BurstLayer = document.getElementById('day10-burst-layer');
  const day10CodeForm = document.getElementById('day10-code-form');
  const day10CodeBoxes = document.getElementById('day10-code-boxes');
  const day10CodeDigits = document.querySelectorAll('#day10-code-boxes .day10-code-digit');
  const day10CodeFeedback = document.getElementById('day10-code-feedback');
  const day10OpenChestBtn = document.getElementById('day10-open-chest-btn');
  const day10ChestOpened = document.getElementById('day10-chest-opened');
  const day10TimerDays = document.getElementById('day10-timer-days');
  const day10TimerHours = document.getElementById('day10-timer-hours');
  const day10TimerMinutes = document.getElementById('day10-timer-minutes');
  const day10TimerSeconds = document.getElementById('day10-timer-seconds');
  const day10TicketCard = document.getElementById('day10-ticket-card');
  const day10TicketStatus = document.getElementById('day10-ticket-status');
  const day10ConfirmTicketBtn = document.getElementById('day10-confirm-ticket-btn');
  const day10TicketConfirmNote = document.getElementById('day10-ticket-confirm-note');
  const day10DedicationCard = document.getElementById('day10-dedication-card');
  const day10WaBtn = document.getElementById('day10-wa-btn');
  const day10ReplayBtn = document.getElementById('day10-replay-btn');
  const day11PuzzleView = document.getElementById('day11-puzzle-view');
  const day11Penguin = document.getElementById('day11-penguin');
  const day11FsBackBtn = document.getElementById('day11-fs-back-btn');
  const day11ResetBtn = document.getElementById('day11-reset-btn');
  const day11ProgressPill = document.getElementById('day11-progress-pill');
  const day11MovesPill = document.getElementById('day11-moves-pill');
  const day11GuideBtn = document.getElementById('day11-guide-btn');
  const day11StatusMsg = document.getElementById('day11-status-msg');
  const day11BoardFrame = document.getElementById('day11-board-frame');
  const day11Board = document.getElementById('day11-board');
  const day11GuideOverlay = document.getElementById('day11-guide-overlay');
  const day11CelebrationLayer = document.getElementById('day11-celebration-layer');
  const day11RefCard = document.getElementById('day11-ref-card');
  const day11CompleteCard = document.getElementById('day11-complete-card');
  const day11CompleteStats = document.getElementById('day11-complete-stats');
  const day11WaBtn = document.getElementById('day11-wa-btn');
  const day11ReplayBtn = document.getElementById('day11-replay-btn');
  const day12LightsView = document.getElementById('day12-lights-view');
  const day12Penguin = document.getElementById('day12-penguin');
  const day12FsBackBtn = document.getElementById('day12-fs-back-btn');
  const day12ResetBtn = document.getElementById('day12-reset-btn');
  const day12SceneCard = document.getElementById('day12-scene-card');
  const day12ProgressPill = document.getElementById('day12-progress-pill');
  const day12StarButtons = document.querySelectorAll('#day12-lights-rack .day12-star-btn');
  const day12CozyPenguins = document.getElementById('day12-cozy-penguins');
  const day12BurstLayer = document.getElementById('day12-burst-layer');
  const day12NoteStage = document.getElementById('day12-note-stage');
  const day12NoteIcon = document.getElementById('day12-note-icon');
  const day12NoteBadge = document.getElementById('day12-note-badge');
  const day12NoteTitle = document.getElementById('day12-note-title');
  const day12NoteBody = document.getElementById('day12-note-body');
  const day12FinalCard = document.getElementById('day12-final-card');
  const day12WaBtn = document.getElementById('day12-wa-btn');
  const day12ReplayBtn = document.getElementById('day12-replay-btn');
  const day13SkyView = document.getElementById('day13-sky-view');
  const day13Penguin = document.getElementById('day13-penguin');
  const day13FsBackBtn = document.getElementById('day13-fs-back-btn');
  const day13ResetBtn = document.getElementById('day13-reset-btn');
  const day13SceneCard = document.getElementById('day13-scene-card');
  const day13ProgressPill = document.getElementById('day13-progress-pill');
  const day13SkyStage = document.getElementById('day13-sky-stage');
  const day13ConstellationLines = document.getElementById('day13-constellation-lines');
  const day13HeartPath = document.getElementById('day13-heart-path');
  const day13ShootingStar = document.getElementById('day13-shooting-star');
  const day13StarButtons = document.querySelectorAll('#day13-stars-layer .day13-star-btn');
  const day13BurstLayer = document.getElementById('day13-burst-layer');
  const day13ConfessionCard = document.getElementById('day13-confession-card');
  const day13ConfessionIcon = document.getElementById('day13-confession-icon');
  const day13ConfessionBadge = document.getElementById('day13-confession-badge');
  const day13ConfessionTitle = document.getElementById('day13-confession-title');
  const day13ConfessionBody = document.getElementById('day13-confession-body');
  const day13WishTriggerWrap = document.getElementById('day13-wish-trigger-wrap');
  const day13WishBtn = document.getElementById('day13-wish-btn');
  const day13FinalCard = document.getElementById('day13-final-card');
  const day13PromiseBox = document.getElementById('day13-promise-box');
  const day13PromisesGroup = document.getElementById('day13-promises-group');
  const day13PromisePills = document.querySelectorAll('#day13-promises-group .day13-promise-pill');
  const day13SealPromiseBtn = document.getElementById('day13-seal-promise-btn');
  const day13PromiseSeal = document.getElementById('day13-promise-seal');
  const day13WaBtn = document.getElementById('day13-wa-btn');
  const day13ReplayBtn = document.getElementById('day13-replay-btn');
  const day14GlobeView = document.getElementById('day14-globe-view');
  const day14FsBackBtn = document.getElementById('day14-fs-back-btn');
  const day14ResetBtn = document.getElementById('day14-reset-btn');
  const day14BgStars = document.getElementById('day14-bg-stars');
  const day14MagicOverlay = document.getElementById('day14-magic-overlay');
  const day14CelebrationCanvas = document.getElementById('day14-celebration-canvas');
  const day14GlobeWrapper = document.getElementById('day14-globe-wrapper');
  const day14Globe3dCanvas = document.getElementById('day14-globe3d-canvas');
  const day14DomeCloudToast = document.getElementById('day14-dome-cloud-toast');
  const day14BtnSpin = document.getElementById('day14-btn-spin');
  const day14BtnSound = document.getElementById('day14-btn-sound');
  const day14CounterText = document.getElementById('day14-counter-text');
  const day14StarDots = document.querySelectorAll('#day14-stars-track .day14-star-dot');
  const day14CloudsSection = document.getElementById('day14-clouds-section');
  const day14CloudsList = document.getElementById('day14-clouds-list');
  const day14FinalLetter = document.getElementById('day14-final-letter');
  const day14PostalArt = document.getElementById('day14-postal-art');
  const day14CouplePhoto = document.getElementById('day14-couple-photo');
  const day14PolaroidCanvas = document.getElementById('day14-polaroid-canvas');
  const day14CoupleFileInput = document.getElementById('day14-couple-file-input');
  const day14ResetPhotoBtn = document.getElementById('day14-reset-photo-btn');
  const day14BtnDownload = document.getElementById('day14-btn-download');
  const day14DownloadFeedback = document.getElementById('day14-download-feedback');
  const day14PngPreviewWrap = document.getElementById('day14-png-preview-wrap');
  const day14PngPreviewImg = document.getElementById('day14-png-preview-img');
  const day14PngDirectLink = document.getElementById('day14-png-direct-link');
  const day14PngShareBtn = document.getElementById('day14-png-share-btn');
  const day14WaBtn = document.getElementById('day14-wa-btn');
  const day15SkateView = document.getElementById('day15-skate-view');
  const day15FsBackBtn = document.getElementById('day15-fs-back-btn');
  const day15ResetBtn = document.getElementById('day15-reset-btn');
  const day15BgStars = document.getElementById('day15-bg-stars');
  const day15RinkWrapper = document.getElementById('day15-rink-wrapper');
  const day15RinkCanvas = document.getElementById('day15-rink-canvas');
  const day15BtnPirouette = document.getElementById('day15-btn-pirouette');
  const day15BtnSound = document.getElementById('day15-btn-sound');
  const day15CounterText = document.getElementById('day15-counter-text');
  const day15SkateDots = document.querySelectorAll('#day15-skate-track .day15-skate-dot');
  const day15SpinToast = document.getElementById('day15-spin-toast');
  const day15NotesSection = document.getElementById('day15-notes-section');
  const day15NotesList = document.getElementById('day15-notes-list');
  const day15MagicOverlay = document.getElementById('day15-magic-overlay');
  const day15CelebrationCanvas = document.getElementById('day15-celebration-canvas');
  const day15FinalLetter = document.getElementById('day15-final-letter');
  const day15WishFormBox = document.getElementById('day15-wish-form-box');
  const day15WishInput = document.getElementById('day15-wish-input');
  const day15WishCharCount = document.getElementById('day15-wish-char-count');
  const day15WishErrorMsg = document.getElementById('day15-wish-error-msg');
  const day15BtnSendWish = document.getElementById('day15-btn-send-wish');
  const day15WishSentBox = document.getElementById('day15-wish-sent-box');
  const day15SentWishQuote = document.getElementById('day15-sent-wish-quote');
  const day15BtnWhatsapp = document.getElementById('day15-btn-whatsapp');
  const day15BtnCopyWish = document.getElementById('day15-btn-copy-wish');
  const day15CopyFeedback = document.getElementById('day15-copy-feedback');
  const day15BtnEditWish = document.getElementById('day15-btn-edit-wish');
  const day16LanternView = document.getElementById('day16-lantern-view');
  const day16FsBackBtn = document.getElementById('day16-fs-back-btn');
  const day16ResetBtn = document.getElementById('day16-reset-btn');
  const day16BgStars = document.getElementById('day16-bg-stars');
  const day16LanternWrapper = document.getElementById('day16-lantern-wrapper');
  const day16LanternCanvas = document.getElementById('day16-lantern-canvas');
  const day16BtnSpark = document.getElementById('day16-btn-spark');
  const day16BtnSound = document.getElementById('day16-btn-sound');
  const day16CounterText = document.getElementById('day16-counter-text');
  const day16LanternDots = document.querySelectorAll('#day16-lantern-track .day16-lantern-dot');
  const day16LanternToast = document.getElementById('day16-lantern-toast');
  const day16NotesSection = document.getElementById('day16-notes-section');
  const day16NotesList = document.getElementById('day16-notes-list');
  const day16MagicOverlay = document.getElementById('day16-magic-overlay');
  const day16CelebrationCanvas = document.getElementById('day16-celebration-canvas');
  const day16FinalVoucher = document.getElementById('day16-final-voucher');
  const day16PromiseCards = document.querySelectorAll('#day16-final-voucher .day16-promise-card');
  const day16SealedCounterText = document.getElementById('day16-sealed-counter-text');
  const day16CustomNoteInput = document.getElementById('day16-custom-note-input');
  const day16BtnWhatsapp = document.getElementById('day16-btn-whatsapp');
  const day16BtnCopyMsg = document.getElementById('day16-btn-copy-msg');
  const day16CopyFeedback = document.getElementById('day16-copy-feedback');
  const day17MirrorView = document.getElementById('day17-mirror-view');
  const day17FsBackBtn = document.getElementById('day17-fs-back-btn');
  const day17FsResetBtn = document.getElementById('day17-fs-reset-btn');
  const day17LumosOverlay = document.getElementById('day17-lumos-overlay');
  const day17LightWave = document.getElementById('day17-light-wave');
  const day17CandlesContainer = document.getElementById('day17-candles-container');
  const day17SnowCanvas = document.getElementById('day17-snow-canvas');
  const day17MagicCanvas = document.getElementById('day17-magic-canvas');
  const day17MirrorStage = document.getElementById('day17-mirror-stage');
  const day17PatronumRing = document.getElementById('day17-patronum-ring');
  const day17FrostCanvasWrap = document.getElementById('day17-frost-canvas-wrap');
  const day17FrostCanvas = document.getElementById('day17-frost-canvas');
  const day17ArchInscription = document.getElementById('day17-arch-inscription');
  const day17ArchInscriptionPath = document.getElementById('day17-arch-inscription-path');
  const day17ArchHitArea = document.getElementById('day17-arch-hit-area');
  const day17ArchSubInscription = document.getElementById('day17-arch-sub-inscription');
  const day17ArchSubPath = document.getElementById('day17-arch-sub-path');
  const day17InnerPenguinsGroup = document.getElementById('day17-inner-penguins-group');
  const day17StarSteps = document.querySelectorAll('#day17-stars-row .day17-star-step');
  const day17SubtleHint = document.getElementById('day17-subtle-hint');
  const day17PhraseCard = document.getElementById('day17-phrase-card');
  const day17PhraseBadge = document.getElementById('day17-phrase-badge');
  const day17EnchantedPhrase = document.getElementById('day17-enchanted-phrase');
  const day17EnvelopeSection = document.getElementById('day17-envelope-section');
  const day17EnvelopeWrapper = document.getElementById('day17-envelope-wrapper');
  const day17HogwartsEnvelope = document.getElementById('day17-hogwarts-envelope');
  const day17LetterModal = document.getElementById('day17-letter-modal');
  const day17CloseModalBtn = document.getElementById('day17-close-modal-btn');
  const day17ReplayBtn = document.getElementById('day17-replay-btn');
  const day17DownloadPostalBtn = document.getElementById('day17-download-postal-btn');
  const day17DownloadToast = document.getElementById('day17-download-toast');
  const day17PolaroidImg = document.getElementById('day17-polaroid-img');
  const day17WaMessageInput = document.getElementById('day17-wa-message-input');
  const day17SendWhatsappBtn = document.getElementById('day17-send-whatsapp-btn');
  const day17GoldenSnitch = document.getElementById('day17-golden-snitch');
  const day17OpenWishBtn = document.getElementById('day17-open-wish-btn');
  const day17WishModal = document.getElementById('day17-wish-modal');
  const day17CustomWishInput = document.getElementById('day17-custom-wish-input');
  const day17SaveWishBtn = document.getElementById('day17-save-wish-btn');
  const day17CancelWishBtn = document.getElementById('day17-cancel-wish-btn');
  const day17PostalCustomWishWrap = document.getElementById('day17-postal-custom-wish-wrap');
  const day17PostalCustomWishText = document.getElementById('day17-postal-custom-wish-text');
  const day18MapView = document.getElementById('day18-map-view');
  const day18FsBackBtn = document.getElementById('day18-fs-back-btn');
  const day18FsResetBtn = document.getElementById('day18-fs-reset-btn');
  const day18BgStarsCanvas = document.getElementById('day18-bg-stars');
  const day18CelebrationOverlay = document.getElementById('day18-celebration-overlay');
  const day18CelebrationCanvas = document.getElementById('day18-celebration-canvas');
  const day18CalmModal = document.getElementById('day18-calm-modal');
  const day18BreathCueText = document.getElementById('day18-breath-cue-text');
  const day18BtnCloseCalm = document.getElementById('day18-btn-close-calm');
  const day18CdHeadline = document.getElementById('day18-cd-headline');
  const day18CdDays = document.getElementById('day18-cd-days');
  const day18CdHours = document.getElementById('day18-cd-hours');
  const day18CdMins = document.getElementById('day18-cd-mins');
  const day18CdSecs = document.getElementById('day18-cd-secs');
  const day18CdSubtext = document.getElementById('day18-cd-subtext');
  const day18StarDots = document.querySelectorAll('#day18-star-track .day18-star-dot');
  const day18CounterText = document.getElementById('day18-counter-text');
  const day18MapWrapper = document.getElementById('day18-map-wrapper');
  const day18StarMapCanvas = document.getElementById('day18-star-map-canvas');
  const day18MapToast = document.getElementById('day18-map-toast');
  const day18BtnNextStar = document.getElementById('day18-btn-next-star');
  const day18BtnSound = document.getElementById('day18-btn-sound');
  const day18NotesSection = document.getElementById('day18-notes-section');
  const day18NotesList = document.getElementById('day18-notes-list');
  const day18FinalCardSection = document.getElementById('day18-final-card-section');
  const day18FinalCdSummary = document.getElementById('day18-final-cd-summary');
  const day18LetterPhoto = document.getElementById('day18-letter-photo');
  const day18MoodBtns = document.querySelectorAll('#day18-mood-selector .day18-mood-btn');
  const day18AmuletPills = document.querySelectorAll('#day18-final-card-section .day18-amulet-pill');
  const day18BtnOpenCalm = document.getElementById('day18-btn-open-calm');
  const day18CustomNoteInput = document.getElementById('day18-custom-note-input');
  const day18BtnDownloadCard = document.getElementById('day18-btn-download-card');
  const day18BtnWhatsapp = document.getElementById('day18-btn-whatsapp');
  const day18BtnCopyMsg = document.getElementById('day18-btn-copy-msg');
  const day18StatusFeedback = document.getElementById('day18-status-feedback');
  const day19FelixView = document.getElementById('day19-felix-view');
  const day19FsBackBtn = document.getElementById('day19-fs-back-btn');
  const day19FsResetBtn = document.getElementById('day19-fs-reset-btn');
  const day19BgStarsCanvas = document.getElementById('day19-bg-stars');
  const day19CdHeadline = document.getElementById('day19-cd-headline');
  const day19CdDays = document.getElementById('day19-cd-days');
  const day19CdHours = document.getElementById('day19-cd-hours');
  const day19CdMins = document.getElementById('day19-cd-mins');
  const day19CdSecs = document.getElementById('day19-cd-secs');
  const day19CdSubtext = document.getElementById('day19-cd-subtext');
  const day19ProgressDots = document.querySelectorAll('#day19-progress-track .day19-progress-dot');
  const day19CounterText = document.getElementById('day19-counter-text');
  const day19PercentText = document.getElementById('day19-percent-text');
  const day19StageCard = document.getElementById('day19-stage-card');
  const day19PotionCanvas = document.getElementById('day19-potion-canvas');
  const day19StageToast = document.getElementById('day19-stage-toast');
  const day19ToastTitle = document.getElementById('day19-toast-title');
  const day19ToastDesc = document.getElementById('day19-toast-desc');
  const day19BtnCharge = document.getElementById('day19-btn-charge');
  const day19BtnSound = document.getElementById('day19-btn-sound');
  const day19HerDropsPanel = document.getElementById('day19-her-drops-panel');
  const day19HerDropCountLabel = document.getElementById('day19-her-drop-count-label');
  const day19HerDropInput = document.getElementById('day19-her-drop-input');
  const day19BtnAddHerDrop = document.getElementById('day19-btn-add-her-drop');
  const day19MemoriesSection = document.getElementById('day19-memories-section');
  const day19MemoriesList = document.getElementById('day19-memories-list');
  const day19FinalCard = document.getElementById('day19-final-card');
  const day19WaChips = document.querySelectorAll('#day19-wa-quick-replies .day19-wa-chip');
  const day19BtnWhatsapp = document.getElementById('day19-btn-whatsapp');
  const day19BtnDownloadPostcard = document.getElementById('day19-btn-download-postcard');
  const day19BtnReplay = document.getElementById('day19-btn-replay');
  const day19StatusFeedback = document.getElementById('day19-status-feedback');
  const day20DawnView = document.getElementById('day20-dawn-view');
  const day20FsBackBtn = document.getElementById('day20-fs-back-btn');
  const day20FsResetBtn = document.getElementById('day20-fs-reset-btn');
  const day20BgStarsCanvas = document.getElementById('day20-bg-stars');
  const day20DawnDots = document.querySelectorAll('#day20-dawn-track .day20-dawn-dot');
  const day20CounterText = document.getElementById('day20-counter-text');
  const day20StageCard = document.getElementById('day20-stage-card');
  const day20DawnCanvas = document.getElementById('day20-dawn-canvas');
  const day20StageToast = document.getElementById('day20-stage-toast');
  const day20ToastTitle = document.getElementById('day20-toast-title');
  const day20ToastDesc = document.getElementById('day20-toast-desc');
  const day20BtnNextRay = document.getElementById('day20-btn-next-ray');
  const day20BtnSound = document.getElementById('day20-btn-sound');
  const day20PromisesSection = document.getElementById('day20-promises-section');
  const day20PromisesList = document.getElementById('day20-promises-list');
  const day20FinalSection = document.getElementById('day20-final-section');
  const day20PostcardImg = document.getElementById('day20-postcard-img');
  const day20BtnDownloadPostcard = document.getElementById('day20-btn-download-postcard');
  const day20BtnWhatsapp = document.getElementById('day20-btn-whatsapp');
  const day20BtnReplay = document.getElementById('day20-btn-replay');
  const day20StatusFeedback = document.getElementById('day20-status-feedback');
  const day9DecorDrawer = document.getElementById('day9-decor-drawer');
  const day9DrawerCloseBtn = document.getElementById('day9-drawer-close-btn');
  const day9SpotCloseBtn = document.getElementById('day9-spot-close-btn');
  const day9DockDrawerBtns = document.querySelectorAll('.day9-dock-btn[data-open-drawer]');
  const day9ClearTreeBtn = document.getElementById('day9-clear-tree-btn');
  const day9ClearConfirm = document.getElementById('day9-clear-confirm');
  const day9ClearCancelBtn = document.getElementById('day9-clear-cancel-btn');
  const day9ClearYesBtn = document.getElementById('day9-clear-yes-btn');
  const day9LightsToggle = document.getElementById('day9-lights-toggle');
  const day9GarlandButtons = document.querySelectorAll('#day9-garland-group .day9-tag-pill');
  const day9TreeStage = document.getElementById('day9-tree-stage');
  const day9TreeOrnaments = document.getElementById('day9-tree-ornaments');
  const day9TreeGifts = document.getElementById('day9-tree-gifts');
  const day9EmptyTreeBar = document.getElementById('day9-empty-tree-bar');
  const day9SlotHint = document.getElementById('day9-slot-hint');
  const day9DecorTabs = document.querySelectorAll('.day9-decor-tab');
  const day9PanelBaubles = document.getElementById('day9-panel-baubles');
  const day9PanelLights = document.getElementById('day9-panel-lights');
  const day9PanelGifts = document.getElementById('day9-panel-gifts');
  const day9Spotlight = document.getElementById('day9-polaroid-spotlight');
  const day9SpotImg = document.getElementById('day9-spot-img');
  const day9SpotCaptionShort = document.getElementById('day9-spot-caption-short');
  const day9SpotTag = document.getElementById('day9-spot-tag');
  const day9SpotOrigin = document.getElementById('day9-spot-origin');
  const day9SpotNote = document.getElementById('day9-spot-note');
  const day9SpotTime = document.getElementById('day9-spot-time');
  const day9SpotEditBtn = document.getElementById('day9-spot-edit-btn');
  const day9SpotRemoveBtn = document.getElementById('day9-spot-remove-btn');
  const day9EditForm = document.getElementById('day9-edit-form');
  const day9EditAuthor = document.getElementById('day9-edit-author');
  const day9EditCaption = document.getElementById('day9-edit-caption');
  const day9EditNote = document.getElementById('day9-edit-note');
  const day9EditFile = document.getElementById('day9-edit-file');
  const day9EditCancelBtn = document.getElementById('day9-edit-cancel-btn');
  const day9RxButtons = document.querySelectorAll('#day9-rx-quick .day9-rx-btn');
  const day9ReactionForm = document.getElementById('day9-reaction-form');
  const day9ReactionInput = document.getElementById('day9-reaction-input');
  const day9ReactionsList = document.getElementById('day9-reactions-list');
  const day9AddForm = document.getElementById('day9-add-form');
  const day9FileInput = document.getElementById('day9-file-input');
  const day9UploadPreviewImg = document.getElementById('day9-upload-preview-img');
  const day9UploadPlaceholder = document.getElementById('day9-upload-placeholder');
  const day9FileName = document.getElementById('day9-file-name');
  const day9CaptionInput = document.getElementById('day9-caption-input');
  const day9NoteInput = document.getElementById('day9-note-input');
  const day9TagButtons = document.querySelectorAll('#day9-tag-group .day9-tag-pill');
  const day9GiftForm = document.getElementById('day9-gift-form');
  const day9GiftStyleButtons = document.querySelectorAll('#day9-gift-style-group .day9-tag-pill');
  const day9GiftLabelInput = document.getElementById('day9-gift-label-input');
  const day9GiftsList = document.getElementById('day9-gifts-list');
  const day9FormStatus = document.getElementById('day9-form-status');
  const day9WaBtn = document.getElementById('day9-wa-btn');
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
    door8: {
      titulo: 'Call It What You Want — Taylor Swift',
      title: 'Call It What You Want — Taylor Swift',
      src: 'musica/Call%20It%20What%20You%20Want.mp3',
      startAt: 0,
    },
    door9: {
      titulo: 'Me Mata — Morat',
      title: 'Me Mata — Morat',
      src: 'musica/Me%20Mata.mp3',
      startAt: 0,
    },
    door10: {
      titulo: 'Ojitos Lindos',
      title: 'Ojitos Lindos',
      src: 'musica/Ojitos_Lindos.mp3',
      startAt: 0,
    },
    door11: {
      titulo: 'Gone Gone Gone',
      title: 'Gone Gone Gone',
      src: 'musica/Gone%20gone%20gone.mp3',
      startAt: 0,
    },
    door12: {
      titulo: 'Te Quiero Tanto',
      title: 'Te Quiero Tanto',
      src: 'musica/Te%20quiero%20tanto.mp3',
      startAt: 0,
    },
    door13: {
      titulo: 'Delicate — Taylor Swift',
      title: 'Delicate — Taylor Swift',
      src: 'musica/Delicate.mp3',
      startAt: 0,
    },
    door14: {
      titulo: 'Love Me Like You Do',
      title: 'Love Me Like You Do',
      src: 'musica/Love%20me%20like%20you%20do.mp3',
      startAt: 0,
    },
    door15: {
      titulo: 'A Dónde Vamos — Morat',
      title: 'A Dónde Vamos — Morat',
      src: 'musica/A%20D%C3%B3nde%20Vamos.mp3',
      startAt: 0,
    },
    door16: {
      titulo: 'Enredados',
      title: 'Enredados',
      src: 'musica/Enredados.mp3',
      startAt: 0,
    },
    door17: {
      titulo: 'Those Eyes',
      title: 'Those Eyes',
      src: 'musica/Those%20eyes.mp3',
      startAt: 0,
    },
    door18: {
      titulo: 'Die For You',
      title: 'Die For You',
      src: 'musica/Die%20For%20You.mp3',
      startAt: 0,
    },
    door19: {
      titulo: 'Stupid Song',
      title: 'Stupid Song',
      src: 'musica/stupid%20song.mp3',
      startAt: 0,
    },
    door20: {
      titulo: 'Enséñame a Bailar',
      title: 'Enséñame a Bailar',
      src: 'musica/Ense%C3%B1ame%20a%20bailar.mp3',
      startAt: 0,
    },
    door21: {
      titulo: 'Chocolate',
      title: 'Chocolate',
      src: 'musica/Chocolate.mp3',
      startAt: 0,
    },
    door22: {
      titulo: 'Cleveland',
      title: 'Cleveland',
      src: 'musica/Cleveland.mp3',
      startAt: 0,
    },
    door23: {
      titulo: 'Dandelions',
      title: 'Dandelions',
      src: 'musica/Dandelions.mp3',
      startAt: 0,
    },
    door24: {
      titulo: 'Lover',
      title: 'Lover',
      src: 'musica/Taylor%20Swift%20-%20Lover.mp3',
      startAt: 0,
    },
    door25: {
      titulo: 'Ojitos Lindos',
      title: 'Ojitos Lindos',
      src: 'musica/Ojitos_Lindos.mp3',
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
    8: doorTracks.door8,
    9: doorTracks.door9,
    10: doorTracks.door10,
    11: doorTracks.door11,
    12: doorTracks.door12,
    13: doorTracks.door13,
    14: doorTracks.door14,
    15: doorTracks.door15,
    16: doorTracks.door16,
    17: doorTracks.door17,
    18: doorTracks.door18,
    19: doorTracks.door19,
    20: doorTracks.door20,
    21: doorTracks.door21,
    22: doorTracks.door22,
    23: doorTracks.door23,
    24: doorTracks.door24,
    25: doorTracks.door25,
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
      } catch { }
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

    try {
      const playPromise = bgMusic.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (!isSameSong) seekStart();
            fadeInAudio(fadeDurationMs);
            updateMusicUI(true);
          })
          .catch(() => {
            cancelFade();
            updateMusicUI(false);
          });
      } else {
        if (!isSameSong) seekStart();
        fadeInAudio(fadeDurationMs);
        updateMusicUI(true);
      }
    } catch {
      cancelFade();
      updateMusicUI(false);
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

  const DAY8_DEFAULT_PROMISE =
    'Prometo cuidar cada momento contigo y guardar nuestros recuerdos más especiales para abrirlos juntos en Navidad.';

  function loadDay8Capsule() {
    try {
      const saved = localStorage.getItem(STORAGE_DAY8_CAPSULE_KEY);
      if (!saved) {
        return {
          text: '',
          vibe: '',
          plan: '',
          caption: '',
          promise: DAY8_DEFAULT_PROMISE,
          customPhotoDataUrl: '',
          savedAt: '',
          photoIdx: 0,
        };
      }
      const parsed = JSON.parse(saved);
      return {
        text: typeof parsed?.text === 'string' ? parsed.text : '',
        vibe: typeof parsed?.vibe === 'string' ? parsed.vibe : '',
        plan: typeof parsed?.plan === 'string' ? parsed.plan : '',
        caption: typeof parsed?.caption === 'string' ? parsed.caption : '',
        promise:
          typeof parsed?.promise === 'string' && parsed.promise.trim()
            ? parsed.promise
            : DAY8_DEFAULT_PROMISE,
        customPhotoDataUrl:
          typeof parsed?.customPhotoDataUrl === 'string' ? parsed.customPhotoDataUrl : '',
        savedAt: typeof parsed?.savedAt === 'string' ? parsed.savedAt : '',
        photoIdx: Number.isInteger(parsed?.photoIdx) ? parsed.photoIdx : 0,
      };
    } catch {
      return {
        text: '',
        vibe: '',
        plan: '',
        caption: '',
        promise: DAY8_DEFAULT_PROMISE,
        customPhotoDataUrl: '',
        savedAt: '',
        photoIdx: 0,
      };
    }
  }

  function saveDay8Capsule(capsuleData) {
    try {
      localStorage.setItem(STORAGE_DAY8_CAPSULE_KEY, JSON.stringify(capsuleData));
    } catch {
      // Si se excede la cuota de localStorage por la foto subida, guardar todos los textos sin romper
      try {
        const lightCopy = { ...capsuleData, customPhotoDataUrl: '' };
        localStorage.setItem(STORAGE_DAY8_CAPSULE_KEY, JSON.stringify(lightCopy));
      } catch {
        // Ignorar si localStorage no está disponible
      }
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

  /* =========================================================
     PUERTA 8 · CÁPSULA DEL TIEMPO DE NAVIDAD (POLAROIDS EDITABLES)
     ========================================================= */
  // Puedes cambiar, reordenar o agregar fotos aquí (ej. 'image_9d2be4.jpg', 'image_933304.jpg', 'img/capsula-1.jpg')
  const day8Polaroids = [
    {
      src: 'img/capsula-4.jpg',
      fallbackSrc: 'image_9d2be4.jpg',
      caption: 'Nuestro Primer Viaje Juntos ❤️',
      tilt: '-2.5deg',
      tapeTilt: '-4deg',
    },
    {
      src: 'img/capsula-3.jpg',
      fallbackSrc: 'image_933304.jpg',
      caption: 'Nuestras citas en el cine 🎬❤️',
      tilt: '2deg',
      tapeTilt: '3deg',
    },
    {
      src: 'img/capsula-6.jpg',
      fallbackSrc: 'image_9d2be4.jpg',
      caption: 'Comer helado juntitos ❤️',
      tilt: '-1.8deg',
      tapeTilt: '-2deg',
    },
    {
      src: 'img/capsula-2.jpg',
      fallbackSrc: 'image_933304.jpg',
      caption: 'Nuestra segunda cita ❤️',
      tilt: '2.2deg',
      tapeTilt: '4deg',
    },
    {
      src: 'img/capsula-5.jpg',
      fallbackSrc: 'image_9d2be4.jpg',
      caption: 'Panqueques a las 3 am 🥞',
      tilt: '-2.2deg',
      tapeTilt: '-3deg',
    },
    {
      src: 'img/capsula-1.jpg',
      fallbackSrc: 'image_933304.jpg',
      caption: 'Tu y yo acostaditos 🐧❤️',
      tilt: '2deg',
      tapeTilt: '2.5deg',
    },
  ];

  let day8CapsuleData = loadDay8Capsule();
  let day8SelectedVibe = day8CapsuleData.vibe || '';
  let day8DraftCustomPhoto = day8CapsuleData.customPhotoDataUrl || '';
  let day8SelectedPhotoIdx =
    day8CapsuleData.photoIdx >= 0 && day8CapsuleData.photoIdx < day8Polaroids.length
      ? day8CapsuleData.photoIdx
      : 0;

  function compressUploadedPhoto(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('No se pudo leer el archivo seleccionado.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('El archivo no es una imagen válida.'));
        img.onload = () => {
          try {
            const maxDim = 640;
            const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
            const targetW = Math.max(1, Math.round(img.width * scale));
            const targetH = Math.max(1, Math.round(img.height * scale));
            const c = document.createElement('canvas');
            c.width = targetW;
            c.height = targetH;
            const cCtx = c.getContext('2d');
            if (!cCtx) {
              reject(new Error('No se pudo comprimir la foto.'));
              return;
            }
            cCtx.drawImage(img, 0, 0, targetW, targetH);
            resolve(c.toDataURL('image/jpeg', 0.82));
          } catch (err) {
            reject(err);
          }
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  function syncDay8PhotoEditThumb() {
    const chosen = day8Polaroids[day8SelectedPhotoIdx] || day8Polaroids[0];
    const activeSrc = day8DraftCustomPhoto || (chosen ? chosen.src : 'image_9d2be4.jpg');
    if (day8PhotoEditThumb) {
      day8PhotoEditThumb.src = activeSrc;
    }
    if (day8PhotoResetBtn) {
      day8PhotoResetBtn.classList.toggle('hidden', !day8DraftCustomPhoto);
    }
  }

  function syncDay8MiniPolaroid() {
    const chosen = day8Polaroids[day8SelectedPhotoIdx] || day8Polaroids[0];
    const activeSrc = day8CapsuleData.customPhotoDataUrl || (chosen ? chosen.src : 'image_9d2be4.jpg');
    const activeCap = (day8CapsuleData.caption || '').trim() || (chosen ? chosen.caption : '');
    if (day8MiniPolaroidImg) {
      day8MiniPolaroidImg.src = activeSrc;
      day8MiniPolaroidImg.onerror = () => {
        day8MiniPolaroidImg.onerror = null;
        day8MiniPolaroidImg.src = (chosen && chosen.fallbackSrc) || 'image_9d2be4.jpg';
      };
    }
    if (day8MiniPolaroidCap) {
      day8MiniPolaroidCap.textContent = activeCap;
    }
  }

  function renderDay8Polaroids() {
    if (!day8PolaroidGrid) return;
    day8PolaroidGrid.innerHTML = '';

    day8Polaroids.forEach((photo, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'day8-polaroid-card';
      card.setAttribute('role', 'listitem');
      card.style.setProperty('--polaroid-tilt', photo.tilt || (idx % 2 === 0 ? '-2.5deg' : '2deg'));
      card.style.setProperty('--tape-tilt', photo.tapeTilt || (idx % 2 === 0 ? '-3deg' : '3deg'));
      if (idx === day8SelectedPhotoIdx) {
        card.classList.add('is-selected');
      }

      card.innerHTML = `
        <div class="day8-polaroid-photo-wrap">
          <img class="day8-polaroid-img" src="${photo.src}" alt="${photo.caption}" loading="lazy" />
          <span class="day8-polaroid-fav-tag">✦ Portada</span>
        </div>
        <p class="day8-polaroid-caption">${photo.caption}</p>
      `;

      const imgEl = card.querySelector('.day8-polaroid-img');
      if (imgEl && photo.fallbackSrc) {
        imgEl.addEventListener('error', () => {
          imgEl.src = photo.fallbackSrc;
        }, { once: true });
      }

      card.addEventListener('click', () => {
        playSparkleTap();
        day8SelectedPhotoIdx = idx;
        day8DraftCustomPhoto = '';
        day8CapsuleData.photoIdx = idx;
        day8CapsuleData.customPhotoDataUrl = '';
        day8CapsuleData.caption = photo.caption;
        saveDay8Capsule(day8CapsuleData);
        if (day8CaptionInput) {
          day8CaptionInput.value = photo.caption;
        }
        renderDay8Polaroids();
        syncDay8MiniPolaroid();
        syncDay8PhotoEditThumb();
        refreshDay8LivePreviewIfOpen();
      });

      day8PolaroidGrid.appendChild(card);
    });

    syncDay8MiniPolaroid();
  }

  function formatDay8Timestamp(isoStr) {
    if (!isoStr) return '';
    try {
      const d = new Date(isoStr);
      if (Number.isNaN(d.getTime())) return '';
      const formatted = d.toLocaleString('es-GT', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
      return `Sellada el ${formatted}`;
    } catch {
      return '';
    }
  }

  function celebrateDay8Penguin() {
    if (!day8CapsulePenguin) return;
    day8CapsulePenguin.classList.remove('is-celebrating');
    void day8CapsulePenguin.offsetWidth;
    day8CapsulePenguin.classList.add('is-celebrating');
  }

  function pulseDay8GoldSeal() {
    if (!day8GoldSeal) return;
    day8GoldSeal.classList.remove('is-stamping');
    void day8GoldSeal.offsetWidth;
    day8GoldSeal.classList.add('is-stamping');
  }

  function syncDay8VibePills() {
    day8VibeButtons.forEach((btn) => {
      const isSelected = btn.dataset.vibe === day8SelectedVibe;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
  }

  function updateDay8CharCount() {
    if (!day8CharCount || !day8CapsuleInput) return;
    const len = day8CapsuleInput.value.length;
    day8CharCount.textContent = `${len} / 800`;
  }

  function renderDay8CapsuleState(forceEditing = false, animateSeal = false) {
    const hasSaved = Boolean(day8CapsuleData.text && day8CapsuleData.text.trim() !== '');
    const isSealed = hasSaved && !forceEditing;

    if (day8FormHint) {
      day8FormHint.classList.add('hidden');
      day8FormHint.textContent = '';
    }

    if (day8GoldSeal) {
      day8GoldSeal.classList.toggle('is-sealed', isSealed);
    }
    if (day8SealState) {
      day8SealState.textContent = isSealed ? 'SELLADA ✓' : 'ABIERTA';
    }
    if (animateSeal) {
      pulseDay8GoldSeal();
    }

    if (isSealed) {
      if (day8CapsuleForm) day8CapsuleForm.classList.add('hidden');
      if (day8CapsuleSavedCard) day8CapsuleSavedCard.classList.remove('hidden');
      if (day8CapsuleSavedText) day8CapsuleSavedText.textContent = day8CapsuleData.text;
      if (day8CapsuleSavedVibe) {
        if (day8CapsuleData.vibe) {
          day8CapsuleSavedVibe.textContent = day8CapsuleData.vibe;
          day8CapsuleSavedVibe.classList.remove('hidden');
        } else {
          day8CapsuleSavedVibe.classList.add('hidden');
        }
      }
      if (day8CapsuleSavedPlan) {
        if (day8CapsuleData.plan) {
          day8CapsuleSavedPlan.textContent = `✨ ${day8CapsuleData.plan} ✨`;
          day8CapsuleSavedPlan.classList.remove('hidden');
        } else {
          day8CapsuleSavedPlan.classList.add('hidden');
        }
      }
      if (day8CapsuleTimestamp) {
        day8CapsuleTimestamp.textContent =
          formatDay8Timestamp(day8CapsuleData.savedAt) || 'Sellada en nuestra cápsula navideña ✨';
      }
      syncDay8MiniPolaroid();
    } else {
      if (day8CapsuleSavedCard) day8CapsuleSavedCard.classList.add('hidden');
      if (day8CapsuleForm) day8CapsuleForm.classList.remove('hidden');
      day8SelectedVibe = day8CapsuleData.vibe || day8SelectedVibe || '';
      day8DraftCustomPhoto = day8CapsuleData.customPhotoDataUrl || '';
      syncDay8VibePills();
      syncDay8PhotoEditThumb();
      if (day8VibeCustomInput) {
        day8VibeCustomInput.value = day8SelectedVibe;
      }
      if (day8CapsuleInput) {
        day8CapsuleInput.value = day8CapsuleData.text || '';
        updateDay8CharCount();
      }
      if (day8PlanInput) {
        day8PlanInput.value = day8CapsuleData.plan || '';
      }
      if (day8CaptionInput) {
        const chosen = day8Polaroids[day8SelectedPhotoIdx] || day8Polaroids[0];
        day8CaptionInput.value =
          (day8CapsuleData.caption || '').trim() || (chosen ? chosen.caption : '');
      }
      if (day8PromiseInput) {
        day8PromiseInput.value =
          (day8CapsuleData.promise || '').trim() || DAY8_DEFAULT_PROMISE;
      }
      if (day8CapsuleCancelBtn) {
        day8CapsuleCancelBtn.classList.toggle('hidden', !hasSaved);
      }
    }
  }

  async function refreshDay8LivePreviewIfOpen() {
    if (!day8PngPreviewWrap || day8PngPreviewWrap.classList.contains('hidden')) return;
    try {
      let canvas = await renderDay8CapsuleCanvas({ safeMode: false });
      if (!canvas) return;
      let exported = null;
      try {
        exported = await exportCanvasSafely(canvas);
      } catch {
        canvas = await renderDay8CapsuleCanvas({ safeMode: true });
        if (!canvas) return;
        exported = await exportCanvasSafely(canvas);
      }
      if (day8PngPreviewImg && exported && exported.url) {
        day8PngPreviewImg.src = exported.url;
      }
      if (day8PngStatus) {
        day8PngStatus.textContent = '✨ Vista previa actualizada con tus últimos cambios 💛';
      }
    } catch { }
  }

  function openDay8CapsuleView() {
    day8CapsuleData = loadDay8Capsule();
    day8SelectedVibe = day8CapsuleData.vibe || '';
    day8SelectedPhotoIdx =
      day8CapsuleData.photoIdx >= 0 && day8CapsuleData.photoIdx < day8Polaroids.length
        ? day8CapsuleData.photoIdx
        : 0;
    renderDay8Polaroids();
    renderDay8CapsuleState(false, true);
    playSongForDay(8);
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  /* =========================================================
     PUERTA 9 · PINGUICOLOCHITA & PINGUIBABY (ÁRBOL VACÍO COLABORATIVO)
     ========================================================= */
  // Inicia 100% VACÍO para que Pinguicolochita & Pinguibaby lo decoren juntos desde cero
  const DAY9_INITIAL_ORNAMENTS = [];

  // Ranuras equilibradas (% sobre el Pingüiárbol 520×600) dentro de los 5 niveles de ramas frondosas
  const DAY9_TREE_SLOTS = [
    { key: 'slot-1', x: 50, y: 22.5 },
    { key: 'slot-2', x: 40, y: 33.5 },
    { key: 'slot-3', x: 60, y: 33.5 },
    { key: 'slot-4', x: 33, y: 45.5 },
    { key: 'slot-5', x: 50, y: 44.5 },
    { key: 'slot-6', x: 67, y: 45.5 },
    { key: 'slot-7', x: 27, y: 58 },
    { key: 'slot-8', x: 42, y: 57 },
    { key: 'slot-9', x: 58, y: 57 },
    { key: 'slot-10', x: 73, y: 58 },
    { key: 'slot-11', x: 31, y: 69.5 },
    { key: 'slot-12', x: 50, y: 68.5 },
    { key: 'slot-13', x: 69, y: 69.5 },
  ];

  function loadDay9LightsConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_DAY9_LIGHTS_KEY);
      if (!raw) return { garland: 'warm', midnight: false };
      const parsed = JSON.parse(raw);
      return {
        garland: ['off', 'warm', 'twinkle'].includes(parsed?.garland) ? parsed.garland : 'warm',
        midnight: Boolean(parsed?.midnight),
      };
    } catch {
      return { garland: 'warm', midnight: false };
    }
  }

  function saveDay9LightsConfig(cfg) {
    try {
      localStorage.setItem(STORAGE_DAY9_LIGHTS_KEY, JSON.stringify(cfg));
    } catch { }
  }

  function loadDay9StarWish() {
    try {
      const raw = localStorage.getItem(STORAGE_DAY9_WISH_KEY);
      if (!raw) return { text: '', author: 'Pinguicolochita 💛', updatedAt: '', dbId: null };
      const parsed = JSON.parse(raw);
      return {
        text: String(parsed?.text || '').trim(),
        author: String(parsed?.author || 'Pinguicolochita 💛').trim() || 'Pinguicolochita 💛',
        updatedAt: parsed?.updatedAt || '',
        dbId: parsed?.dbId ? Number(parsed.dbId) : null,
      };
    } catch {
      return { text: '', author: 'Pinguicolochita 💛', updatedAt: '', dbId: null };
    }
  }

  function saveDay9StarWishLocal(wish) {
    try {
      localStorage.setItem(STORAGE_DAY9_WISH_KEY, JSON.stringify(wish));
    } catch { }
  }

  function loadDay9MagicSnowState() {
    try {
      return localStorage.getItem(STORAGE_DAY9_MAGIC_SNOW_KEY) === '1';
    } catch {
      return false;
    }
  }

  function saveDay9MagicSnowState(isOn) {
    try {
      localStorage.setItem(STORAGE_DAY9_MAGIC_SNOW_KEY, isOn ? '1' : '0');
    } catch { }
  }

  const DAY9_ROOM = 'pinguinavidad-9dic';
  const PINGUIARBOL_API_URL = './api/pinguiarbol';
  const DAY9_XAMPP_FALLBACK_API = 'http://localhost/calendario/api/pinguiarbol';
  let day9ActiveApiBase = '';
  let day9OnlineSync = false;
  let day9LastSyncReason = '';
  let day9EditDraftPhoto = '';
  let day9TargetSlotKey = '';
  let day9LightsDbId = null;
  let day9WishDbId = null;
  let day9StarWish = loadDay9StarWish();
  let day9WishAuthor = day9StarWish.author || 'Pinguicolochita 💛';
  let day9SelectedGiftId = null;
  let day9MagicSnowOn = loadDay9MagicSnowState();

  function getDay9CandidateApiBases() {
    if (day9ActiveApiBase) return [day9ActiveApiBase];
    const proto = window.location.protocol;
    const host = window.location.hostname;
    const port = window.location.port;

    // En producción (Render .onrender.com o mismo dominio) usar siempre PINGUIARBOL_API_URL ('./api/pinguiarbol') sin CORS
    if (proto === 'file:') {
      return [DAY9_XAMPP_FALLBACK_API, PINGUIARBOL_API_URL];
    }
    if ((host === 'localhost' || host === '127.0.0.1') && port && port !== '80' && port !== '443') {
      return [DAY9_XAMPP_FALLBACK_API, PINGUIARBOL_API_URL];
    }
    if (host === 'localhost' || host === '127.0.0.1') {
      return [PINGUIARBOL_API_URL, DAY9_XAMPP_FALLBACK_API];
    }
    return [PINGUIARBOL_API_URL];
  }

  function setDay9SyncState(isOnline, detailText = '') {
    day9OnlineSync = Boolean(isOnline);
    day9LastSyncReason = detailText || '';
    if (day9SyncBadge) {
      day9SyncBadge.classList.toggle('is-online', day9OnlineSync);
      day9SyncBadge.textContent = day9OnlineSync
        ? '🟢 Guardado en MySQL'
        : '🟡 Respaldo local';
      day9SyncBadge.title =
        detailText ||
        (day9OnlineSync
          ? 'Conectado en vivo con MySQL Aiven (defaultdb.pinguiarbol_adornos)'
          : 'Usando localStorage como respaldo');
    }
    if (day9SyncDetail) {
      if (day9OnlineSync || !detailText) {
        day9SyncDetail.classList.add('hidden');
        day9SyncDetail.textContent = '';
      } else {
        day9SyncDetail.textContent = `⚠️ ${detailText}`;
        day9SyncDetail.classList.remove('hidden');
      }
    }
  }

  function mapDbRowToDay9Ornament(row) {
    const slotStr = String(row.posicion_slot || '');
    const isGift = slotStr.startsWith('gift-');
    return {
      id: `db-${row.id}`,
      dbId: Number(row.id),
      type: isGift ? 'gift' : 'bauble',
      giftStyle: isGift ? slotStr.replace('gift-', '') || 'gold' : '',
      src: row.foto_data || '',
      fallbackSrc: 'image_9d2be4.jpg',
      caption: row.pie_foto || '',
      note: row.nota || row.pie_foto || '',
      tag: row.autor || 'Nuestro momento ✨',
      slot: slotStr,
      esMedianoche: Boolean(Number(row.es_medianoche)),
      addedAt: row.creado_en || '',
      isCustom: true,
      reacciones: Array.isArray(row.reacciones) ? row.reacciones : [],
    };
  }

  async function day9ApiFetch(endpoint, options = {}) {
    if (typeof fetch !== 'function') {
      setDay9SyncState(false, 'Este navegador no soporta fetch.');
      return null;
    }

    const candidates = getDay9CandidateApiBases();
    let lastError = 'Sin respuesta de api/pinguiarbol (verifica Apache en XAMPP).';

    for (const base of candidates) {
      try {
        const res = await fetch(`${base}/${endpoint}`, {
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          cache: 'no-store',
          ...options,
        });
        const rawText = await res.text();
        if (rawText.trim().startsWith('<?php')) {
          lastError = `El servidor en ${base} no ejecuta PHP.`;
          continue;
        }

        let data = null;
        try {
          data = JSON.parse(rawText);
        } catch {
          lastError = `Respuesta no-JSON de ${endpoint} (HTTP ${res.status}).`;
          continue;
        }

        if (!res.ok || !data || data.ok !== true) {
          lastError = (data && (data.error || data.detail)) || `HTTP ${res.status} en ${endpoint}`;
          continue;
        }

        day9ActiveApiBase = base;
        setDay9SyncState(true, '');
        return data;
      } catch (netErr) {
        lastError = `Error de red hacia ${base}/${endpoint}: ${netErr?.message || 'servidor apagado'}`;
      }
    }

    setDay9SyncState(false, lastError);
    return null;
  }

  async function saveDay9LightsToMysql() {
    const payload = {
      sala: DAY9_ROOM,
      autor: 'Sistema',
      pie_foto: day9LightsCfg.garland || 'off',
      nota: day9LightsCfg.midnight ? 'midnight-on' : 'midnight-off',
      foto_data: '',
      posicion_slot: 'config-lights',
      es_medianoche: day9LightsCfg.midnight ? 1 : 0,
    };

    if (day9LightsDbId) {
      const upd = await day9ApiFetch('actualizar_adorno.php', {
        method: 'POST',
        body: JSON.stringify({ id: day9LightsDbId, ...payload }),
      });
      if (upd && upd.adorno) return;
    }

    const created = await day9ApiFetch('guardar_adorno.php', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    if (created && created.adorno && created.adorno.id) {
      day9LightsDbId = Number(created.adorno.id);
    }
  }

  async function saveDay9StarWishToMysql(wishObj) {
    const payload = {
      sala: DAY9_ROOM,
      autor: (wishObj.author || 'Pinguicolochita 💛').slice(0, 80),
      pie_foto: 'Deseo de la estrella',
      nota: (wishObj.text || '').slice(0, 280),
      foto_data: '',
      posicion_slot: 'config-wish',
      es_medianoche: day9LightsCfg.midnight ? 1 : 0,
    };

    if (day9WishDbId) {
      const upd = await day9ApiFetch('actualizar_adorno.php', {
        method: 'POST',
        body: JSON.stringify({ id: day9WishDbId, ...payload }),
      });
      if (upd && upd.adorno) {
        return upd.adorno;
      }
    }

    const created = await day9ApiFetch('guardar_adorno.php', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    if (created && created.adorno && created.adorno.id) {
      day9WishDbId = Number(created.adorno.id);
      return created.adorno;
    }
    return null;
  }

  async function pushPendingLocalDay9Ornaments() {
    const unsynced = day9Ornaments.filter((o) => !o.dbId);
    if (!unsynced.length) return;

    for (const item of unsynced) {
      const apiRes = await day9ApiFetch('guardar_adorno.php', {
        method: 'POST',
        body: JSON.stringify({
          sala: DAY9_ROOM,
          autor: item.tag || 'Pinguicolochita 💛',
          pie_foto: (item.caption || item.note || '').slice(0, 180),
          nota: item.note || item.caption || '',
          foto_data: item.type === 'gift' ? '' : (item.src || ''),
          posicion_slot: item.slot || (item.type === 'gift' ? `gift-${item.giftStyle || 'gold'}` : ''),
          es_medianoche: item.esMedianoche ? 1 : 0,
        }),
      });
      if (!apiRes) break;
    }
  }

  async function syncDay9FromServer(showFeedback = false) {
    if (showFeedback) {
      await pushPendingLocalDay9Ornaments();
    }

    const data = await day9ApiFetch(`get_adornos.php?sala=${encodeURIComponent(DAY9_ROOM)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!data || !Array.isArray(data.adornos)) {
      if (showFeedback && day9FormStatus) {
        day9FormStatus.textContent = day9LastSyncReason || 'No se pudo conectar con MySQL; respaldo local activo 💛';
        day9FormStatus.classList.remove('hidden');
      }
      return;
    }

    const applyRows = (rows) => {
      const lightsRows = rows.filter((r) => String(r.posicion_slot || '') === 'config-lights');
      if (lightsRows.length) {
        const lastLights = lightsRows[lightsRows.length - 1];
        day9LightsDbId = Number(lastLights.id);
        day9LightsCfg = {
          garland: ['off', 'warm', 'twinkle'].includes(lastLights.pie_foto) ? lastLights.pie_foto : 'warm',
          midnight: Boolean(Number(lastLights.es_medianoche)),
        };
        saveDay9LightsConfig(day9LightsCfg);
        syncDay9LightsUI();
      }

      const wishRows = rows.filter((r) => String(r.posicion_slot || '') === 'config-wish');
      if (wishRows.length) {
        const lastWish = wishRows[wishRows.length - 1];
        day9WishDbId = Number(lastWish.id);
        day9StarWish = {
          text: String(lastWish.nota || '').trim(),
          author: String(lastWish.autor || 'Pinguicolochita 💛').trim() || 'Pinguicolochita 💛',
          updatedAt: lastWish.actualizado_en || lastWish.creado_en || '',
          dbId: day9WishDbId,
        };
        saveDay9StarWishLocal(day9StarWish);
        renderDay9StarUI();
      }

      return rows
        .filter((r) => {
          const slot = String(r.posicion_slot || '');
          return slot !== 'config-lights' && slot !== 'config-wish';
        })
        .map(mapDbRowToDay9Ornament);
    };

    const remoteList = applyRows(data.adornos);
    if (day9StarWish.text && !day9StarWish.dbId && !day9WishDbId) {
      const syncedWish = await saveDay9StarWishToMysql(day9StarWish);
      if (syncedWish && syncedWish.id) {
        day9StarWish = {
          ...day9StarWish,
          dbId: Number(syncedWish.id),
          updatedAt: syncedWish.actualizado_en || syncedWish.creado_en || day9StarWish.updatedAt,
        };
        saveDay9StarWishLocal(day9StarWish);
        renderDay9StarUI();
      }
    }
    const localUnsynced = day9Ornaments.filter((o) => !o.dbId);

    if (localUnsynced.length > 0 && !showFeedback) {
      await pushPendingLocalDay9Ornaments();
      const refreshed = await day9ApiFetch(`get_adornos.php?sala=${encodeURIComponent(DAY9_ROOM)}`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      if (refreshed && Array.isArray(refreshed.adornos)) {
        day9Ornaments = applyRows(refreshed.adornos);
      } else {
        day9Ornaments = [...remoteList, ...localUnsynced];
      }
    } else {
      day9Ornaments = remoteList;
    }

    saveDay9Ornaments(day9Ornaments);

    const baubles = day9Ornaments.filter((o) => o.type !== 'gift');
    if (!baubles.some((o) => o.id === day9SelectedOrnamentId)) {
      day9SelectedOrnamentId = null;
    }
    renderDay9Tree();

    if (showFeedback && day9FormStatus) {
      day9FormStatus.textContent = `¡Sincronizado con MySQL! (${day9Ornaments.length} ítems en el Pingüiárbol) 🎄🟢`;
      day9FormStatus.classList.remove('hidden');
    }
  }

  function renderDay9Reactions(ornament) {
    if (!day9ReactionsList) return;
    day9ReactionsList.innerHTML = '';
    const list = Array.isArray(ornament?.reacciones) ? ornament.reacciones : [];
    if (!list.length) return;

    list.forEach((rx) => {
      const chip = document.createElement('span');
      chip.className = 'day9-rx-item';
      const emoji = rx.reaccion || '💛';
      const comment = rx.comentario ? ` ${rx.comentario}` : '';
      chip.textContent = `${emoji}${comment}`;
      day9ReactionsList.appendChild(chip);
    });
  }

  function formatDay9Time(isoStr) {
    if (!isoStr) return '9 de diciembre · Medianoche ✨';
    try {
      const d = new Date(isoStr);
      if (Number.isNaN(d.getTime())) return '9 de diciembre · Medianoche ✨';
      return `Colgado el ${d.toLocaleString('es-GT', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      })}`;
    } catch {
      return '9 de diciembre · Medianoche ✨';
    }
  }

  function loadDay9Ornaments() {
    try {
      const saved = localStorage.getItem(STORAGE_DAY9_TREE_KEY);
      if (!saved) return DAY9_INITIAL_ORNAMENTS.map((o) => ({ ...o }));
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return DAY9_INITIAL_ORNAMENTS.map((o) => ({ ...o }));
      return parsed;
    } catch {
      return DAY9_INITIAL_ORNAMENTS.map((o) => ({ ...o }));
    }
  }

  function saveDay9Ornaments(list) {
    try {
      localStorage.setItem(STORAGE_DAY9_TREE_KEY, JSON.stringify(list));
      return { ok: true, quotaExceeded: false };
    } catch {
      return { ok: false, quotaExceeded: true };
    }
  }

  function compressDay9OrnamentPhoto(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('No se pudo leer el archivo seleccionado.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('El archivo no es una imagen válida.'));
        img.onload = () => {
          try {
            const maxDim = 600;
            const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
            const targetW = Math.max(1, Math.round(img.width * scale));
            const targetH = Math.max(1, Math.round(img.height * scale));
            const c = document.createElement('canvas');
            c.width = targetW;
            c.height = targetH;
            const cCtx = c.getContext('2d');
            if (!cCtx) {
              reject(new Error('No se pudo comprimir la foto.'));
              return;
            }
            cCtx.drawImage(img, 0, 0, targetW, targetH);
            resolve(c.toDataURL('image/jpeg', 0.78));
          } catch (err) {
            reject(err);
          }
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  let day9Ornaments = loadDay9Ornaments();
  let day9SelectedOrnamentId = null;
  let day9PendingPhotoDataUrl = '';
  let day9SelectedTag = 'Pinguicolochita 💛';
  let day9SelectedGiftStyle = 'gold';
  let day9LightsCfg = loadDay9LightsConfig();
  let day9MidnightLightsOn = day9LightsCfg.midnight;

  function syncDay9LightsUI() {
    day9MidnightLightsOn = Boolean(day9LightsCfg.midnight);
    if (day9TreeStage) {
      day9TreeStage.classList.toggle('is-midnight-on', day9MidnightLightsOn);
      day9TreeStage.classList.toggle('is-garland-warm', day9LightsCfg.garland === 'warm');
      day9TreeStage.classList.toggle('is-garland-twinkle', day9LightsCfg.garland === 'twinkle');
    }
    if (day9LightsToggle) {
      day9LightsToggle.classList.toggle('is-on', day9MidnightLightsOn);
      day9LightsToggle.setAttribute('aria-pressed', day9MidnightLightsOn ? 'true' : 'false');
    }
    day9GarlandButtons.forEach((btn) => {
      const isAct = btn.dataset.garland === day9LightsCfg.garland;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
  }

  function switchDay9DecorTab(tabName) {
    day9DecorTabs.forEach((tab) => {
      const active = tab.dataset.decorTab === tabName;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    if (day9PanelBaubles) day9PanelBaubles.classList.toggle('hidden', tabName !== 'baubles');
    if (day9PanelLights) day9PanelLights.classList.toggle('hidden', tabName !== 'lights');
    if (day9PanelGifts) day9PanelGifts.classList.toggle('hidden', tabName !== 'gifts');
  }

  function celebrateDay9Penguin() {
    if (!day9TreePenguin) return;
    day9TreePenguin.classList.remove('is-celebrating');
    void day9TreePenguin.offsetWidth;
    day9TreePenguin.classList.add('is-celebrating');
  }

  function syncDay9TagPills() {
    day9TagButtons.forEach((btn) => {
      const isSelected = btn.dataset.tag === day9SelectedTag;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
  }

  function syncDay9SheetBodyState() {
    const drawerVisible = Boolean(day9DecorDrawer && !day9DecorDrawer.classList.contains('hidden'));
    const spotVisible = Boolean(day9Spotlight && !day9Spotlight.classList.contains('hidden'));
    const giftVisible = Boolean(day9GiftCard && !day9GiftCard.classList.contains('hidden'));
    const starVisible = Boolean(day9StarModal && !day9StarModal.classList.contains('hidden'));
    document.body.classList.toggle('day9-sheet-open', drawerVisible || spotVisible || giftVisible || starVisible);
  }

  function syncDay9MagicSnowUI() {
    if (day9TreeStage) {
      day9TreeStage.classList.toggle('is-magic-snow', Boolean(day9MagicSnowOn));
    }
    if (day9MagicSnowBtn) {
      day9MagicSnowBtn.classList.toggle('is-active', Boolean(day9MagicSnowOn));
      day9MagicSnowBtn.setAttribute('aria-pressed', day9MagicSnowOn ? 'true' : 'false');
    }
  }

  function syncDay9WishAuthorPills() {
    day9WishAuthorBtns.forEach((btn) => {
      const active = btn.dataset.wishAuthor === day9WishAuthor;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function updateDay9ActivityIndicator() {
    if (!day9ActivityPill) return;
    const candidates = [];

    day9Ornaments.forEach((item) => {
      const ts = item.addedAt ? Date.parse(item.addedAt) : 0;
      candidates.push({
        ts: Number.isNaN(ts) ? 0 : ts,
        who: item.type === 'gift' ? (item.tag || 'Regalo en pareja') : (item.tag || 'Pinguicolochita 💛'),
        what: item.type === 'gift' ? 'puso un regalo 🎁' : 'colgó una esfera 🔮',
      });
    });

    if (day9StarWish && day9StarWish.text) {
      const ts = day9StarWish.updatedAt ? Date.parse(day9StarWish.updatedAt) : 0;
      candidates.push({
        ts: Number.isNaN(ts) ? 0 : ts,
        who: day9StarWish.author || 'Los dos juntos ✨',
        what: 'guardó un deseo en la estrella ⭐',
      });
    }

    if (!candidates.length) {
      day9ActivityPill.textContent = '✨ Listo para decorar juntos';
      day9ActivityPill.title = 'Aún no hay cambios registrados en el Pingüiárbol';
      return;
    }

    candidates.sort((a, b) => b.ts - a.ts);
    const latest = candidates[0];
    const label = `✨ Último cambio: ${latest.who} · ${latest.what}`;
    day9ActivityPill.textContent = label;
    day9ActivityPill.title = label;
  }

  function renderDay9StarUI() {
    const hasWish = Boolean(day9StarWish && day9StarWish.text);
    if (day9StarBtn) {
      day9StarBtn.classList.toggle('has-wish', hasWish);
      day9StarBtn.title = hasWish
        ? `Deseo guardado en la estrella: "${day9StarWish.text.slice(0, 70)}" ✨`
        : 'Toca la estrella para guardar su deseo navideño juntos ✨';
    }
    if (day9StarSavedBox) {
      day9StarSavedBox.classList.toggle('hidden', !hasWish);
    }
    if (hasWish) {
      if (day9StarSavedText) day9StarSavedText.textContent = `“${day9StarWish.text}”`;
      if (day9StarSavedAuthor) day9StarSavedAuthor.textContent = `Escrito por ${day9StarWish.author}`;
      if (day9StarSavedOrigin) {
        day9StarSavedOrigin.textContent = day9StarWish.dbId ? 'Guardado en MySQL 🟢' : 'Respaldo local 🟡';
      }
    }
    updateDay9ActivityIndicator();
  }

  function openDay9StarModal() {
    closeDay9DecorDrawer();
    closeDay9GiftCard();
    if (day9Spotlight) day9Spotlight.classList.add('hidden');
    day9SelectedOrnamentId = null;
    if (day9StarWish && day9StarWish.author) {
      day9WishAuthor = day9StarWish.author;
    }
    syncDay9WishAuthorPills();
    renderDay9StarUI();
    if (day9StarWishInput) {
      day9StarWishInput.value = day9StarWish?.text || '';
    }
    if (day9StarStatus) day9StarStatus.classList.add('hidden');
    if (day9StarModal) day9StarModal.classList.remove('hidden');
    syncDay9SheetBodyState();
  }

  function closeDay9StarModal() {
    if (day9StarModal) day9StarModal.classList.add('hidden');
    syncDay9SheetBodyState();
  }

  function closeDay9GiftCard() {
    day9SelectedGiftId = null;
    if (day9GiftCard) day9GiftCard.classList.add('hidden');
    syncDay9SheetBodyState();
  }

  function openDay9GiftCard(gift) {
    if (!gift || !day9GiftCard) return;
    closeDay9DecorDrawer();
    if (day9Spotlight) day9Spotlight.classList.add('hidden');
    day9SelectedOrnamentId = null;
    day9SelectedGiftId = gift.id;

    const style = gift.giftStyle || 'gold';
    const styleLabels = {
      gold: '🎁 Regalo dorado',
      crimson: '🎀 Regalo carmesí',
      pine: '🎄 Regalo pino',
    };
    if (day9GiftCardBadge) {
      day9GiftCardBadge.className = `day9-gift-card-badge style-${style}`;
      day9GiftCardBadge.textContent = styleLabels[style] || '🎁 Regalo navideño';
    }
    if (day9GiftCardOrigin) {
      day9GiftCardOrigin.textContent = gift.dbId ? 'Guardado en MySQL 🟢' : 'Respaldo local 🟡';
    }
    if (day9GiftCardNote) {
      day9GiftCardNote.textContent = gift.note || gift.caption || 'Regalito navideño sorpresa 💛';
    }
    if (day9GiftCardTime) {
      day9GiftCardTime.textContent = formatDay9Time(gift.addedAt);
    }

    day9GiftCard.classList.remove('hidden');
    day9GiftCard.scrollTop = 0;
    syncDay9SheetBodyState();
  }

  function openDay9DecorDrawer(tabName = 'baubles') {
    if (day9Spotlight) day9Spotlight.classList.add('hidden');
    closeDay9GiftCard();
    day9SelectedOrnamentId = null;
    switchDay9DecorTab(tabName);
    if (day9DecorDrawer) {
      day9DecorDrawer.classList.remove('hidden');
      day9DecorDrawer.scrollTop = 0;
    }
    day9DockDrawerBtns.forEach((b) => {
      b.classList.toggle('is-active', b.dataset.openDrawer === tabName);
    });
    syncDay9SheetBodyState();
  }

  function closeDay9DecorDrawer() {
    if (day9DecorDrawer) day9DecorDrawer.classList.add('hidden');
    day9DockDrawerBtns.forEach((b) => b.classList.remove('is-active'));
    syncDay9SheetBodyState();
  }

  function renderDay9Spotlight() {
    if (!day9Spotlight) return;
    if (!day9SelectedOrnamentId) {
      day9Spotlight.classList.add('hidden');
      syncDay9SheetBodyState();
      return;
    }
    const baubles = day9Ornaments.filter((o) => o.type !== 'gift');
    const selected = baubles.find((o) => o.id === day9SelectedOrnamentId) || null;
    if (!selected) {
      day9Spotlight.classList.add('hidden');
      syncDay9SheetBodyState();
      return;
    }

    closeDay9DecorDrawer();
    closeDay9GiftCard();
    day9Spotlight.classList.remove('hidden');
    day9Spotlight.scrollTop = 0;
    syncDay9SheetBodyState();

    if (day9SpotImg) {
      day9SpotImg.src = selected.src || 'image_9d2be4.jpg';
      day9SpotImg.onerror = () => {
        day9SpotImg.onerror = null;
        day9SpotImg.src = selected.fallbackSrc || 'image_9d2be4.jpg';
      };
    }
    if (day9SpotCaptionShort) {
      day9SpotCaptionShort.textContent = selected.caption || selected.note || 'Nuestro recuerdo';
    }
    if (day9SpotTag) {
      day9SpotTag.textContent = selected.tag || 'Nuestro momento ✨';
    }
    if (day9SpotOrigin) {
      day9SpotOrigin.textContent = selected.dbId
        ? 'Guardado en MySQL 🟢'
        : 'Respaldo local 🟡';
    }
    if (day9SpotNote) {
      day9SpotNote.textContent = selected.note || selected.caption || 'Recuerdo navideño en nuestro Pingüiárbol 🎄';
    }
    if (day9SpotTime) {
      day9SpotTime.textContent = formatDay9Time(selected.addedAt);
    }
    if (day9EditForm) {
      day9EditForm.classList.add('hidden');
    }
    renderDay9Reactions(selected);
  }

  function renderDay9Gifts() {
    const gifts = day9Ornaments.filter((o) => o.type === 'gift');
    if (day9TreeGifts) {
      day9TreeGifts.innerHTML = '';
      gifts.slice(0, 6).forEach((gift) => {
        const box = document.createElement('button');
        box.type = 'button';
        box.className = `day9-gift-box style-${gift.giftStyle || 'gold'}`;
        box.title = gift.note || gift.caption || 'Regalito navideño 🎁';
        box.setAttribute('aria-label', gift.note || 'Regalito navideño');
        box.addEventListener('click', () => {
          playMagicBell();
          box.classList.remove('is-opening');
          void box.offsetWidth;
          box.classList.add('is-opening');
          openDay9GiftCard(gift);
        });
        day9TreeGifts.appendChild(box);
      });
    }

    if (day9GiftsList) {
      day9GiftsList.innerHTML = '';
      gifts.forEach((gift) => {
        const row = document.createElement('div');
        row.className = 'day9-gift-chip';
        row.innerHTML = `
          <span>🎁 ${gift.note || gift.caption}</span>
          <button type="button" class="day9-gift-del-btn" aria-label="Quitar regalo">✕</button>
        `;
        const delBtn = row.querySelector('.day9-gift-del-btn');
        if (delBtn) {
          delBtn.addEventListener('click', async () => {
            playSparkleTap();
            if (gift.dbId) {
              await day9ApiFetch('borrar_adorno.php', {
                method: 'POST',
                body: JSON.stringify({ id: gift.dbId, sala: DAY9_ROOM }),
              });
            }
            day9Ornaments = day9Ornaments.filter((o) => o.id !== gift.id);
            saveDay9Ornaments(day9Ornaments);
            renderDay9Tree();
          });
        }
        day9GiftsList.appendChild(row);
      });
    }
  }

  function renderDay9Tree(justHungId = null) {
    if (!day9TreeOrnaments) return;
    day9TreeOrnaments.innerHTML = '';

    const baubles = day9Ornaments.filter((o) => o.type !== 'gift');
    const gifts = day9Ornaments.filter((o) => o.type === 'gift');
    const totalItems = baubles.length + gifts.length;

    if (day9OrnamentCount) {
      day9OrnamentCount.textContent =
        totalItems === 1 ? '1 adorno 🎄' : `${totalItems} adornos 🎄`;
    }
    if (day9EmptyTreeBar) {
      day9EmptyTreeBar.classList.toggle('hidden', totalItems > 0);
    }

    // Mapear qué ranuras ya están ocupadas
    const occupiedSlotKeys = new Set();
    const placedBaubles = baubles.map((orn, idx) => {
      let slotObj = DAY9_TREE_SLOTS.find((s) => s.key === orn.slot && !occupiedSlotKeys.has(s.key));
      if (!slotObj) {
        slotObj = DAY9_TREE_SLOTS.find((s) => !occupiedSlotKeys.has(s.key)) || DAY9_TREE_SLOTS[idx % DAY9_TREE_SLOTS.length];
      }
      occupiedSlotKeys.add(slotObj.key);
      return { orn, slotObj };
    });

    // 1. Mostrar ranuras vacías discretas (+) para invitar a colgar adornos en el lugar elegido
    DAY9_TREE_SLOTS.forEach((slotObj) => {
      if (occupiedSlotKeys.has(slotObj.key)) return;
      const slotBtn = document.createElement('button');
      slotBtn.type = 'button';
      slotBtn.className = 'day9-empty-slot';
      if (day9TargetSlotKey === slotObj.key) {
        slotBtn.classList.add('is-target-slot');
      }
      slotBtn.style.left = `${slotObj.x}%`;
      slotBtn.style.top = `${slotObj.y}%`;
      slotBtn.textContent = '+';
      slotBtn.setAttribute('aria-label', `Colgar adorno en ${slotObj.key}`);
      slotBtn.addEventListener('click', () => {
        playSparkleTap();
        day9TargetSlotKey = slotObj.key;
        openDay9DecorDrawer('baubles');
        if (day9SlotHint) {
          day9SlotHint.textContent = `Lugar elegido (${slotObj.key}) · Sube tu foto para colgarla aquí ✨`;
        }
        renderDay9Tree();
        if (day9CaptionInput && window.innerWidth > 640) day9CaptionInput.focus();
      });
      day9TreeOrnaments.appendChild(slotBtn);
    });

    // 2. Renderizar las esferas colgadas con recorte proporcional object-fit: cover
    placedBaubles.forEach(({ orn, slotObj }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day9-bauble';
      btn.setAttribute('role', 'listitem');
      btn.setAttribute('aria-label', `${orn.tag}: ${orn.caption || orn.note}`);
      btn.style.left = `${slotObj.x}%`;
      btn.style.top = `${slotObj.y}%`;

      if (orn.isCustom) btn.classList.add('is-custom');
      if (orn.id === day9SelectedOrnamentId) btn.classList.add('is-selected');
      if (justHungId && orn.id === justHungId) btn.classList.add('is-just-hung');

      btn.innerHTML = `<span class="day9-bauble-hanger" aria-hidden="true"></span><img class="day9-bauble-img" src="${orn.src || 'image_9d2be4.jpg'}" alt="${orn.caption || orn.note}" loading="lazy" /><span class="day9-bauble-gloss" aria-hidden="true"></span>`;

      const imgEl = btn.querySelector('.day9-bauble-img');
      if (imgEl && orn.fallbackSrc) {
        imgEl.addEventListener('error', () => {
          imgEl.src = orn.fallbackSrc;
        }, { once: true });
      }

      btn.addEventListener('click', () => {
        playSparkleTap();
        day9SelectedOrnamentId = orn.id;
        renderDay9Tree();
        renderDay9Spotlight();
      });

      day9TreeOrnaments.appendChild(btn);
    });

    renderDay9Gifts();
    renderDay9Spotlight();
    updateDay9ActivityIndicator();
  }

  let day9ExportToastTimer = null;
  let day9LastExportObjectUrl = '';

  function showDay9ExportToast(message, options = {}) {
    if (!day9ExportToast) return;
    if (day9ExportToastTimer) {
      clearTimeout(day9ExportToastTimer);
      day9ExportToastTimer = null;
    }
    const { isError = false, fallbackUrl = '', filename = 'pinguiarbol-pinguicolochita-pinguibaby.png', durationMs = 7000 } = options;
    day9ExportToast.classList.toggle('is-error', Boolean(isError));
    day9ExportToast.innerHTML = '';

    const textSpan = document.createElement('span');
    textSpan.textContent = message;
    day9ExportToast.appendChild(textSpan);

    if (fallbackUrl) {
      const link = document.createElement('a');
      link.className = 'day9-export-fallback-link';
      link.href = fallbackUrl;
      link.download = filename;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Abrir / Guardar PNG';
      day9ExportToast.appendChild(link);
    }

    day9ExportToast.classList.remove('hidden');
    if (durationMs > 0) {
      day9ExportToastTimer = setTimeout(() => {
        if (day9ExportToast) day9ExportToast.classList.add('hidden');
      }, durationMs);
    }
  }

  function loadDay9CanvasImageSafe(src) {
    return new Promise((resolve) => {
      if (!src) {
        resolve(null);
        return;
      }
      const img = new Image();
      if (!src.startsWith('data:')) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => {
        try {
          const probe = document.createElement('canvas');
          probe.width = 2;
          probe.height = 2;
          const pCtx = probe.getContext('2d');
          if (pCtx) {
            pCtx.drawImage(img, 0, 0, 2, 2);
            pCtx.getImageData(0, 0, 1, 1);
          }
          resolve(img);
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function serializeDay9TreeSvgToImage() {
    return new Promise((resolve, reject) => {
      const sourceSvg = day9TreeStage ? day9TreeStage.querySelector('.day9-tree-svg') : null;
      if (!sourceSvg) {
        reject(new Error('No se encontró la ilustración del Pingüiárbol.'));
        return;
      }
      const clone = sourceSvg.cloneNode(true);
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      clone.setAttribute('width', '520');
      clone.setAttribute('height', '600');

      const lightsActive = day9LightsCfg.garland === 'warm' || day9LightsCfg.garland === 'twinkle';
      clone.querySelectorAll('.day9-garland-wire').forEach((el) => {
        el.setAttribute('opacity', lightsActive ? '0.95' : '0.2');
      });
      clone.querySelectorAll('.day9-fairy-bulb').forEach((el) => {
        el.setAttribute('opacity', lightsActive ? '1' : '0.14');
      });

      const serializer = new XMLSerializer();
      const svgText = serializer.serializeToString(clone);
      const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgText)}`;

      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('No se pudo renderizar el Pingüiárbol para exportar.'));
      img.src = svgDataUrl;
    });
  }

  function drawDay9ExportGiftBox(ctx, x, y, w, h, style) {
    const palettes = {
      gold: { top: '#E8C258', bottom: '#B88D1B', ribbon: '#FDF8EE' },
      crimson: { top: '#D2424B', bottom: '#9C242C', ribbon: '#F4D47A' },
      pine: { top: '#3D7E54', bottom: '#214F32', ribbon: '#E8C25B' },
    };
    const pal = palettes[style] || palettes.gold;

    ctx.save();
    ctx.shadowColor = 'rgba(26, 16, 8, 0.34)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;

    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, pal.top);
    grad.addColorStop(1, pal.bottom);

    const r = 10;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#4A3520';
    ctx.stroke();

    ctx.shadowColor = 'transparent';
    const ribW = Math.max(8, w * 0.18);
    ctx.fillStyle = pal.ribbon;
    ctx.fillRect(x + (w - ribW) / 2, y + 1.5, ribW, h - 3);
    ctx.fillRect(x + 1.5, y + h * 0.42, w - 3, ribW * 0.72);

    // Moño superior doradito/crema
    ctx.strokeStyle = '#4A3520';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(x + w / 2 - 9, y - 5, 9, 5.5, -0.35, 0, Math.PI * 2);
    ctx.fillStyle = pal.ribbon;
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(x + w / 2 + 9, y - 5, 9, 5.5, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x + w / 2, y - 3, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  async function exportDay9TreeToPng() {
    if (day9DownloadBtn && day9DownloadBtn.disabled) return;
    const filename = 'pinguiarbol-pinguicolochita-pinguibaby.png';

    // Ocultar temporalmente controles flotantes y cajones abiertos para una captura limpia
    closeDay9DecorDrawer();
    closeDay9GiftCard();
    closeDay9StarModal();
    if (day9Spotlight) day9Spotlight.classList.add('hidden');
    if (day9ClearConfirm) day9ClearConfirm.classList.add('hidden');
    day9SelectedOrnamentId = null;
    syncDay9SheetBodyState();

    if (day9DownloadBtn) day9DownloadBtn.disabled = true;
    if (day9TreeView) day9TreeView.classList.add('is-exporting');

    try {
      const W = 1080;
      const H = 1350;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Tu navegador no permitió crear el lienzo de exportación.');
      }

      // 1. Fondo nocturno cálido (respetando modo Luces de medianoche)
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      if (day9MidnightLightsOn) {
        bgGrad.addColorStop(0, '#120C08');
        bgGrad.addColorStop(0.46, '#1F150E');
        bgGrad.addColorStop(0.8, '#2B1C12');
        bgGrad.addColorStop(1, '#170F09');
      } else {
        bgGrad.addColorStop(0, '#241810');
        bgGrad.addColorStop(0.42, '#372517');
        bgGrad.addColorStop(0.76, '#48311F');
        bgGrad.addColorStop(1, '#2F1F13');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. Luz ambiental cálida detrás del árbol
      const haloGrad = ctx.createRadialGradient(W * 0.5, H * 0.48, 30, W * 0.5, H * 0.48, 520);
      haloGrad.addColorStop(0, day9MidnightLightsOn ? 'rgba(255, 224, 130, 0.36)' : 'rgba(255, 232, 168, 0.32)');
      haloGrad.addColorStop(0.45, 'rgba(217, 168, 46, 0.14)');
      haloGrad.addColorStop(1, 'rgba(42, 26, 14, 0)');
      ctx.fillStyle = haloGrad;
      ctx.fillRect(0, 0, W, H);

      // 3. Estrellitas y copos de nieve delicados en el cielo
      const stars = [
        [0.09, 0.11, 18, 0.72], [0.2, 0.19, 13, 0.5], [0.3, 0.08, 15, 0.65],
        [0.71, 0.09, 16, 0.7], [0.83, 0.18, 14, 0.55], [0.91, 0.12, 17, 0.72],
        [0.11, 0.38, 14, 0.55], [0.89, 0.41, 15, 0.6], [0.14, 0.62, 13, 0.48],
        [0.86, 0.64, 14, 0.52],
      ];
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      stars.forEach(([sx, sy, sz, op], idx) => {
        ctx.fillStyle = `rgba(255, 234, 168, ${day9MidnightLightsOn ? Math.min(1, op + 0.22) : op})`;
        ctx.font = `${sz}px Georgia, serif`;
        ctx.fillText(idx % 2 === 0 ? '✦' : '✧', sx * W, sy * H);
      });

      const flakes = [
        [0.07, 0.25, 5, 0.55], [0.16, 0.34, 4, 0.48], [0.24, 0.16, 3.5, 0.5],
        [0.37, 0.22, 4.5, 0.42], [0.64, 0.18, 4, 0.46], [0.76, 0.28, 5, 0.52],
        [0.88, 0.29, 3.5, 0.58], [0.93, 0.52, 4.5, 0.45], [0.06, 0.54, 4, 0.5],
        [0.19, 0.72, 3.5, 0.44], [0.82, 0.71, 4.5, 0.48], [0.46, 0.14, 3, 0.45],
      ];
      flakes.forEach(([fx, fy, fr, op]) => {
        ctx.beginPath();
        ctx.arc(fx * W, fy * H, fr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 252, 244, ${op})`;
        ctx.fill();
      });
      ctx.restore();

      // 4. Horizonte nevado acogedor en la base
      ctx.save();
      const snowGrad = ctx.createLinearGradient(0, H - 300, 0, H);
      snowGrad.addColorStop(0, 'rgba(255, 253, 248, 0.96)');
      snowGrad.addColorStop(0.5, 'rgba(247, 235, 212, 0.96)');
      snowGrad.addColorStop(1, 'rgba(227, 206, 166, 0.98)');
      ctx.beginPath();
      ctx.moveTo(-60, H - 175);
      ctx.quadraticCurveTo(W * 0.5, H - 295, W + 60, H - 175);
      ctx.lineTo(W + 60, H + 10);
      ctx.lineTo(-60, H + 10);
      ctx.closePath();
      ctx.fillStyle = snowGrad;
      ctx.fill();
      ctx.restore();

      // 5. Encabezado romántico limpio arriba del Pingüiárbol
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#F3D681';
      ctx.font = '700 22px "Quicksand", sans-serif';
      ctx.fillText('✦  9 DE DICIEMBRE · PINGUINAVIDAD  ✦', W / 2, 74);

      ctx.fillStyle = '#FDF8EE';
      ctx.shadowColor = 'rgba(22, 12, 4, 0.45)';
      ctx.shadowBlur = 12;
      ctx.font = '700 50px Georgia, "Times New Roman", serif';
      ctx.fillText('Pinguicolochita & Pinguibaby', W / 2, 130);
      ctx.restore();

      // 6. Dibujar el SVG vectorial exacto del Pingüiárbol (520×600 -> 910×1050)
      const treeSvgImg = await serializeDay9TreeSvgToImage();
      const treeW = 910;
      const treeH = 1050;
      const treeX = (W - treeW) / 2;
      const treeY = 186;
      ctx.save();
      ctx.shadowColor = 'rgba(14, 8, 4, 0.36)';
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 14;
      ctx.drawImage(treeSvgImg, treeX, treeY, treeW, treeH);
      ctx.restore();

      // 7. Dibujar los regalos interactivos colocados en la alfombra nevada
      const gifts = day9Ornaments.filter((o) => o.type === 'gift').slice(0, 6);
      if (gifts.length > 0) {
        const gW = 66;
        const gH = 50;
        const gGap = 14;
        const totalGWidth = gifts.length * gW + (gifts.length - 1) * gGap;
        const startX = W / 2 - totalGWidth / 2;
        const giftY = treeY + treeH * 0.878 - gH;
        gifts.forEach((gift, idx) => {
          drawDay9ExportGiftBox(ctx, startX + idx * (gW + gGap), giftY, gW, gH, gift.giftStyle || 'gold');
        });
      }

      // 8. Dibujar las esferas con fotos (object-fit: cover proporcional + hilo + marco dorado)
      const baubles = day9Ornaments.filter((o) => o.type !== 'gift');
      const occupiedSlotKeys = new Set();
      const placedBaubles = baubles.map((orn, idx) => {
        let slotObj = DAY9_TREE_SLOTS.find((s) => s.key === orn.slot && !occupiedSlotKeys.has(s.key));
        if (!slotObj) {
          slotObj = DAY9_TREE_SLOTS.find((s) => !occupiedSlotKeys.has(s.key)) || DAY9_TREE_SLOTS[idx % DAY9_TREE_SLOTS.length];
        }
        occupiedSlotKeys.add(slotObj.key);
        return { orn, slotObj };
      });

      const baubleR = 45;
      for (const { orn, slotObj } of placedBaubles) {
        const bx = treeX + (slotObj.x / 100) * treeW;
        const by = treeY + (slotObj.y / 100) * treeH;

        ctx.save();
        // Hilo dorado colgando de la rama
        const wireGrad = ctx.createLinearGradient(bx, by - baubleR - 30, bx, by - baubleR - 8);
        wireGrad.addColorStop(0, 'rgba(255, 240, 186, 0.25)');
        wireGrad.addColorStop(1, '#F3D272');
        ctx.strokeStyle = wireGrad;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(bx, by - baubleR - 28);
        ctx.lineTo(bx, by - baubleR - 10);
        ctx.stroke();

        // Argolla y casquillo dorado superior
        ctx.strokeStyle = '#F2D070';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(bx, by - baubleR - 10, 5.5, 0, Math.PI * 2);
        ctx.stroke();

        const capGrad = ctx.createLinearGradient(bx - 10, by - baubleR - 7, bx + 10, by - baubleR + 3);
        capGrad.addColorStop(0, '#FFF0B6');
        capGrad.addColorStop(0.6, '#D4A632');
        capGrad.addColorStop(1, '#8B650D');
        ctx.fillStyle = capGrad;
        ctx.fillRect(bx - 9, by - baubleR - 6, 18, 9);
        ctx.strokeStyle = 'rgba(74, 53, 32, 0.55)';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(bx - 9, by - baubleR - 6, 18, 9);

        // Sombra y aro exterior dorado metálico
        ctx.shadowColor = 'rgba(10, 18, 12, 0.48)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 8;
        const ringGrad = ctx.createLinearGradient(bx - baubleR, by - baubleR, bx + baubleR, by + baubleR);
        ringGrad.addColorStop(0, '#FFFCE6');
        ringGrad.addColorStop(0.42, '#E7BE4E');
        ringGrad.addColorStop(1, '#9B7412');
        ctx.beginPath();
        ctx.arc(bx, by, baubleR, 0, Math.PI * 2);
        ctx.fillStyle = ringGrad;
        ctx.fill();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = '#F3D57C';
        ctx.stroke();
        ctx.restore();

        // Recorte circular interno con object-fit: cover
        const innerR = baubleR - 5.5;
        const photoImg = await loadDay9CanvasImageSafe(orn.src || '');

        ctx.save();
        ctx.beginPath();
        ctx.arc(bx, by, innerR, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        if (photoImg && photoImg.naturalWidth > 0 && photoImg.naturalHeight > 0) {
          const iw = photoImg.naturalWidth;
          const ih = photoImg.naturalHeight;
          const diameter = innerR * 2;
          const scale = Math.max(diameter / iw, diameter / ih);
          const drawW = iw * scale;
          const drawH = ih * scale;
          ctx.drawImage(photoImg, bx - drawW / 2, by - drawH / 2, drawW, drawH);
        } else {
          const fallbackGrad = ctx.createRadialGradient(bx - 10, by - 10, 4, bx, by, innerR);
          fallbackGrad.addColorStop(0, '#FFFDF6');
          fallbackGrad.addColorStop(1, '#E8CE8E');
          ctx.fillStyle = fallbackGrad;
          ctx.fillRect(bx - innerR, by - innerR, innerR * 2, innerR * 2);
          ctx.fillStyle = '#4A3520';
          ctx.font = '32px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('💛', bx, by + 2);
        }

        // Reflejo vítreo sutil sobre la esfera
        const glossGrad = ctx.createRadialGradient(
          bx - innerR * 0.38,
          by - innerR * 0.45,
          2,
          bx - innerR * 0.2,
          by - innerR * 0.25,
          innerR * 1.1
        );
        glossGrad.addColorStop(0, 'rgba(255, 255, 255, 0.36)');
        glossGrad.addColorStop(0.32, 'rgba(255, 255, 255, 0.08)');
        glossGrad.addColorStop(0.65, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = glossGrad;
        ctx.fillRect(bx - innerR, by - innerR, innerR * 2, innerR * 2);
        ctx.restore();

        // Filete crema interior limpio
        ctx.save();
        ctx.beginPath();
        ctx.arc(bx, by, innerR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 253, 242, 0.9)';
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.restore();
      }

      // 9. Marco fino dorado de tarjeta postal alrededor de la imagen
      ctx.save();
      ctx.strokeStyle = 'rgba(235, 198, 96, 0.55)';
      ctx.lineWidth = 3;
      ctx.strokeRect(24, 24, W - 48, H - 48);
      ctx.restore();

      // 10. Exportar a PNG con try/catch seguro (toBlob -> fallback toDataURL)
      let downloadUrl = '';
      if (typeof canvas.toBlob === 'function') {
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
        if (blob) {
          if (day9LastExportObjectUrl) {
            try { URL.revokeObjectURL(day9LastExportObjectUrl); } catch { }
          }
          day9LastExportObjectUrl = URL.createObjectURL(blob);
          downloadUrl = day9LastExportObjectUrl;
        }
      }
      if (!downloadUrl) {
        downloadUrl = canvas.toDataURL('image/png');
      }

      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      playMagicBell();
      celebrateDay9Penguin();
      showDay9ExportToast('¡Pingüiárbol guardado como PNG! 🎄💛', {
        fallbackUrl: downloadUrl,
        filename,
        durationMs: 8500,
      });
    } catch (err) {
      showDay9ExportToast(
        `No se pudo descargar automáticamente (${err?.message || 'el navegador bloqueó la descarga'}). Intenta de nuevo desde Chrome o Safari 💛`,
        { isError: true, durationMs: 8000 }
      );
    } finally {
      if (day9TreeView) day9TreeView.classList.remove('is-exporting');
      if (day9DownloadBtn) day9DownloadBtn.disabled = false;
    }
  }

  function openDay9TreeView() {
    day9Ornaments = loadDay9Ornaments();
    day9LightsCfg = loadDay9LightsConfig();
    day9StarWish = loadDay9StarWish();
    day9WishDbId = day9StarWish.dbId || null;
    day9MagicSnowOn = loadDay9MagicSnowState();
    day9SelectedOrnamentId = null;
    closeDay9DecorDrawer();
    closeDay9GiftCard();
    closeDay9StarModal();
    syncDay9LightsUI();
    syncDay9MagicSnowUI();
    syncDay9TagPills();
    renderDay9StarUI();
    renderDay9Tree();
    syncDay9FromServer(false);
    try {
      playSongForDay(9);
    } catch { }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  /* =========================================================
     PUERTA 10 · EL COFRE DE LOS PINGÜINITOS · 3 MESES (CÓDIGO 040926)
     ========================================================= */
  const DAY10_SECRET_CODE = '040926';
  const DAY10_ANNIVERSARY_START = new Date('2026-09-04T00:00:00');
  const DAY10_PENGUIN_NOTES = [
    '3 meses abrazaditos como estos pingüinitos, y apenas estamos empezando 🐧💛',
    'Cada lucecita de nuestra cajita brilla pensando en tu sonrisa ✨',
    'Ya quiero que adornemos juntos nuestra caja de novios, con un pedacito de los dos 🎨💛',
    'Aquí vamos a guardar cada factura, cada cita y mil recuerdos juntitos 🧾💌',
  ];
  let day10SessionUnlocked = false;
  let day10PenguinNoteIdx = 0;
  let day10ArtToastTimer = null;
  let day10ConfirmPulseTimer = null;
  let day10LoveTimerInterval = null;
  let day10ChestState = {
    chestOpened: false,
    ticketConfirmed: false,
  };
  let day10OpeningTimer = null;

  function loadDay10ChestState() {
    try {
      const raw = localStorage.getItem(STORAGE_DAY10_CHEST_KEY);
      if (!raw) {
        return {
          chestOpened: day10SessionUnlocked,
          ticketConfirmed: false,
        };
      }
      const parsed = JSON.parse(raw);
      return {
        // Siempre vuelve a pedir 040926 al recargar la página o reiniciar el cofre
        chestOpened: day10SessionUnlocked,
        ticketConfirmed: Boolean(parsed?.ticketConfirmed),
      };
    } catch {
      return {
        chestOpened: day10SessionUnlocked,
        ticketConfirmed: false,
      };
    }
  }

  function saveDay10ChestState(stateObj) {
    try {
      localStorage.setItem(
        STORAGE_DAY10_CHEST_KEY,
        JSON.stringify({
          ticketConfirmed: Boolean(stateObj.ticketConfirmed),
        })
      );
    } catch { }
  }

  function celebrateDay10Penguin() {
    if (!day10Penguin) return;
    day10Penguin.classList.remove('is-celebrating');
    void day10Penguin.offsetWidth;
    day10Penguin.classList.add('is-celebrating');
  }

  let day10GlowBoostTimer = null;

  function populateDay10LiveSparkles() {
    if (!day10LiveSparkles) return;
    day10LiveSparkles.innerHTML = '';
    const glyphs = ['✦', '✧', '✨', '⭐', '·'];
    // Posiciones perimetrales y sobre el cofre para no tapar la carita de los pingüinitos
    const spots = [
      [8, 22], [13, 46], [17, 14], [49, 26], [56, 36], [63, 22],
      [70, 42], [77, 28], [84, 38], [91, 20], [58, 16], [74, 14],
      [88, 48], [10, 62],
    ];
    spots.forEach(([lx, lb], i) => {
      const sp = document.createElement('span');
      sp.className = 'day10-live-spark';
      sp.textContent = glyphs[i % glyphs.length];
      sp.style.setProperty('--lx', `${lx}%`);
      sp.style.setProperty('--lb', `${lb}%`);
      sp.style.setProperty('--lsz', `${10 + (i % 4) * 2}px`);
      sp.style.setProperty('--ldur', `${2.9 + (i % 4) * 0.65}s`);
      sp.style.setProperty('--ldel', `${-(i * 0.36).toFixed(2)}s`);
      sp.style.setProperty('--ldrift', `${(i % 2 === 0 ? 1 : -1) * (6 + (i % 3) * 4)}px`);
      day10LiveSparkles.appendChild(sp);
    });
  }

  function spawnDay10ElementSparks(el, count = 8) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const glyphs = ['✦', '✧', '✨', '💛'];
    for (let i = 0; i < count; i++) {
      const spark = document.createElement('span');
      spark.className = 'day10-micro-spark';
      spark.textContent = glyphs[i % glyphs.length];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 28 + Math.random() * 34;
      spark.style.left = `${cx}px`;
      spark.style.top = `${cy}px`;
      spark.style.setProperty('--dx', `${Math.round(Math.cos(angle) * dist)}px`);
      spark.style.setProperty('--dy', `${Math.round(Math.sin(angle) * dist)}px`);
      spark.style.setProperty('--msz', `${11 + Math.round(Math.random() * 6)}px`);
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 780);
    }
  }

  function getDay10EnteredCode() {
    return Array.from(day10CodeDigits)
      .map((inp) => (inp.value || '').replace(/\D/g, '').slice(0, 1))
      .join('');
  }

  function clearDay10CodeInputs(focusFirst = false) {
    day10CodeDigits.forEach((inp) => {
      inp.value = '';
    });
    if (day10CodeBoxes) {
      day10CodeBoxes.classList.remove('is-shake', 'is-error', 'is-unlocked');
    }
    if (day10CodeFeedback) {
      day10CodeFeedback.classList.add('hidden');
      day10CodeFeedback.classList.remove('is-success');
      day10CodeFeedback.textContent = '';
    }
    if (focusFirst && day10CodeDigits[0]) {
      day10CodeDigits[0].focus();
    }
  }

  function pulseDay10HeroHalo() {
    if (!day10ArtStage) return;
    day10ArtStage.classList.add('is-glow-boost');
    if (day10GlowBoostTimer) clearTimeout(day10GlowBoostTimer);
    day10GlowBoostTimer = setTimeout(() => {
      if (day10ArtStage) day10ArtStage.classList.remove('is-glow-boost');
    }, 1100);
  }

  function showDay10ArtToast(customMessage = '') {
    if (!day10ArtToast) return;
    const text =
      customMessage ||
      DAY10_PENGUIN_NOTES[day10PenguinNoteIdx % DAY10_PENGUIN_NOTES.length];
    if (!customMessage) {
      day10PenguinNoteIdx = (day10PenguinNoteIdx + 1) % DAY10_PENGUIN_NOTES.length;
    }
    day10ArtToast.textContent = text;
    day10ArtToast.classList.remove('is-visible');
    void day10ArtToast.offsetWidth;
    day10ArtToast.classList.add('is-visible');

    if (day10ArtToastTimer) clearTimeout(day10ArtToastTimer);
    day10ArtToastTimer = setTimeout(() => {
      if (day10ArtToast) day10ArtToast.classList.remove('is-visible');
    }, 3600);
  }

  function triggerDay10ConfirmCelebration() {
    if (day10ChestView) day10ChestView.classList.add('is-confirm-celebrating');
    if (day10ArtStage) day10ArtStage.classList.add('is-confirm-celebrating');
    if (day10ConfirmPulseTimer) clearTimeout(day10ConfirmPulseTimer);
    day10ConfirmPulseTimer = setTimeout(() => {
      if (day10ChestView) day10ChestView.classList.remove('is-confirm-celebrating');
      if (day10ArtStage) day10ArtStage.classList.remove('is-confirm-celebrating');
    }, 2600);
  }

  function updateDay10LoveTimer() {
    if (!day10TimerDays || !day10TimerHours || !day10TimerMinutes || !day10TimerSeconds) return;
    const diffMs = Math.max(0, Date.now() - DAY10_ANNIVERSARY_START.getTime());
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    day10TimerDays.textContent = String(days);
    day10TimerHours.textContent = String(hours).padStart(2, '0');
    day10TimerMinutes.textContent = String(minutes).padStart(2, '0');
    day10TimerSeconds.textContent = String(seconds).padStart(2, '0');
  }

  function startDay10LoveTimer() {
    stopDay10LoveTimer();
    updateDay10LoveTimer();
    day10LoveTimerInterval = setInterval(updateDay10LoveTimer, 1000);
  }

  function stopDay10LoveTimer() {
    if (day10LoveTimerInterval) {
      clearInterval(day10LoveTimerInterval);
      day10LoveTimerInterval = null;
    }
  }

  function spawnDay10ChestSparkles(count = 18) {
    if (!day10BurstLayer) return;
    day10BurstLayer.innerHTML = '';
    const glyphs = ['✦', '✨', '✧', '⭐', '💛'];
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = 'day10-rise-spark';
      sp.textContent = glyphs[i % glyphs.length];
      sp.style.setProperty('--rx', `${46 + Math.random() * 40}%`);
      sp.style.setProperty('--ry', `${40 + Math.random() * 24}%`);
      sp.style.setProperty('--rsz', `${11 + Math.round(Math.random() * 11)}px`);
      sp.style.setProperty('--rdur', `${1.4 + Math.random() * 1.1}s`);
      sp.style.setProperty('--rdel', `${(Math.random() * 0.45).toFixed(2)}s`);
      sp.style.setProperty('--rdrift', `${Math.round((Math.random() - 0.5) * 70)}px`);
      day10BurstLayer.appendChild(sp);
    }
    setTimeout(() => {
      if (day10BurstLayer) day10BurstLayer.innerHTML = '';
    }, 3000);
  }

  function renderDay10ChestUI(options = {}) {
    const { newlyOpenedChest = false, justConfirmed = false } = options;
    const isOpened = Boolean(day10ChestState.chestOpened);
    const isConfirmed = Boolean(day10ChestState.ticketConfirmed);

    if (day10ChestView) {
      day10ChestView.classList.toggle('is-lit', isOpened);
    }
    if (day10HeroScene) {
      day10HeroScene.classList.toggle('is-opened-hero', isOpened);
    }
    if (day10HeroCtaWrap) {
      day10HeroCtaWrap.classList.toggle('hidden', isOpened);
    }
    if (day10ChestOpened) {
      day10ChestOpened.classList.toggle('hidden', !isOpened);
      if (newlyOpenedChest) {
        day10ChestOpened.classList.remove('is-stagger-enter');
        void day10ChestOpened.offsetWidth;
        day10ChestOpened.classList.add('is-stagger-enter');
      } else if (!isOpened) {
        day10ChestOpened.classList.remove('is-stagger-enter');
      }
    }
    if (isOpened) {
      startDay10LoveTimer();
    } else {
      stopDay10LoveTimer();
    }
    if (day10ResetBtn) {
      day10ResetBtn.classList.toggle('hidden', !isOpened);
    }
    if (day10TicketCard) {
      day10TicketCard.classList.toggle('is-confirmed', isConfirmed);
      if (justConfirmed) {
        day10TicketCard.classList.remove('is-just-confirmed');
        void day10TicketCard.offsetWidth;
        day10TicketCard.classList.add('is-just-confirmed');
      } else if (!isConfirmed) {
        day10TicketCard.classList.remove('is-just-confirmed');
      }
    }
    if (day10TicketStatus) {
      day10TicketStatus.textContent = isConfirmed
        ? 'Cita apartada para los dos ✨'
        : 'Listo para apartar ✨';
      day10TicketStatus.classList.toggle('is-confirmed', isConfirmed);
    }
    if (day10ConfirmTicketBtn) {
      day10ConfirmTicketBtn.textContent = isConfirmed
        ? 'Cita apartada para los dos ✨'
        : 'Confirmar nuestra cita para adornar la caja 💛';
      day10ConfirmTicketBtn.classList.toggle('is-confirmed', isConfirmed);
    }
    if (day10TicketConfirmNote) {
      if (isConfirmed) {
        day10TicketConfirmNote.textContent =
          '¡Listo, mi amor! Nuestra cita para adornar juntitos la caja de novios ya quedó apartada para los dos 🐧💛✨';
        day10TicketConfirmNote.classList.remove('hidden');
      } else {
        day10TicketConfirmNote.classList.add('hidden');
        day10TicketConfirmNote.textContent = '';
      }
    }
    if (day10DedicationCard) {
      const showDedication = isOpened && isConfirmed;
      day10DedicationCard.classList.toggle('hidden', !showDedication);
      if (showDedication && justConfirmed) {
        day10DedicationCard.classList.remove('is-just-revealed');
        void day10DedicationCard.offsetWidth;
        day10DedicationCard.classList.add('is-just-revealed');
        setTimeout(() => {
          if (day10DedicationCard && !day10DedicationCard.classList.contains('hidden')) {
            day10DedicationCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }, 460);
      } else if (!showDedication) {
        day10DedicationCard.classList.remove('is-just-revealed');
      }
    }
  }

  function validateDay10SecretCode() {
    if (day10ChestState.chestOpened) return;
    const entered = getDay10EnteredCode();

    if (entered.length < 6) {
      if (day10CodeBoxes) {
        day10CodeBoxes.classList.remove('is-shake');
        void day10CodeBoxes.offsetWidth;
        day10CodeBoxes.classList.add('is-shake', 'is-error');
      }
      if (day10CodeFeedback) {
        day10CodeFeedback.classList.remove('hidden', 'is-success');
        day10CodeFeedback.textContent = 'Completa los 6 dígitos de nuestra fecha de aniversario 🐧💛';
      }
      const firstEmpty = Array.from(day10CodeDigits).find((inp) => !inp.value.trim());
      if (firstEmpty) firstEmpty.focus();
      return;
    }

    if (entered !== DAY10_SECRET_CODE) {
      playSparkleTap();
      if (day10CodeBoxes) {
        day10CodeBoxes.classList.remove('is-shake', 'is-unlocked');
        void day10CodeBoxes.offsetWidth;
        day10CodeBoxes.classList.add('is-shake', 'is-error');
      }
      if (day10CodeFeedback) {
        day10CodeFeedback.classList.remove('hidden', 'is-success');
        day10CodeFeedback.textContent = 'Mmm, esa fechita aún no abre nuestro rincón secreto 🐧💛 Intenta de nuevo, mi amor ✨';
      }
      setTimeout(() => {
        if (!day10ChestState.chestOpened && day10CodeBoxes) {
          day10CodeBoxes.classList.remove('is-shake');
          day10CodeDigits.forEach((inp) => { inp.value = ''; });
          if (day10CodeDigits[0]) day10CodeDigits[0].focus();
        }
      }, 620);
      return;
    }

    // Fecha de aniversario correcta (040926): desbloqueo mágico con destellos dorados
    playMagicBell();
    celebrateDay10Penguin();
    pulseDay10HeroHalo();
    if (day10CodeBoxes) {
      day10CodeBoxes.classList.remove('is-error', 'is-shake');
      day10CodeBoxes.classList.add('is-unlocked');
      spawnDay10ElementSparks(day10CodeBoxes, 12);
    }
    if (day10CodeFeedback) {
      day10CodeFeedback.classList.remove('hidden');
      day10CodeFeedback.classList.add('is-success');
      day10CodeFeedback.textContent = '¡Nuestra fecha de aniversario! Encendiendo la magia de nuestros 3 meses ✨💛';
    }
    if (day10ChestView) day10ChestView.classList.add('is-lit');
    if (day10ArtStage) day10ArtStage.classList.add('is-opening');
    spawnDay10ChestSparkles(26);

    if (day10OpeningTimer) clearTimeout(day10OpeningTimer);
    day10OpeningTimer = setTimeout(() => {
      if (day10ArtStage) day10ArtStage.classList.remove('is-opening');
      day10SessionUnlocked = true;
      day10ChestState = { ...day10ChestState, chestOpened: true };
      saveDay10ChestState(day10ChestState);
      renderDay10ChestUI({ newlyOpenedChest: true });
      const stageEl = day10ChestView ? day10ChestView.querySelector('.day10-stage') : null;
      if (stageEl) stageEl.scrollTo({ top: 0, behavior: 'smooth' });
    }, 640);
  }

  function resetDay10Chest() {
    stopDay10LoveTimer();
    if (day10OpeningTimer) {
      clearTimeout(day10OpeningTimer);
      day10OpeningTimer = null;
    }
    if (day12GreetTimer) {
      clearTimeout(day12GreetTimer);
      day12GreetTimer = null;
    }
    if (day12CozyPenguins) day12CozyPenguins.classList.remove('is-greeting');
    if (day10GlowBoostTimer) {
      clearTimeout(day10GlowBoostTimer);
      day10GlowBoostTimer = null;
    }
    if (day10ArtToastTimer) {
      clearTimeout(day10ArtToastTimer);
      day10ArtToastTimer = null;
    }
    if (day10ConfirmPulseTimer) {
      clearTimeout(day10ConfirmPulseTimer);
      day10ConfirmPulseTimer = null;
    }
    if (day10ChestView) day10ChestView.classList.remove('is-confirm-celebrating');
    if (day10ArtStage) day10ArtStage.classList.remove('is-opening', 'is-glow-boost', 'is-confirm-celebrating');
    if (day10ArtToast) {
      day10ArtToast.classList.remove('is-visible');
      day10ArtToast.textContent = '';
    }
    if (day10BurstLayer) day10BurstLayer.innerHTML = '';
    day10SessionUnlocked = false;
    day10ChestState = {
      chestOpened: false,
      ticketConfirmed: false,
    };
    try {
      localStorage.removeItem(STORAGE_DAY10_CHEST_KEY);
    } catch { }
    clearDay10CodeInputs(true);
    populateDay10LiveSparkles();
    renderDay10ChestUI();
    const stageEl = day10ChestView ? day10ChestView.querySelector('.day10-stage') : null;
    if (stageEl) stageEl.scrollTop = 0;
  }

  function openDay10ChestView() {
    if (day10OpeningTimer) {
      clearTimeout(day10OpeningTimer);
      day10OpeningTimer = null;
    }
    if (day12GreetTimer) {
      clearTimeout(day12GreetTimer);
      day12GreetTimer = null;
    }
    if (day12CozyPenguins) day12CozyPenguins.classList.remove('is-greeting');
    if (day10ArtStage) day10ArtStage.classList.remove('is-opening', 'is-glow-boost');
    day10ChestState = loadDay10ChestState();
    if (!day10ChestState.chestOpened) {
      clearDay10CodeInputs(false);
    }
    populateDay10LiveSparkles();
    renderDay10ChestUI();
    const stageEl = day10ChestView ? day10ChestView.querySelector('.day10-stage') : null;
    if (stageEl) stageEl.scrollTop = 0;

    try {
      playSongForDay(10);
    } catch { }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  if (day10FsBackBtn) {
    day10FsBackBtn.addEventListener('click', () => {
      playSparkleTap();
      closeModal();
    });
  }

  if (day10ResetBtn) {
    day10ResetBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay10Chest();
    });
  }

  if (day10ReplayBtn) {
    day10ReplayBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay10Chest();
    });
  }

  if (day10CodeForm) {
    day10CodeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      validateDay10SecretCode();
    });
  }

  day10CodeDigits.forEach((input, idx) => {
    input.addEventListener('input', () => {
      const cleaned = (input.value || '').replace(/\D/g, '');
      if (day10CodeBoxes) day10CodeBoxes.classList.remove('is-error', 'is-shake');
      if (day10CodeFeedback && !day10CodeFeedback.classList.contains('is-success')) {
        day10CodeFeedback.classList.add('hidden');
      }

      if (cleaned.length > 1) {
        cleaned.slice(0, 6).split('').forEach((ch, offset) => {
          if (day10CodeDigits[idx + offset]) {
            day10CodeDigits[idx + offset].value = ch;
          }
        });
        const nextIdx = Math.min(5, idx + cleaned.length);
        if (day10CodeDigits[nextIdx]) day10CodeDigits[nextIdx].focus();
      } else {
        input.value = cleaned;
        if (cleaned && day10CodeDigits[idx + 1]) {
          day10CodeDigits[idx + 1].focus();
        }
      }

      if (getDay10EnteredCode().length === 6) {
        validateDay10SecretCode();
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && idx > 0) {
        day10CodeDigits[idx - 1].value = '';
        day10CodeDigits[idx - 1].focus();
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        day10CodeDigits[idx - 1].focus();
      } else if (e.key === 'ArrowRight' && idx < 5) {
        day10CodeDigits[idx + 1].focus();
      }
    });

    input.addEventListener('paste', (e) => {
      const pasted = (e.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, 6);
      if (!pasted) return;
      e.preventDefault();
      pasted.split('').forEach((ch, i) => {
        if (day10CodeDigits[i]) day10CodeDigits[i].value = ch;
      });
      if (pasted.length === 6) {
        validateDay10SecretCode();
      } else if (day10CodeDigits[pasted.length]) {
        day10CodeDigits[pasted.length].focus();
      }
    });
  });

  if (day10ArtStage) {
    const onArtInteract = () => {
      pulseDay10HeroHalo();
      spawnDay10ChestSparkles(14);
      playSparkleTap();
      celebrateDay10Penguin();
      showDay10ArtToast();
      if (!day10ChestState.chestOpened) {
        const firstEmpty = Array.from(day10CodeDigits).find((inp) => !inp.value.trim()) || day10CodeDigits[0];
        if (firstEmpty) firstEmpty.focus();
      }
    };
    day10ArtStage.addEventListener('click', onArtInteract);
    day10ArtStage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onArtInteract();
      }
    });
  }

  if (day10ConfirmTicketBtn) {
    day10ConfirmTicketBtn.addEventListener('click', () => {
      if (!day10ChestState.chestOpened) return;
      day10ChestState = {
        ...day10ChestState,
        ticketConfirmed: true,
      };
      saveDay10ChestState(day10ChestState);
      playMagicBell();
      celebrateDay10Penguin();
      pulseDay10HeroHalo();
      triggerDay10ConfirmCelebration();
      spawnDay10ElementSparks(day10ConfirmTicketBtn, 14);
      if (day10TicketCard) spawnDay10ElementSparks(day10TicketCard, 12);
      spawnDay10ChestSparkles(26);
      showDay10ArtToast('¡Cita apartada para los dos! Nuestros pingüinitos ya están celebrando 🐧✨💛');
      renderDay10ChestUI({ justConfirmed: true });
    });
  }

  if (day10WaBtn) {
    day10WaBtn.addEventListener('click', () => {
      playMagicBell();
      const statusLine = day10ChestState.ticketConfirmed
        ? '¡Ya aparté nuestro boleto de cita para adornar juntos nuestra caja de novios! ✨💛'
        : '¡Me encantó el boleto de cita para adornar juntos nuestra caja de novios por nuestros 3 meses! ✨💛';
      const msg = [
        'Hola mi amor Pinguibaby 🐧💛 ¡Acabo de abrir con nuestra fecha de aniversario la Puerta 10 ("El Cofre de los Pingüinitos · 3 Meses")! ✨',
        '',
        'Me encantó ver a nuestros pingüinitos abrazados junto al cofre iluminado y leer tu dedicatoria tan linda por nuestros 3 meses 💛',
        '',
        statusLine,
        '',
        '¡Felices 3 meses juntos, te pinguiamo muchísimo! 🐧🎄✨',
      ].join('\n');
      window.open(
        `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`,
        '_blank',
        'noopener,noreferrer'
      );
    });
  }

  /* =========================================================
     PUERTA 11 · ROMPECABEZAS 3x3 NAVIDEÑO (NUESTRO MOMENTO NAVIDEÑO)
     ========================================================= */
  const DAY11_PUZZLE_IMAGE = 'img/puerta10-navidad.jpg';
  const DAY11_SOLVED_ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  let day11State = {
    order: [...DAY11_SOLVED_ORDER],
    moves: 0,
    solved: false,
  };
  let day11SelectedSlot = null;
  let day11GuideVisible = false;
  let day11DragState = null;

  function isValidDay11Order(arr) {
    if (!Array.isArray(arr) || arr.length !== 9) return false;
    const nums = arr.map(Number);
    const set = new Set(nums);
    if (set.size !== 9) return false;
    for (let i = 0; i < 9; i++) {
      if (!set.has(i)) return false;
    }
    return true;
  }

  function countDay11Correct(orderArr) {
    let correct = 0;
    for (let i = 0; i < 9; i++) {
      if (orderArr[i] === i) correct++;
    }
    return correct;
  }

  function createDay11ShuffledOrder() {
    let candidate = [...DAY11_SOLVED_ORDER];
    for (let attempt = 0; attempt < 30; attempt++) {
      candidate = [...DAY11_SOLVED_ORDER];
      for (let i = candidate.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [candidate[i], candidate[j]] = [candidate[j], candidate[i]];
      }
      if (countDay11Correct(candidate) <= 2) {
        return candidate;
      }
    }
    return [4, 0, 7, 2, 8, 1, 6, 3, 5];
  }

  function loadDay11PuzzleState() {
    try {
      const raw = localStorage.getItem(STORAGE_DAY11_PUZZLE_KEY);
      if (!raw) {
        return {
          order: createDay11ShuffledOrder(),
          moves: 0,
          solved: false,
        };
      }
      const parsed = JSON.parse(raw);
      if (!isValidDay11Order(parsed?.order)) {
        return {
          order: createDay11ShuffledOrder(),
          moves: 0,
          solved: false,
        };
      }
      const order = parsed.order.map(Number);
      const solved = countDay11Correct(order) === 9;
      return {
        order,
        moves: Math.max(0, Number(parsed?.moves) || 0),
        solved,
      };
    } catch {
      return {
        order: createDay11ShuffledOrder(),
        moves: 0,
        solved: false,
      };
    }
  }

  function saveDay11PuzzleState(stateObj) {
    try {
      localStorage.setItem(
        STORAGE_DAY11_PUZZLE_KEY,
        JSON.stringify({
          order: stateObj.order,
          moves: stateObj.moves,
          solved: Boolean(stateObj.solved),
        })
      );
    } catch { }
  }

  function celebrateDay11Penguin() {
    if (!day11Penguin) return;
    day11Penguin.classList.remove('is-celebrating');
    void day11Penguin.offsetWidth;
    day11Penguin.classList.add('is-celebrating');
  }

  function spawnDay11CelebrationSparks(count = 28) {
    if (!day11CelebrationLayer) return;
    day11CelebrationLayer.innerHTML = '';
    const glyphs = ['✦', '✨', '✧', '⭐', '💛', '❄️'];
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = 'day11-celeb-spark';
      sp.textContent = glyphs[i % glyphs.length];
      sp.style.setProperty('--cx', `${6 + Math.random() * 88}%`);
      sp.style.setProperty('--cy', `${10 + Math.random() * 75}%`);
      sp.style.setProperty('--csz', `${12 + Math.round(Math.random() * 12)}px`);
      sp.style.setProperty('--cdur', `${1.4 + Math.random() * 1.2}s`);
      sp.style.setProperty('--cdel', `${(Math.random() * 0.5).toFixed(2)}s`);
      sp.style.setProperty('--cdrift', `${Math.round((Math.random() - 0.5) * 90)}px`);
      day11CelebrationLayer.appendChild(sp);
    }
    setTimeout(() => {
      if (day11CelebrationLayer) day11CelebrationLayer.innerHTML = '';
    }, 3200);
  }

  function cleanupDay11Drag() {
    if (!day11DragState) return;
    if (day11DragState.ghostEl) day11DragState.ghostEl.remove();
    if (day11DragState.originTile) day11DragState.originTile.classList.remove('is-dragging');
    if (day11Board) {
      day11Board.querySelectorAll('.day11-tile.is-drop-target').forEach((el) => {
        el.classList.remove('is-drop-target');
      });
    }
    day11DragState = null;
  }

  function syncDay11GuideUI() {
    const showGuide = day11GuideVisible && !day11State.solved;
    if (day11GuideOverlay) {
      day11GuideOverlay.classList.toggle('hidden', !showGuide);
    }
    if (day11RefCard) {
      day11RefCard.classList.toggle('hidden', !showGuide);
    }
    if (day11GuideBtn) {
      day11GuideBtn.setAttribute('aria-pressed', showGuide ? 'true' : 'false');
      day11GuideBtn.classList.toggle('is-active', showGuide);
      day11GuideBtn.textContent = showGuide ? '🙈 Ocultar guía' : '👁️ Ver guía';
      day11GuideBtn.classList.toggle('hidden', day11State.solved);
    }
  }

  function renderDay11Puzzle(options = {}) {
    const { justSwappedSlots = [], justSolved = false } = options;
    if (!day11Board) return;

    const correctCount = countDay11Correct(day11State.order);
    const solved = correctCount === 9;
    day11State.solved = solved;

    if (day11ProgressPill) {
      day11ProgressPill.textContent = solved
        ? '9 / 9 · ¡Completado! ✨'
        : `Piezas: ${correctCount} / 9`;
    }
    if (day11MovesPill) {
      day11MovesPill.textContent = `Movimientos: ${day11State.moves}`;
    }
    if (day11StatusMsg) {
      if (solved) {
        day11StatusMsg.textContent =
          '¡Lo armaste, mi Pinguicolochita! Nuestro momento navideño brilla completo 🎄💛✨';
      } else if (correctCount >= 6) {
        day11StatusMsg.textContent =
          '¡Ya casi, mi amor! Un par de piececitas más y aparece toda la magia ✨';
      } else if (correctCount >= 3) {
        day11StatusMsg.textContent =
          '¡Vas súper bien, mi vida! Ya se empieza a iluminar nuestra foto juntos 🐧💛';
      } else {
        day11StatusMsg.textContent =
          'Toca dos piezas o arrastra una sobre otra para armar nuestro momento navideño 🎄✨';
      }
    }

    if (day11BoardFrame) {
      day11BoardFrame.classList.toggle('is-solved', solved);
      day11BoardFrame.classList.toggle('is-almost', !solved && correctCount >= 7);
    }
    day11Board.classList.toggle('is-solved', solved);

    day11Board.innerHTML = '';
    day11State.order.forEach((pieceId, slotIdx) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'day11-tile';
      tile.dataset.slot = String(slotIdx);
      tile.dataset.piece = String(pieceId);
      tile.setAttribute('role', 'gridcell');
      tile.setAttribute(
        'aria-label',
        solved
          ? `Pieza ${pieceId + 1} completada`
          : `Pieza ${pieceId + 1} en posición ${slotIdx + 1}`
      );
      if (solved) {
        tile.disabled = true;
      }

      const row = Math.floor(pieceId / 3);
      const col = pieceId % 3;
      tile.style.backgroundImage = `url('${DAY11_PUZZLE_IMAGE}')`;
      tile.style.backgroundPosition = `${col * 50}% ${row * 50}%`;

      const isCorrect = pieceId === slotIdx;
      if (isCorrect && !solved) {
        tile.classList.add('is-correct');
      }
      if (day11SelectedSlot === slotIdx && !solved) {
        tile.classList.add('is-selected');
      }
      if (justSwappedSlots.includes(slotIdx)) {
        tile.classList.add('is-just-swapped');
      }

      if (!solved) {
        tile.addEventListener('pointerdown', (e) => handleDay11TilePointerDown(e, slotIdx, tile));
      }
      day11Board.appendChild(tile);
    });

    if (solved) {
      day11GuideVisible = false;
    }
    syncDay11GuideUI();

    if (day11CompleteStats && solved) {
      day11CompleteStats.textContent = `Completado con amor en ${day11State.moves} ${day11State.moves === 1 ? 'movimiento' : 'movimientos'} ✨`;
    }
    if (day11CompleteCard) {
      day11CompleteCard.classList.toggle('hidden', !solved);
      if (justSolved) {
        day11CompleteCard.classList.remove('is-just-revealed');
        void day11CompleteCard.offsetWidth;
        day11CompleteCard.classList.add('is-just-revealed');
        setTimeout(() => {
          if (day11CompleteCard && !day11CompleteCard.classList.contains('hidden')) {
            day11CompleteCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }, 480);
      }
    }
  }

  function swapDay11Slots(slotA, slotB) {
    if (day11State.solved) return;
    if (slotA === slotB || slotA < 0 || slotB < 0 || slotA > 8 || slotB > 8) return;

    const nextOrder = [...day11State.order];
    [nextOrder[slotA], nextOrder[slotB]] = [nextOrder[slotB], nextOrder[slotA]];
    const nextMoves = day11State.moves + 1;
    const nowSolved = countDay11Correct(nextOrder) === 9;
    const landedCorrect = nextOrder[slotA] === slotA || nextOrder[slotB] === slotB;

    day11SelectedSlot = null;
    day11State = {
      order: nextOrder,
      moves: nextMoves,
      solved: nowSolved,
    };
    saveDay11PuzzleState(day11State);
    renderDay11Puzzle({ justSwappedSlots: [slotA, slotB], justSolved: nowSolved });

    if (nowSolved) {
      playMagicBell();
      celebrateDay11Penguin();
      spawnDay11CelebrationSparks(32);
      if (day11BoardFrame) spawnDay10ElementSparks(day11BoardFrame, 14);
    } else if (landedCorrect) {
      playSparkleTap();
      celebrateDay11Penguin();
      const targetTile = day11Board ? day11Board.querySelector(`.day11-tile[data-slot="${slotB}"]`) : null;
      if (targetTile) spawnDay10ElementSparks(targetTile, 7);
    } else {
      playSparkleTap();
    }
  }

  function handleDay11TilePointerDown(e, slotIdx, tileEl) {
    if (day11State.solved) return;
    if (e.button && e.button !== 0) return;
    e.preventDefault();

    cleanupDay11Drag();
    const rect = tileEl.getBoundingClientRect();
    day11DragState = {
      pointerId: e.pointerId,
      slotIdx,
      originTile: tileEl,
      startX: e.clientX,
      startY: e.clientY,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
      width: rect.width,
      height: rect.height,
      dragging: false,
      ghostEl: null,
      hoverSlot: null,
    };

    try {
      tileEl.setPointerCapture(e.pointerId);
    } catch { }

    const onMove = (ev) => {
      if (!day11DragState || ev.pointerId !== day11DragState.pointerId) return;
      const dx = ev.clientX - day11DragState.startX;
      const dy = ev.clientY - day11DragState.startY;
      if (!day11DragState.dragging && Math.hypot(dx, dy) > 8) {
        day11DragState.dragging = true;
        tileEl.classList.add('is-dragging');
        const ghost = document.createElement('div');
        ghost.className = 'day11-drag-ghost';
        ghost.style.width = `${day11DragState.width}px`;
        ghost.style.height = `${day11DragState.height}px`;
        ghost.style.backgroundImage = tileEl.style.backgroundImage;
        ghost.style.backgroundPosition = tileEl.style.backgroundPosition;
        ghost.style.left = `${ev.clientX - day11DragState.offsetX}px`;
        ghost.style.top = `${ev.clientY - day11DragState.offsetY}px`;
        document.body.appendChild(ghost);
        day11DragState.ghostEl = ghost;
      }

      if (day11DragState.dragging && day11DragState.ghostEl) {
        day11DragState.ghostEl.style.left = `${ev.clientX - day11DragState.offsetX}px`;
        day11DragState.ghostEl.style.top = `${ev.clientY - day11DragState.offsetY}px`;

        const under = document.elementFromPoint(ev.clientX, ev.clientY);
        const targetTile = under ? under.closest('.day11-tile') : null;
        if (day11Board) {
          day11Board.querySelectorAll('.day11-tile.is-drop-target').forEach((el) => {
            if (el !== targetTile) el.classList.remove('is-drop-target');
          });
        }
        if (targetTile && Number(targetTile.dataset.slot) !== day11DragState.slotIdx) {
          targetTile.classList.add('is-drop-target');
          day11DragState.hoverSlot = Number(targetTile.dataset.slot);
        } else {
          day11DragState.hoverSlot = null;
        }
      }
    };

    const onUpOrCancel = (ev) => {
      if (!day11DragState || ev.pointerId !== day11DragState.pointerId) return;
      tileEl.removeEventListener('pointermove', onMove);
      tileEl.removeEventListener('pointerup', onUpOrCancel);
      tileEl.removeEventListener('pointercancel', onUpOrCancel);
      try {
        if (tileEl.hasPointerCapture(ev.pointerId)) {
          tileEl.releasePointerCapture(ev.pointerId);
        }
      } catch { }

      const wasDragging = day11DragState.dragging;
      const fromSlot = day11DragState.slotIdx;
      const dropSlot = day11DragState.hoverSlot;
      cleanupDay11Drag();

      if (wasDragging) {
        if (dropSlot !== null && dropSlot !== fromSlot) {
          swapDay11Slots(fromSlot, dropSlot);
        }
        return;
      }

      // Interacción de toque/clic para intercambiar dos piezas
      if (day11SelectedSlot === null) {
        day11SelectedSlot = fromSlot;
        playSparkleTap();
        renderDay11Puzzle();
      } else if (day11SelectedSlot === fromSlot) {
        day11SelectedSlot = null;
        playSparkleTap();
        renderDay11Puzzle();
      } else {
        swapDay11Slots(day11SelectedSlot, fromSlot);
      }
    };

    tileEl.addEventListener('pointermove', onMove);
    tileEl.addEventListener('pointerup', onUpOrCancel);
    tileEl.addEventListener('pointercancel', onUpOrCancel);
  }

  function resetDay11Puzzle() {
    cleanupDay11Drag();
    day11SelectedSlot = null;
    day11GuideVisible = false;
    day11State = {
      order: createDay11ShuffledOrder(),
      moves: 0,
      solved: false,
    };
    saveDay11PuzzleState(day11State);
    if (day11CelebrationLayer) day11CelebrationLayer.innerHTML = '';
    renderDay11Puzzle();
    const stageEl = day11PuzzleView ? day11PuzzleView.querySelector('.day11-stage') : null;
    if (stageEl) stageEl.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDay11PuzzleView() {
    cleanupDay11Drag();
    day11SelectedSlot = null;
    day11GuideVisible = false;
    day11State = loadDay11PuzzleState();
    saveDay11PuzzleState(day11State);
    renderDay11Puzzle();
    const stageEl = day11PuzzleView ? day11PuzzleView.querySelector('.day11-stage') : null;
    if (stageEl) stageEl.scrollTop = 0;

    try {
      playSongForDay(11);
    } catch { }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  if (day11FsBackBtn) {
    day11FsBackBtn.addEventListener('click', () => {
      playSparkleTap();
      closeModal();
    });
  }

  if (day11ResetBtn) {
    day11ResetBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay11Puzzle();
    });
  }

  if (day11ReplayBtn) {
    day11ReplayBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay11Puzzle();
    });
  }

  if (day11GuideBtn) {
    day11GuideBtn.addEventListener('click', () => {
      if (day11State.solved) return;
      day11GuideVisible = !day11GuideVisible;
      playSparkleTap();
      syncDay11GuideUI();
    });
  }

  if (day11WaBtn) {
    day11WaBtn.addEventListener('click', () => {
      playMagicBell();
      const msg = [
        'Hola mi amor Pinguibaby 🐧💛 ¡Acabo de completar el rompecabezas 3×3 navideño de la Puerta 11 ("Nuestro Momento Navideño")! 🎄✨',
        '',
        `Lo armé en ${day11State.moves} ${day11State.moves === 1 ? 'movimiento' : 'movimientos'} y me encantó ver nuestra foto navideña iluminada con las luces, el arco y la nieve ❄️💛`,
        '',
        '¡Te pinguiamo muchísimo, mi vida! 🐧🎄✨',
      ].join('\n');
      window.open(
        `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`,
        '_blank',
        'noopener,noreferrer'
      );
    });
  }

  /* =========================================================
     PUERTA 12 · ENCIENDE LAS LUCES DE PINGUINAVIDAD
     ========================================================= */
  const DAY12_LIGHTS_NOTES = {
    1: {
      icon: '✨',
      badge: 'LUZ 1 DE 5 · TU BRILLO ÚNICO',
      title: 'Eres más valiosa de lo que imaginas',
      body: 'Aunque hoy no estemos cerquita físicamente, nunca olvides lo muchísimo que vales: tu forma de ser, tu risa y tu corazón tan lindo iluminan mis días desde lejos. 💛',
    },
    2: {
      icon: '🐧',
      badge: 'LUZ 2 DE 5 · SIEMPRE EN MI MENTE',
      title: 'Pienso en ti en cada momentito',
      body: 'Cuando sientas el día pesado o un poquito solitario, acuérdate de que aquí hay un Pinguibaby pensando en ti, orgulloso de quién eres y deseando abrazarte fuerte. 🐧✨',
    },
    3: {
      icon: '🌟',
      badge: 'LUZ 3 DE 5 · CONTIGO EN CADA PASO',
      title: 'Caminamos juntitos incluso a la distancia',
      body: 'No hace falta estar en el mismo lugar para sentirnos cerca; en cada mensaje, en cada canción y en cada oración del día voy caminando a tu lado y echándote porras. 💛',
    },
    4: {
      icon: '💛',
      badge: 'LUZ 4 DE 5 · MI LUGAR SEGURO',
      title: 'Bastante, suficiente y amada tal como eres',
      body: 'Eres mi Pinguicolochita preciosa, suficiente tal como eres, valiosa como nadie y el lugar más bonito al que mi corazón siempre quiere volver. ✨',
    },
    5: {
      icon: '🎄',
      badge: 'LUZ 5 DE 5 · LA MISMA LUZ NOS ABRAZA',
      title: 'Nos acompaña el mismo cielo hasta vernos',
      body: 'Mira esta lucecita y recuerda que compartimos el mismo cielo: aunque pasen las horas sin vernos, mi cariño te abraza en cada instante hasta nuestro próximo encuentro. 🐧🎄💛',
    },
  };
  let day12GreetTimer = null;
  let day12LightsState = {
    litLights: [],
    activeLightId: null,
  };

  function loadDay12LightsState() {
    try {
      const raw = localStorage.getItem(STORAGE_DAY12_LIGHTS_KEY);
      if (!raw) return { litLights: [], activeLightId: null };
      const parsed = JSON.parse(raw);
      const validIds = Array.isArray(parsed?.litLights)
        ? [...new Set(parsed.litLights.map(Number).filter((n) => n >= 1 && n <= 5))]
        : [];
      const activeId =
        validIds.includes(Number(parsed?.activeLightId))
          ? Number(parsed.activeLightId)
          : validIds.length > 0
            ? validIds[validIds.length - 1]
            : null;
      return {
        litLights: validIds,
        activeLightId: activeId,
      };
    } catch {
      return { litLights: [], activeLightId: null };
    }
  }

  function saveDay12LightsState(stateObj) {
    try {
      localStorage.setItem(
        STORAGE_DAY12_LIGHTS_KEY,
        JSON.stringify({
          litLights: Array.isArray(stateObj.litLights) ? stateObj.litLights : [],
          activeLightId: stateObj.activeLightId || null,
        })
      );
    } catch { }
  }

  function celebrateDay12Penguin() {
    if (day12Penguin) {
      day12Penguin.classList.remove('is-celebrating');
      void day12Penguin.offsetWidth;
      day12Penguin.classList.add('is-celebrating');
    }
    if (day12CozyPenguins) {
      day12CozyPenguins.classList.remove('is-greeting');
      void day12CozyPenguins.offsetWidth;
      day12CozyPenguins.classList.add('is-greeting');
      if (day12GreetTimer) clearTimeout(day12GreetTimer);
      day12GreetTimer = setTimeout(() => {
        if (day12CozyPenguins) day12CozyPenguins.classList.remove('is-greeting');
      }, 950);
    }
  }

  function spawnDay12SkySparks(count = 22) {
    if (!day12BurstLayer) return;
    day12BurstLayer.innerHTML = '';
    const glyphs = ['✦', '✧', '✨', '⭐', '💛'];
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = 'day12-sky-spark';
      sp.textContent = glyphs[i % glyphs.length];
      sp.style.setProperty('--sx', `${8 + Math.random() * 84}%`);
      sp.style.setProperty('--sy', `${18 + Math.random() * 58}%`);
      sp.style.setProperty('--ssz', `${11 + Math.round(Math.random() * 11)}px`);
      sp.style.setProperty('--sdur', `${1.4 + Math.random() * 1.1}s`);
      sp.style.setProperty('--sdel', `${(Math.random() * 0.45).toFixed(2)}s`);
      sp.style.setProperty('--sdrift', `${Math.round((Math.random() - 0.5) * 76)}px`);
      day12BurstLayer.appendChild(sp);
    }
    setTimeout(() => {
      if (day12BurstLayer) day12BurstLayer.innerHTML = '';
    }, 3000);
  }

  function renderDay12LightsUI(options = {}) {
    const { justLitId = null, justCompletedAll = false, noteChanged = false } = options;
    const litSet = new Set(day12LightsState.litLights || []);
    const litCount = litSet.size;
    const allLit = litCount >= 5;

    if (day12LightsView) {
      day12LightsView.classList.toggle('is-all-lit', allLit);
    }
    if (day12SceneCard) {
      day12SceneCard.classList.toggle('is-all-lit', allLit);
      day12SceneCard.style.setProperty('--day12-warmth', (litCount / 5).toFixed(2));
      day12SceneCard.dataset.litCount = String(litCount);
    }
    if (day12ProgressPill) {
      day12ProgressPill.textContent = allLit
        ? '5 / 5 luces encendidas ✨'
        : `${litCount} / 5 luces encendidas`;
      day12ProgressPill.classList.toggle('is-done', allLit);
    }

    day12StarButtons.forEach((btn) => {
      const id = Number(btn.dataset.lightId);
      const isLit = litSet.has(id);
      const isActive = day12LightsState.activeLightId === id;
      btn.classList.toggle('is-lit', isLit);
      btn.classList.toggle('is-active-note', isLit && isActive);
      btn.classList.toggle('is-just-lit', justLitId === id);
      btn.setAttribute('aria-pressed', isLit ? 'true' : 'false');
    });

    const activeNote =
      day12LightsState.activeLightId && DAY12_LIGHTS_NOTES[day12LightsState.activeLightId]
        ? DAY12_LIGHTS_NOTES[day12LightsState.activeLightId]
        : null;

    if (day12NoteStage && day12NoteBadge && day12NoteTitle && day12NoteBody) {
      day12NoteStage.classList.toggle('is-has-note', Boolean(activeNote));
      if (activeNote) {
        if (day12NoteIcon) day12NoteIcon.textContent = activeNote.icon || '✨';
        day12NoteBadge.textContent = activeNote.badge;
        day12NoteTitle.textContent = activeNote.title;
        day12NoteBody.textContent = activeNote.body;
      } else {
        if (day12NoteIcon) day12NoteIcon.textContent = '✨';
        day12NoteBadge.textContent = 'TOQUE DE LUZ · PINGUINAVIDAD';
        day12NoteTitle.textContent = 'Enciende tu primera lucecita dorada';
        day12NoteBody.textContent =
          'Cada estrellita guarda un recordatorio de cuánto vales y de lo presente que estoy contigo en cada momento, aunque hoy nos toque extrañarnos un poquito. 🐧💛';
      }
      if (noteChanged) {
        day12NoteStage.classList.remove('is-note-swap');
        void day12NoteStage.offsetWidth;
        day12NoteStage.classList.add('is-note-swap');
      }
    }

    if (day12FinalCard) {
      day12FinalCard.classList.toggle('hidden', !allLit);
      if (justCompletedAll) {
        day12FinalCard.classList.remove('is-just-revealed');
        void day12FinalCard.offsetWidth;
        day12FinalCard.classList.add('is-just-revealed');
        setTimeout(() => {
          if (day12FinalCard && !day12FinalCard.classList.contains('hidden')) {
            day12FinalCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }, 420);
      }
    }
  }

  function resetDay12Lights() {
    if (day12GreetTimer) {
      clearTimeout(day12GreetTimer);
      day12GreetTimer = null;
    }
    if (day12CozyPenguins) day12CozyPenguins.classList.remove('is-greeting');
    day12LightsState = { litLights: [], activeLightId: null };
    try {
      localStorage.removeItem(STORAGE_DAY12_LIGHTS_KEY);
    } catch { }
    if (day12BurstLayer) day12BurstLayer.innerHTML = '';
    renderDay12LightsUI({ noteChanged: true });
    const stageEl = day12LightsView ? day12LightsView.querySelector('.day12-stage') : null;
    if (stageEl) stageEl.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDay12LightsView() {
    day12LightsState = loadDay12LightsState();
    renderDay12LightsUI();
    const stageEl = day12LightsView ? day12LightsView.querySelector('.day12-stage') : null;
    if (stageEl) stageEl.scrollTop = 0;

    try {
      playSongForDay(12);
    } catch { }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  if (day12FsBackBtn) {
    day12FsBackBtn.addEventListener('click', () => {
      playSparkleTap();
      closeModal();
    });
  }

  if (day12ResetBtn) {
    day12ResetBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay12Lights();
    });
  }

  if (day12ReplayBtn) {
    day12ReplayBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay12Lights();
    });
  }

  day12StarButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.lightId);
      if (!id || !DAY12_LIGHTS_NOTES[id]) return;

      const currentLit = new Set(day12LightsState.litLights || []);
      const isNewLight = !currentLit.has(id);
      if (isNewLight) {
        currentLit.add(id);
      }
      const nextLit = [...currentLit].sort((a, b) => a - b);
      const justCompletedAll = isNewLight && nextLit.length >= 5;

      day12LightsState = {
        litLights: nextLit,
        activeLightId: id,
      };
      saveDay12LightsState(day12LightsState);

      spawnDay10ElementSparks(btn, isNewLight ? 11 : 6);
      celebrateDay12Penguin();
      if (justCompletedAll) {
        playMagicBell();
        spawnDay12SkySparks(28);
      } else {
        playSparkleTap();
        if (isNewLight) spawnDay12SkySparks(10);
      }

      renderDay12LightsUI({
        justLitId: isNewLight ? id : null,
        justCompletedAll,
        noteChanged: true,
      });
    });
  });

  if (day12WaBtn) {
    day12WaBtn.addEventListener('click', () => {
      playMagicBell();
      const msg = [
        'Hola mi amor Pinguibaby 🐧💛 ¡Acabo de abrir la Puerta 12 ("Enciende las luces de Pinguinavidad") y encendí las 5 lucecitas! ✨',
        '',
        'Me encantaron todas las notitas de cercanía para acompañarme y recordarme cuánto valgo y que siempre estás presente conmigo 💛',
        '',
        '¡Nuestra luz de Pinguinavidad brilla hermoso! Te pinguiamo muchísimo 🐧🎄✨',
      ].join('\n');
      window.open(
        `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`,
        '_blank',
        'noopener,noreferrer'
      );
    });
  }

  /* =========================================================
     PUERTA 13 · NUESTRO CIELO DE PINGUINAVIDAD (CONSTELACIÓN)
     ========================================================= */
  const DAY13_STAR_POINTS = {
    1: { x: 184, y: 170 },
    2: { x: 300, y: 200 },
    3: { x: 416, y: 170 },
    4: { x: 300, y: 292 },
  };
  const DAY13_STAR_CONFESSIONS = {
    1: {
      icon: '✨',
      badge: 'ESTRELLA 1 DE 4 · TU MIRADA',
      title: 'Tus ojitos son mi cielo favorito',
      body: 'Desde que te conocí descubrí que ninguna estrella brilla más bonito que tu mirada cuando sonríes. Ver tus ojitos lindos siempre me devuelve la paz. 💛',
    },
    2: {
      icon: '🌙',
      badge: 'ESTRELLA 2 DE 4 · TU VOZ',
      title: 'Tu acento y tu risa me enamoran cada día',
      body: 'Escuchar tu voz, aunque sea en un audio cortito o en medio de un día ocupado, es mi sonido favorito en todo el universo, mi Pinguicolochita. 🐧✨',
    },
    3: {
      icon: '💛',
      badge: 'ESTRELLA 3 DE 4 · TU ABRAZO',
      title: 'Mi refugio en cualquier noche',
      body: 'Cuando me abrazas fuerte siento que el mundo entero se calma. No hay lugar más cálido ni más seguro que estar cerquita de tu corazón. 🌠',
    },
    4: {
      icon: '🐧',
      badge: 'ESTRELLA 4 DE 4 · NUESTRO FUTURO',
      title: 'Un corazón completo escrito en nuestro cielo',
      body: 'Cada día a tu lado me confirma que quiero seguir coleccionando Navidades, estrellas, abrazos y promesas contigo para siempre, mi amor. 💛🎄',
    },
  };
  const DAY13_PROMISES = {
    cuidarnos: 'Cuidarnos y elegirnos cada día con ternura ✨',
    abrazos: 'Guardarnos mil abrazos y citas bajo las estrellas 🐧',
    futuro: 'Caminar juntos hacia todos nuestros sueños 💛',
  };
  let day13SkyState = {
    starOrder: [],
    activeStarId: null,
    wishRequested: false,
    selectedPromise: '',
    promiseSealed: false,
  };
  let day13ShootTimer = null;

  function loadDay13SkyState() {
    try {
      const raw = localStorage.getItem(STORAGE_DAY13_SKY_KEY);
      if (!raw) {
        return {
          starOrder: [],
          activeStarId: null,
          wishRequested: false,
          selectedPromise: '',
          promiseSealed: false,
        };
      }
      const parsed = JSON.parse(raw);
      const validOrder = Array.isArray(parsed?.starOrder)
        ? [...new Set(parsed.starOrder.map(Number).filter((n) => n >= 1 && n <= 4))]
        : [];
      const activeId = validOrder.includes(Number(parsed?.activeStarId))
        ? Number(parsed.activeStarId)
        : validOrder.length > 0
          ? validOrder[validOrder.length - 1]
          : null;
      const promiseKey =
        typeof parsed?.selectedPromise === 'string' && DAY13_PROMISES[parsed.selectedPromise]
          ? parsed.selectedPromise
          : '';
      const allLit = validOrder.length >= 4;
      return {
        starOrder: validOrder,
        activeStarId: activeId,
        wishRequested: allLit && Boolean(parsed?.wishRequested),
        selectedPromise: promiseKey,
        promiseSealed: allLit && Boolean(parsed?.wishRequested) && Boolean(promiseKey && parsed?.promiseSealed),
      };
    } catch {
      return {
        starOrder: [],
        activeStarId: null,
        wishRequested: false,
        selectedPromise: '',
        promiseSealed: false,
      };
    }
  }

  function saveDay13SkyState(stateObj) {
    try {
      localStorage.setItem(
        STORAGE_DAY13_SKY_KEY,
        JSON.stringify({
          starOrder: Array.isArray(stateObj.starOrder) ? stateObj.starOrder : [],
          activeStarId: stateObj.activeStarId || null,
          wishRequested: Boolean(stateObj.wishRequested),
          selectedPromise: typeof stateObj.selectedPromise === 'string' ? stateObj.selectedPromise : '',
          promiseSealed: Boolean(stateObj.promiseSealed),
        })
      );
    } catch { }
  }

  function celebrateDay13Penguin() {
    if (!day13Penguin) return;
    day13Penguin.classList.remove('is-celebrating');
    void day13Penguin.offsetWidth;
    day13Penguin.classList.add('is-celebrating');
  }

  function spawnDay13SkySparks(count = 22) {
    if (!day13BurstLayer) return;
    day13BurstLayer.innerHTML = '';
    const glyphs = ['✦', '✧', '✨', '⭐', '💛'];
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = 'day13-burst-spark';
      sp.textContent = glyphs[i % glyphs.length];
      sp.style.setProperty('--bx', `${10 + Math.random() * 80}%`);
      sp.style.setProperty('--by', `${16 + Math.random() * 58}%`);
      sp.style.setProperty('--bsz', `${11 + Math.round(Math.random() * 11)}px`);
      sp.style.setProperty('--bdur', `${1.4 + Math.random() * 1.1}s`);
      sp.style.setProperty('--bdel', `${(Math.random() * 0.45).toFixed(2)}s`);
      sp.style.setProperty('--bdrift', `${Math.round((Math.random() - 0.5) * 76)}px`);
      day13BurstLayer.appendChild(sp);
    }
    setTimeout(() => {
      if (day13BurstLayer) day13BurstLayer.innerHTML = '';
    }, 3000);
  }

  function triggerDay13ShootingStar() {
    if (!day13ShootingStar) return;
    day13ShootingStar.classList.remove('is-shooting');
    void day13ShootingStar.getBoundingClientRect();
    day13ShootingStar.classList.add('is-shooting');
    if (day13ShootTimer) clearTimeout(day13ShootTimer);
    day13ShootTimer = setTimeout(() => {
      if (day13ShootingStar) day13ShootingStar.classList.remove('is-shooting');
    }, 1500);
  }

  function renderDay13SkyUI(options = {}) {
    const {
      justLitStarId = null,
      animateLatestLine = false,
      justFormedHeart = false,
      justRequestedWish = false,
      justSealedPromise = false,
      confessionChanged = false,
    } = options;

    const order = Array.isArray(day13SkyState.starOrder) ? day13SkyState.starOrder : [];
    const litSet = new Set(order);
    const litCount = litSet.size;
    const heartComplete = litCount >= 4;
    const wishDone = heartComplete && Boolean(day13SkyState.wishRequested);

    if (day13SkyView) {
      day13SkyView.classList.toggle('is-heart-formed', heartComplete);
    }
    if (day13SceneCard) {
      day13SceneCard.classList.toggle('is-heart-formed', heartComplete);
      day13SceneCard.classList.toggle('is-wish-granted', wishDone);
    }
    if (day13SkyStage) {
      day13SkyStage.classList.toggle('is-heart-formed', heartComplete);
    }
    if (day13ProgressPill) {
      day13ProgressPill.textContent = heartComplete
        ? '4 / 4 · ¡Corazón formado! 💛'
        : `${litCount} / 4 estrellas ✨`;
      day13ProgressPill.classList.toggle('is-done', heartComplete);
    }

    // Líneas luminosas conectando las estrellas tocadas en su orden
    if (day13ConstellationLines) {
      day13ConstellationLines.innerHTML = '';
      for (let i = 1; i < order.length; i++) {
        const fromPt = DAY13_STAR_POINTS[order[i - 1]];
        const toPt = DAY13_STAR_POINTS[order[i]];
        if (!fromPt || !toPt) continue;
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', String(fromPt.x));
        line.setAttribute('y1', String(fromPt.y));
        line.setAttribute('x2', String(toPt.x));
        line.setAttribute('y2', String(toPt.y));
        line.setAttribute('class', 'day13-constellation-line');
        const segLen = Math.hypot(toPt.x - fromPt.x, toPt.y - fromPt.y);
        line.style.setProperty('--line-len', `${Math.ceil(segLen)}`);
        if (animateLatestLine && i === order.length - 1) {
          line.classList.add('is-animating');
        } else {
          line.classList.add('is-drawn');
        }
        day13ConstellationLines.appendChild(line);
      }
    }

    // Corazón luminoso completo
    if (day13HeartPath) {
      day13HeartPath.classList.toggle('is-visible', heartComplete);
      if (justFormedHeart) {
        day13HeartPath.classList.remove('is-drawing');
        void day13HeartPath.getBoundingClientRect();
        day13HeartPath.classList.add('is-drawing');
      } else if (!heartComplete) {
        day13HeartPath.classList.remove('is-drawing');
      }
    }

    day13StarButtons.forEach((btn) => {
      const id = Number(btn.dataset.starId);
      const isLit = litSet.has(id);
      const isActive = day13SkyState.activeStarId === id;
      btn.classList.toggle('is-lit', isLit);
      btn.classList.toggle('is-active-star', isLit && isActive);
      btn.classList.toggle('is-just-lit', justLitStarId === id);
      btn.setAttribute('aria-pressed', isLit ? 'true' : 'false');
    });

    const activeConf =
      day13SkyState.activeStarId && DAY13_STAR_CONFESSIONS[day13SkyState.activeStarId]
        ? DAY13_STAR_CONFESSIONS[day13SkyState.activeStarId]
        : null;

    if (day13ConfessionCard && day13ConfessionBadge && day13ConfessionTitle && day13ConfessionBody) {
      day13ConfessionCard.classList.toggle('is-has-confession', Boolean(activeConf));
      if (activeConf) {
        if (day13ConfessionIcon) day13ConfessionIcon.textContent = activeConf.icon;
        day13ConfessionBadge.textContent = activeConf.badge;
        day13ConfessionTitle.textContent = activeConf.title;
        day13ConfessionBody.textContent = activeConf.body;
      } else {
        if (day13ConfessionIcon) day13ConfessionIcon.textContent = '✨';
        day13ConfessionBadge.textContent = 'CONSTELACIÓN DE PINGUINAVIDAD';
        day13ConfessionTitle.textContent = 'Toca las 4 estrellas del cielo';
        day13ConfessionBody.textContent =
          'Cada estrella guarda una confesión íntima para mi Pinguicolochita. Al unirlas, formarán un corazón luminoso sobre nosotros. 🐧💛';
      }
      if (confessionChanged) {
        day13ConfessionCard.classList.remove('is-swapping');
        void day13ConfessionCard.offsetWidth;
        day13ConfessionCard.classList.add('is-swapping');
      }
    }

    if (day13WishTriggerWrap) {
      day13WishTriggerWrap.classList.toggle('hidden', !heartComplete || wishDone);
    }

    // Promesa romántica y sello dorado
    const promiseKey =
      day13SkyState.selectedPromise && DAY13_PROMISES[day13SkyState.selectedPromise]
        ? day13SkyState.selectedPromise
        : '';
    const isSealed = Boolean(wishDone && promiseKey && day13SkyState.promiseSealed);

    day13PromisePills.forEach((pill) => {
      const selected = pill.dataset.promiseId === promiseKey;
      pill.classList.toggle('is-selected', selected);
      pill.setAttribute('aria-checked', selected ? 'true' : 'false');
    });
    if (day13PromiseBox) {
      day13PromiseBox.classList.toggle('is-sealed', isSealed);
    }
    if (day13SealPromiseBtn) {
      day13SealPromiseBtn.textContent = isSealed
        ? 'Promesa sellada bajo las estrellas 💛✨'
        : 'Sellar nuestra promesa romántica ✨';
      day13SealPromiseBtn.classList.toggle('is-sealed', isSealed);
    }
    if (day13PromiseSeal) {
      if (isSealed) {
        day13PromiseSeal.textContent = `✦ PROMESA SELLADA · PINGUICOLOCHITA & PINGUIBABY: «${DAY13_PROMISES[promiseKey]}» 💛`;
        day13PromiseSeal.classList.remove('hidden', 'is-nudge');
        if (justSealedPromise) {
          day13PromiseSeal.classList.remove('is-just-sealed');
          void day13PromiseSeal.offsetWidth;
          day13PromiseSeal.classList.add('is-just-sealed');
        }
      } else if (!day13PromiseSeal.classList.contains('is-nudge')) {
        day13PromiseSeal.classList.add('hidden');
        day13PromiseSeal.textContent = '';
      }
    }

    if (day13FinalCard) {
      day13FinalCard.classList.toggle('hidden', !wishDone);
      if (justRequestedWish) {
        day13FinalCard.classList.remove('is-just-revealed');
        void day13FinalCard.offsetWidth;
        day13FinalCard.classList.add('is-just-revealed');
        setTimeout(() => {
          if (day13FinalCard && !day13FinalCard.classList.contains('hidden')) {
            day13FinalCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }, 460);
      }
    }
  }

  function resetDay13Sky() {
    if (day13ShootTimer) {
      clearTimeout(day13ShootTimer);
      day13ShootTimer = null;
    }
    if (day13ShootingStar) day13ShootingStar.classList.remove('is-shooting');
    if (day13BurstLayer) day13BurstLayer.innerHTML = '';
    if (day13PromiseSeal) {
      day13PromiseSeal.classList.add('hidden');
      day13PromiseSeal.classList.remove('is-nudge', 'is-just-sealed');
      day13PromiseSeal.textContent = '';
    }
    day13SkyState = {
      starOrder: [],
      activeStarId: null,
      wishRequested: false,
      selectedPromise: '',
      promiseSealed: false,
    };
    try {
      localStorage.removeItem(STORAGE_DAY13_SKY_KEY);
    } catch { }
    renderDay13SkyUI({ confessionChanged: true });
    const stageEl = day13SkyView ? day13SkyView.querySelector('.day13-stage') : null;
    if (stageEl) stageEl.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDay13SkyView() {
    day13SkyState = loadDay13SkyState();
    renderDay13SkyUI();
    const stageEl = day13SkyView ? day13SkyView.querySelector('.day13-stage') : null;
    if (stageEl) stageEl.scrollTop = 0;

    try {
      playSongForDay(13);
    } catch { }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  if (day13FsBackBtn) {
    day13FsBackBtn.addEventListener('click', () => {
      playSparkleTap();
      closeModal();
    });
  }

  if (day13ResetBtn) {
    day13ResetBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay13Sky();
    });
  }

  if (day13ReplayBtn) {
    day13ReplayBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay13Sky();
    });
  }

  day13StarButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.starId);
      if (!id || !DAY13_STAR_CONFESSIONS[id]) return;

      const existingOrder = Array.isArray(day13SkyState.starOrder) ? [...day13SkyState.starOrder] : [];
      const isNewStar = !existingOrder.includes(id);
      if (isNewStar) {
        existingOrder.push(id);
      }
      const justFormedHeart = isNewStar && existingOrder.length >= 4;

      day13SkyState = {
        ...day13SkyState,
        starOrder: existingOrder,
        activeStarId: id,
      };
      saveDay13SkyState(day13SkyState);

      spawnDay10ElementSparks(btn, isNewStar ? 10 : 6);
      celebrateDay13Penguin();
      if (justFormedHeart) {
        playMagicBell();
        spawnDay13SkySparks(30);
      } else {
        playSparkleTap();
        if (isNewStar) spawnDay13SkySparks(10);
      }

      renderDay13SkyUI({
        justLitStarId: isNewStar ? id : null,
        animateLatestLine: isNewStar && existingOrder.length >= 2,
        justFormedHeart,
        confessionChanged: true,
      });
    });
  });

  if (day13WishBtn) {
    day13WishBtn.addEventListener('click', () => {
      if ((day13SkyState.starOrder || []).length < 4) return;
      day13SkyState = {
        ...day13SkyState,
        wishRequested: true,
      };
      saveDay13SkyState(day13SkyState);
      playMagicBell();
      celebrateDay13Penguin();
      triggerDay13ShootingStar();
      spawnDay10ElementSparks(day13WishBtn, 14);
      spawnDay13SkySparks(28);
      renderDay13SkyUI({ justRequestedWish: true });
    });
  }

  day13PromisePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      if (!day13SkyState.wishRequested) return;
      const promiseKey = pill.dataset.promiseId;
      if (!promiseKey || !DAY13_PROMISES[promiseKey]) return;

      const changed = day13SkyState.selectedPromise !== promiseKey;
      day13SkyState = {
        ...day13SkyState,
        selectedPromise: promiseKey,
        promiseSealed: changed ? false : day13SkyState.promiseSealed,
      };
      if (day13PromiseSeal) day13PromiseSeal.classList.remove('is-nudge');
      saveDay13SkyState(day13SkyState);
      playSparkleTap();
      spawnDay10ElementSparks(pill, 7);
      renderDay13SkyUI();
    });
  });

  if (day13SealPromiseBtn) {
    day13SealPromiseBtn.addEventListener('click', () => {
      if (!day13SkyState.wishRequested) return;
      const promiseKey = day13SkyState.selectedPromise;
      if (!promiseKey || !DAY13_PROMISES[promiseKey]) {
        playSparkleTap();
        if (day13PromisesGroup) {
          day13PromisesGroup.classList.remove('is-shake');
          void day13PromisesGroup.offsetWidth;
          day13PromisesGroup.classList.add('is-shake');
        }
        if (day13PromiseSeal) {
          day13PromiseSeal.textContent = 'Elige primero una promesa dorada para sellarla juntos 🐧💛';
          day13PromiseSeal.classList.remove('hidden', 'is-just-sealed');
          day13PromiseSeal.classList.add('is-nudge');
        }
        return;
      }

      day13SkyState = {
        ...day13SkyState,
        promiseSealed: true,
      };
      saveDay13SkyState(day13SkyState);
      playMagicBell();
      celebrateDay13Penguin();
      spawnDay10ElementSparks(day13SealPromiseBtn, 14);
      spawnDay13SkySparks(20);
      if (day13PromiseSeal) day13PromiseSeal.classList.remove('is-nudge');
      renderDay13SkyUI({ justSealedPromise: true });
    });
  }

  if (day13WaBtn) {
    day13WaBtn.addEventListener('click', () => {
      playMagicBell();
      const promiseText =
        day13SkyState.selectedPromise && DAY13_PROMISES[day13SkyState.selectedPromise]
          ? DAY13_PROMISES[day13SkyState.selectedPromise]
          : null;
      const promiseLine =
        day13SkyState.promiseSealed && promiseText
          ? `Y sellé nuestra promesa bajo las estrellas: «${promiseText}» 💛`
          : '¡Me encantó pedir nuestro deseo bajo el cielo de Pinguinavidad! 🌠💛';
      const msg = [
        'Hola mi amor Pinguibaby 🐧💛 ¡Acabo de abrir la Puerta 13 ("Nuestro Cielo de Pinguinavidad") y uní las 4 estrellas hasta formar nuestro corazón estelar! ✨',
        '',
        'Cada confesión me llegó al corazón y ver a nuestros pingüinitos mirando el cielo juntos estuvo mágico 🌙💛',
        '',
        promiseLine,
        '',
        '¡Te pinguiamo muchísimo, mi cielo! 🐧🎄✨',
      ].join('\n');
      window.open(
        `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`,
        '_blank',
        'noopener,noreferrer'
      );
    });
  }

  /* =========================================================
     PUERTA 14 · NUESTRA 1RA NAVIDAD (BOLA DE CRISTAL 3D)
     ========================================================= */
  const STORAGE_DAY14_GLOBE_KEY = 'adviento_puerta14_globe_v1';
  const STORAGE_DAY14_PHOTO_KEY = 'puerta14_pareja_v3';
  const DAY14_PHRASES = [
    'Tú eres mi Amortentia en mis días malos.',
    'Con solo el sonido de tu voz todo mejora.',
    'Alohomora le hiciste a mi corazoncito cuando me enamoré de ti.',
    'Si tuviera un Giratiempo, lo usaría para siempre estar a tu lado.',
    'Sé que mi Expecto Patronum eres tú, mi amor ❤️',
  ];
  const DAY14_SNOW_COLORS = ['#ffffff', '#f8fafc', '#fff7d6', '#f5d076', '#a7f3d0'];
  const DAY14_HEART_COLORS = ['#ff4d6d', '#fb7185', '#f43f5e', '#fda4af'];

  const day14SnowParticles = Array.from({ length: 145 }, (_, idx) => {
    const kind = idx % 3 === 0 ? 'heart' : idx % 4 === 1 ? 'sparkle' : 'flake';
    const radius3D = 0.25 + Math.random() * 0.68;
    const theta = Math.random() * Math.PI * 2;
    return {
      kind,
      theta,
      radius3D,
      yNorm: Math.random() * 1.78 - 0.89,
      vy: 0.0026 + Math.random() * 0.004,
      vThetaBase: (Math.random() - 0.5) * 0.005,
      vyBoost: 0,
      size:
        kind === 'heart'
          ? 5.4 + Math.random() * 3.8
          : kind === 'flake'
            ? 3.8 + Math.random() * 2.8
            : 1.7 + Math.random() * 2.2,
      color:
        kind === 'heart'
          ? DAY14_HEART_COLORS[Math.floor(Math.random() * DAY14_HEART_COLORS.length)]
          : DAY14_SNOW_COLORS[Math.floor(Math.random() * DAY14_SNOW_COLORS.length)],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.028,
      phase: Math.random() * Math.PI * 2,
    };
  });

  const day14BokehLights = [
    { x: -0.78, y: -0.58, r: 22, color: 'rgba(253, 224, 132, 0.24)' },
    { x: 0.82, y: -0.45, r: 28, color: 'rgba(251, 191, 36, 0.2)' },
    { x: -0.84, y: 0.18, r: 18, color: 'rgba(244, 114, 182, 0.18)' },
    { x: 0.85, y: 0.25, r: 24, color: 'rgba(52, 211, 153, 0.18)' },
    { x: -0.55, y: -0.82, r: 15, color: 'rgba(255, 255, 255, 0.22)' },
    { x: 0.62, y: -0.78, r: 19, color: 'rgba(253, 230, 138, 0.26)' },
  ];

  let day14UnlockedCount = 0;
  let day14SoundEnabled = true;
  let day14ToastTimeout = null;
  let day14RevealTimer = null;
  let day14CelebrationRafId = null;
  let day14GlobeRafId = null;
  let day14BgStarsRafId = null;
  let day14IsActive = false;

  let day14SphereAngle = 0;
  let day14SphereVelocity = 0;
  let day14GlassShimmer = 0;
  let day14AccumulatedSpin = 0;
  let day14IsDragging = false;
  let day14DragMoved = false;
  let day14LastPointerX = 0;
  let day14WarmthGlow = 0.22;
  let day14BgStarsList = [];
  let day14PostalBuffer = null;
  let day14PostalPreloadPromise = null;
  let day14PhpDownloadAvailable = false;
  let day14LastExportBlob = null;
  let day14LastExportObjectUrl = '';
  let day14LastDownloadObjectUrl = '';
  let day14LastExportFilename = 'Puerta14_Nuestra_1ra_Navidad.jpg';

  const day14Ctx = day14Globe3dCanvas ? day14Globe3dCanvas.getContext('2d') : null;
  const day14BgCtx = day14BgStars ? day14BgStars.getContext('2d') : null;
  const day14CoupleSources = ['img/puerta14-carta.jpg', 'image_b2c0c3.jpg', 'nosotros.jpg'];
  let day14CoupleSrcIndex = 0;
  let day14HasCustomPhoto = false;

  function loadDay14UnlockedCount() {
    try {
      const raw = localStorage.getItem(STORAGE_DAY14_GLOBE_KEY);
      const parsed = raw ? Number(raw) : 0;
      if (!Number.isFinite(parsed)) return 0;
      return Math.max(0, Math.min(DAY14_PHRASES.length, Math.floor(parsed)));
    } catch {
      return 0;
    }
  }

  function saveDay14UnlockedCount(count) {
    try {
      localStorage.setItem(STORAGE_DAY14_GLOBE_KEY, String(count));
    } catch { }
  }

  function resizeDay143DCanvas() {
    if (!day14GlobeWrapper || !day14Globe3dCanvas || !day14Ctx) return;
    const rect = day14GlobeWrapper.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = rect.width || 350;
    const height = rect.height || 432;
    day14Globe3dCanvas.width = Math.round(width * dpr);
    day14Globe3dCanvas.height = Math.round(height * dpr);
    day14Ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initDay14BgStars() {
    if (!day14BgStars) return;
    day14BgStars.width = window.innerWidth;
    day14BgStars.height = window.innerHeight;
    const count = Math.min(85, Math.floor((day14BgStars.width * day14BgStars.height) / 9500));
    day14BgStarsList = Array.from({ length: count }, () => ({
      x: Math.random() * day14BgStars.width,
      y: Math.random() * day14BgStars.height,
      r: Math.random() * 1.6 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.008,
      gold: Math.random() > 0.6,
    }));
  }

  function animateDay14BgStars() {
    if (!day14IsActive || !day14BgStars || !day14BgCtx) return;
    day14BgCtx.clearRect(0, 0, day14BgStars.width, day14BgStars.height);
    for (const s of day14BgStarsList) {
      s.phase += s.speed;
      const alpha = 0.25 + ((Math.sin(s.phase) + 1) / 2) * 0.65;
      day14BgCtx.beginPath();
      day14BgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      day14BgCtx.fillStyle = s.gold
        ? `rgba(245, 208, 118, ${alpha.toFixed(2)})`
        : `rgba(255, 249, 242, ${alpha.toFixed(2)})`;
      day14BgCtx.fill();
    }
    day14BgStarsRafId = requestAnimationFrame(animateDay14BgStars);
  }

  function drawDay14Snowflake(x, y, radius, rot, color, alpha) {
    if (!day14Ctx) return;
    day14Ctx.save();
    day14Ctx.translate(x, y);
    day14Ctx.rotate(rot);
    day14Ctx.globalAlpha = alpha;
    day14Ctx.strokeStyle = color;
    day14Ctx.lineWidth = Math.max(1.1, radius * 0.24);
    day14Ctx.lineCap = 'round';
    day14Ctx.shadowBlur = 5;
    day14Ctx.shadowColor = 'rgba(255, 255, 255, 0.65)';
    for (let i = 0; i < 3; i++) {
      day14Ctx.rotate(Math.PI / 3);
      day14Ctx.beginPath();
      day14Ctx.moveTo(-radius, 0);
      day14Ctx.lineTo(radius, 0);
      day14Ctx.stroke();
    }
    day14Ctx.restore();
  }

  function drawDay14HeartParticle(x, y, size, rot, color, alpha) {
    if (!day14Ctx) return;
    day14Ctx.save();
    day14Ctx.translate(x, y);
    day14Ctx.rotate(Math.sin(rot) * 0.25);
    day14Ctx.globalAlpha = alpha;
    day14Ctx.fillStyle = color;
    day14Ctx.shadowBlur = 8;
    day14Ctx.shadowColor = 'rgba(255, 77, 109, 0.55)';
    const s = size * 0.58;
    day14Ctx.beginPath();
    day14Ctx.moveTo(0, s * 0.85);
    day14Ctx.bezierCurveTo(-s * 1.35, -s * 0.15, -s * 1.15, -s * 1.25, 0, -s * 0.45);
    day14Ctx.bezierCurveTo(s * 1.15, -s * 1.25, s * 1.35, -s * 0.15, 0, s * 0.85);
    day14Ctx.fill();
    day14Ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    day14Ctx.beginPath();
    day14Ctx.arc(-s * 0.38, -s * 0.42, s * 0.18, 0, Math.PI * 2);
    day14Ctx.fill();
    day14Ctx.restore();
  }

  function drawDay143DPine(px, py, scale, withLights = true) {
    if (!day14Ctx) return;
    day14Ctx.save();
    day14Ctx.translate(px, py);
    day14Ctx.scale(scale, scale);

    day14Ctx.fillStyle = '#2c1810';
    day14Ctx.fillRect(-6, 32, 12, 16);

    const layers = [
      { topY: -94, botY: -36, w: 35 },
      { topY: -64, botY: -2, w: 48 },
      { topY: -30, botY: 36, w: 60 },
    ];

    layers.forEach((l) => {
      const foliageGrad = day14Ctx.createLinearGradient(-l.w, l.topY, l.w, l.botY);
      foliageGrad.addColorStop(0, '#143629');
      foliageGrad.addColorStop(0.5, '#1e4a39');
      foliageGrad.addColorStop(1, '#0f291f');
      day14Ctx.fillStyle = foliageGrad;
      day14Ctx.beginPath();
      day14Ctx.moveTo(0, l.topY);
      day14Ctx.lineTo(-l.w, l.botY);
      day14Ctx.quadraticCurveTo(0, l.botY + 9, l.w, l.botY);
      day14Ctx.closePath();
      day14Ctx.fill();

      const snowGrad = day14Ctx.createLinearGradient(0, l.topY, 0, l.botY);
      snowGrad.addColorStop(0, '#ffffff');
      snowGrad.addColorStop(1, '#dbeafe');
      day14Ctx.fillStyle = snowGrad;
      day14Ctx.beginPath();
      day14Ctx.moveTo(0, l.topY);
      day14Ctx.lineTo(-l.w * 0.68, l.topY + (l.botY - l.topY) * 0.58);
      day14Ctx.quadraticCurveTo(
        -l.w * 0.25,
        l.topY + (l.botY - l.topY) * 0.48,
        0,
        l.topY + (l.botY - l.topY) * 0.62
      );
      day14Ctx.quadraticCurveTo(
        l.w * 0.25,
        l.topY + (l.botY - l.topY) * 0.48,
        l.w * 0.68,
        l.topY + (l.botY - l.topY) * 0.58
      );
      day14Ctx.closePath();
      day14Ctx.fill();
    });

    if (withLights) {
      const bulbs = [
        { x: -12, y: -48 },
        { x: 10, y: -42 },
        { x: -20, y: -12 },
        { x: 4, y: -8 },
        { x: 22, y: -15 },
        { x: -28, y: 22 },
        { x: -4, y: 26 },
        { x: 24, y: 20 },
      ];
      bulbs.forEach((b) => {
        day14Ctx.save();
        day14Ctx.fillStyle = '#fde68a';
        day14Ctx.shadowBlur = 9;
        day14Ctx.shadowColor = '#f59e0b';
        day14Ctx.beginPath();
        day14Ctx.arc(b.x, b.y, 2.6, 0, Math.PI * 2);
        day14Ctx.fill();
        day14Ctx.restore();
      });
    }

    day14Ctx.restore();
  }

  function drawDay14CutePenguins(cx, baseY) {
    if (!day14Ctx) return;
    day14Ctx.save();
    day14Ctx.translate(cx, baseY);

    const shadowGrad = day14Ctx.createRadialGradient(0, 69, 10, 0, 69, 106);
    shadowGrad.addColorStop(0, 'rgba(30, 41, 59, 0.36)');
    shadowGrad.addColorStop(1, 'rgba(30, 41, 59, 0)');
    day14Ctx.fillStyle = shadowGrad;
    day14Ctx.beginPath();
    day14Ctx.ellipse(0, 69, 106, 22, 0, 0, Math.PI * 2);
    day14Ctx.fill();

    function drawSinglePenguin(x, y, isGirl) {
      day14Ctx.save();
      day14Ctx.translate(x, y);

      day14Ctx.fillStyle = '#ea580c';
      day14Ctx.beginPath();
      day14Ctx.ellipse(-15, 64, 12, 6.2, -0.1, 0, Math.PI * 2);
      day14Ctx.ellipse(15, 64, 12, 6.2, 0.1, 0, Math.PI * 2);
      day14Ctx.fill();

      const bodyGrad = day14Ctx.createRadialGradient(-8, -8, 6, 0, 12, 56);
      bodyGrad.addColorStop(0, '#475569');
      bodyGrad.addColorStop(0.72, '#273244');
      bodyGrad.addColorStop(1, '#18202c');
      day14Ctx.fillStyle = bodyGrad;
      day14Ctx.beginPath();
      day14Ctx.ellipse(0, 14, 42, 52, 0, 0, Math.PI * 2);
      day14Ctx.fill();

      const bellyGrad = day14Ctx.createRadialGradient(0, 12, 4, 0, 18, 40);
      bellyGrad.addColorStop(0, '#ffffff');
      bellyGrad.addColorStop(0.82, '#f8fafc');
      bellyGrad.addColorStop(1, '#cbd5e1');
      day14Ctx.fillStyle = bellyGrad;
      day14Ctx.beginPath();
      day14Ctx.ellipse(0, 20, 29, 39, 0, 0, Math.PI * 2);
      day14Ctx.fill();

      day14Ctx.save();
      day14Ctx.rotate(isGirl ? -0.06 : 0.06);

      const headGrad = day14Ctx.createRadialGradient(-8, -48, 5, 0, -40, 40);
      headGrad.addColorStop(0, '#475569');
      headGrad.addColorStop(0.75, '#273244');
      headGrad.addColorStop(1, '#18202c');
      day14Ctx.fillStyle = headGrad;
      day14Ctx.beginPath();
      day14Ctx.arc(0, -40, 35, 0, Math.PI * 2);
      day14Ctx.fill();

      day14Ctx.fillStyle = '#ffffff';
      day14Ctx.beginPath();
      day14Ctx.moveTo(0, -50);
      day14Ctx.bezierCurveTo(-10, -64, -29, -59, -29, -40);
      day14Ctx.bezierCurveTo(-29, -20, 29, -20, 29, -40);
      day14Ctx.bezierCurveTo(29, -59, 10, -64, 0, -50);
      day14Ctx.fill();

      day14Ctx.strokeStyle = '#1e293b';
      day14Ctx.lineWidth = 2.7;
      day14Ctx.lineCap = 'round';
      day14Ctx.beginPath();
      day14Ctx.arc(-12, -41, 6.2, Math.PI * 1.12, Math.PI * 1.88);
      day14Ctx.stroke();
      day14Ctx.beginPath();
      day14Ctx.arc(12, -41, 6.2, Math.PI * 1.12, Math.PI * 1.88);
      day14Ctx.stroke();

      if (isGirl) {
        day14Ctx.lineWidth = 1.9;
        day14Ctx.beginPath();
        day14Ctx.moveTo(18, -43);
        day14Ctx.lineTo(22, -45.5);
        day14Ctx.moveTo(-18, -43);
        day14Ctx.lineTo(-22, -45.5);
        day14Ctx.stroke();
      }

      day14Ctx.fillStyle = 'rgba(251, 113, 133, 0.58)';
      day14Ctx.beginPath();
      day14Ctx.arc(-17, -33, 6.8, 0, Math.PI * 2);
      day14Ctx.arc(17, -33, 6.8, 0, Math.PI * 2);
      day14Ctx.fill();

      const beakGrad = day14Ctx.createLinearGradient(0, -38, 0, -28);
      beakGrad.addColorStop(0, '#fb923c');
      beakGrad.addColorStop(1, '#ea580c');
      day14Ctx.fillStyle = beakGrad;
      day14Ctx.beginPath();
      day14Ctx.moveTo(-6.5, -36);
      day14Ctx.quadraticCurveTo(0, -40, 6.5, -36);
      day14Ctx.quadraticCurveTo(0, -27, -6.5, -36);
      day14Ctx.fill();

      if (isGirl) {
        day14Ctx.save();
        day14Ctx.translate(18, -68);
        day14Ctx.rotate(0.42);
        day14Ctx.fillStyle = '#15803d';
        day14Ctx.beginPath();
        day14Ctx.moveTo(0, 0);
        day14Ctx.quadraticCurveTo(-14, -10, -15, 0);
        day14Ctx.quadraticCurveTo(-14, 10, 0, 0);
        day14Ctx.moveTo(0, 0);
        day14Ctx.quadraticCurveTo(14, -10, 15, 0);
        day14Ctx.quadraticCurveTo(14, 10, 0, 0);
        day14Ctx.fill();
        day14Ctx.fillStyle = '#22c55e';
        day14Ctx.beginPath();
        day14Ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
        day14Ctx.fill();
        day14Ctx.restore();
      }

      day14Ctx.restore();

      if (!isGirl) {
        day14Ctx.fillStyle = '#b91c1c';
        drawRoundedRectPath(day14Ctx, -33, -16, 66, 15, 7);
        day14Ctx.fill();
        day14Ctx.fillStyle = '#1d4ed8';
        day14Ctx.fillRect(-22, -15, 10, 13);
        day14Ctx.fillRect(-3, -15, 10, 13);
        day14Ctx.fillRect(16, -15, 10, 13);

        day14Ctx.fillStyle = '#b91c1c';
        drawRoundedRectPath(day14Ctx, -22, -3, 18, 41, 4);
        day14Ctx.fill();
        day14Ctx.fillStyle = '#1d4ed8';
        day14Ctx.fillRect(-22, 5, 18, 8);
        day14Ctx.fillRect(-22, 22, 18, 8);
        day14Ctx.strokeStyle = '#b91c1c';
        day14Ctx.lineWidth = 1.6;
        for (let f = -20; f <= -6; f += 4.5) {
          day14Ctx.beginPath();
          day14Ctx.moveTo(f, 38);
          day14Ctx.lineTo(f, 44);
          day14Ctx.stroke();
        }
        day14Ctx.fillStyle = '#f5d076';
        day14Ctx.beginPath();
        day14Ctx.arc(-13, 17, 4.6, 0, Math.PI * 2);
        day14Ctx.fill();
      } else {
        day14Ctx.fillStyle = '#15803d';
        drawRoundedRectPath(day14Ctx, -33, -16, 66, 15, 7);
        day14Ctx.fill();
        day14Ctx.fillStyle = '#f8fafc';
        day14Ctx.fillRect(-22, -15, 10, 13);
        day14Ctx.fillRect(-3, -15, 10, 13);
        day14Ctx.fillRect(16, -15, 10, 13);

        day14Ctx.fillStyle = '#15803d';
        drawRoundedRectPath(day14Ctx, 6, -3, 18, 41, 4);
        day14Ctx.fill();
        day14Ctx.fillStyle = '#f8fafc';
        day14Ctx.fillRect(6, 5, 18, 8);
        day14Ctx.fillRect(6, 22, 18, 8);
        day14Ctx.strokeStyle = '#15803d';
        day14Ctx.lineWidth = 1.6;
        for (let f = 8; f <= 22; f += 4.5) {
          day14Ctx.beginPath();
          day14Ctx.moveTo(f, 38);
          day14Ctx.lineTo(f, 44);
          day14Ctx.stroke();
        }
        day14Ctx.fillStyle = '#e2e8f0';
        day14Ctx.beginPath();
        day14Ctx.arc(15, 17, 4.6, 0, Math.PI * 2);
        day14Ctx.fill();
      }

      day14Ctx.restore();
    }

    drawSinglePenguin(-34, 0, false);
    drawSinglePenguin(34, 0, true);

    day14Ctx.fillStyle = '#273244';
    day14Ctx.beginPath();
    day14Ctx.ellipse(-8, 12, 22, 8.5, 0.24, 0, Math.PI * 2);
    day14Ctx.fill();
    day14Ctx.fillStyle = '#334155';
    day14Ctx.beginPath();
    day14Ctx.ellipse(8, 18, 22, 8.5, -0.24, 0, Math.PI * 2);
    day14Ctx.fill();

    day14Ctx.restore();
  }

  function playDay14Chime(isFinal = false) {
    if (!day14SoundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const aCtx = new AudioCtx();
      const notes = isFinal ? [523.25, 659.25, 783.99, 1046.5] : [659.25, 880, 1174.66];
      notes.forEach((freq, i) => {
        const osc = aCtx.createOscillator();
        const gain = aCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, aCtx.currentTime + i * 0.11);
        gain.gain.setValueAtTime(0.001, aCtx.currentTime + i * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.11, aCtx.currentTime + i * 0.11 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, aCtx.currentTime + i * 0.11 + 0.75);
        osc.connect(gain);
        gain.connect(aCtx.destination);
        osc.start(aCtx.currentTime + i * 0.11);
        osc.stop(aCtx.currentTime + i * 0.11 + 0.8);
      });
    } catch { }
  }

  function renderDay14SnowGlobe(time) {
    if (!day14IsActive || !day14Globe3dCanvas || !day14Ctx) return;
    const rect = day14Globe3dCanvas.getBoundingClientRect();
    const w = rect.width || 350;
    const h = rect.height || 432;
    day14Ctx.clearRect(0, 0, w, h);

    day14SphereAngle += day14SphereVelocity;
    day14SphereVelocity *= 0.94;
    day14GlassShimmer *= 0.94;

    const cx = w * 0.5;
    const cy = h * 0.415;
    const R = Math.min(w * 0.43, h * 0.355);

    day14BokehLights.forEach((b, idx) => {
      const pulse = 0.85 + 0.25 * Math.sin(time * 0.002 + idx);
      day14Ctx.fillStyle = b.color;
      day14Ctx.beginPath();
      day14Ctx.arc(cx + b.x * R, cy + b.y * R, b.r * pulse, 0, Math.PI * 2);
      day14Ctx.fill();
    });

    day14Ctx.save();
    day14Ctx.beginPath();
    day14Ctx.arc(cx, cy, R, 0, Math.PI * 2);
    day14Ctx.clip();

    const skyGrad = day14Ctx.createRadialGradient(cx, cy + R * 0.16, R * 0.06, cx, cy, R);
    skyGrad.addColorStop(0, `rgba(255, 243, 196, ${0.52 + day14WarmthGlow * 0.48})`);
    skyGrad.addColorStop(0.35, `rgba(253, 224, 132, ${0.28 + day14WarmthGlow * 0.42})`);
    skyGrad.addColorStop(0.66, '#364973');
    skyGrad.addColorStop(1, '#141c36');
    day14Ctx.fillStyle = skyGrad;
    day14Ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    const hillShift = Math.sin(day14SphereAngle) * R * 0.14;
    day14Ctx.fillStyle = 'rgba(203, 213, 225, 0.38)';
    day14Ctx.beginPath();
    day14Ctx.ellipse(cx - R * 0.48 + hillShift, cy + R * 0.42, R * 0.78, R * 0.32, -0.1, 0, Math.PI * 2);
    day14Ctx.fill();
    day14Ctx.beginPath();
    day14Ctx.ellipse(cx + R * 0.48 + hillShift, cy + R * 0.42, R * 0.78, R * 0.32, 0.1, 0, Math.PI * 2);
    day14Ctx.fill();

    const treeAngles = [0.65, 2.48, 3.85, 5.62];
    treeAngles.forEach((baseA, i) => {
      const a = baseA + day14SphereAngle;
      const depth = Math.sin(a);
      if (depth < -0.15) {
        const tx = cx + Math.cos(a) * R * 0.78;
        const ty = cy + R * 0.2 + depth * 12;
        const sc = 0.52 + Math.abs(depth) * 0.2;
        drawDay143DPine(tx, ty, sc, i % 2 === 0);
      }
    });

    const snowFloorGrad = day14Ctx.createLinearGradient(0, cy + R * 0.35, 0, cy + R);
    snowFloorGrad.addColorStop(0, '#ffffff');
    snowFloorGrad.addColorStop(0.55, '#e2e8f0');
    snowFloorGrad.addColorStop(1, '#94a3b8');
    day14Ctx.fillStyle = snowFloorGrad;
    day14Ctx.beginPath();
    day14Ctx.ellipse(cx, cy + R * 0.74, R * 1.04, R * 0.42, 0, 0, Math.PI * 2);
    day14Ctx.fill();

    const projectedParticles = day14SnowParticles.map((p) => {
      p.phase += 0.04;
      p.rot += p.vRot;
      p.theta += p.vThetaBase + day14SphereVelocity * 1.28;
      p.yNorm += p.vy + p.vyBoost;
      p.vyBoost *= 0.94;

      if (p.yNorm > 0.88) {
        p.yNorm = -0.92;
        p.theta = Math.random() * Math.PI * 2;
      }
      if (p.yNorm < -0.96) {
        p.yNorm = -0.92;
      }

      const maxChord = Math.sqrt(Math.max(0.05, 1 - p.yNorm * p.yNorm));
      const rProj = p.radius3D * maxChord;
      const x3d = Math.cos(p.theta) * rProj;
      const z3d = Math.sin(p.theta) * rProj;
      const persp = 0.85 + (z3d + 1) * 0.22;

      return {
        p,
        px: cx + x3d * R * 0.96,
        py: cy + p.yNorm * R * 0.9,
        z3d,
        scale: persp,
      };
    });

    projectedParticles.sort((a, b) => a.z3d - b.z3d);
    projectedParticles.forEach(({ p, px, py, z3d, scale }) => {
      if (z3d < 0) {
        const alpha = 0.55 + (z3d + 1) * 0.25;
        if (p.kind === 'heart') {
          drawDay14HeartParticle(px, py, p.size * scale, p.rot, p.color, alpha);
        } else if (p.kind === 'flake') {
          drawDay14Snowflake(px, py, p.size * scale, p.rot, p.color, alpha);
        } else {
          day14Ctx.fillStyle = p.color;
          day14Ctx.globalAlpha = alpha;
          day14Ctx.beginPath();
          day14Ctx.arc(px, py, p.size * scale, 0, Math.PI * 2);
          day14Ctx.fill();
          day14Ctx.globalAlpha = 1;
        }
      }
    });

    drawDay14CutePenguins(cx, cy + R * 0.22);

    projectedParticles.forEach(({ p, px, py, z3d, scale }) => {
      if (z3d >= 0) {
        const alpha = 0.78 + 0.22 * Math.sin(p.phase * 1.5);
        if (p.kind === 'heart') {
          drawDay14HeartParticle(px, py, p.size * scale, p.rot, p.color, alpha);
        } else if (p.kind === 'flake') {
          drawDay14Snowflake(px, py, p.size * scale, p.rot, p.color, alpha);
        } else {
          day14Ctx.save();
          day14Ctx.fillStyle = p.color;
          day14Ctx.globalAlpha = alpha;
          day14Ctx.shadowBlur = 7;
          day14Ctx.shadowColor = p.color;
          day14Ctx.beginPath();
          day14Ctx.arc(px, py, p.size * scale, 0, Math.PI * 2);
          day14Ctx.fill();
          day14Ctx.restore();
        }
      }
    });

    const rimGrad = day14Ctx.createRadialGradient(cx, cy, R * 0.74, cx, cy, R);
    rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    rimGrad.addColorStop(0.82, 'rgba(219, 234, 254, 0.16)');
    rimGrad.addColorStop(0.95, 'rgba(255, 255, 255, 0.48)');
    rimGrad.addColorStop(1, 'rgba(15, 23, 42, 0.52)');
    day14Ctx.fillStyle = rimGrad;
    day14Ctx.beginPath();
    day14Ctx.arc(cx, cy, R, 0, Math.PI * 2);
    day14Ctx.fill();

    const glassOrbit = Math.sin(day14SphereAngle);
    day14Ctx.save();
    day14Ctx.translate(cx - R * (0.42 - glassOrbit * 0.22), cy - R * 0.42);
    day14Ctx.rotate(-0.62 + glassOrbit * 0.35);
    const specGrad = day14Ctx.createLinearGradient(0, -24, 0, 24);
    specGrad.addColorStop(0, 'rgba(255, 255, 255, 0.68)');
    specGrad.addColorStop(1, 'rgba(255, 255, 255, 0.04)');
    day14Ctx.fillStyle = specGrad;
    day14Ctx.beginPath();
    day14Ctx.ellipse(0, 0, R * (0.24 + Math.abs(glassOrbit) * 0.05), R * 0.088, 0, 0, Math.PI * 2);
    day14Ctx.fill();
    day14Ctx.restore();

    if (day14GlassShimmer > 0.02) {
      day14Ctx.save();
      const sweepX = cx - R * 1.4 + (1 - day14GlassShimmer) * R * 2.8;
      day14Ctx.translate(sweepX, cy);
      day14Ctx.rotate(-0.45);
      const sweepGrad = day14Ctx.createLinearGradient(-45, 0, 45, 0);
      sweepGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      sweepGrad.addColorStop(0.5, `rgba(255, 250, 230, ${day14GlassShimmer * 0.58})`);
      sweepGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      day14Ctx.fillStyle = sweepGrad;
      day14Ctx.fillRect(-45, -R * 1.3, 90, R * 2.6);
      day14Ctx.restore();
    }

    day14Ctx.save();
    day14Ctx.translate(cx + R * (0.48 - glassOrbit * 0.22), cy + R * 0.45);
    day14Ctx.rotate(-0.65 + glassOrbit * 0.35);
    day14Ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    day14Ctx.beginPath();
    day14Ctx.ellipse(0, 0, R * 0.16, R * 0.042, 0, 0, Math.PI * 2);
    day14Ctx.fill();
    day14Ctx.restore();

    day14Ctx.restore();

    day14Ctx.strokeStyle = 'rgba(255, 255, 255, 0.48)';
    day14Ctx.lineWidth = 2;
    day14Ctx.beginPath();
    day14Ctx.arc(cx, cy, R, 0, Math.PI * 2);
    day14Ctx.stroke();

    const baseTopY = cy + R * 0.87;
    const baseBotY = baseTopY + R * 0.54;
    const topHalfW = R * 0.64;
    const botHalfW = R * 0.82;

    day14Ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
    day14Ctx.beginPath();
    day14Ctx.ellipse(cx, baseBotY + 6, botHalfW * 1.03, 14, 0, 0, Math.PI * 2);
    day14Ctx.fill();

    const woodGrad = day14Ctx.createLinearGradient(cx - botHalfW, baseTopY, cx + botHalfW, baseBotY);
    woodGrad.addColorStop(0, '#3b1e0e');
    woodGrad.addColorStop(0.28, '#6e3b1e');
    woodGrad.addColorStop(0.55, '#854925');
    woodGrad.addColorStop(0.82, '#542c15');
    woodGrad.addColorStop(1, '#2b1509');
    day14Ctx.fillStyle = woodGrad;
    day14Ctx.beginPath();
    day14Ctx.moveTo(cx - topHalfW, baseTopY);
    day14Ctx.quadraticCurveTo(cx, baseTopY + 18, cx + topHalfW, baseTopY);
    day14Ctx.lineTo(cx + botHalfW, baseBotY - 12);
    day14Ctx.quadraticCurveTo(cx, baseBotY + 24, cx - botHalfW, baseBotY - 12);
    day14Ctx.closePath();
    day14Ctx.fill();

    day14Ctx.strokeStyle = 'rgba(245, 208, 118, 0.68)';
    day14Ctx.lineWidth = 2.2;
    day14Ctx.beginPath();
    day14Ctx.moveTo(cx - botHalfW * 0.96, baseBotY - 18);
    day14Ctx.quadraticCurveTo(cx, baseBotY + 14, cx + botHalfW * 0.96, baseBotY - 18);
    day14Ctx.stroke();

    const pw = R * 0.96;
    const ph = R * 0.31;
    const px = cx - pw / 2;
    const py = baseTopY + (baseBotY - baseTopY) * 0.24;

    const brassGrad = day14Ctx.createLinearGradient(px, py, px + pw, py + ph);
    brassGrad.addColorStop(0, '#b47b2b');
    brassGrad.addColorStop(0.3, '#f7dc88');
    brassGrad.addColorStop(0.55, '#e5b84b');
    brassGrad.addColorStop(0.85, '#fce59c');
    brassGrad.addColorStop(1, '#9a631c');

    day14Ctx.save();
    day14Ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    day14Ctx.shadowBlur = 8;
    day14Ctx.shadowOffsetY = 3;
    day14Ctx.fillStyle = brassGrad;
    drawRoundedRectPath(day14Ctx, px, py, pw, ph, 10);
    day14Ctx.fill();
    day14Ctx.restore();

    day14Ctx.strokeStyle = '#5c3a0e';
    day14Ctx.lineWidth = 1.4;
    drawRoundedRectPath(day14Ctx, px + 2, py + 2, pw - 4, ph - 4, 8);
    day14Ctx.stroke();

    day14Ctx.fillStyle = '#5c3a0e';
    day14Ctx.beginPath();
    day14Ctx.arc(px + 10, py + ph / 2, 2.3, 0, Math.PI * 2);
    day14Ctx.arc(px + pw - 10, py + ph / 2, 2.3, 0, Math.PI * 2);
    day14Ctx.fill();

    day14Ctx.fillStyle = '#2b1705';
    day14Ctx.textAlign = 'center';
    day14Ctx.font = `700 ${Math.round(R * 0.115)}px "Cinzel", Georgia, serif`;
    day14Ctx.fillText('14', cx, py + ph * 0.46);
    day14Ctx.font = `700 ${Math.round(R * 0.072)}px "Playfair Display", Georgia, serif`;
    day14Ctx.fillText('Nuestra 1ra Navidad', cx, py + ph * 0.81);

    day14GlobeRafId = requestAnimationFrame(renderDay14SnowGlobe);
  }

  function burstDay14HeartsAndSnow(dir = 1) {
    day14SphereVelocity += dir * 0.14;
    day14GlassShimmer = 1;
    day14SnowParticles.forEach((p) => {
      p.vyBoost = -(0.015 + Math.random() * 0.026);
    });
  }

  function showDay14DomeToast(text) {
    if (!day14DomeCloudToast) return;
    day14DomeCloudToast.innerHTML = `<span class="day14-toast-heart">❤️</span>“${text}”`;
    day14DomeCloudToast.classList.add('visible');
    clearTimeout(day14ToastTimeout);
    day14ToastTimeout = setTimeout(() => {
      if (day14DomeCloudToast) day14DomeCloudToast.classList.remove('visible');
    }, 3800);
  }

  function addDay14CloudPill(text) {
    if (!day14CloudsSection || !day14CloudsList) return;
    day14CloudsSection.classList.remove('hidden');
    const cloud = document.createElement('div');
    cloud.className = 'day14-love-cloud-pill';
    cloud.innerHTML = `<span class="day14-cloud-inner"><span class="day14-cloud-heart">❤️</span>“${text}”</span>`;
    day14CloudsList.appendChild(cloud);
  }

  function launchDay14PenguinHeartsMagic(onComplete) {
    if (!day14MagicOverlay || !day14CelebrationCanvas) {
      if (onComplete) onComplete();
      return;
    }
    const cCtx = day14CelebrationCanvas.getContext('2d');
    day14MagicOverlay.classList.add('active');
    day14CelebrationCanvas.width = window.innerWidth;
    day14CelebrationCanvas.height = window.innerHeight;

    const icons = ['❤️', '🐧', '💖', '❄️', '🐧', '💕', '✨'];
    const floaters = Array.from({ length: 48 }, () => ({
      x: Math.random() * day14CelebrationCanvas.width,
      y: day14CelebrationCanvas.height + 30 + Math.random() * 240,
      vy: -(3.2 + Math.random() * 4.2),
      vx: (Math.random() - 0.5) * 2.2,
      size: 22 + Math.random() * 18,
      icon: icons[Math.floor(Math.random() * icons.length)],
      rot: (Math.random() - 0.5) * 0.5,
      vRot: (Math.random() - 0.5) * 0.04,
    }));

    const start = performance.now();
    const duration = 2200;

    function step(now) {
      if (!day14IsActive) {
        day14MagicOverlay.classList.remove('active');
        return;
      }
      const elapsed = now - start;
      cCtx.clearRect(0, 0, day14CelebrationCanvas.width, day14CelebrationCanvas.height);

      floaters.forEach((f) => {
        f.x += f.vx;
        f.y += f.vy;
        f.rot += f.vRot;
        cCtx.save();
        cCtx.translate(f.x, f.y);
        cCtx.rotate(f.rot);
        cCtx.font = `${f.size}px sans-serif`;
        cCtx.textAlign = 'center';
        cCtx.fillText(f.icon, 0, 0);
        cCtx.restore();
      });

      if (elapsed < duration) {
        day14CelebrationRafId = requestAnimationFrame(step);
      } else {
        day14CelebrationRafId = null;
        day14MagicOverlay.classList.remove('active');
        if (onComplete) onComplete();
      }
    }

    if (day14CelebrationRafId) cancelAnimationFrame(day14CelebrationRafId);
    day14CelebrationRafId = requestAnimationFrame(step);
  }

  function onDay14GlobeMilestoneSpin(dir = 1) {
    burstDay14HeartsAndSnow(dir);

    if (day14UnlockedCount < DAY14_PHRASES.length) {
      const phrase = DAY14_PHRASES[day14UnlockedCount];
      day14UnlockedCount++;
      saveDay14UnlockedCount(day14UnlockedCount);

      if (day14CounterText) day14CounterText.textContent = `${day14UnlockedCount}/5`;
      if (day14StarDots[day14UnlockedCount - 1]) {
        day14StarDots[day14UnlockedCount - 1].classList.add('active');
      }
      day14WarmthGlow = 0.22 + (day14UnlockedCount / 5) * 0.72;

      showDay14DomeToast(phrase);
      addDay14CloudPill(phrase);

      const isLast = day14UnlockedCount === DAY14_PHRASES.length;
      playDay14Chime(isLast);

      if (isLast) {
        if (day14GlobeWrapper) day14GlobeWrapper.classList.add('lit');
        if (day14BtnSpin) day14BtnSpin.textContent = '¡Esfera iluminada! ✨';
        clearTimeout(day14RevealTimer);
        day14RevealTimer = setTimeout(() => {
          if (!day14IsActive) return;
          launchDay14PenguinHeartsMagic(() => {
            if (!day14IsActive || !day14FinalLetter) return;
            day14FinalLetter.classList.remove('hidden');
            day14FinalLetter.classList.add('final-letter-anim');
            day14FinalLetter.scrollIntoView({ behavior: 'smooth', block: 'center' });
          });
        }, 1150);
      }
    } else {
      const randomPhrase = DAY14_PHRASES[Math.floor(Math.random() * DAY14_PHRASES.length)];
      showDay14DomeToast(randomPhrase);
      playDay14Chime(false);
    }
  }

  function drawDay14DefaultPolaroidArt() {
    if (!day14PolaroidCanvas) return;
    const w = 440;
    const h = 480;
    day14PolaroidCanvas.width = w;
    day14PolaroidCanvas.height = h;
    const c = day14PolaroidCanvas.getContext('2d');

    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#1e1b4b');
    bg.addColorStop(0.5, '#4c1d95');
    bg.addColorStop(1, '#831843');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    for (let i = 0; i < 40; i++) {
      c.fillStyle = i % 2 === 0 ? 'rgba(253, 230, 138, 0.7)' : 'rgba(255, 255, 255, 0.5)';
      c.beginPath();
      c.arc(Math.random() * w, Math.random() * h, Math.random() * 2 + 0.8, 0, Math.PI * 2);
      c.fill();
    }

    c.save();
    c.translate(w / 2, h * 0.44);
    c.fillStyle = 'rgba(251, 113, 133, 0.25)';
    c.beginPath();
    c.arc(0, 0, 95, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#fb7185';
    c.beginPath();
    c.moveTo(0, 28);
    c.bezierCurveTo(-48, -10, -48, -52, 0, -24);
    c.bezierCurveTo(48, -52, 48, -10, 0, 28);
    c.fill();
    c.restore();

    c.fillStyle = '#fef3c7';
    c.textAlign = 'center';
    c.font = 'italic 24px "Playfair Display", Georgia, serif';
    c.fillText('Tú y Yo ❤️', w / 2, h * 0.72);
    c.font = '600 16px "Plus Jakarta Sans", sans-serif';
    c.fillStyle = '#fbcfe8';
    c.fillText('Nuestra 1ra Navidad Juntos ✨', w / 2, h * 0.8);
  }

  function syncDay14CouplePhoto() {
    if (!day14CouplePhoto) return;
    day14CoupleSrcIndex = 0;
    try {
      const savedCouple = localStorage.getItem(STORAGE_DAY14_PHOTO_KEY);
      if (savedCouple) {
        day14HasCustomPhoto = true;
        day14CouplePhoto.src = savedCouple;
        day14CouplePhoto.classList.remove('hidden');
        if (day14ResetPhotoBtn) day14ResetPhotoBtn.classList.remove('hidden');
        return;
      }
    } catch { }
    day14HasCustomPhoto = false;
    day14CouplePhoto.classList.add('hidden');
    if (day14ResetPhotoBtn) day14ResetPhotoBtn.classList.add('hidden');
  }

  function syncDay14GlobeUI() {
    day14UnlockedCount = loadDay14UnlockedCount();
    day14WarmthGlow = 0.22 + (day14UnlockedCount / 5) * 0.72;
    if (day14CounterText) day14CounterText.textContent = `${day14UnlockedCount}/5`;
    day14StarDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx < day14UnlockedCount);
    });
    if (day14GlobeWrapper) {
      day14GlobeWrapper.classList.toggle('lit', day14UnlockedCount >= DAY14_PHRASES.length);
    }
    if (day14BtnSpin) {
      day14BtnSpin.textContent =
        day14UnlockedCount >= DAY14_PHRASES.length ? '¡Esfera iluminada! ✨' : 'Girar esfera ✨';
    }
    if (day14CloudsList && day14CloudsSection) {
      day14CloudsList.innerHTML = '';
      if (day14UnlockedCount > 0) {
        day14CloudsSection.classList.remove('hidden');
        DAY14_PHRASES.slice(0, day14UnlockedCount).forEach((phrase) => {
          addDay14CloudPill(phrase);
        });
      } else {
        day14CloudsSection.classList.add('hidden');
      }
    }
    if (day14FinalLetter) {
      day14FinalLetter.classList.remove('final-letter-anim');
      day14FinalLetter.classList.toggle('hidden', day14UnlockedCount < DAY14_PHRASES.length);
    }
    if (day14DownloadFeedback) {
      day14DownloadFeedback.classList.add('hidden');
      day14DownloadFeedback.textContent = '';
    }
    if (day14PngPreviewWrap) {
      day14PngPreviewWrap.classList.add('hidden');
    }
  }

  function stopDay14Loops() {
    day14IsActive = false;
    if (day14GlobeRafId) {
      cancelAnimationFrame(day14GlobeRafId);
      day14GlobeRafId = null;
    }
    if (day14BgStarsRafId) {
      cancelAnimationFrame(day14BgStarsRafId);
      day14BgStarsRafId = null;
    }
    if (day14CelebrationRafId) {
      cancelAnimationFrame(day14CelebrationRafId);
      day14CelebrationRafId = null;
    }
    if (day14ToastTimeout) {
      clearTimeout(day14ToastTimeout);
      day14ToastTimeout = null;
    }
    if (day14RevealTimer) {
      clearTimeout(day14RevealTimer);
      day14RevealTimer = null;
    }
    if (day14MagicOverlay) day14MagicOverlay.classList.remove('active');
    if (day14DomeCloudToast) day14DomeCloudToast.classList.remove('visible');
  }

  function resetDay14Globe() {
    stopDay14Loops();
    day14SphereAngle = 0;
    day14SphereVelocity = 0;
    day14GlassShimmer = 0;
    day14AccumulatedSpin = 0;
    saveDay14UnlockedCount(0);
    syncDay14GlobeUI();
    day14IsActive = true;
    requestAnimationFrame(() => {
      initDay14BgStars();
      resizeDay143DCanvas();
      day14BgStarsRafId = requestAnimationFrame(animateDay14BgStars);
      day14GlobeRafId = requestAnimationFrame(renderDay14SnowGlobe);
    });
    const stageEl = day14GlobeView ? day14GlobeView.querySelector('.day14-stage') : null;
    if (stageEl) stageEl.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function isDay14IOS() {
    if (typeof navigator === 'undefined') return false;
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function preloadDay14PostalBuffer() {
    if (!day14PhpDownloadAvailable) {
      fetch('api/download-postal.php?check=1', { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data && data.ok) {
            day14PhpDownloadAvailable = true;
          }
        })
        .catch(() => { });
    }
    if (day14PostalBuffer) return Promise.resolve(day14PostalBuffer);
    if (day14PostalPreloadPromise) return day14PostalPreloadPromise;
    day14PostalPreloadPromise = fetch('img/puerta14-postal.jpg', { cache: 'no-store' })
      .then((resp) => {
        if (!resp.ok) throw new Error('HTTP error');
        return resp.arrayBuffer();
      })
      .then((buf) => {
        day14PostalBuffer = buf;
        return buf;
      })
      .catch(() => null)
      .finally(() => {
        day14PostalPreloadPromise = null;
      });
    return day14PostalPreloadPromise;
  }

  function openDay14GlobeView() {
    stopDay14Loops();
    day14IsActive = true;
    preloadDay14PostalBuffer();
    drawDay14DefaultPolaroidArt();
    syncDay14CouplePhoto();
    syncDay14GlobeUI();

    const stageEl = day14GlobeView ? day14GlobeView.querySelector('.day14-stage') : null;
    if (stageEl) stageEl.scrollTop = 0;

    requestAnimationFrame(() => {
      if (!day14IsActive) return;
      initDay14BgStars();
      resizeDay143DCanvas();
      day14BgStarsRafId = requestAnimationFrame(animateDay14BgStars);
      day14GlobeRafId = requestAnimationFrame(renderDay14SnowGlobe);
    });

    try {
      playSongForDay(14);
    } catch { }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  if (day14CouplePhoto) {
    day14CouplePhoto.addEventListener('load', () => {
      if (day14HasCustomPhoto && day14CouplePhoto.naturalWidth > 0) {
        day14CouplePhoto.classList.remove('hidden');
      }
    });
    day14CouplePhoto.addEventListener('error', () => {
      day14CoupleSrcIndex++;
      if (day14HasCustomPhoto && day14CoupleSrcIndex < day14CoupleSources.length) {
        day14CouplePhoto.src = day14CoupleSources[day14CoupleSrcIndex];
      } else {
        day14CouplePhoto.classList.add('hidden');
      }
    });
  }

  if (day14CoupleFileInput && day14CouplePhoto) {
    day14CoupleFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        day14HasCustomPhoto = true;
        day14CouplePhoto.src = ev.target.result;
        day14CouplePhoto.classList.remove('hidden');
        if (day14ResetPhotoBtn) day14ResetPhotoBtn.classList.remove('hidden');
        try {
          localStorage.setItem(STORAGE_DAY14_PHOTO_KEY, ev.target.result);
        } catch { }
      };
      reader.readAsDataURL(file);
    });
  }

  if (day14ResetPhotoBtn) {
    day14ResetPhotoBtn.addEventListener('click', () => {
      day14HasCustomPhoto = false;
      if (day14CouplePhoto) day14CouplePhoto.classList.add('hidden');
      day14ResetPhotoBtn.classList.add('hidden');
      if (day14CoupleFileInput) day14CoupleFileInput.value = '';
      try {
        localStorage.removeItem(STORAGE_DAY14_PHOTO_KEY);
      } catch { }
    });
  }

  if (day14BtnSound) {
    day14BtnSound.addEventListener('click', () => {
      day14SoundEnabled = !day14SoundEnabled;
      day14BtnSound.textContent = day14SoundEnabled ? '🔔' : '🔕';
    });
  }

  if (day14BtnSpin) {
    day14BtnSpin.addEventListener('click', () => {
      onDay14GlobeMilestoneSpin(1);
    });
  }

  if (day14GlobeWrapper) {
    day14GlobeWrapper.addEventListener('pointerdown', (e) => {
      day14IsDragging = true;
      day14DragMoved = false;
      day14LastPointerX = e.clientX;
      try {
        day14GlobeWrapper.setPointerCapture(e.pointerId);
      } catch { }
    });

    day14GlobeWrapper.addEventListener('pointermove', (e) => {
      if (!day14IsDragging) return;
      const dx = e.clientX - day14LastPointerX;
      day14LastPointerX = e.clientX;
      if (Math.abs(dx) > 0.5) {
        day14DragMoved = true;
        const dir = dx >= 0 ? 1 : -1;
        day14SphereAngle += dx * 0.014;
        day14SphereVelocity = dx * 0.0045;
        day14AccumulatedSpin += Math.abs(dx) * 0.014;

        if (day14AccumulatedSpin >= 1.05) {
          day14AccumulatedSpin = 0;
          onDay14GlobeMilestoneSpin(dir);
        }
      }
    });

    day14GlobeWrapper.addEventListener('pointerup', (e) => {
      if (!day14IsDragging) return;
      day14IsDragging = false;
      try {
        day14GlobeWrapper.releasePointerCapture(e.pointerId);
      } catch { }
      if (!day14DragMoved) {
        onDay14GlobeMilestoneSpin(1);
      }
    });

    day14GlobeWrapper.addEventListener('pointercancel', () => {
      day14IsDragging = false;
    });
  }

  function renderDay14CardCanvas(includePostalArt = true) {
    const W = 1146;
    const H = 1536;
    const cardCanvas = document.createElement('canvas');
    cardCanvas.width = W;
    cardCanvas.height = H;
    const c = cardCanvas.getContext('2d');
    if (!c) return null;

    if (
      includePostalArt &&
      day14PostalArt &&
      day14PostalArt.complete &&
      day14PostalArt.naturalWidth > 0
    ) {
      c.drawImage(day14PostalArt, 0, 0, W, H);

      if (
        day14HasCustomPhoto &&
        day14CouplePhoto &&
        day14CouplePhoto.complete &&
        day14CouplePhoto.naturalWidth > 0
      ) {
        const boxW = W * 0.468;
        const boxH = H * 0.285;
        const cx = W * 0.495;
        const cy = H * 0.328;
        c.save();
        c.translate(cx, cy);
        c.rotate((-6.2 * Math.PI) / 180);
        c.beginPath();
        c.rect(-boxW / 2, -boxH / 2, boxW, boxH);
        c.clip();
        const scale = Math.max(boxW / day14CouplePhoto.naturalWidth, boxH / day14CouplePhoto.naturalHeight);
        const drawW = day14CouplePhoto.naturalWidth * scale;
        const drawH = day14CouplePhoto.naturalHeight * scale;
        c.drawImage(day14CouplePhoto, -drawW / 2, -boxH / 2 + (boxH - drawH) * 0.22, drawW, drawH);
        c.restore();
      }
      return cardCanvas;
    }

    const grad = c.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#131736');
    grad.addColorStop(0.5, '#25173d');
    grad.addColorStop(1, '#33152a');
    c.fillStyle = grad;
    c.fillRect(0, 0, W, H);

    for (let i = 0; i < 65; i++) {
      c.fillStyle = i % 2 === 0 ? 'rgba(245, 208, 118, 0.45)' : 'rgba(255, 255, 255, 0.35)';
      c.beginPath();
      c.arc(Math.random() * W, Math.random() * H, Math.random() * 2.5 + 1, 0, Math.PI * 2);
      c.fill();
    }

    c.strokeStyle = '#f5d076';
    c.lineWidth = 5;
    c.strokeRect(46, 46, W - 92, H - 92);

    c.fillStyle = '#f5d076';
    c.font = 'bold 30px "Plus Jakarta Sans", sans-serif';
    c.textAlign = 'center';
    c.fillText('✦ PUERTA 14 • NUESTRA 1RA NAVIDAD ✦', W / 2, 120, W - 140);

    c.save();
    c.translate(W / 2, 510);
    c.rotate(-0.045);
    c.fillStyle = '#fffdf9';
    c.shadowColor = 'rgba(0,0,0,0.45)';
    c.shadowBlur = 32;
    c.fillRect(-275, -310, 550, 645);
    c.shadowBlur = 0;

    const targetW = 500;
    const targetH = 520;
    c.save();
    c.beginPath();
    c.rect(-targetW / 2, -285, targetW, targetH);
    c.clip();
    if (day14PolaroidCanvas) {
      c.drawImage(day14PolaroidCanvas, -targetW / 2, -285, targetW, targetH);
    }
    c.restore();

    c.fillStyle = '#2c1e2e';
    c.font = 'italic 27px "Playfair Display", Georgia, serif';
    c.fillText('14 de diciembre • Contigo todo es magia ✨', 0, 295, 500);
    c.restore();

    c.fillStyle = '#fff9f2';
    c.font = '28px "Playfair Display", Georgia, serif';
    const lines = [
      '“Tú eres mi Amortentia en mis días malos,',
      'con solo el sonido de tu voz todo mejora.',
      'Alohomora le hiciste a mi corazoncito cuando me enamoré de ti,',
      'si tuviera un Giratiempo, lo usaría para siempre estar a tu lado,',
      'y sé que mi Expecto Patronum eres tú, mi amor ❤️”',
      '',
      'Feliz 14 de diciembre en nuestra primera Navidad juntos.',
    ];
    lines.forEach((line, idx) => {
      c.fillText(line, W / 2, 980 + idx * 56, W - 160);
    });

    return cardCanvas;
  }

  async function exportDay14CanvasToPng(cardCanvas) {
    if (typeof cardCanvas.toBlob === 'function') {
      const blob = await new Promise((resolve) => {
        let settled = false;
        const finish = (b) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve(b || null);
        };
        const timer = setTimeout(() => finish(null), 1800);
        try {
          cardCanvas.toBlob((b) => finish(b), 'image/png');
        } catch {
          finish(null);
        }
      });
      if (blob) {
        return {
          blob,
          url: URL.createObjectURL(blob),
          isObjectUrl: true,
        };
      }
    }
    const dataUrl = cardCanvas.toDataURL('image/png');
    return {
      blob: null,
      url: dataUrl,
      isObjectUrl: false,
    };
  }

  function triggerDay14DirectSave(previewUrl, downloadUrl, previewBlob, filename, isBlobUrls, options = {}) {
    const skipAutoAnchorClick = Boolean(options.skipAutoAnchorClick);
    const useAttachmentEndpoint = Boolean(options.useAttachmentEndpoint);
    if (day14LastExportObjectUrl && day14LastExportObjectUrl !== previewUrl) {
      try {
        URL.revokeObjectURL(day14LastExportObjectUrl);
      } catch { }
      day14LastExportObjectUrl = '';
    }
    if (day14LastDownloadObjectUrl && day14LastDownloadObjectUrl !== downloadUrl) {
      try {
        URL.revokeObjectURL(day14LastDownloadObjectUrl);
      } catch { }
      day14LastDownloadObjectUrl = '';
    }
    if (isBlobUrls) {
      day14LastExportObjectUrl = previewUrl;
      if (downloadUrl && downloadUrl.startsWith('blob:')) {
        day14LastDownloadObjectUrl = downloadUrl;
      }
    }
    day14LastExportBlob = previewBlob;
    day14LastExportFilename = filename;

    if (day14PngPreviewImg) {
      day14PngPreviewImg.src = previewUrl;
    }
    if (day14PngDirectLink) {
      day14PngDirectLink.href = useAttachmentEndpoint ? 'api/download-postal.php' : downloadUrl;
      day14PngDirectLink.download = filename;
    }
    if (day14PngShareBtn) {
      let canShareFile = false;
      if (day14LastExportBlob && typeof navigator !== 'undefined' && typeof navigator.canShare === 'function') {
        try {
          const file = new File([day14LastExportBlob], filename, {
            type: day14LastExportBlob.type || 'image/jpeg',
          });
          canShareFile = navigator.canShare({ files: [file] });
        } catch {
          canShareFile = false;
        }
      }
      day14PngShareBtn.classList.toggle('hidden', !canShareFile);
    }
    if (day14PngPreviewWrap) {
      day14PngPreviewWrap.classList.remove('hidden');
    }

    if (!skipAutoAnchorClick) {
      const link = document.createElement('a');
      if (useAttachmentEndpoint) {
        link.href = 'api/download-postal.php';
      } else {
        link.download = filename;
        link.href = downloadUrl;
      }
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        try {
          link.remove();
        } catch { }
      }, 1000);
    }

    playDay14Chime(true);
    if (day14DownloadFeedback) {
      day14DownloadFeedback.textContent = skipAutoAnchorClick
        ? '¡Postal lista! Elige "Guardar imagen" en el menú o mantén presionada la postal abajo 💌✨'
        : '¡Postal descargada! Si estás en celular también puedes guardarla en Fotos abajo 💌✨';
      day14DownloadFeedback.classList.remove('hidden');
    }
  }

  if (day14BtnDownload) {
    day14BtnDownload.addEventListener('click', async () => {
      const onIOS = isDay14IOS();

      // En iPhone/iPad:
      // 1) Si PHP está disponible y usamos la postal original, abrir api/download-postal.php (Content-Disposition: attachment)
      //    muestra el diálogo nativo de descarga de iOS sin navegar a un visor de imagen.
      // 2) Si no hay PHP (sitio estático), usar Web Share API con File (Guardar en Fotos) en lugar de <a href="blob:">
      //    porque iOS Safari abre los blob: en una vista de imagen sin descargar.
      if (!day14HasCustomPhoto && onIOS) {
        if (day14PhpDownloadAvailable) {
          const previewUrl = day14PostalBuffer
            ? URL.createObjectURL(new Blob([day14PostalBuffer], { type: 'image/jpeg' }))
            : 'img/puerta14-postal.jpg';
          const previewBlob = day14PostalBuffer
            ? new Blob([day14PostalBuffer], { type: 'image/jpeg' })
            : null;
          triggerDay14DirectSave(
            previewUrl,
            'api/download-postal.php',
            previewBlob,
            'Puerta14_Nuestra_1ra_Navidad.jpg',
            Boolean(day14PostalBuffer),
            { useAttachmentEndpoint: true }
          );
          return;
        }
        if (day14PostalBuffer) {
          const previewBlob = new Blob([day14PostalBuffer], { type: 'image/jpeg' });
          const previewUrl = URL.createObjectURL(previewBlob);
          let sharedOnIOS = false;
          if (typeof navigator !== 'undefined' && typeof navigator.canShare === 'function' && typeof navigator.share === 'function') {
            try {
              const file = new File([previewBlob], 'Puerta14_Nuestra_1ra_Navidad.jpg', { type: 'image/jpeg' });
              if (navigator.canShare({ files: [file] })) {
                navigator.share({
                  title: 'Puerta 14 • Nuestra 1ra Navidad',
                  files: [file],
                }).catch(() => { });
                sharedOnIOS = true;
              }
            } catch { }
          }
          triggerDay14DirectSave(
            previewUrl,
            previewUrl,
            previewBlob,
            'Puerta14_Nuestra_1ra_Navidad.jpg',
            true,
            { skipAutoAnchorClick: sharedOnIOS || onIOS }
          );
          return;
        }
      }

      // Ruta 100% síncrona en escritorio/Android cuando puerta14-postal.jpg ya está en memoria
      if (!day14HasCustomPhoto && !onIOS && day14PostalBuffer) {
        const previewBlob = new Blob([day14PostalBuffer], { type: 'image/jpeg' });
        const downloadBlob = new Blob([day14PostalBuffer], { type: 'application/octet-stream' });
        const previewUrl = URL.createObjectURL(previewBlob);
        const downloadUrl = URL.createObjectURL(downloadBlob);
        triggerDay14DirectSave(
          previewUrl,
          downloadUrl,
          previewBlob,
          'Puerta14_Nuestra_1ra_Navidad.jpg',
          true
        );
        return;
      }

      day14BtnDownload.disabled = true;
      const originalLabel = day14BtnDownload.textContent;
      day14BtnDownload.textContent = 'Preparando descarga... ✨';

      try {
        if (!day14HasCustomPhoto) {
          const buf = await preloadDay14PostalBuffer();
          if (day14PhpDownloadAvailable && onIOS) {
            const previewUrl = buf
              ? URL.createObjectURL(new Blob([buf], { type: 'image/jpeg' }))
              : 'img/puerta14-postal.jpg';
            const previewBlob = buf ? new Blob([buf], { type: 'image/jpeg' }) : null;
            triggerDay14DirectSave(
              previewUrl,
              'api/download-postal.php',
              previewBlob,
              'Puerta14_Nuestra_1ra_Navidad.jpg',
              Boolean(buf),
              { useAttachmentEndpoint: true }
            );
            return;
          }
          if (buf) {
            const previewBlob = new Blob([buf], { type: 'image/jpeg' });
            const downloadBlob = new Blob([buf], { type: 'application/octet-stream' });
            const previewUrl = URL.createObjectURL(previewBlob);
            const downloadUrl = URL.createObjectURL(downloadBlob);
            triggerDay14DirectSave(
              previewUrl,
              downloadUrl,
              previewBlob,
              'Puerta14_Nuestra_1ra_Navidad.jpg',
              true,
              { skipAutoAnchorClick: onIOS }
            );
          } else {
            triggerDay14DirectSave(
              'img/puerta14-postal.jpg',
              'img/puerta14-postal.jpg',
              null,
              'Puerta14_Nuestra_1ra_Navidad.jpg',
              false,
              { skipAutoAnchorClick: onIOS }
            );
          }
          return;
        }

        if (day14PostalArt && !day14PostalArt.complete) {
          await new Promise((resolve) => {
            const done = () => resolve();
            day14PostalArt.addEventListener('load', done, { once: true });
            day14PostalArt.addEventListener('error', done, { once: true });
            setTimeout(done, 1500);
          });
        }
        if (day14CouplePhoto && !day14CouplePhoto.complete) {
          await new Promise((resolve) => {
            const done = () => resolve();
            day14CouplePhoto.addEventListener('load', done, { once: true });
            day14CouplePhoto.addEventListener('error', done, { once: true });
            setTimeout(done, 1500);
          });
        }

        const cardCanvas = renderDay14CardCanvas(true);
        if (!cardCanvas) {
          throw new Error('No se pudo crear el lienzo de la postal.');
        }

        try {
          const exported = await exportDay14CanvasToPng(cardCanvas);
          let downloadUrl = exported.url;
          if (exported.blob && !onIOS) {
            const dlBlob = new Blob([exported.blob], { type: 'application/octet-stream' });
            downloadUrl = URL.createObjectURL(dlBlob);
          }
          triggerDay14DirectSave(
            exported.url,
            downloadUrl,
            exported.blob,
            'Puerta14_Nuestra_1ra_Navidad.png',
            exported.isObjectUrl,
            { skipAutoAnchorClick: onIOS }
          );
        } catch {
          triggerDay14DirectSave(
            'img/puerta14-postal.jpg',
            'img/puerta14-postal.jpg',
            null,
            'Puerta14_Nuestra_1ra_Navidad.jpg',
            false,
            { skipAutoAnchorClick: onIOS }
          );
        }
      } catch (err) {
        if (day14DownloadFeedback) {
          day14DownloadFeedback.textContent = `No se pudo descargar automáticamente (${err?.message || 'error del navegador'}). Intenta de nuevo 💛`;
          day14DownloadFeedback.classList.remove('hidden');
        }
      } finally {
        day14BtnDownload.disabled = false;
        day14BtnDownload.textContent = originalLabel || 'Descargar mi carta 💌';
      }
    });
  }

  if (day14PngShareBtn) {
    day14PngShareBtn.addEventListener('click', async () => {
      if (!day14LastExportBlob || typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
        return;
      }
      try {
        const file = new File([day14LastExportBlob], day14LastExportFilename || 'Puerta14_Nuestra_1ra_Navidad.jpg', {
          type: day14LastExportBlob.type || 'image/jpeg',
        });
        await navigator.share({
          title: 'Puerta 14 • Nuestra 1ra Navidad',
          text: 'Nuestra carta de la Puerta 14 🐧❤️✨',
          files: [file],
        });
      } catch { }
    });
  }

  if (day14WaBtn) {
    day14WaBtn.addEventListener('click', () => {
      playDay14Chime(true);
      const msg = [
        'Hola mi amor Pinguibaby \u2764\uFE0F ¡Acabo de girar la esfera mágica de la Puerta 14 ("Nuestra 1ra Navidad") y desbloqueé los 5 mensajitos + nuestra carta Polaroid! \u2764\uFE0F',
        '',
        'Tú también eres mi Amortentia, mi Giratiempo favorito y mi Expecto Patronum en nuestra primera Navidad juntos \u2764\uFE0F\uD83C\uDF84',
        '',
        '¡Te pinguiamo muchísimo, ya falta menos para vernos! \uD83D\uDC27\u2764\uFE0F\u2744\uFE0F'
      ].join('\n');

      const phoneClean = String(WHATSAPP_PHONE || '').replace(/\D/g, '');
      const url = phoneClean
        ? `https://api.whatsapp.com/send?phone=${phoneClean}&text=${encodeURIComponent(msg)}`
        : `https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`;

      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  if (day14FsBackBtn) {
    day14FsBackBtn.addEventListener('click', () => {
      playSparkleTap();
      closeModal();
    });
  }

  if (day14ResetBtn) {
    day14ResetBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay14Globe();
    });
  }

  window.addEventListener('resize', () => {
    if (!day14IsActive) return;
    initDay14BgStars();
    resizeDay143DCanvas();
  });

  /* =========================================================
     PUERTA 15 · PISTA DE PATINAJE BAJO LA AURORA BOREAL
     ========================================================= */
  const STORAGE_DAY15_PROGRESS_KEY = 'adviento_puerta15_aurora_count_v1';
  const STORAGE_DAY15_WISH_KEY = 'puerta15_aurora_wish';
  const DAY15_HEART_EMOJI = String.fromCodePoint(0x2764, 0xFE0F); // ❤️
  const DAY15_SKATE_NOTES = [
    'Que la luz de Lumos ilumine nuestras fiestas y tu sonrisa siga siendo mi magia favorita.',
    'Tu sonrisa ilumina más que una aurora boreal en diciembre.',
    'Eres ese lugar seguro al que siempre quiero volver cuando hace frío; mi hogar, mi magia y mi persona favorita siempre.',
    'Mi único deseo bajo el muérdago eres tú.',
    `Este corazón en el hielo lleva tu nombre porque mi corazón te pertenece mi amor ${DAY15_HEART_EMOJI}`,
  ];

  let day15LatestWhatsappMessage = '';
  let day15UnlockedCount = 0;
  let day15IsCompleted = false;
  let day15SoundEnabled = true;
  let day15ToastTimer = null;
  let day15RevealTimer = null;
  let day15Sparkles = [];
  let day15FloatingWishOrbs = [];
  let day15SkyWishBanner = { text: '', alpha: 0 };

  let day15HeartDrawProgress = 0;
  let day15TargetHeartProgress = 0;
  let day15SkateLoopPhase = 0;
  let day15PirouetteSpin = 0;
  let day15PirouetteHop = 0;
  let day15BgStarsList = [];
  let day15BgStarsRafId = null;
  let day15RinkRafId = null;
  let day15CelebrationRafId = null;
  let day15IsActive = false;

  const day15BgCtx = day15BgStars ? day15BgStars.getContext('2d') : null;
  const day15RCtx = day15RinkCanvas ? day15RinkCanvas.getContext('2d') : null;
  const day15SnowFlakes = Array.from({ length: 48 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.3 + Math.random() * 2.1,
    vy: 0.0018 + Math.random() * 0.0034,
    drift: Math.random() * Math.PI * 2,
  }));

  function encodeDay15WhatsappTextWithEmojis(rawText) {
    const cleanWithHearts = String(rawText)
      .replace(/\uFFFD/g, DAY15_HEART_EMOJI)
      .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, DAY15_HEART_EMOJI)
      .replace(/[\uD800-\uDFFF]/g, DAY15_HEART_EMOJI);
    return encodeURIComponent(cleanWithHearts);
  }

  function buildDay15WhatsappMessage(wishText) {
    const lines = [
      `Hola mi amor Pinguibaby ${DAY15_HEART_EMOJI} ¡Acabé de patinar con nuestros pingüinitos bajo la aurora boreal en la Puerta 15 ("Pinguinavidad") y tracé el corazón dorado con P + S! ${DAY15_HEART_EMOJI}`,
      '',
      `${DAY15_HEART_EMOJI} Mi deseo enviado a nuestra aurora boreal es:\n“${wishText}” ${DAY15_HEART_EMOJI}`,
      '',
      `¡Te pinguiamo muchísimo, ya falta menos para vernos! ${DAY15_HEART_EMOJI}${DAY15_HEART_EMOJI}${DAY15_HEART_EMOJI}`,
    ];
    return lines.join('\n');
  }

  function buildDay15WhatsappUrl(wishText) {
    day15LatestWhatsappMessage = buildDay15WhatsappMessage(wishText);
    const encoded = encodeDay15WhatsappTextWithEmojis(day15LatestWhatsappMessage);
    const phoneClean = String(WHATSAPP_PHONE || '').replace(/\D/g, '');
    const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const base = isMobile ? 'https://api.whatsapp.com/send/' : 'https://web.whatsapp.com/send';
    return phoneClean
      ? `${base}?phone=${phoneClean}&text=${encoded}`
      : `${base}?text=${encoded}`;
  }

  function initDay15BgStars() {
    if (!day15BgStars) return;
    day15BgStars.width = window.innerWidth;
    day15BgStars.height = window.innerHeight;
    day15BgStarsList = Array.from({ length: 70 }, () => ({
      x: Math.random() * day15BgStars.width,
      y: Math.random() * day15BgStars.height,
      r: 0.7 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
      gold: Math.random() > 0.65,
    }));
  }

  function animateDay15BgStars() {
    if (!day15IsActive || !day15BgStars || !day15BgCtx) return;
    day15BgCtx.clearRect(0, 0, day15BgStars.width, day15BgStars.height);
    for (const s of day15BgStarsList) {
      s.phase += s.speed;
      const alpha = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
      day15BgCtx.beginPath();
      day15BgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      day15BgCtx.fillStyle = s.gold
        ? `rgba(245, 208, 118, ${alpha})`
        : `rgba(255, 255, 255, ${alpha})`;
      day15BgCtx.fill();
    }
    day15BgStarsRafId = requestAnimationFrame(animateDay15BgStars);
  }

  function playDay15SkateChime(isFinal = false) {
    if (!day15SoundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = isFinal
        ? [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98]
        : [659.25, 987.77, 1318.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.085);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.085, ctx.currentTime + idx * 0.085 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.085 + 0.7);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.085);
        osc.stop(ctx.currentTime + idx * 0.085 + 0.75);
      });
    } catch { }
  }

  function resizeDay15RinkCanvas() {
    if (!day15RinkWrapper || !day15RinkCanvas || !day15RCtx) return;
    const rect = day15RinkWrapper.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    day15RinkCanvas.width = Math.max(300, rect.width || 360) * dpr;
    day15RinkCanvas.height = Math.max(320, rect.height || 396) * dpr;
    day15RCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getDay15HeartIcePoint(t, cx, cy, rx, ry) {
    const a = t * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(a), 3);
    const hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
    return {
      x: cx + (hx / 16) * rx,
      y: cy + (hy / 16) * ry,
    };
  }

  function drawDay15AuroraBorealis(ctx, w, h, time, glowFactor) {
    ctx.save();
    const boost = 0.55 + glowFactor * 1.15;
    const waves = [
      { yBase: h * 0.13, amp: 17, freq: 0.013, speed: 0.0018, colorTop: 'rgba(52, 211, 153, 0)', colorMid: `rgba(52, 211, 153, ${Math.min(0.75, 0.28 * boost)})`, bandH: 60 },
      { yBase: h * 0.20, amp: 14, freq: 0.016, speed: -0.0014, colorTop: 'rgba(245, 208, 118, 0)', colorMid: `rgba(245, 208, 118, ${Math.min(0.68, 0.22 * boost)})`, bandH: 50 },
      { yBase: h * 0.17, amp: 19, freq: 0.011, speed: 0.0012, colorTop: 'rgba(45, 212, 191, 0)', colorMid: `rgba(110, 231, 183, ${Math.min(0.65, 0.22 * boost)})`, bandH: 54 },
      { yBase: h * 0.24, amp: 12, freq: 0.015, speed: 0.0015, colorTop: 'rgba(244, 114, 182, 0)', colorMid: `rgba(251, 113, 133, ${Math.min(0.45, 0.14 * boost)})`, bandH: 38 },
    ];

    waves.forEach((wv) => {
      ctx.beginPath();
      ctx.moveTo(0, wv.yBase);
      for (let x = 0; x <= w; x += 12) {
        const y = wv.yBase + Math.sin(x * wv.freq + time * wv.speed) * wv.amp;
        ctx.lineTo(x, y);
      }
      for (let x = w; x >= 0; x -= 12) {
        const y = wv.yBase + Math.sin(x * wv.freq + time * wv.speed) * wv.amp + wv.bandH;
        ctx.lineTo(x, y);
      }
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, wv.yBase - 14, 0, wv.yBase + wv.bandH);
      grad.addColorStop(0, wv.colorTop);
      grad.addColorStop(0.45, wv.colorMid);
      grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = grad;
      ctx.fill();
    });
    ctx.restore();
  }

  function drawDay15SnowPine(ctx, x, y, scale, withLights) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.fillStyle = '#3f2212';
    ctx.fillRect(-5, 14, 10, 14);

    const tiers = [
      { top: -44, bot: -14, w: 17 },
      { top: -28, bot: 0, w: 23 },
      { top: -12, bot: 14, w: 30 },
    ];
    tiers.forEach((tr) => {
      const pGrad = ctx.createLinearGradient(-tr.w, tr.top, tr.w, tr.bot);
      pGrad.addColorStop(0, '#166534');
      pGrad.addColorStop(1, '#0b3820');
      ctx.beginPath();
      ctx.moveTo(0, tr.top);
      ctx.lineTo(-tr.w, tr.bot);
      ctx.lineTo(tr.w, tr.bot);
      ctx.closePath();
      ctx.fillStyle = pGrad;
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(0, tr.top);
      ctx.lineTo(-tr.w * 0.48, tr.top + (tr.bot - tr.top) * 0.46);
      ctx.lineTo(tr.w * 0.48, tr.top + (tr.bot - tr.top) * 0.46);
      ctx.closePath();
      ctx.fill();
    });

    if (withLights) {
      const bulbs = [
        { bx: -7, by: -12, c: '#fde047' },
        { bx: 8, by: -2, c: '#fb7185' },
        { bx: -11, by: 9, c: '#6ee7b7' },
        { bx: 10, by: 11, c: '#fde047' },
      ];
      bulbs.forEach((b) => {
        ctx.fillStyle = b.c;
        ctx.shadowBlur = 7;
        ctx.shadowColor = b.c;
        ctx.beginPath();
        ctx.arc(b.bx, b.by, 2.3, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;
    }
    ctx.restore();
  }

  function drawDay15WarmShoreLights(ctx, w, h, time, glowFactor) {
    const posts = [
      { x: w * 0.14, y: h * 0.47 },
      { x: w * 0.34, y: h * 0.43 },
      { x: w * 0.66, y: h * 0.43 },
      { x: w * 0.86, y: h * 0.47 },
    ];

    ctx.save();
    ctx.strokeStyle = `rgba(253, 224, 71, ${0.28 + glowFactor * 0.48})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(posts[0].x, posts[0].y - 16);
    ctx.quadraticCurveTo(w * 0.24, posts[0].y - 6, posts[1].x, posts[1].y - 16);
    ctx.quadraticCurveTo(w * 0.5, posts[1].y - 4, posts[2].x, posts[2].y - 16);
    ctx.quadraticCurveTo(w * 0.76, posts[2].y - 6, posts[3].x, posts[3].y - 16);
    ctx.stroke();

    posts.forEach((p, idx) => {
      const pulse = 0.78 + 0.22 * Math.sin(time * 0.004 + idx * 1.4);
      const intensity = (0.55 + glowFactor * 0.75) * pulse;
      const radius = 20 + glowFactor * 14;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x, p.y - 18);
      ctx.stroke();

      const halo = ctx.createRadialGradient(p.x, p.y - 20, 1, p.x, p.y - 20, radius);
      halo.addColorStop(0, `rgba(254, 240, 138, ${Math.min(1, 0.85 * intensity)})`);
      halo.addColorStop(0.5, `rgba(251, 191, 36, ${Math.min(0.65, 0.32 * intensity)})`);
      halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(p.x, p.y - 20, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(p.x, p.y - 20, 3.6 + glowFactor * 1.2, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawDay15SkatingPenguins(ctx, x, y, spinAngle, hopOffset, scale) {
    ctx.save();
    ctx.translate(x, y - hopOffset);
    ctx.scale(scale, scale);

    ctx.save();
    ctx.translate(0, hopOffset + 3);
    const shadowScale = 1 - Math.min(0.3, hopOffset * 0.01);
    ctx.scale(shadowScale, shadowScale);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const spinScaleX = 0.86 + 0.14 * Math.cos(spinAngle * 2);
    const tilt = Math.sin(spinAngle) * 0.09;
    ctx.rotate(tilt);
    ctx.scale(spinScaleX, 1);

    function drawOneSkater(px, py, opts) {
      ctx.save();
      ctx.translate(px, py);

      ctx.fillStyle = '#1e293b';
      drawRoundedRectPath(ctx, -11, -3, 10, 5, 2);
      ctx.fill();
      drawRoundedRectPath(ctx, 1, -3, 10, 5, 2);
      ctx.fill();

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-13, 3.5);
      ctx.lineTo(1, 3.5);
      ctx.moveTo(-1, 3.5);
      ctx.lineTo(13, 3.5);
      ctx.stroke();

      const bodyGrad = ctx.createRadialGradient(-5, -26, 3, 0, -18, 24);
      bodyGrad.addColorStop(0, '#334155');
      bodyGrad.addColorStop(0.65, '#1e293b');
      bodyGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.ellipse(0, -19, 17, 21, 0, 0, Math.PI * 2);
      ctx.fill();

      const bellyGrad = ctx.createRadialGradient(0, -19, 2, 0, -16, 16);
      bellyGrad.addColorStop(0, '#ffffff');
      bellyGrad.addColorStop(0.85, '#f8fafc');
      bellyGrad.addColorStop(1, '#cbd5e1');
      ctx.fillStyle = bellyGrad;
      ctx.beginPath();
      ctx.ellipse(0, -17, 12, 15.5, 0, 0, Math.PI * 2);
      ctx.fill();

      const headGrad = ctx.createRadialGradient(-4, -46, 2, 0, -41, 15);
      headGrad.addColorStop(0, '#3b4b63');
      headGrad.addColorStop(0.65, '#1e293b');
      headGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.arc(0, -41, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(-4.4, -40.5, 6.5, 7.8, -0.1, 0, Math.PI * 2);
      ctx.ellipse(4.4, -40.5, 6.5, 7.8, 0.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(-5.2, -41.5, 2.8, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(5.2, -41.5, 2.8, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();

      if (opts.isGirl) {
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-7.8, -42.2);
        ctx.lineTo(-9.8, -44);
        ctx.moveTo(7.8, -42.2);
        ctx.lineTo(9.8, -44);
        ctx.stroke();

        ctx.save();
        ctx.translate(7.8, -53.5);
        ctx.rotate(0.28);
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-8.5, -7, -10, -1);
        ctx.quadraticCurveTo(-8.5, 5, 0, 0);
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(8.5, -7, 10, -1);
        ctx.quadraticCurveTo(8.5, 5, 0, 0);
        ctx.fill();
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.fillStyle = 'rgba(251, 113, 133, 0.55)';
      ctx.beginPath();
      ctx.ellipse(-8, -38, 3.3, 2, 0, 0, Math.PI * 2);
      ctx.ellipse(8, -38, 3.3, 2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.ellipse(0, -37.5, 3.9, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      drawRoundedRectPath(ctx, -15, -31, 30, 7.8, 3.5);
      ctx.clip();
      for (let sx = -16; sx < 17; sx += 5.5) {
        ctx.fillStyle = Math.floor((sx + 16) / 5.5) % 2 === 0 ? opts.scarfA : opts.scarfB;
        ctx.fillRect(sx, -31.5, 5.8, 9);
      }
      ctx.restore();

      const tailWave = Math.sin(Date.now() * 0.008 + opts.phase) * 2.2 + Math.sin(spinAngle) * 4;
      const tailX = opts.isGirl ? 7.5 : -13.5;
      ctx.save();
      ctx.translate(tailX, -24.5);
      ctx.rotate(tailWave * 0.08);
      drawRoundedRectPath(ctx, 0, 0, 6.8, 13, 2.5);
      ctx.clip();
      for (let sy = 0; sy < 14; sy += 4.2) {
        ctx.fillStyle = Math.floor(sy / 4.2) % 2 === 0 ? opts.scarfA : opts.scarfB;
        ctx.fillRect(0, sy, 7.5, 4.4);
      }
      ctx.restore();

      ctx.fillStyle = opts.crestColor;
      ctx.beginPath();
      ctx.arc(tailX + 3.4, -14.5, 2.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    drawOneSkater(-15.5, 0, {
      isGirl: false,
      scarfA: '#1d4ed8',
      scarfB: '#dc2626',
      crestColor: '#facc15',
      phase: 0,
    });

    drawOneSkater(15.5, 1, {
      isGirl: true,
      scarfA: '#15803d',
      scarfB: '#f8fafc',
      crestColor: '#cbd5e1',
      phase: 1.5,
    });

    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.ellipse(-4.5, -19.5, 10, 4.5, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(4.5, -19, 10, 4.5, -0.2, 0, Math.PI * 2);
    ctx.fill();

    if (hopOffset > 2) {
      ctx.save();
      ctx.translate(0, -64 - hopOffset * 0.4);
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(-5, -2.5, -10, 2, 0, 10);
      ctx.bezierCurveTo(10, 2, 5, -2.5, 0, 3);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  function renderDay15RinkScene() {
    if (!day15IsActive || !day15RinkWrapper || !day15RCtx) return;
    const rect = day15RinkWrapper.getBoundingClientRect();
    const w = rect.width || 360;
    const h = rect.height || 396;
    const now = Date.now();
    day15RCtx.clearRect(0, 0, w, h);

    day15HeartDrawProgress += (day15TargetHeartProgress - day15HeartDrawProgress) * 0.08;
    const glowFactor = day15HeartDrawProgress;

    const skyGrad = day15RCtx.createLinearGradient(0, 0, 0, h * 0.56);
    skyGrad.addColorStop(0, day15IsCompleted ? '#082038' : '#040b18');
    skyGrad.addColorStop(0.55, day15IsCompleted ? '#113c54' : '#0b2238');
    skyGrad.addColorStop(1, day15IsCompleted ? '#1b5466' : '#14384a');
    day15RCtx.fillStyle = skyGrad;
    day15RCtx.fillRect(0, 0, w, h * 0.56);

    const skyAura = day15RCtx.createRadialGradient(w * 0.5, h * 0.18, 12, w * 0.5, h * 0.18, w * 0.65);
    skyAura.addColorStop(0, `rgba(110, 231, 183, ${0.12 + glowFactor * 0.34})`);
    skyAura.addColorStop(0.55, `rgba(245, 208, 118, ${0.05 + glowFactor * 0.24})`);
    skyAura.addColorStop(1, 'rgba(16, 185, 129, 0)');
    day15RCtx.fillStyle = skyAura;
    day15RCtx.fillRect(0, 0, w, h * 0.56);

    drawDay15AuroraBorealis(day15RCtx, w, h, now, glowFactor);

    for (let st = 0; st < 22; st++) {
      const sx = ((st * 89) % (w - 24)) + 12;
      const sy = ((st * 53) % (h * 0.34)) + 10;
      const twinkle = 0.35 + 0.65 * Math.sin(now * 0.004 + st);
      const starAlpha = (0.25 + glowFactor * 0.75) * twinkle;
      day15RCtx.fillStyle =
        st % 2 === 0 ? `rgba(254, 240, 138, ${starAlpha})` : `rgba(255, 255, 255, ${starAlpha})`;
      day15RCtx.beginPath();
      day15RCtx.arc(sx, sy, 1.1 + glowFactor * 1.1, 0, Math.PI * 2);
      day15RCtx.fill();
    }

    day15RCtx.fillStyle = day15IsCompleted ? '#183f5c' : '#132f46';
    day15RCtx.beginPath();
    day15RCtx.moveTo(0, h * 0.46);
    day15RCtx.lineTo(w * 0.22, h * 0.34);
    day15RCtx.lineTo(w * 0.46, h * 0.44);
    day15RCtx.lineTo(w * 0.74, h * 0.32);
    day15RCtx.lineTo(w, h * 0.45);
    day15RCtx.lineTo(w, h * 0.52);
    day15RCtx.lineTo(0, h * 0.52);
    day15RCtx.closePath();
    day15RCtx.fill();

    const lakeTopY = h * 0.47;
    const lakeGrad = day15RCtx.createLinearGradient(0, lakeTopY, 0, h);
    lakeGrad.addColorStop(0, '#8ecae6');
    lakeGrad.addColorStop(0.35, '#bae6fd');
    lakeGrad.addColorStop(0.75, '#e0f2fe');
    lakeGrad.addColorStop(1, '#cbd5e1');
    day15RCtx.fillStyle = lakeGrad;
    day15RCtx.fillRect(0, lakeTopY, w, h - lakeTopY);

    const iceReflect = day15RCtx.createRadialGradient(w * 0.5, h * 0.68, 15, w * 0.5, h * 0.68, w * 0.58);
    iceReflect.addColorStop(0, `rgba(254, 240, 138, ${0.14 + glowFactor * 0.44})`);
    iceReflect.addColorStop(0.55, `rgba(110, 231, 183, ${0.12 + glowFactor * 0.28})`);
    iceReflect.addColorStop(1, 'rgba(186, 230, 253, 0)');
    day15RCtx.fillStyle = iceReflect;
    day15RCtx.fillRect(0, lakeTopY, w, h - lakeTopY);

    day15RCtx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    day15RCtx.lineWidth = 2;
    day15RCtx.beginPath();
    day15RCtx.moveTo(w * 0.14, h * 0.58);
    day15RCtx.lineTo(w * 0.28, h * 0.53);
    day15RCtx.moveTo(w * 0.72, h * 0.82);
    day15RCtx.lineTo(w * 0.86, h * 0.76);
    day15RCtx.stroke();

    day15RCtx.fillStyle = '#f8fafc';
    day15RCtx.beginPath();
    day15RCtx.moveTo(0, lakeTopY - 4);
    day15RCtx.quadraticCurveTo(w * 0.5, lakeTopY + 14, w, lakeTopY - 4);
    day15RCtx.lineTo(w, lakeTopY + 12);
    day15RCtx.quadraticCurveTo(w * 0.5, lakeTopY + 26, 0, lakeTopY + 12);
    day15RCtx.closePath();
    day15RCtx.fill();

    drawDay15SnowPine(day15RCtx, w * 0.08, lakeTopY - 6, 0.78, true);
    drawDay15SnowPine(day15RCtx, w * 0.24, lakeTopY - 12, 0.65, false);
    drawDay15SnowPine(day15RCtx, w * 0.5, lakeTopY - 14, 0.6, true);
    drawDay15SnowPine(day15RCtx, w * 0.76, lakeTopY - 12, 0.65, false);
    drawDay15SnowPine(day15RCtx, w * 0.92, lakeTopY - 6, 0.78, true);
    drawDay15WarmShoreLights(day15RCtx, w, h, now, glowFactor);

    const heartCx = w * 0.5;
    const heartCy = h * 0.72;
    const heartRx = w * 0.34;
    const heartRy = h * 0.19;

    day15RCtx.save();
    day15RCtx.strokeStyle = 'rgba(253, 224, 71, 0.36)';
    day15RCtx.lineWidth = 2.2;
    day15RCtx.setLineDash([6, 7]);
    day15RCtx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const pt = getDay15HeartIcePoint(i / 80, heartCx, heartCy, heartRx, heartRy);
      if (i === 0) day15RCtx.moveTo(pt.x, pt.y);
      else day15RCtx.lineTo(pt.x, pt.y);
    }
    day15RCtx.stroke();
    day15RCtx.setLineDash([]);

    for (let m = 1; m <= 5; m++) {
      const mPt = getDay15HeartIcePoint(m / 5, heartCx, heartCy, heartRx, heartRy);
      const reached = day15UnlockedCount >= m;
      const isNext = day15UnlockedCount + 1 === m;
      const pulseR = isNext ? 6.5 + Math.sin(now * 0.007) * 2 : reached ? 5.5 : 4;
      day15RCtx.beginPath();
      day15RCtx.arc(mPt.x, mPt.y, pulseR, 0, Math.PI * 2);
      day15RCtx.fillStyle = reached
        ? '#fde047'
        : isNext
          ? 'rgba(253, 224, 71, 0.7)'
          : 'rgba(255, 255, 255, 0.35)';
      if (reached || isNext) {
        day15RCtx.shadowBlur = 12;
        day15RCtx.shadowColor = '#f59e0b';
      }
      day15RCtx.fill();
      day15RCtx.shadowBlur = 0;
    }
    day15RCtx.restore();

    if (day15HeartDrawProgress > 0.005) {
      day15RCtx.save();
      const steps = Math.max(2, Math.floor(day15HeartDrawProgress * 140));

      day15RCtx.strokeStyle = day15IsCompleted ? 'rgba(251, 191, 36, 0.52)' : 'rgba(245, 208, 118, 0.38)';
      day15RCtx.lineWidth = day15IsCompleted ? 22 : 16;
      day15RCtx.lineCap = 'round';
      day15RCtx.lineJoin = 'round';
      day15RCtx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const pt = getDay15HeartIcePoint(i / 140, heartCx, heartCy, heartRx, heartRy);
        if (i === 0) day15RCtx.moveTo(pt.x, pt.y);
        else day15RCtx.lineTo(pt.x, pt.y);
      }
      day15RCtx.stroke();

      const goldStroke = day15RCtx.createLinearGradient(
        heartCx - heartRx,
        heartCy - heartRy,
        heartCx + heartRx,
        heartCy + heartRy
      );
      goldStroke.addColorStop(0, '#f59e0b');
      goldStroke.addColorStop(0.5, '#fef08a');
      goldStroke.addColorStop(1, '#d97706');
      day15RCtx.strokeStyle = goldStroke;
      day15RCtx.lineWidth = day15IsCompleted ? 6.5 : 5;
      day15RCtx.stroke();

      day15RCtx.strokeStyle = '#fffbeb';
      day15RCtx.lineWidth = 2;
      day15RCtx.stroke();
      day15RCtx.restore();
    }

    day15RCtx.save();
    const initialsAlpha = 0.25 + glowFactor * 0.75;
    day15RCtx.globalAlpha = initialsAlpha;
    day15RCtx.font = `italic 700 ${Math.round(w * 0.088)}px "Playfair Display", Georgia, serif`;
    day15RCtx.textAlign = 'center';
    day15RCtx.textBaseline = 'middle';
    day15RCtx.shadowBlur = 16 + glowFactor * 14;
    day15RCtx.shadowColor = '#f59e0b';
    day15RCtx.fillStyle = '#fef08a';
    day15RCtx.fillText('P + S', heartCx, heartCy + 4);
    day15RCtx.lineWidth = 1.2;
    day15RCtx.strokeStyle = '#b45309';
    day15RCtx.strokeText('P + S', heartCx, heartCy + 4);
    day15RCtx.restore();

    const loopSpeed = 0.0042 + (day15PirouetteHop > 0.05 ? 0.0055 : 0);
    day15SkateLoopPhase = (day15SkateLoopPhase + loopSpeed) % 1;

    if (day15PirouetteSpin > 0.01) {
      day15PirouetteSpin *= 0.92;
    } else {
      day15PirouetteSpin = 0;
    }
    if (day15PirouetteHop > 0.01) {
      day15PirouetteHop = Math.max(0, day15PirouetteHop - 0.042);
    }

    const penPt = getDay15HeartIcePoint(day15SkateLoopPhase, heartCx, heartCy, heartRx, heartRy);
    const hopLift = Math.sin(day15PirouetteHop * Math.PI) * 18;

    for (let tr = 1; tr <= 6; tr++) {
      const trailT = (day15SkateLoopPhase - tr * 0.014 + 1) % 1;
      const trPt = getDay15HeartIcePoint(trailT, heartCx, heartCy, heartRx, heartRy);
      day15RCtx.fillStyle = `rgba(254, 240, 138, ${(0.45 - tr * 0.06) * (0.4 + glowFactor * 0.6)})`;
      day15RCtx.beginPath();
      day15RCtx.arc(trPt.x, trPt.y, 4 - tr * 0.4, 0, Math.PI * 2);
      day15RCtx.fill();
    }

    drawDay15SkatingPenguins(day15RCtx, penPt.x, penPt.y, day15PirouetteSpin, hopLift, 0.88);

    for (const sf of day15SnowFlakes) {
      sf.y += sf.vy;
      sf.drift += 0.024;
      if (sf.y > 1) {
        sf.y = -0.02;
        sf.x = Math.random();
      }
      const sx = sf.x * w + Math.sin(sf.drift) * 6;
      const sy = sf.y * h;
      day15RCtx.fillStyle = 'rgba(255, 255, 255, 0.84)';
      day15RCtx.beginPath();
      day15RCtx.arc(sx, sy, sf.r, 0, Math.PI * 2);
      day15RCtx.fill();
    }

    day15Sparkles = day15Sparkles.filter((sp) => sp.alpha > 0.04);
    for (const sp of day15Sparkles) {
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.alpha *= 0.93;
      day15RCtx.save();
      day15RCtx.globalAlpha = sp.alpha;
      day15RCtx.fillStyle = sp.color;
      day15RCtx.beginPath();
      day15RCtx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      day15RCtx.fill();
      day15RCtx.restore();
    }

    day15FloatingWishOrbs = day15FloatingWishOrbs.filter((orb) => orb.alpha > 0.03 && orb.y > h * 0.06);
    for (const orb of day15FloatingWishOrbs) {
      orb.y += orb.vy;
      orb.x += Math.sin(now * 0.005 + orb.phase) * 0.85;
      if (orb.y < h * 0.24) {
        orb.alpha *= 0.96;
      }

      day15RCtx.save();
      day15RCtx.globalAlpha = orb.alpha;
      const orbGlow = day15RCtx.createRadialGradient(orb.x, orb.y, 1, orb.x, orb.y, orb.r * 3.4);
      orbGlow.addColorStop(0, orb.coreColor);
      orbGlow.addColorStop(0.5, orb.haloColor);
      orbGlow.addColorStop(1, 'rgba(52, 211, 153, 0)');
      day15RCtx.fillStyle = orbGlow;
      day15RCtx.beginPath();
      day15RCtx.arc(orb.x, orb.y, orb.r * 3.4, 0, Math.PI * 2);
      day15RCtx.fill();

      day15RCtx.fillStyle = '#ffffff';
      day15RCtx.beginPath();
      day15RCtx.arc(orb.x, orb.y, orb.r * 0.65, 0, Math.PI * 2);
      day15RCtx.fill();
      day15RCtx.restore();
    }

    if (day15SkyWishBanner.text && day15SkyWishBanner.alpha > 0.02) {
      day15RCtx.save();
      day15RCtx.globalAlpha = day15SkyWishBanner.alpha;
      day15RCtx.font = `italic 600 ${Math.round(w * 0.038)}px "Playfair Display", Georgia, serif`;
      day15RCtx.textAlign = 'center';
      day15RCtx.shadowBlur = 14;
      day15RCtx.shadowColor = '#34d399';
      day15RCtx.fillStyle = '#fef9c3';
      const shortText =
        day15SkyWishBanner.text.length > 42
          ? `${day15SkyWishBanner.text.slice(0, 42)}…`
          : day15SkyWishBanner.text;
      day15RCtx.fillText(`✨ “${shortText}” ✨`, w * 0.5, h * 0.14);
      day15RCtx.restore();
      day15SkyWishBanner.alpha *= 0.996;
    }

    day15RinkRafId = requestAnimationFrame(renderDay15RinkScene);
  }

  function showDay15SpinToast(text) {
    if (!day15SpinToast) return;
    day15SpinToast.textContent = text;
    day15SpinToast.classList.remove('visible');
    void day15SpinToast.offsetWidth;
    day15SpinToast.classList.add('visible');
    clearTimeout(day15ToastTimer);
    day15ToastTimer = setTimeout(() => {
      if (day15SpinToast) day15SpinToast.classList.remove('visible');
    }, 4200);
  }

  function addDay15NoteCard(text) {
    if (!day15NotesSection || !day15NotesList) return;
    day15NotesSection.classList.remove('hidden');
    const item = document.createElement('div');
    item.className = 'day15-skate-note-card';
    item.textContent = `⛸️ ${text}`;
    day15NotesList.appendChild(item);
  }

  function spawnDay15SparkleBurst(px, py) {
    const colors = ['#fde047', '#6ee7b7', '#fda4af', '#ffffff'];
    for (let i = 0; i < 18; i++) {
      const ang = (Math.PI * 2 * i) / 18;
      const spd = 1.4 + Math.random() * 2.6;
      day15Sparkles.push({
        x: px,
        y: py,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.5,
        r: 2.2 + Math.random() * 2.4,
        color: colors[i % colors.length],
        alpha: 1,
      });
    }
  }

  function launchDay15CelebrationShower(onComplete) {
    if (!day15MagicOverlay || !day15CelebrationCanvas) {
      if (onComplete) onComplete();
      return;
    }
    day15MagicOverlay.classList.add('active');
    const cCtx = day15CelebrationCanvas.getContext('2d');
    day15CelebrationCanvas.width = window.innerWidth;
    day15CelebrationCanvas.height = window.innerHeight;

    const items = Array.from({ length: 42 }, () => ({
      x: Math.random() * day15CelebrationCanvas.width,
      y: day15CelebrationCanvas.height + 20 + Math.random() * 260,
      vy: -(3.2 + Math.random() * 4.2),
      vx: (Math.random() - 0.5) * 2.2,
      emoji: Math.random() > 0.35 ? DAY15_HEART_EMOJI : '🐧',
      size: 20 + Math.random() * 16,
      rot: (Math.random() - 0.5) * 0.4,
    }));

    let frame = 0;
    function step() {
      if (!day15IsActive) {
        day15MagicOverlay.classList.remove('active');
        return;
      }
      frame++;
      cCtx.clearRect(0, 0, day15CelebrationCanvas.width, day15CelebrationCanvas.height);
      for (const it of items) {
        it.x += it.vx;
        it.y += it.vy;
        cCtx.save();
        cCtx.translate(it.x, it.y);
        cCtx.rotate(it.rot);
        cCtx.font = `${it.size}px serif`;
        cCtx.textAlign = 'center';
        cCtx.fillText(it.emoji, 0, 0);
        cCtx.restore();
      }
      if (frame < 125) {
        day15CelebrationRafId = requestAnimationFrame(step);
      } else {
        day15CelebrationRafId = null;
        day15MagicOverlay.classList.remove('active');
        if (onComplete) onComplete();
      }
    }
    if (day15CelebrationRafId) cancelAnimationFrame(day15CelebrationRafId);
    day15CelebrationRafId = requestAnimationFrame(step);
  }

  function triggerDay15Pirouette() {
    day15PirouetteSpin = Math.PI * 2;
    day15PirouetteHop = 1;

    if (day15RinkWrapper) {
      const rect = day15RinkWrapper.getBoundingClientRect();
      const pt = getDay15HeartIcePoint(
        day15SkateLoopPhase,
        rect.width * 0.5,
        rect.height * 0.72,
        rect.width * 0.34,
        rect.height * 0.19
      );
      spawnDay15SparkleBurst(pt.x, pt.y - 16);
    }

    if (day15UnlockedCount < DAY15_SKATE_NOTES.length) {
      const note = DAY15_SKATE_NOTES[day15UnlockedCount];
      day15UnlockedCount++;
      try {
        localStorage.setItem(STORAGE_DAY15_PROGRESS_KEY, String(day15UnlockedCount));
      } catch { }
      day15TargetHeartProgress = day15UnlockedCount / DAY15_SKATE_NOTES.length;
      if (day15CounterText) day15CounterText.textContent = `${day15UnlockedCount}/5`;
      if (day15SkateDots[day15UnlockedCount - 1]) {
        day15SkateDots[day15UnlockedCount - 1].classList.add('lit');
      }

      showDay15SpinToast(note);
      addDay15NoteCard(note);

      const isLast = day15UnlockedCount === DAY15_SKATE_NOTES.length;
      playDay15SkateChime(isLast);

      if (isLast) {
        day15IsCompleted = true;
        if (day15RinkWrapper) day15RinkWrapper.classList.add('completed');
        if (day15BtnPirouette) day15BtnPirouette.textContent = `¡Corazón iluminado! ${DAY15_HEART_EMOJI}⛸️`;

        clearTimeout(day15RevealTimer);
        day15RevealTimer = setTimeout(() => {
          if (!day15IsActive) return;
          launchDay15CelebrationShower(() => {
            if (!day15IsActive || !day15FinalLetter) return;
            day15FinalLetter.classList.remove('hidden');
            day15FinalLetter.classList.add('final-letter-anim');
            day15FinalLetter.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }, 650);
      }
    } else {
      showDay15SpinToast(`¡Nuestro corazón gigante ya brilla en todo el lago congelado! ${DAY15_HEART_EMOJI}✨`);
      playDay15SkateChime(false);
    }
  }

  function launchDay15WishToAurora(wishText) {
    const rect = day15RinkWrapper ? day15RinkWrapper.getBoundingClientRect() : null;
    const w = (rect && rect.width) || 360;
    const h = (rect && rect.height) || 396;

    for (let i = 0; i < 34; i++) {
      const isEmerald = i % 2 === 0;
      day15FloatingWishOrbs.push({
        x: w * 0.5 + (Math.random() - 0.5) * 95,
        y: h * 0.72 - Math.random() * 25,
        vy: -(1.35 + Math.random() * 1.45),
        r: 3 + Math.random() * 3.5,
        phase: Math.random() * Math.PI * 2,
        coreColor: isEmerald ? '#a7f3d0' : '#fef08a',
        haloColor: isEmerald ? 'rgba(52, 211, 153, 0.55)' : 'rgba(245, 208, 118, 0.55)',
        alpha: 1,
      });
    }

    day15SkyWishBanner = { text: wishText, alpha: 1 };
    playDay15SkateChime(true);
    if (day15RinkWrapper) {
      day15RinkWrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function syncDay15UIState() {
    let savedCount = 0;
    try {
      const raw = localStorage.getItem(STORAGE_DAY15_PROGRESS_KEY);
      const parsed = raw ? Number(raw) : 0;
      if (Number.isFinite(parsed)) {
        savedCount = Math.max(0, Math.min(DAY15_SKATE_NOTES.length, Math.floor(parsed)));
      }
    } catch { }
    day15UnlockedCount = savedCount;
    day15IsCompleted = day15UnlockedCount >= DAY15_SKATE_NOTES.length;
    day15TargetHeartProgress = day15UnlockedCount / DAY15_SKATE_NOTES.length;
    day15HeartDrawProgress = day15TargetHeartProgress;

    if (day15CounterText) day15CounterText.textContent = `${day15UnlockedCount}/5`;
    day15SkateDots.forEach((dot, idx) => {
      dot.classList.toggle('lit', idx < day15UnlockedCount);
    });
    if (day15RinkWrapper) day15RinkWrapper.classList.toggle('completed', day15IsCompleted);
    if (day15BtnPirouette) {
      day15BtnPirouette.textContent = day15IsCompleted
        ? `¡Corazón iluminado! ${DAY15_HEART_EMOJI}⛸️`
        : 'Dar pirueta ⛸️✨';
    }
    if (day15NotesList && day15NotesSection) {
      day15NotesList.innerHTML = '';
      if (day15UnlockedCount > 0) {
        day15NotesSection.classList.remove('hidden');
        DAY15_SKATE_NOTES.slice(0, day15UnlockedCount).forEach((n) => addDay15NoteCard(n));
      } else {
        day15NotesSection.classList.add('hidden');
      }
    }
    if (day15FinalLetter) {
      day15FinalLetter.classList.remove('final-letter-anim');
      day15FinalLetter.classList.toggle('hidden', !day15IsCompleted);
    }

    try {
      const savedWish = localStorage.getItem(STORAGE_DAY15_WISH_KEY);
      if (savedWish && day15WishInput) {
        day15WishInput.value = savedWish;
        if (day15WishCharCount) day15WishCharCount.textContent = `${savedWish.length}/240`;
        if (day15SentWishQuote) day15SentWishQuote.textContent = `“${savedWish}”`;
        if (day15BtnWhatsapp) day15BtnWhatsapp.href = buildDay15WhatsappUrl(savedWish);
      }
    } catch { }
  }

  function stopDay15Loops() {
    day15IsActive = false;
    if (day15BgStarsRafId) {
      cancelAnimationFrame(day15BgStarsRafId);
      day15BgStarsRafId = null;
    }
    if (day15RinkRafId) {
      cancelAnimationFrame(day15RinkRafId);
      day15RinkRafId = null;
    }
    if (day15CelebrationRafId) {
      cancelAnimationFrame(day15CelebrationRafId);
      day15CelebrationRafId = null;
    }
    if (day15ToastTimer) {
      clearTimeout(day15ToastTimer);
      day15ToastTimer = null;
    }
    if (day15RevealTimer) {
      clearTimeout(day15RevealTimer);
      day15RevealTimer = null;
    }
    if (day15MagicOverlay) day15MagicOverlay.classList.remove('active');
    if (day15SpinToast) day15SpinToast.classList.remove('visible');
  }

  function resetDay15Skate() {
    stopDay15Loops();
    day15UnlockedCount = 0;
    day15IsCompleted = false;
    day15HeartDrawProgress = 0;
    day15TargetHeartProgress = 0;
    day15Sparkles = [];
    day15FloatingWishOrbs = [];
    day15SkyWishBanner = { text: '', alpha: 0 };
    try {
      localStorage.removeItem(STORAGE_DAY15_PROGRESS_KEY);
    } catch { }
    if (day15WishSentBox && day15WishFormBox) {
      day15WishSentBox.classList.add('hidden');
      day15WishFormBox.classList.remove('hidden');
    }
    syncDay15UIState();
    day15IsActive = true;
    requestAnimationFrame(() => {
      initDay15BgStars();
      resizeDay15RinkCanvas();
      day15BgStarsRafId = requestAnimationFrame(animateDay15BgStars);
      day15RinkRafId = requestAnimationFrame(renderDay15RinkScene);
    });
    const stageEl = day15SkateView ? day15SkateView.querySelector('.day15-stage') : null;
    if (stageEl) stageEl.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDay15SkateView() {
    stopDay15Loops();
    day15IsActive = true;
    syncDay15UIState();

    const stageEl = day15SkateView ? day15SkateView.querySelector('.day15-stage') : null;
    if (stageEl) stageEl.scrollTop = 0;

    requestAnimationFrame(() => {
      if (!day15IsActive) return;
      initDay15BgStars();
      resizeDay15RinkCanvas();
      day15BgStarsRafId = requestAnimationFrame(animateDay15BgStars);
      day15RinkRafId = requestAnimationFrame(renderDay15RinkScene);
    });

    try {
      playSongForDay(15);
    } catch { }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  if (day15BtnSound) {
    day15BtnSound.addEventListener('click', (e) => {
      e.stopPropagation();
      day15SoundEnabled = !day15SoundEnabled;
      day15BtnSound.textContent = day15SoundEnabled ? '🔔' : '🔕';
    });
  }

  if (day15BtnPirouette) {
    day15BtnPirouette.addEventListener('click', triggerDay15Pirouette);
  }

  if (day15RinkWrapper) {
    let day15IsDraggingIce = false;
    let day15DragDistance = 0;
    let day15LastDragPt = null;

    function getDay15CanvasLocalPos(e) {
      const rect = day15RinkWrapper.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }

    day15RinkWrapper.addEventListener('pointerdown', (e) => {
      day15IsDraggingIce = true;
      day15DragDistance = 0;
      day15LastDragPt = getDay15CanvasLocalPos(e);
      day15Sparkles.push({
        x: day15LastDragPt.x,
        y: day15LastDragPt.y,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -0.6 - Math.random(),
        r: 2.8,
        color: '#fde047',
        alpha: 1,
      });
    });

    day15RinkWrapper.addEventListener('pointermove', (e) => {
      if (!day15IsDraggingIce || !day15LastDragPt) return;
      const pos = getDay15CanvasLocalPos(e);
      const dist = Math.hypot(pos.x - day15LastDragPt.x, pos.y - day15LastDragPt.y);
      day15DragDistance += dist;
      day15LastDragPt = pos;

      day15Sparkles.push({
        x: pos.x + (Math.random() - 0.5) * 6,
        y: pos.y + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -0.4 - Math.random() * 0.8,
        r: 2.2 + Math.random() * 1.8,
        color: Math.random() > 0.35 ? '#fde047' : '#fffbeb',
        alpha: 1,
      });

      day15SkateLoopPhase = (day15SkateLoopPhase + 0.008) % 1;

      if (day15DragDistance >= 85) {
        day15DragDistance = 0;
        triggerDay15Pirouette();
      }
    });

    day15RinkWrapper.addEventListener('pointerup', () => {
      if (day15IsDraggingIce && day15DragDistance < 18) {
        triggerDay15Pirouette();
      }
      day15IsDraggingIce = false;
      day15LastDragPt = null;
    });

    day15RinkWrapper.addEventListener('pointerleave', () => {
      day15IsDraggingIce = false;
      day15LastDragPt = null;
    });
  }

  if (day15WishInput) {
    day15WishInput.addEventListener('input', () => {
      if (day15WishCharCount) day15WishCharCount.textContent = `${day15WishInput.value.length}/240`;
      if (day15WishInput.value.trim().length > 0 && day15WishErrorMsg) {
        day15WishErrorMsg.classList.add('hidden');
      }
    });
  }

  if (day15BtnSendWish && day15WishInput) {
    day15BtnSendWish.addEventListener('click', () => {
      const cleanWish = day15WishInput.value.trim();
      if (!cleanWish) {
        if (day15WishErrorMsg) day15WishErrorMsg.classList.remove('hidden');
        day15WishInput.focus();
        return;
      }

      if (day15WishErrorMsg) day15WishErrorMsg.classList.add('hidden');
      if (day15SentWishQuote) day15SentWishQuote.textContent = `“${cleanWish}”`;
      if (day15BtnWhatsapp) day15BtnWhatsapp.href = buildDay15WhatsappUrl(cleanWish);

      try {
        localStorage.setItem(STORAGE_DAY15_WISH_KEY, cleanWish);
      } catch { }

      if (day15WishFormBox) day15WishFormBox.classList.add('hidden');
      if (day15WishSentBox) day15WishSentBox.classList.remove('hidden');

      launchDay15WishToAurora(cleanWish);
    });
  }

  if (day15BtnWhatsapp) {
    day15BtnWhatsapp.addEventListener('click', () => {
      if (!day15LatestWhatsappMessage) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(day15LatestWhatsappMessage).catch(() => { });
        }
      } catch { }
    });
  }

  if (day15BtnEditWish) {
    day15BtnEditWish.addEventListener('click', () => {
      if (day15WishSentBox) day15WishSentBox.classList.add('hidden');
      if (day15WishFormBox) day15WishFormBox.classList.remove('hidden');
      if (day15CopyFeedback) day15CopyFeedback.classList.add('hidden');
      if (day15WishInput) day15WishInput.focus();
    });
  }

  if (day15BtnCopyWish) {
    day15BtnCopyWish.addEventListener('click', async () => {
      if (!day15LatestWhatsappMessage) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(day15LatestWhatsappMessage);
          if (day15CopyFeedback) day15CopyFeedback.classList.remove('hidden');
          return;
        }
      } catch { }
      const helper = document.createElement('textarea');
      helper.value = day15LatestWhatsappMessage;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand('copy');
        if (day15CopyFeedback) day15CopyFeedback.classList.remove('hidden');
      } catch { }
      document.body.removeChild(helper);
    });
  }

  if (day15FsBackBtn) {
    day15FsBackBtn.addEventListener('click', () => {
      playSparkleTap();
      closeModal();
    });
  }

  if (day15ResetBtn) {
    day15ResetBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay15Skate();
    });
  }

  window.addEventListener('resize', () => {
    if (!day15IsActive) return;
    initDay15BgStars();
    resizeDay15RinkCanvas();
  });

  /* =========================================================
     PUERTA 16 · EL FAROLILLO FLOTANTE DE LOS DESEOS
     ========================================================= */
  const STORAGE_DAY16_PROGRESS_KEY = 'adviento_puerta16_lantern_count_v1';
  const STORAGE_DAY16_PROMISES_KEY = 'adviento_puerta16_sealed_promises_v1';
  const STORAGE_DAY16_NOTE_KEY = 'adviento_puerta16_custom_note_v1';
  const DAY16_HEART_EMOJI = String.fromCodePoint(0x2764, 0xFE0F); // ❤️
  const DAY16_LANTERN_MESSAGES = [
    'Primera chispa: Llegaste en silencio a mi vida y encendiste una luz que no sabía cuánto necesitaba.',
    'Segunda chispa: Con tu ternura y tu forma tan bonita de quererme, fuiste sanando cada herida de mi pasado.',
    'Tercera chispa: Cuando escucho tu voz o veo tu sonrisa, todo lo gris del día desaparece al instante.',
    'Cuarta chispa: Contigo aprendí que el amor verdadero no se esconde ni duele; brilla y se siente como hogar.',
    `Quinta chispa: Tú eres mi deseo cumplido, mi luz en la oscuridad y la mujer con la que quiero iluminar toda mi vida ${DAY16_HEART_EMOJI}`,
  ];

  let day16SealedPromises = [];
  let day16LatestWhatsappMessage = '';
  let day16UnlockedCount = 0;
  let day16IsCompleted = false;
  let day16SoundEnabled = true;
  let day16ToastTimer = null;
  let day16RevealTimer = null;

  let day16FlamePower = 0.08;
  let day16TargetFlamePower = 0.08;
  let day16MainLanternLift = 0;
  let day16TargetLanternLift = 0;
  let day16SkyReleaseProgress = 0;
  let day16SparkParticles = [];
  let day16RisingExtraLanterns = [];

  let day16BgStarsList = [];
  let day16BgStarsRafId = null;
  let day16LanternRafId = null;
  let day16CelebrationRafId = null;
  let day16IsActive = false;

  const day16BgCtx = day16BgStars ? day16BgStars.getContext('2d') : null;
  const day16LCtx = day16LanternCanvas ? day16LanternCanvas.getContext('2d') : null;

  const DAY16_SKY_HEART_COUNT = 34;
  const day16HeartSkyLanterns = Array.from({ length: DAY16_SKY_HEART_COUNT }, (_, i) => {
    const t = (i / DAY16_SKY_HEART_COUNT) * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return {
      nx: hx / 16,
      ny: hy / 16,
      delay: (i % 7) * 0.04,
      phase: Math.random() * Math.PI * 2,
      scale: 0.44 + (i % 3) * 0.08,
    };
  });

  const day16AmbientSkyLanterns = Array.from({ length: 16 }, (_, i) => ({
    xNorm: 0.08 + ((i * 0.17) % 0.84),
    yNorm: 0.08 + ((i * 0.13) % 0.36),
    speedY: 0.00018 + (i % 4) * 0.00006,
    phase: i * 1.1,
    scale: 0.26 + (i % 3) * 0.07,
  }));

  const day16SnowFlakes = Array.from({ length: 36 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.1 + Math.random() * 1.8,
    vy: 0.0014 + Math.random() * 0.0024,
    drift: Math.random() * Math.PI * 2,
  }));

  function encodeDay16WhatsappTextWithEmojis(rawText) {
    const cleanWithHearts = String(rawText)
      .replace(/\uFFFD/g, DAY16_HEART_EMOJI)
      .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, DAY16_HEART_EMOJI)
      .replace(/[\uD800-\uDFFF]/g, DAY16_HEART_EMOJI);
    return encodeURIComponent(cleanWithHearts);
  }

  function buildDay16WhatsappMessage() {
    const extraNote = day16CustomNoteInput ? day16CustomNoteInput.value.trim() : '';
    const promisesBlock = day16SealedPromises.length > 0
      ? day16SealedPromises.map((p) => `${DAY16_HEART_EMOJI} ${p}`).join('\n')
      : `${DAY16_HEART_EMOJI} Acepto todas nuestras 5 Promesas de Luz para cuidar y hacer crecer nuestro amor todos los días.`;

    const lines = [
      `Hola mi amor Pinguibaby ${DAY16_HEART_EMOJI} ¡Encendí nuestro farolillo flotante en la Puerta 16 ("Pinguinavidad") y abrí El Cofre de Promesas de Luz bajo el corazón dorado de P + S! ${DAY16_HEART_EMOJI}`,
      '',
      `Hoy sello contigo nuestro compromiso (${day16SealedPromises.length}/5 promesas encendidas):`,
      promisesBlock,
    ];
    if (extraNote) {
      lines.push('', `${DAY16_HEART_EMOJI} Mi promesa para ti: “${extraNote}”`);
    }
    lines.push('', `¡Guardamos este compromiso en nuestro corazón, te pinguiamo muchísimo! ${DAY16_HEART_EMOJI}${DAY16_HEART_EMOJI}${DAY16_HEART_EMOJI}`);

    return lines.join('\n');
  }

  function updateDay16WhatsappHref() {
    day16LatestWhatsappMessage = buildDay16WhatsappMessage();
    const encoded = encodeDay16WhatsappTextWithEmojis(day16LatestWhatsappMessage);
    const phoneClean = String(WHATSAPP_PHONE || '').replace(/\D/g, '');
    const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const base = isMobile ? 'https://api.whatsapp.com/send/' : 'https://web.whatsapp.com/send';
    const url = phoneClean
      ? `${base}?phone=${phoneClean}&text=${encoded}`
      : `${base}?text=${encoded}`;
    if (day16BtnWhatsapp) day16BtnWhatsapp.href = url;
    return url;
  }

  function initDay16BgStars() {
    if (!day16BgStars) return;
    day16BgStars.width = window.innerWidth;
    day16BgStars.height = window.innerHeight;
    day16BgStarsList = Array.from({ length: 75 }, () => ({
      x: Math.random() * day16BgStars.width,
      y: Math.random() * day16BgStars.height,
      r: 0.7 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.014 + Math.random() * 0.024,
      gold: Math.random() > 0.55,
    }));
  }

  function animateDay16BgStars() {
    if (!day16IsActive || !day16BgStars || !day16BgCtx) return;
    day16BgCtx.clearRect(0, 0, day16BgStars.width, day16BgStars.height);
    for (const s of day16BgStarsList) {
      s.phase += s.speed;
      const alpha = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
      day16BgCtx.beginPath();
      day16BgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      day16BgCtx.fillStyle = s.gold
        ? `rgba(246, 207, 110, ${alpha})`
        : `rgba(255, 255, 255, ${alpha})`;
      day16BgCtx.fill();
    }
    day16BgStarsRafId = requestAnimationFrame(animateDay16BgStars);
  }

  function playDay16LanternChime(isFinal = false) {
    if (!day16SoundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = isFinal
        ? [440, 554.37, 659.25, 880, 1108.73, 1318.51]
        : [587.33, 739.99, 880];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.09);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + idx * 0.09 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.09 + 0.75);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.09);
        osc.stop(ctx.currentTime + idx * 0.09 + 0.8);
      });
    } catch { }
  }

  function resizeDay16LanternCanvas() {
    if (!day16LanternWrapper || !day16LanternCanvas || !day16LCtx) return;
    const rect = day16LanternWrapper.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    day16LanternCanvas.width = Math.max(300, rect.width || 360) * dpr;
    day16LanternCanvas.height = Math.max(340, rect.height || 408) * dpr;
    day16LCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawDay16RoundRect(ctx, x, y, w, h, r) {
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
      return;
    }
    const radius = Math.min(r, w / 2, h / 2);
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawDay16SingleLantern(ctx, x, y, scale, glow, swayAngle, labelText = '') {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(swayAngle);
    ctx.scale(scale, scale);

    const outerRadius = 42 + glow * 46;
    const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, outerRadius);
    aura.addColorStop(0, `rgba(254, 240, 138, ${0.35 + glow * 0.55})`);
    aura.addColorStop(0.45, `rgba(245, 158, 11, ${0.15 + glow * 0.35})`);
    aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, outerRadius, 0, Math.PI * 2);
    ctx.fill();

    const bodyGrad = ctx.createRadialGradient(0, 4, 3, 0, 0, 34);
    if (glow > 0.2) {
      bodyGrad.addColorStop(0, '#fffbeb');
      bodyGrad.addColorStop(0.42, '#fde047');
      bodyGrad.addColorStop(0.82, '#f59e0b');
      bodyGrad.addColorStop(1, '#b45309');
    } else {
      bodyGrad.addColorStop(0, '#92400e');
      bodyGrad.addColorStop(0.7, '#78350f');
      bodyGrad.addColorStop(1, '#451a03');
    }

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(-17, -24);
    ctx.quadraticCurveTo(0, -28, 17, -24);
    ctx.lineTo(13, 21);
    ctx.quadraticCurveTo(0, 24, -13, 21);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = glow > 0.2 ? 'rgba(254, 243, 199, 0.85)' : 'rgba(217, 119, 6, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(146, 64, 14, 0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-7, -25);
    ctx.quadraticCurveTo(-9, 0, -5, 22);
    ctx.moveTo(7, -25);
    ctx.quadraticCurveTo(9, 0, 5, 22);
    ctx.stroke();

    ctx.fillStyle = '#451a03';
    ctx.fillRect(-15, -26, 30, 3);
    ctx.fillRect(-11, 20, 22, 3.2);

    if (glow > 0.05) {
      const flameH = 7 + glow * 8;
      const flameW = 3.5 + glow * 3.5;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, 12 - flameH * 0.4, flameW, flameH, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    if (labelText) {
      ctx.fillStyle = glow > 0.35 ? 'rgba(120, 53, 15, 0.85)' : 'rgba(253, 224, 71, 0.45)';
      ctx.font = 'italic 700 11px "Playfair Display", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labelText, 0, -2);
    }

    ctx.restore();
  }

  function drawDay16SnowPine(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.fillStyle = '#2b1810';
    ctx.fillRect(-4, 14, 8, 12);

    const tiers = [
      { top: -42, bot: -14, w: 16 },
      { top: -26, bot: 0, w: 22 },
      { top: -10, bot: 14, w: 28 },
    ];
    tiers.forEach((tr) => {
      ctx.fillStyle = '#0f3926';
      ctx.beginPath();
      ctx.moveTo(0, tr.top);
      ctx.lineTo(-tr.w, tr.bot);
      ctx.lineTo(tr.w, tr.bot);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(0, tr.top);
      ctx.lineTo(-tr.w * 0.45, tr.top + (tr.bot - tr.top) * 0.45);
      ctx.lineTo(tr.w * 0.45, tr.top + (tr.bot - tr.top) * 0.45);
      ctx.closePath();
      ctx.fill();
    });

    ctx.restore();
  }

  function drawDay16BoatAndPenguins(ctx, cx, waterY, time, lightGlow) {
    ctx.save();
    const bobY = Math.sin(time * 0.0024) * 2.5;
    const tilt = Math.sin(time * 0.0018) * 0.025;
    ctx.translate(cx, waterY + bobY);
    ctx.rotate(tilt);

    ctx.strokeStyle = `rgba(253, 224, 71, ${0.18 + lightGlow * 0.34})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 14, 76 + Math.sin(time * 0.003) * 4, 11, 0, 0, Math.PI * 2);
    ctx.stroke();

    function drawSeatedPenguin(px, py, opts) {
      ctx.save();
      ctx.translate(px, py);

      const bodyGrad = ctx.createRadialGradient(-4, -22, 3, 0, -16, 22);
      bodyGrad.addColorStop(0, '#334155');
      bodyGrad.addColorStop(0.7, '#1e293b');
      bodyGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.ellipse(0, -15, 16, 19, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.ellipse(0, -14, 11, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(0, -36, 13.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(-4.2, -36, 6.2, 7.5, -0.1, 0, Math.PI * 2);
      ctx.ellipse(4.2, -36, 6.2, 7.5, 0.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-4.8, -37.2, 2.3, 0, Math.PI * 2);
      ctx.arc(4.8, -37.2, 2.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(-5.4, -38, 1, 0, Math.PI * 2);
      ctx.arc(4.2, -38, 1, 0, Math.PI * 2);
      ctx.fill();

      if (opts.isGirl) {
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-7, -38.5);
        ctx.lineTo(-9, -40);
        ctx.moveTo(7, -38.5);
        ctx.lineTo(9, -40);
        ctx.stroke();

        ctx.save();
        ctx.translate(7.5, -48);
        ctx.rotate(0.28);
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-8, -6.5, -9.5, -1);
        ctx.quadraticCurveTo(-8, 4.5, 0, 0);
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(8, -6.5, 9.5, -1);
        ctx.quadraticCurveTo(8, 4.5, 0, 0);
        ctx.fill();
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.arc(0, 0, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.fillStyle = 'rgba(251, 113, 133, 0.55)';
      ctx.beginPath();
      ctx.ellipse(-7.5, -34, 3, 1.8, 0, 0, Math.PI * 2);
      ctx.ellipse(7.5, -34, 3, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.ellipse(0, -33.5, 3.6, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      drawDay16RoundRect(ctx, -14, -27, 28, 7.2, 3.5);
      ctx.clip();
      for (let sx = -15; sx < 16; sx += 5.2) {
        ctx.fillStyle = Math.floor((sx + 15) / 5.2) % 2 === 0 ? opts.scarfA : opts.scarfB;
        ctx.fillRect(sx, -27.5, 5.4, 8.5);
      }
      ctx.restore();

      const tailX = opts.isGirl ? 7 : -12.5;
      ctx.save();
      ctx.beginPath();
      drawDay16RoundRect(ctx, tailX, -21, 6.2, 11, 2);
      ctx.clip();
      for (let sy = -21; sy < -9; sy += 4) {
        ctx.fillStyle = Math.floor((sy + 21) / 4) % 2 === 0 ? opts.scarfA : opts.scarfB;
        ctx.fillRect(tailX, sy, 6.5, 4.2);
      }
      ctx.restore();

      ctx.fillStyle = opts.crestColor;
      ctx.beginPath();
      ctx.arc(tailX + 3.1, -12, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    drawSeatedPenguin(-16, -2, {
      isGirl: false,
      scarfA: '#1d4ed8',
      scarfB: '#dc2626',
      crestColor: '#facc15',
    });

    drawSeatedPenguin(16, -1, {
      isGirl: true,
      scarfA: '#15803d',
      scarfB: '#f8fafc',
      crestColor: '#cbd5e1',
    });

    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.ellipse(-6, -22, 10, 4.3, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(6, -22, 10, 4.3, 0.45, 0, Math.PI * 2);
    ctx.fill();

    const boatGrad = ctx.createLinearGradient(-64, -10, 64, 16);
    boatGrad.addColorStop(0, '#451a03');
    boatGrad.addColorStop(0.45, '#78350f');
    boatGrad.addColorStop(0.75, '#92400e');
    boatGrad.addColorStop(1, '#3b1504');

    ctx.fillStyle = boatGrad;
    ctx.beginPath();
    ctx.moveTo(-66, -8);
    ctx.quadraticCurveTo(0, -1, 66, -8);
    ctx.lineTo(48, 13);
    ctx.quadraticCurveTo(0, 18, -48, 13);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = lightGlow > 0.3 ? '#fde047' : '#d97706';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-66, -8);
    ctx.quadraticCurveTo(0, -1, 66, -8);
    ctx.stroke();

    ctx.fillStyle = '#fde047';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#f59e0b';
    ctx.beginPath();
    ctx.arc(63, -11, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
  }

  function renderDay16LanternScene() {
    if (!day16IsActive || !day16LanternWrapper || !day16LCtx) return;
    const rect = day16LanternWrapper.getBoundingClientRect();
    const w = rect.width || 360;
    const h = rect.height || 408;
    const now = Date.now();
    day16LCtx.clearRect(0, 0, w, h);

    day16FlamePower += (day16TargetFlamePower - day16FlamePower) * 0.08;
    day16MainLanternLift += (day16TargetLanternLift - day16MainLanternLift) * 0.065;
    if (day16IsCompleted) {
      day16SkyReleaseProgress = Math.min(1, day16SkyReleaseProgress + 0.011);
    }

    const skyGrad = day16LCtx.createLinearGradient(0, 0, 0, h * 0.65);
    skyGrad.addColorStop(0, '#050817');
    skyGrad.addColorStop(0.55, day16IsCompleted ? '#1d1842' : '#0f1330');
    skyGrad.addColorStop(1, day16IsCompleted ? '#3b233e' : '#1b1838');
    day16LCtx.fillStyle = skyGrad;
    day16LCtx.fillRect(0, 0, w, h * 0.65);

    if (day16SkyReleaseProgress > 0.01) {
      const skyWarmth = day16LCtx.createRadialGradient(w * 0.5, h * 0.24, 15, w * 0.5, h * 0.24, w * 0.72);
      skyWarmth.addColorStop(0, `rgba(253, 224, 71, ${0.34 * day16SkyReleaseProgress})`);
      skyWarmth.addColorStop(0.55, `rgba(245, 158, 11, ${0.18 * day16SkyReleaseProgress})`);
      skyWarmth.addColorStop(1, 'rgba(245, 158, 11, 0)');
      day16LCtx.fillStyle = skyWarmth;
      day16LCtx.fillRect(0, 0, w, h * 0.65);
    }

    for (let st = 0; st < 28; st++) {
      const sx = ((st * 97) % Math.max(40, w - 20)) + 10;
      const sy = ((st * 59) % Math.max(40, h * 0.48)) + 10;
      const twinkle = 0.35 + 0.65 * Math.sin(now * 0.0035 + st);
      day16LCtx.fillStyle = st % 2 === 0
        ? `rgba(254, 240, 138, ${twinkle})`
        : `rgba(255, 255, 255, ${twinkle})`;
      day16LCtx.beginPath();
      day16LCtx.arc(sx, sy, st % 4 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
      day16LCtx.fill();
    }

    const ambientVis = 0.22 + day16FlamePower * 0.78;
    day16AmbientSkyLanterns.forEach((al, idx) => {
      al.yNorm -= al.speedY;
      if (al.yNorm < -0.05) al.yNorm = 0.46;
      const ax = al.xNorm * w + Math.sin(now * 0.0012 + al.phase) * 8;
      const ay = al.yNorm * h;
      const sway = Math.sin(now * 0.002 + idx) * 0.06;
      drawDay16SingleLantern(day16LCtx, ax, ay, al.scale, ambientVis * 0.85, sway);
    });

    if (day16SkyReleaseProgress > 0.01) {
      const heartCx = w * 0.5;
      const heartCy = h * 0.25;
      const heartRx = w * 0.31;
      const heartRy = h * 0.165;

      day16HeartSkyLanterns.forEach((hl, idx) => {
        const p = Math.max(0, Math.min(1, (day16SkyReleaseProgress - hl.delay) / 0.65));
        if (p <= 0) return;
        const ease = 1 - Math.pow(1 - p, 3);
        const targetX = heartCx + hl.nx * heartRx;
        const targetY = heartCy + hl.ny * heartRy + Math.sin(now * 0.0025 + hl.phase) * 3;
        const startY = h * 0.62;
        const currX = heartCx + (targetX - heartCx) * ease;
        const currY = startY + (targetY - startY) * ease;
        const sway = Math.sin(now * 0.0022 + idx) * 0.07;

        drawDay16SingleLantern(day16LCtx, currX, currY, hl.scale * ease, 0.95 * ease, sway);
      });

      if (day16SkyReleaseProgress > 0.45) {
        const textAlpha = Math.min(1, (day16SkyReleaseProgress - 0.45) / 0.45);
        day16LCtx.save();
        day16LCtx.globalAlpha = textAlpha;
        day16LCtx.font = `italic 700 ${Math.round(w * 0.078)}px "Playfair Display", Georgia, serif`;
        day16LCtx.textAlign = 'center';
        day16LCtx.textBaseline = 'middle';
        day16LCtx.shadowBlur = 18;
        day16LCtx.shadowColor = '#f59e0b';
        day16LCtx.fillStyle = '#fef9c3';
        day16LCtx.fillText('P + S', heartCx, heartCy);
        day16LCtx.restore();
      }
    }

    const horizonY = h * 0.56;
    day16LCtx.fillStyle = '#111936';
    day16LCtx.beginPath();
    day16LCtx.moveTo(0, horizonY);
    day16LCtx.lineTo(w * 0.24, horizonY - h * 0.11);
    day16LCtx.lineTo(w * 0.52, horizonY - h * 0.04);
    day16LCtx.lineTo(w * 0.78, horizonY - h * 0.12);
    day16LCtx.lineTo(w, horizonY - h * 0.03);
    day16LCtx.lineTo(w, horizonY + 10);
    day16LCtx.lineTo(0, horizonY + 10);
    day16LCtx.closePath();
    day16LCtx.fill();

    day16LCtx.fillStyle = '#cbd5e1';
    day16LCtx.beginPath();
    day16LCtx.ellipse(w * 0.5, horizonY + 4, w * 0.65, 14, 0, 0, Math.PI * 2);
    day16LCtx.fill();

    drawDay16SnowPine(day16LCtx, w * 0.08, horizonY - 4, 0.72);
    drawDay16SnowPine(day16LCtx, w * 0.22, horizonY - 8, 0.58);
    drawDay16SnowPine(day16LCtx, w * 0.78, horizonY - 8, 0.58);
    drawDay16SnowPine(day16LCtx, w * 0.92, horizonY - 4, 0.72);

    const waterGrad = day16LCtx.createLinearGradient(0, horizonY, 0, h);
    waterGrad.addColorStop(0, '#0c1633');
    waterGrad.addColorStop(0.5, '#131d42');
    waterGrad.addColorStop(1, '#090d21');
    day16LCtx.fillStyle = waterGrad;
    day16LCtx.fillRect(0, horizonY, w, h - horizonY);

    const waterGlow = day16LCtx.createRadialGradient(w * 0.5, h * 0.74, 12, w * 0.5, h * 0.74, w * 0.56);
    waterGlow.addColorStop(0, `rgba(253, 224, 71, ${0.14 + day16FlamePower * 0.38})`);
    waterGlow.addColorStop(0.55, `rgba(245, 158, 11, ${0.07 + day16FlamePower * 0.22})`);
    waterGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    day16LCtx.fillStyle = waterGlow;
    day16LCtx.fillRect(0, horizonY, w, h - horizonY);

    for (let r = 0; r < 14; r++) {
      const ry = horizonY + 14 + r * ((h - horizonY - 20) / 14);
      const rw = (18 + (r % 5) * 14) * (0.45 + day16FlamePower * 0.85);
      const rx = w * 0.5 + Math.sin(now * 0.002 + r * 1.7) * (24 + r * 3);
      day16LCtx.strokeStyle = `rgba(253, 224, 71, ${0.12 + day16FlamePower * 0.26})`;
      day16LCtx.lineWidth = 1.6;
      day16LCtx.beginPath();
      day16LCtx.moveTo(rx - rw * 0.5, ry);
      day16LCtx.lineTo(rx + rw * 0.5, ry);
      day16LCtx.stroke();
    }

    const boatY = h * 0.79;
    drawDay16BoatAndPenguins(day16LCtx, w * 0.5, boatY, now, day16FlamePower);

    const baseLanternY = boatY - 62;
    const stepLiftPx = day16MainLanternLift * (h * 0.16);
    const finalSkyRisePx = day16SkyReleaseProgress * (h * 0.34);
    const lanternX = w * 0.5 + Math.sin(now * 0.0022) * (5 + day16MainLanternLift * 7);
    const lanternY = baseLanternY - stepLiftPx - finalSkyRisePx;
    const lanternScale = 1.08 - day16SkyReleaseProgress * 0.42;
    const lanternSway = Math.sin(now * 0.0025) * 0.06;

    drawDay16SingleLantern(day16LCtx, lanternX, lanternY, lanternScale, day16FlamePower, lanternSway, 'P+S');

    day16RisingExtraLanterns = day16RisingExtraLanterns.filter((rl) => rl.y > -40);
    for (const rl of day16RisingExtraLanterns) {
      rl.y += rl.vy;
      rl.x += Math.sin(now * 0.003 + rl.phase) * 0.65;
      drawDay16SingleLantern(day16LCtx, rl.x, rl.y, rl.scale, 0.92, Math.sin(now * 0.003 + rl.phase) * 0.08);
    }

    day16SparkParticles = day16SparkParticles.filter((sp) => sp.alpha > 0.04);
    for (const sp of day16SparkParticles) {
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.alpha *= 0.93;
      day16LCtx.save();
      day16LCtx.globalAlpha = sp.alpha;
      day16LCtx.fillStyle = sp.color;
      day16LCtx.beginPath();
      day16LCtx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      day16LCtx.fill();
      day16LCtx.restore();
    }

    for (const sf of day16SnowFlakes) {
      sf.y += sf.vy;
      sf.drift += 0.022;
      if (sf.y > 1) {
        sf.y = -0.02;
        sf.x = Math.random();
      }
      const sx = sf.x * w + Math.sin(sf.drift) * 5;
      const sy = sf.y * h;
      day16LCtx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      day16LCtx.beginPath();
      day16LCtx.arc(sx, sy, sf.r, 0, Math.PI * 2);
      day16LCtx.fill();
    }

    day16LanternRafId = requestAnimationFrame(renderDay16LanternScene);
  }

  function showDay16LanternToast(text) {
    if (!day16LanternToast) return;
    day16LanternToast.textContent = text;
    day16LanternToast.classList.remove('visible');
    void day16LanternToast.offsetWidth;
    day16LanternToast.classList.add('visible');
    clearTimeout(day16ToastTimer);
    day16ToastTimer = setTimeout(() => {
      if (day16LanternToast) day16LanternToast.classList.remove('visible');
    }, 4400);
  }

  function addDay16SparkNoteCard(text) {
    if (!day16NotesSection || !day16NotesList) return;
    day16NotesSection.classList.remove('hidden');
    const card = document.createElement('div');
    card.className = 'day16-spark-note-card';
    card.textContent = `🏮 ${text}`;
    day16NotesList.appendChild(card);
  }

  function spawnDay16GoldenSparks() {
    if (!day16LanternWrapper) return;
    const rect = day16LanternWrapper.getBoundingClientRect();
    const cx = (rect.width || 360) * 0.5;
    const cy = (rect.height || 408) * (0.64 - day16MainLanternLift * 0.16);
    const colors = ['#fef08a', '#fde047', '#fb923c', '#ffffff'];
    for (let i = 0; i < 22; i++) {
      const ang = (Math.PI * 2 * i) / 22;
      const spd = 1.4 + Math.random() * 2.8;
      day16SparkParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.8,
        r: 2.2 + Math.random() * 2.4,
        color: colors[i % colors.length],
        alpha: 1,
      });
    }
  }

  function spawnDay16SkyFleet() {
    if (!day16LanternWrapper) return;
    const rect = day16LanternWrapper.getBoundingClientRect();
    const w = rect.width || 360;
    const h = rect.height || 408;
    for (let i = 0; i < 18; i++) {
      day16RisingExtraLanterns.push({
        x: w * (0.1 + Math.random() * 0.8),
        y: h * (0.58 + Math.random() * 0.25),
        vy: -(1.2 + Math.random() * 1.3),
        scale: 0.34 + Math.random() * 0.24,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function launchDay16CelebrationShower(onComplete) {
    if (!day16MagicOverlay || !day16CelebrationCanvas) {
      if (onComplete) onComplete();
      return;
    }
    day16MagicOverlay.classList.add('active');
    const cCtx = day16CelebrationCanvas.getContext('2d');
    day16CelebrationCanvas.width = window.innerWidth;
    day16CelebrationCanvas.height = window.innerHeight;

    const items = Array.from({ length: 44 }, () => ({
      x: Math.random() * day16CelebrationCanvas.width,
      y: day16CelebrationCanvas.height + 20 + Math.random() * 260,
      vy: -(3.2 + Math.random() * 4.2),
      vx: (Math.random() - 0.5) * 2.2,
      emoji: Math.random() > 0.32 ? '🏮' : Math.random() > 0.5 ? DAY16_HEART_EMOJI : '🐧',
      size: 20 + Math.random() * 16,
      rot: (Math.random() - 0.5) * 0.35,
    }));

    const startTime = performance.now();
    let lastTime = startTime;
    function step(now) {
      if (!day16IsActive) {
        day16MagicOverlay.classList.remove('active');
        return;
      }
      const dtScale = Math.min(3, Math.max(0.5, (now - lastTime) / 16.67));
      lastTime = now;
      cCtx.clearRect(0, 0, day16CelebrationCanvas.width, day16CelebrationCanvas.height);
      for (const it of items) {
        it.x += it.vx * dtScale;
        it.y += it.vy * dtScale;
        cCtx.save();
        cCtx.translate(it.x, it.y);
        cCtx.rotate(it.rot);
        cCtx.font = `${it.size}px serif`;
        cCtx.textAlign = 'center';
        cCtx.fillText(it.emoji, 0, 0);
        cCtx.restore();
      }
      if (now - startTime < 2100) {
        day16CelebrationRafId = requestAnimationFrame(step);
      } else {
        day16CelebrationRafId = null;
        day16MagicOverlay.classList.remove('active');
        if (onComplete) onComplete();
      }
    }
    if (day16CelebrationRafId) cancelAnimationFrame(day16CelebrationRafId);
    day16CelebrationRafId = requestAnimationFrame(step);
  }

  function igniteDay16LanternStep() {
    spawnDay16GoldenSparks();

    if (day16UnlockedCount < DAY16_LANTERN_MESSAGES.length) {
      const msg = DAY16_LANTERN_MESSAGES[day16UnlockedCount];
      day16UnlockedCount++;
      try {
        localStorage.setItem(STORAGE_DAY16_PROGRESS_KEY, String(day16UnlockedCount));
      } catch { }

      const ratio = day16UnlockedCount / DAY16_LANTERN_MESSAGES.length;
      day16TargetFlamePower = 0.2 + ratio * 0.8;
      day16TargetLanternLift = ratio * 0.85;

      if (day16CounterText) day16CounterText.textContent = `${day16UnlockedCount}/5`;
      if (day16LanternDots[day16UnlockedCount - 1]) {
        day16LanternDots[day16UnlockedCount - 1].classList.add('lit');
      }

      showDay16LanternToast(msg);
      addDay16SparkNoteCard(msg);

      const isLast = day16UnlockedCount === DAY16_LANTERN_MESSAGES.length;
      playDay16LanternChime(isLast);

      if (isLast) {
        day16IsCompleted = true;
        if (day16LanternWrapper) day16LanternWrapper.classList.add('completed');
        if (day16BtnSpark) day16BtnSpark.textContent = `¡Farolillo en el cielo! 🏮${DAY16_HEART_EMOJI}`;
        spawnDay16SkyFleet();

        clearTimeout(day16RevealTimer);
        day16RevealTimer = setTimeout(() => {
          if (!day16IsActive) return;
          launchDay16CelebrationShower(() => {
            if (!day16IsActive || !day16FinalVoucher) return;
            day16FinalVoucher.classList.remove('hidden');
            day16FinalVoucher.classList.add('final-voucher-anim');
            day16FinalVoucher.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }, 900);
      }
    } else {
      spawnDay16SkyFleet();
      showDay16LanternToast(`¡Nuestros farolillos ya forman un corazón gigante en el cielo por ti! ${DAY16_HEART_EMOJI}🏮`);
      playDay16LanternChime(false);
    }
  }

  function refreshDay16PromisesUI() {
    day16SealedPromises = Array.from(day16PromiseCards)
      .filter((c) => c.classList.contains('sealed'))
      .map((c) => c.dataset.promise);

    if (day16SealedCounterText) {
      day16SealedCounterText.textContent = day16SealedPromises.length === day16PromiseCards.length && day16PromiseCards.length > 0
        ? `5/5 selladas ${DAY16_HEART_EMOJI}✨`
        : `${day16SealedPromises.length}/5 selladas`;
    }
    updateDay16WhatsappHref();
  }

  function syncDay16UIState() {
    let savedCount = 0;
    try {
      const raw = localStorage.getItem(STORAGE_DAY16_PROGRESS_KEY);
      const parsed = raw ? Number(raw) : 0;
      if (Number.isFinite(parsed)) {
        savedCount = Math.max(0, Math.min(DAY16_LANTERN_MESSAGES.length, Math.floor(parsed)));
      }
    } catch { }

    day16UnlockedCount = savedCount;
    day16IsCompleted = day16UnlockedCount >= DAY16_LANTERN_MESSAGES.length;
    const ratio = day16UnlockedCount / DAY16_LANTERN_MESSAGES.length;
    day16TargetFlamePower = day16UnlockedCount > 0 ? 0.2 + ratio * 0.8 : 0.08;
    day16FlamePower = day16TargetFlamePower;
    day16TargetLanternLift = ratio * 0.85;
    day16MainLanternLift = day16TargetLanternLift;
    day16SkyReleaseProgress = day16IsCompleted ? 1 : 0;

    if (day16CounterText) day16CounterText.textContent = `${day16UnlockedCount}/5`;
    day16LanternDots.forEach((dot, idx) => {
      dot.classList.toggle('lit', idx < day16UnlockedCount);
    });
    if (day16LanternWrapper) day16LanternWrapper.classList.toggle('completed', day16IsCompleted);
    if (day16BtnSpark) {
      day16BtnSpark.textContent = day16IsCompleted
        ? `¡Farolillo en el cielo! 🏮${DAY16_HEART_EMOJI}`
        : 'Encender llamita 🏮✨';
    }
    if (day16NotesList && day16NotesSection) {
      day16NotesList.innerHTML = '';
      if (day16UnlockedCount > 0) {
        day16NotesSection.classList.remove('hidden');
        DAY16_LANTERN_MESSAGES.slice(0, day16UnlockedCount).forEach((n) => addDay16SparkNoteCard(n));
      } else {
        day16NotesSection.classList.add('hidden');
      }
    }
    if (day16FinalVoucher) {
      day16FinalVoucher.classList.remove('final-voucher-anim');
      day16FinalVoucher.classList.toggle('hidden', !day16IsCompleted);
    }

    let savedIndices = [];
    try {
      const rawPromises = localStorage.getItem(STORAGE_DAY16_PROMISES_KEY);
      const parsedPromises = rawPromises ? JSON.parse(rawPromises) : [];
      if (Array.isArray(parsedPromises)) savedIndices = parsedPromises;
    } catch { }

    day16PromiseCards.forEach((card, idx) => {
      const isSealed = savedIndices.includes(idx);
      card.classList.toggle('sealed', isSealed);
      const badge = card.querySelector('.day16-promise-seal-badge');
      if (badge) {
        badge.innerHTML = isSealed
          ? `<span>Acepto esta promesa ${DAY16_HEART_EMOJI}</span>`
          : '<span>Toca para encender sello</span><span>✨</span>';
      }
    });

    try {
      const savedNote = localStorage.getItem(STORAGE_DAY16_NOTE_KEY);
      if (day16CustomNoteInput) day16CustomNoteInput.value = savedNote || '';
    } catch { }

    if (day16CopyFeedback) day16CopyFeedback.classList.add('hidden');
    refreshDay16PromisesUI();
  }

  function stopDay16Loops() {
    day16IsActive = false;
    if (day16BgStarsRafId) {
      cancelAnimationFrame(day16BgStarsRafId);
      day16BgStarsRafId = null;
    }
    if (day16LanternRafId) {
      cancelAnimationFrame(day16LanternRafId);
      day16LanternRafId = null;
    }
    if (day16CelebrationRafId) {
      cancelAnimationFrame(day16CelebrationRafId);
      day16CelebrationRafId = null;
    }
    if (day16ToastTimer) {
      clearTimeout(day16ToastTimer);
      day16ToastTimer = null;
    }
    if (day16RevealTimer) {
      clearTimeout(day16RevealTimer);
      day16RevealTimer = null;
    }
    if (day16MagicOverlay) day16MagicOverlay.classList.remove('active');
    if (day16LanternToast) day16LanternToast.classList.remove('visible');
  }

  function resetDay16Lantern() {
    stopDay16Loops();
    day16UnlockedCount = 0;
    day16IsCompleted = false;
    day16FlamePower = 0.08;
    day16TargetFlamePower = 0.08;
    day16MainLanternLift = 0;
    day16TargetLanternLift = 0;
    day16SkyReleaseProgress = 0;
    day16SparkParticles = [];
    day16RisingExtraLanterns = [];
    try {
      localStorage.removeItem(STORAGE_DAY16_PROGRESS_KEY);
      localStorage.removeItem(STORAGE_DAY16_PROMISES_KEY);
      localStorage.removeItem(STORAGE_DAY16_NOTE_KEY);
    } catch { }
    syncDay16UIState();
    day16IsActive = true;
    requestAnimationFrame(() => {
      initDay16BgStars();
      resizeDay16LanternCanvas();
      day16BgStarsRafId = requestAnimationFrame(animateDay16BgStars);
      day16LanternRafId = requestAnimationFrame(renderDay16LanternScene);
    });
    const stageEl = day16LanternView ? day16LanternView.querySelector('.day16-stage') : null;
    if (stageEl) stageEl.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDay16LanternView() {
    stopDay16Loops();
    day16IsActive = true;
    syncDay16UIState();

    const stageEl = day16LanternView ? day16LanternView.querySelector('.day16-stage') : null;
    if (stageEl) stageEl.scrollTop = 0;

    requestAnimationFrame(() => {
      if (!day16IsActive) return;
      initDay16BgStars();
      resizeDay16LanternCanvas();
      day16BgStarsRafId = requestAnimationFrame(animateDay16BgStars);
      day16LanternRafId = requestAnimationFrame(renderDay16LanternScene);
    });

    try {
      playSongForDay(16);
    } catch { }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));
  }

  if (day16BtnSound) {
    day16BtnSound.addEventListener('click', (e) => {
      e.stopPropagation();
      day16SoundEnabled = !day16SoundEnabled;
      day16BtnSound.textContent = day16SoundEnabled ? '🔔' : '🔕';
    });
  }

  if (day16BtnSpark) {
    day16BtnSpark.addEventListener('click', igniteDay16LanternStep);
  }

  if (day16LanternWrapper) {
    day16LanternWrapper.addEventListener('click', igniteDay16LanternStep);
  }

  day16PromiseCards.forEach((card) => {
    card.addEventListener('click', () => {
      const isSealed = card.classList.toggle('sealed');
      const badge = card.querySelector('.day16-promise-seal-badge');
      if (badge) {
        badge.innerHTML = isSealed
          ? `<span>Acepto esta promesa ${DAY16_HEART_EMOJI}</span>`
          : '<span>Toca para encender sello</span><span>✨</span>';
      }

      const sealedIndices = [];
      day16PromiseCards.forEach((c, idx) => {
        if (c.classList.contains('sealed')) sealedIndices.push(idx);
      });
      try {
        localStorage.setItem(STORAGE_DAY16_PROMISES_KEY, JSON.stringify(sealedIndices));
      } catch { }

      refreshDay16PromisesUI();
      if (isSealed) {
        playDay16LanternChime(day16SealedPromises.length === day16PromiseCards.length);
      }
    });
  });

  if (day16CustomNoteInput) {
    day16CustomNoteInput.addEventListener('input', () => {
      try {
        localStorage.setItem(STORAGE_DAY16_NOTE_KEY, day16CustomNoteInput.value);
      } catch { }
      updateDay16WhatsappHref();
    });
  }

  if (day16BtnWhatsapp) {
    day16BtnWhatsapp.addEventListener('click', () => {
      updateDay16WhatsappHref();
      if (!day16LatestWhatsappMessage) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(day16LatestWhatsappMessage).catch(() => { });
        }
      } catch { }
    });
  }

  if (day16BtnCopyMsg) {
    day16BtnCopyMsg.addEventListener('click', async () => {
      updateDay16WhatsappHref();
      if (!day16LatestWhatsappMessage) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(day16LatestWhatsappMessage);
          if (day16CopyFeedback) day16CopyFeedback.classList.remove('hidden');
          return;
        }
      } catch { }
      const helper = document.createElement('textarea');
      helper.value = day16LatestWhatsappMessage;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand('copy');
        if (day16CopyFeedback) day16CopyFeedback.classList.remove('hidden');
      } catch { }
      document.body.removeChild(helper);
    });
  }

  if (day16FsBackBtn) {
    day16FsBackBtn.addEventListener('click', () => {
      playSparkleTap();
      closeModal();
    });
  }

  if (day16ResetBtn) {
    day16ResetBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay16Lantern();
    });
  }

  window.addEventListener('resize', () => {
    if (!day16IsActive) return;
    initDay16BgStars();
    resizeDay16LanternCanvas();
  });

  /* =========================================================
     PUERTA 17 · EL ESPEJO DE OESED DE PINGUINAVIDAD
     ========================================================= */
  const DAY17_MAX_STEPS = 5;
  const DAY17_HEART_EMOJI = String.fromCodePoint(0x2764, 0xFE0F); // ❤️
  const DAY17_PHRASES = [
    'Cuando te miro, veo la magia más pura del invierno: eres increíblemente hermosa tal y como eres.',
    'En tu corazón noble y sincero encontré el hogar más cálido, incluso en las noches más frías.',
    'Tu sonrisa es mi hechizo favorito; con solo verte, todo mi mundo se llena de paz.',
    'Cada día a tu lado se siente como Navidad en Hogwarts: lleno de luz, ternura y momentos inolvidables.',
    'Y en lo más profundo del Espejo de Oesed, veo el deseo más grande de mi corazón: estar siempre contigo.',
  ];
  const DAY17_SKY_WISHES = [
    '🦉 Hedwig te trae un abrazo desde Hogwarts ✨',
    '🌠 Deseo oculto: caminar de tu manita siempre 💛',
    '❄️ Contigo hasta el invierno más frío es cálido 🐧',
    '✨ Eres mi estrella favorita de esta Pinguinavidad',
    `🪄 Travesura realizada... ¡te pinguiamo infinito! ${DAY17_HEART_EMOJI}`,
  ];
  const DAY17_PENGUIN_COMPLIMENTS = [
    '🐧 Abrazito pingüino con latido enviado 💛',
    '🪄 Expecto Patronum: mi luz más feliz eres tú ✨',
    '❄️ Eres mi lugar favorito en todo el universo 💛',
    `${DAY17_HEART_EMOJI} Qué suerte tan bonita tengo de tenerte`,
    '🐧 ¡Te pinguiamo más allá de todas las estrellas! ✨',
  ];
  const DAY17_CANDLE_CONFIGS = [
    { left: '22%', top: '12%', w: 7, h: 24, halo: 66, depth: 'depth-back', op: 0.75, dur: 5.4, delay: 0.2 },
    { right: '22%', top: '14%', w: 7, h: 25, halo: 68, depth: 'depth-back', op: 0.75, dur: 5.1, delay: 0.9 },
    { left: '16%', top: '62%', w: 8, h: 26, halo: 72, depth: 'depth-back', op: 0.78, dur: 4.9, delay: 1.3 },
    { right: '16%', top: '60%', w: 8, h: 26, halo: 72, depth: 'depth-back', op: 0.78, dur: 5.3, delay: 0.5 },
    { left: '10%', top: '24%', w: 9, h: 32, halo: 92, depth: 'depth-mid', op: 0.92, dur: 4.6, delay: 0.4 },
    { right: '10%', top: '25%', w: 9, h: 32, halo: 92, depth: 'depth-mid', op: 0.92, dur: 4.8, delay: 1.0 },
    { left: '9%', top: '48%', w: 10, h: 34, halo: 98, depth: 'depth-mid', op: 0.95, dur: 4.4, delay: 0.7 },
    { right: '9%', top: '49%', w: 10, h: 34, halo: 98, depth: 'depth-mid', op: 0.95, dur: 4.7, delay: 1.2 },
    { left: '14%', top: '74%', w: 11, h: 38, halo: 110, depth: 'depth-front', op: 1.0, dur: 4.2, delay: 0.3 },
    { right: '14%', top: '74%', w: 11, h: 38, halo: 110, depth: 'depth-front', op: 1.0, dur: 4.5, delay: 0.8 },
  ];

  const day17FrostCtx = day17FrostCanvas ? day17FrostCanvas.getContext('2d') : null;
  const day17SnowCtx = day17SnowCanvas ? day17SnowCanvas.getContext('2d') : null;
  const day17MagicCtx = day17MagicCanvas ? day17MagicCanvas.getContext('2d') : null;

  let day17IsActive = false;
  let day17LumosTriggered = false;
  let day17CurrentStep = 0;
  let day17IsRevealed = false;
  let day17LastStepTime = 0;
  let day17IsRubbing = false;
  let day17RubDistance = 0;
  let day17LastPointer = null;
  let day17CelebrationInterval = null;
  let day17SnitchLoopTimer = null;
  let day17SnitchAnimId = null;
  let day17AnimRafId = null;
  let day17ParallaxRafId = null;
  let day17OpenEnvelopeTimer = null;
  let day17LumosFrostTimer = null;
  let day17RevealEnvelopeTimer = null;
  let day17DownloadToastTimer = null;
  let day17IsArchTranslated = false;
  let day17PenguinTapIndex = 0;
  let day17SavedCustomWish = '';
  let day17LastWandTrailTime = 0;
  let day17AudioCtx = null;

  let day17Snowflakes = [];
  let day17Particles = [];
  let day17ShootingStars = [];
  let day17TargetPx = 0;
  let day17TargetPy = 0;
  let day17CurPx = 0;
  let day17CurPy = 0;
  let day17LatestWhatsappMessage = '';

  function ensureDay17AudioCtx() {
    if (!day17AudioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      day17AudioCtx = new AC();
    }
    if (day17AudioCtx.state === 'suspended') {
      day17AudioCtx.resume().catch(() => { });
    }
    return day17AudioCtx;
  }

  function playDay17MagicTone(notes, duration = 0.7) {
    try {
      const ctx = ensureDay17AudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.07);
        gain.gain.setValueAtTime(0.001, now + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.05, now + i * 0.07 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + duration + 0.05);
      });
    } catch { }
  }

  function encodeDay17WhatsappTextWithEmojis(rawText) {
    const cleanWithHearts = String(rawText)
      .replace(/\uFFFD/g, DAY17_HEART_EMOJI)
      .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, DAY17_HEART_EMOJI)
      .replace(/[\uD800-\uDFFF]/g, DAY17_HEART_EMOJI);
    return encodeURIComponent(cleanWithHearts);
  }

  function buildDay17WhatsappMessage() {
    const customText = day17WaMessageInput ? day17WaMessageInput.value.trim() : '';
    const body = customText
      ? `${customText} ${DAY17_HEART_EMOJI}`
      : `¡Acabo de abrir el Espejo de Oesed del Día 17 ("Pinguinavidad") y me encantó muchísimo! ${DAY17_HEART_EMOJI}`;
    const lines = [
      `Hola mi amor Pinguibaby ${DAY17_HEART_EMOJI}`,
      body,
    ];
    if (day17SavedCustomWish) {
      lines.push(`${DAY17_HEART_EMOJI} Mi deseo grabado en el espejo: “${day17SavedCustomWish}”`);
    }
    lines.push(`¡Te pinguiamo muchísimo! ${DAY17_HEART_EMOJI}${DAY17_HEART_EMOJI}${DAY17_HEART_EMOJI}`);
    return lines.join('\n');
  }

  function updateDay17WhatsappHref() {
    day17LatestWhatsappMessage = buildDay17WhatsappMessage();
    const encoded = encodeDay17WhatsappTextWithEmojis(day17LatestWhatsappMessage);
    const phoneClean = String(WHATSAPP_PHONE || '').replace(/\D/g, '');
    const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const base = isMobile ? 'https://api.whatsapp.com/send/' : 'https://web.whatsapp.com/send';
    const url = phoneClean
      ? `${base}?phone=${phoneClean}&text=${encoded}`
      : `${base}?text=${encoded}`;
    if (day17SendWhatsappBtn) day17SendWhatsappBtn.href = url;
    return url;
  }

  function spawnDay17GoldenTrail(x, y, count = 5) {
    const colors = ['#fff6cc', '#ffd166', '#f5b942', '#e0f2fe'];
    for (let i = 0; i < count; i++) {
      day17Particles.push({
        kind: 'spark',
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 1.8,
        vy: (Math.random() - 0.5) * 1.8 - 0.5,
        size: 1.5 + Math.random() * 2.6,
        alpha: 1,
        decay: 0.025 + Math.random() * 0.02,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  }

  function spawnDay17HeartOrStar(x, y, burst = false) {
    const isHeart = Math.random() < 0.62;
    const heartColors = ['#f6c84c', '#fb7185', '#e11d48', '#34d399', '#fde047'];
    if (isHeart) {
      day17Particles.push({
        kind: 'heart',
        x: x + (Math.random() - 0.5) * (burst ? 160 : 40),
        y: y + (Math.random() - 0.5) * (burst ? 110 : 30),
        vx: (Math.random() - 0.5) * (burst ? 2.6 : 1.0),
        vy: -(0.9 + Math.random() * (burst ? 2.4 : 1.4)),
        size: 8 + Math.random() * 10,
        alpha: 1,
        decay: 0.006 + Math.random() * 0.004,
        wobble: Math.random() * Math.PI * 2,
        color: heartColors[Math.floor(Math.random() * heartColors.length)],
      });
    } else {
      day17Particles.push({
        kind: 'star',
        x: x + (Math.random() - 0.5) * (burst ? 190 : 35),
        y: y + (Math.random() - 0.5) * (burst ? 140 : 35),
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(0.6 + Math.random() * 1.4),
        size: 4.5 + Math.random() * 5.5,
        alpha: 1,
        decay: 0.01 + Math.random() * 0.008,
        color: Math.random() > 0.3 ? '#ffe285' : '#fff8dc',
      });
    }
  }

  function spawnDay17ShootingStar(originX, originY) {
    const fromLeft = originX < window.innerWidth * 0.5;
    day17ShootingStars.push({
      x: originX,
      y: originY,
      vx: (fromLeft ? 1 : -1) * (8 + Math.random() * 5),
      vy: 2.6 + Math.random() * 2.4,
      len: 75 + Math.random() * 45,
      alpha: 1,
      decay: 0.022,
    });
  }

  function showDay17SkyToast(x, y, text) {
    if (!day17MirrorView) return;
    const toast = document.createElement('div');
    toast.className = 'day17-sky-wish-toast';
    const safeX = Math.max(125, Math.min(window.innerWidth - 125, x));
    const safeY = Math.max(72, Math.min(window.innerHeight - 70, y));
    toast.style.left = `${safeX}px`;
    toast.style.top = `${safeY}px`;
    toast.textContent = text;
    day17MirrorView.appendChild(toast);
    setTimeout(() => toast.remove(), 2650);
  }

  function buildDay17Candles() {
    if (!day17CandlesContainer) return;
    day17CandlesContainer.innerHTML = '';
    DAY17_CANDLE_CONFIGS.forEach((c) => {
      const el = document.createElement('div');
      el.className = `day17-candle-wrap ${c.depth}`;
      if (c.left) el.style.left = c.left;
      if (c.right) el.style.right = c.right;
      el.style.top = c.top;
      el.style.setProperty('--w', `${c.w}px`);
      el.style.setProperty('--h', `${c.h}px`);
      el.style.setProperty('--halo', `${c.halo}px`);
      el.style.setProperty('--op', String(c.op));
      el.style.setProperty('--dur', `${c.dur}s`);
      el.style.setProperty('--delay', `${c.delay}s`);
      el.innerHTML = `
        <div class="day17-candle-body">
          <div class="day17-candle-halo"></div>
          <div class="day17-candle-flame"></div>
        </div>
      `;
      el.addEventListener('click', (ev) => {
        if (!day17IsActive) return;
        ev.stopPropagation();
        el.classList.remove('flare');
        void el.offsetWidth;
        el.classList.add('flare');
        setTimeout(() => el.classList.remove('flare'), 420);
        spawnDay17GoldenTrail(ev.clientX, ev.clientY, 14);
        playDay17MagicTone([783.99, 1046.5], 0.45);
      });
      day17CandlesContainer.appendChild(el);
    });
  }

  function igniteDay17CandlesSequentially() {
    if (!day17CandlesContainer) return;
    const candles = day17CandlesContainer.querySelectorAll('.day17-candle-wrap');
    candles.forEach((candle, idx) => {
      setTimeout(() => {
        if (!day17IsActive || !day17LumosTriggered) return;
        candle.classList.add('lit');
      }, 180 + idx * 120);
    });
  }

  function drawDay17RealisticFrost() {
    if (!day17FrostCanvasWrap || !day17FrostCanvas || !day17FrostCtx) return;
    const rect = day17FrostCanvasWrap.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width || 194));
    const h = Math.max(1, Math.floor(rect.height || 223));
    day17FrostCanvas.width = w;
    day17FrostCanvas.height = h;

    day17FrostCtx.globalCompositeOperation = 'source-over';
    day17FrostCtx.clearRect(0, 0, w, h);

    const bgGrad = day17FrostCtx.createRadialGradient(w * 0.5, h * 0.52, w * 0.08, w * 0.5, h * 0.52, Math.max(w, h) * 0.64);
    bgGrad.addColorStop(0, 'rgba(220, 240, 255, 0.54)');
    bgGrad.addColorStop(0.55, 'rgba(192, 224, 248, 0.78)');
    bgGrad.addColorStop(0.84, 'rgba(226, 244, 255, 0.92)');
    bgGrad.addColorStop(1, 'rgba(244, 250, 255, 0.98)');
    day17FrostCtx.fillStyle = bgGrad;
    day17FrostCtx.fillRect(0, 0, w, h);

    for (let i = 0; i < 260; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const distEdge = Math.hypot((x - w * 0.5) / (w * 0.5), (y - h * 0.55) / (h * 0.55));
      const r = 0.8 + Math.random() * (distEdge > 0.65 ? 3.2 : 1.8);
      const alpha = distEdge > 0.65 ? 0.22 + Math.random() * 0.42 : 0.08 + Math.random() * 0.16;
      day17FrostCtx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
      day17FrostCtx.beginPath();
      day17FrostCtx.arc(x, y, r, 0, Math.PI * 2);
      day17FrostCtx.fill();
    }

    day17FrostCtx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    day17FrostCtx.lineCap = 'round';
    for (let i = 0; i < 36; i++) {
      const ang = (i / 36) * Math.PI * 2;
      const startR = 0.52;
      const endR = 0.3 + Math.random() * 0.12;
      const x1 = w * 0.5 + Math.cos(ang) * (w * startR);
      const y1 = h * 0.54 + Math.sin(ang) * (h * startR);
      const x2 = w * 0.5 + Math.cos(ang) * (w * endR);
      const y2 = h * 0.54 + Math.sin(ang) * (h * endR);

      day17FrostCtx.lineWidth = 0.95;
      day17FrostCtx.beginPath();
      day17FrostCtx.moveTo(x1, y1);
      day17FrostCtx.lineTo(x2, y2);
      day17FrostCtx.stroke();

      [0.35, 0.65].forEach((t) => {
        const mx = x1 + (x2 - x1) * t;
        const my = y1 + (y2 - y1) * t;
        const len = 6 + Math.random() * 7;
        day17FrostCtx.lineWidth = 0.7;
        day17FrostCtx.beginPath();
        day17FrostCtx.moveTo(mx, my);
        day17FrostCtx.lineTo(mx + Math.cos(ang + 0.55) * len, my + Math.sin(ang + 0.55) * len);
        day17FrostCtx.moveTo(mx, my);
        day17FrostCtx.lineTo(mx + Math.cos(ang - 0.55) * len, my + Math.sin(ang - 0.55) * len);
        day17FrostCtx.stroke();
      });
    }

    for (let i = 0; i < 18; i++) {
      const sx = Math.random() * w;
      const sy = Math.random() * h;
      const sr = 2 + Math.random() * 3;
      day17FrostCtx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      day17FrostCtx.beginPath();
      day17FrostCtx.moveTo(sx, sy - sr);
      day17FrostCtx.lineTo(sx + sr * 0.3, sy - sr * 0.3);
      day17FrostCtx.lineTo(sx + sr, sy);
      day17FrostCtx.lineTo(sx + sr * 0.3, sy + sr * 0.3);
      day17FrostCtx.lineTo(sx, sy + sr);
      day17FrostCtx.lineTo(sx - sr * 0.3, sy + sr * 0.3);
      day17FrostCtx.lineTo(sx - sr, sy);
      day17FrostCtx.lineTo(sx - sr * 0.3, sy - sr * 0.3);
      day17FrostCtx.closePath();
      day17FrostCtx.fill();
    }
  }

  function meltDay17FrostAt(localX, localY, radius = 26) {
    if (!day17FrostCtx) return;
    day17FrostCtx.save();
    day17FrostCtx.globalCompositeOperation = 'destination-out';
    const grad = day17FrostCtx.createRadialGradient(localX, localY, radius * 0.15, localX, localY, radius);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
    grad.addColorStop(0.6, 'rgba(0, 0, 0, 0.4)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    day17FrostCtx.fillStyle = grad;
    day17FrostCtx.beginPath();
    day17FrostCtx.arc(localX, localY, radius, 0, Math.PI * 2);
    day17FrostCtx.fill();
    day17FrostCtx.restore();
  }

  function drawDay17Heart(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(x, y + topCurveHeight);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 1.18, x, y + size);
    ctx.bezierCurveTo(x, y + (size + topCurveHeight) / 1.18, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawDay17Star(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? size : size * 0.35;
      const angle = (i * Math.PI) / 4;
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function resizeDay17Canvases() {
    if (!day17SnowCanvas || !day17MagicCanvas) return;
    day17SnowCanvas.width = window.innerWidth;
    day17SnowCanvas.height = window.innerHeight;
    day17MagicCanvas.width = window.innerWidth;
    day17MagicCanvas.height = window.innerHeight;
    if (!day17IsRevealed && day17CurrentStep === 0) {
      drawDay17RealisticFrost();
    }
  }

  function initDay17Snow() {
    day17Snowflakes = [];
    const count = window.innerWidth < 600 ? 55 : 90;
    for (let i = 0; i < count; i++) {
      day17Snowflakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 0.9 + Math.random() * 2.1,
        vy: 0.35 + Math.random() * 0.85,
        vx: (Math.random() - 0.5) * 0.4,
        alpha: 0.25 + Math.random() * 0.55,
        gold: Math.random() < 0.18,
      });
    }
  }

  function animateDay17Loop() {
    if (!day17IsActive || !day17SnowCtx || !day17MagicCtx) return;

    day17SnowCtx.clearRect(0, 0, day17SnowCanvas.width, day17SnowCanvas.height);
    for (const f of day17Snowflakes) {
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.y * 0.012) * 0.18;
      if (f.y > day17SnowCanvas.height + 6) {
        f.y = -6;
        f.x = Math.random() * day17SnowCanvas.width;
      }
      day17SnowCtx.fillStyle = f.gold
        ? `rgba(255, 224, 130, ${f.alpha})`
        : `rgba(235, 244, 255, ${f.alpha})`;
      day17SnowCtx.beginPath();
      day17SnowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      day17SnowCtx.fill();
    }

    day17MagicCtx.clearRect(0, 0, day17MagicCanvas.width, day17MagicCanvas.height);
    for (let i = day17Particles.length - 1; i >= 0; i--) {
      const p = day17Particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        day17Particles.splice(i, 1);
        continue;
      }
      if (p.kind === 'heart') {
        p.wobble += 0.05;
        p.x += Math.sin(p.wobble) * 0.5;
        drawDay17Heart(day17MagicCtx, p.x, p.y, p.size, p.color, p.alpha);
      } else if (p.kind === 'star') {
        drawDay17Star(day17MagicCtx, p.x, p.y, p.size, p.color, p.alpha);
      } else {
        day17MagicCtx.save();
        day17MagicCtx.globalAlpha = Math.max(0, p.alpha);
        day17MagicCtx.fillStyle = p.color;
        day17MagicCtx.shadowColor = p.color;
        day17MagicCtx.shadowBlur = 7;
        day17MagicCtx.beginPath();
        day17MagicCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        day17MagicCtx.fill();
        day17MagicCtx.restore();
      }
    }

    for (let i = day17ShootingStars.length - 1; i >= 0; i--) {
      const st = day17ShootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.alpha -= st.decay;
      if (st.alpha <= 0) {
        day17ShootingStars.splice(i, 1);
        continue;
      }
      const mag = Math.hypot(st.vx, st.vy) || 1;
      const tailX = st.x - (st.vx / mag) * st.len;
      const tailY = st.y - (st.vy / mag) * st.len;
      const grad = day17MagicCtx.createLinearGradient(st.x, st.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255, 250, 224, ${st.alpha})`);
      grad.addColorStop(0.4, `rgba(255, 214, 112, ${st.alpha * 0.7})`);
      grad.addColorStop(1, 'rgba(255, 214, 112, 0)');
      day17MagicCtx.save();
      day17MagicCtx.strokeStyle = grad;
      day17MagicCtx.lineWidth = 2.6;
      day17MagicCtx.lineCap = 'round';
      day17MagicCtx.beginPath();
      day17MagicCtx.moveTo(st.x, st.y);
      day17MagicCtx.lineTo(tailX, tailY);
      day17MagicCtx.stroke();
      drawDay17Star(day17MagicCtx, st.x, st.y, 6, '#fffbe6', st.alpha);
      day17MagicCtx.restore();
    }

    day17AnimRafId = requestAnimationFrame(animateDay17Loop);
  }

  function updateDay17ParallaxLoop() {
    if (!day17IsActive) return;
    day17CurPx += (day17TargetPx - day17CurPx) * 0.08;
    day17CurPy += (day17TargetPy - day17CurPy) * 0.08;
    if (day17MirrorView) {
      day17MirrorView.style.setProperty('--px', `${day17CurPx.toFixed(2)}px`);
      day17MirrorView.style.setProperty('--py', `${day17CurPy.toFixed(2)}px`);
    }
    if (day17LumosTriggered && day17MirrorStage) {
      const rotY = (day17CurPx / 18) * 3.8;
      const rotX = -(day17CurPy / 18) * 3.2;
      day17MirrorStage.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    }
    day17ParallaxRafId = requestAnimationFrame(updateDay17ParallaxLoop);
  }

  function triggerDay17LightWave() {
    if (!day17LightWave) return;
    day17LightWave.classList.remove('burst');
    void day17LightWave.offsetWidth;
    day17LightWave.classList.add('burst');
  }

  function launchDay17GoldenSnitch() {
    if (!day17GoldenSnitch || !day17IsActive) return;
    if (day17SnitchAnimId) cancelAnimationFrame(day17SnitchAnimId);
    const startTime = performance.now();
    const duration = 5600;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    day17GoldenSnitch.style.opacity = '1';
    day17GoldenSnitch.classList.add('catchable');

    function stepSnitch(now) {
      if (!day17IsActive) {
        day17GoldenSnitch.style.opacity = '0';
        day17GoldenSnitch.classList.remove('catchable');
        day17SnitchAnimId = null;
        return;
      }
      const t = Math.min(1, (now - startTime) / duration);
      const x = -80 + t * (vw + 160);
      const y = vh * 0.32 - Math.sin(t * Math.PI * 2.2) * (vh * 0.12) - t * (vh * 0.06);
      const rot = Math.cos(t * Math.PI * 2.2) * 14;

      day17GoldenSnitch.style.left = `${x}px`;
      day17GoldenSnitch.style.top = `${y}px`;
      day17GoldenSnitch.style.transform = `rotate(${rot}deg)`;

      if (Math.random() < 0.75) spawnDay17GoldenTrail(x + 30, y + 20, 2);
      if (Math.random() < 0.32) spawnDay17HeartOrStar(x + 30, y + 20, false);

      if (t < 1) {
        day17SnitchAnimId = requestAnimationFrame(stepSnitch);
      } else {
        day17GoldenSnitch.style.opacity = '0';
        day17GoldenSnitch.classList.remove('catchable');
        day17SnitchAnimId = null;
      }
    }
    toast.className = 'day17-snitch-prize-toast';
    toast.innerHTML = `
      <p class="day17-snitch-prize-kicker">🏆 ¡Atrapaste la Snitch Dorada! 🏆</p>
      <p class="day17-snitch-prize-body">
        +150 puntos para tu corazón y un <strong>vale mágico</strong> por un abrazo gigante, muchos besitos y un deseo extra de Pinguinavidad 💛🐧✨
      </p>
    `;
    day17MirrorView.appendChild(toast);
    setTimeout(() => toast.remove(), 4650);
  }

  function castDay17Lumos() {
    if (!day17IsActive || day17LumosTriggered) return;
    day17LumosTriggered = true;
    playDay17MagicTone([392, 523.25, 659.25, 783.99], 1.1);
    try {
      if (bgMusic && bgMusic.paused) playSongForDay(17);
    } catch { }
    triggerDay17LightWave();
    if (day17LumosOverlay) day17LumosOverlay.classList.add('hidden-lumos');
    if (day17MirrorView) day17MirrorView.classList.add('lumos-active');
    igniteDay17CandlesSequentially();
    clearTimeout(day17LumosFrostTimer);
    day17LumosFrostTimer = setTimeout(drawDay17RealisticFrost, 80);
  }

  function triggerDay17Climax() {
    day17IsRevealed = true;
    playDay17MagicTone([523.25, 659.25, 783.99, 987.77, 1046.5], 1.4);

    if (day17FrostCanvasWrap) {
      day17FrostCanvasWrap.style.opacity = '0';
      day17FrostCanvasWrap.style.pointerEvents = 'none';
    }
    if (day17MirrorStage) day17MirrorStage.classList.add('revealed');
    if (day17InnerPenguinsGroup) day17InnerPenguinsGroup.classList.add('interactive-penguins');
    triggerDay17LightWave();

    launchDay17GoldenSnitch();
    if (day17SnitchLoopTimer) clearInterval(day17SnitchLoopTimer);
    day17SnitchLoopTimer = setInterval(() => {
      if (
        day17IsActive &&
        day17IsRevealed &&
        day17LetterModal &&
        day17LetterModal.classList.contains('hidden') &&
        day17WishModal &&
        day17WishModal.classList.contains('hidden') &&
        !day17SnitchAnimId
      ) {
        launchDay17GoldenSnitch();
      }
    }, 18000);

    if (day17FrostCanvasWrap) {
      const rect = day17FrostCanvasWrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      for (let i = 0; i < 32; i++) {
        spawnDay17HeartOrStar(cx, cy, true);
      }
    }

    if (day17CelebrationInterval) clearInterval(day17CelebrationInterval);
    day17CelebrationInterval = setInterval(() => {
      if (!day17IsActive || !day17FrostCanvasWrap) return;
      const r = day17FrostCanvasWrap.getBoundingClientRect();
      spawnDay17HeartOrStar(r.left + r.width / 2, r.top + r.height * 0.55, false);
    }, 320);

    clearTimeout(day17RevealEnvelopeTimer);
    day17RevealEnvelopeTimer = setTimeout(() => {
      if (!day17IsActive || !day17IsRevealed || !day17EnvelopeSection) return;
      day17EnvelopeSection.classList.remove('hidden');
      day17EnvelopeSection.classList.add('day17-ink-reveal');
    }, 1000);
  }

  function advanceDay17Step(clientX, clientY) {
    if (!day17IsActive || day17IsRevealed || day17CurrentStep >= DAY17_MAX_STEPS) return;
    const now = Date.now();
    if (now - day17LastStepTime < 280) return;
    day17LastStepTime = now;
    day17CurrentStep++;

    if (day17SubtleHint) day17SubtleHint.style.display = 'none';
    if (day17PhraseCard) day17PhraseCard.classList.remove('hidden');

    spawnDay17GoldenTrail(clientX, clientY, 16);

    const rem = 1 - day17CurrentStep / DAY17_MAX_STEPS;
    if (day17FrostCanvasWrap) {
      day17FrostCanvasWrap.style.opacity = Math.max(0, rem + 0.08).toFixed(2);
    }

    const blurPx = Math.max(0, 4 - day17CurrentStep * 0.9);
    if (day17InnerPenguinsGroup) {
      day17InnerPenguinsGroup.style.filter = `blur(${blurPx.toFixed(1)}px) brightness(${(0.84 + day17CurrentStep * 0.044).toFixed(2)})`;
      day17InnerPenguinsGroup.style.opacity = Math.min(1, 0.78 + day17CurrentStep * 0.045).toFixed(2);
    }

    const glowRatio = day17CurrentStep / DAY17_MAX_STEPS;
    [day17ArchInscription, day17ArchSubInscription].forEach((el) => {
      if (!el) return;
      el.style.opacity = (0.45 + glowRatio * 0.55).toFixed(2);
      el.style.fill = day17CurrentStep >= 4 ? '#fff6cc' : '#f2c96b';
      el.style.filter = `drop-shadow(0 0 ${(glowRatio * 8).toFixed(1)}px rgba(255, 214, 102, ${glowRatio.toFixed(2)}))`;
    });

    day17StarSteps.forEach((s, idx) => {
      if (idx < day17CurrentStep) {
        s.classList.add('is-lit');
      }
    });

    if (day17PhraseCard) {
      day17PhraseCard.classList.remove('day17-ink-reveal');
      void day17PhraseCard.offsetWidth;
      if (day17PhraseBadge) day17PhraseBadge.textContent = `✨ Destello ${day17CurrentStep} de ${DAY17_MAX_STEPS} ✨`;
      if (day17EnchantedPhrase) day17EnchantedPhrase.textContent = `“${DAY17_PHRASES[day17CurrentStep - 1]}”`;
      day17PhraseCard.classList.add('day17-ink-reveal');
    }

    if (day17CurrentStep < DAY17_MAX_STEPS) {
      playDay17MagicTone([440 + day17CurrentStep * 48, 659.25 + day17CurrentStep * 32], 0.55);
    } else {
      triggerDay17Climax();
    }
  }

  function resetDay17MirrorState(keepLumos = false) {
    day17IsRevealed = false;
    day17CurrentStep = 0;
    day17SavedCustomWish = '';
    day17IsArchTranslated = false;
    if (day17ArchInscriptionPath) {
      day17ArchInscriptionPath.textContent = 'ERISED STRA EHRU OYT UBE CAFRU OYT ON WOHSI';
    }
    if (day17CelebrationInterval) {
      clearInterval(day17CelebrationInterval);
      day17CelebrationInterval = null;
    }
    if (day17SnitchLoopTimer) {
      clearInterval(day17SnitchLoopTimer);
      day17SnitchLoopTimer = null;
    }
    if (day17SnitchAnimId) {
      cancelAnimationFrame(day17SnitchAnimId);
      day17SnitchAnimId = null;
    }
    clearTimeout(day17OpenEnvelopeTimer);
    clearTimeout(day17RevealEnvelopeTimer);
    if (day17GoldenSnitch) {
      day17GoldenSnitch.style.opacity = '0';
      day17GoldenSnitch.classList.remove('catchable');
    }
    if (day17PostalCustomWishWrap) day17PostalCustomWishWrap.classList.add('hidden');
    if (day17ArchSubPath) {
      day17ArchSubPath.textContent = 'El deseo más profundo de mi corazón: estar siempre contigo • P + S';
    }
    if (day17LetterModal) day17LetterModal.classList.add('hidden');
    if (day17WishModal) day17WishModal.classList.add('hidden');
    if (day17HogwartsEnvelope) day17HogwartsEnvelope.classList.remove('opening');
    if (day17EnvelopeSection) {
      day17EnvelopeSection.classList.add('hidden');
      day17EnvelopeSection.classList.remove('day17-ink-reveal');
    }
    if (day17MirrorStage) {
      day17MirrorStage.classList.remove('revealed');
      day17MirrorStage.style.transform = '';
    }
    if (day17InnerPenguinsGroup) {
      day17InnerPenguinsGroup.classList.remove('interactive-penguins', 'snuggle-pop');
      day17InnerPenguinsGroup.style.filter = 'blur(4px) brightness(0.84)';
      day17InnerPenguinsGroup.style.opacity = '0.78';
    }
    if (day17FrostCanvasWrap) {
      day17FrostCanvasWrap.style.opacity = '1';
      day17FrostCanvasWrap.style.pointerEvents = 'auto';
    }
    [day17ArchInscription, day17ArchSubInscription].forEach((el) => {
      if (!el) return;
      el.style.opacity = '0.45';
      el.style.fill = '#6e4714';
      el.style.filter = 'none';
    });
    day17StarSteps.forEach((s) => s.classList.remove('is-lit'));
    if (day17PhraseCard) day17PhraseCard.classList.add('hidden');
    if (day17SubtleHint) day17SubtleHint.style.display = 'block';
    if (day17WaMessageInput) day17WaMessageInput.value = '';
    if (day17CustomWishInput) day17CustomWishInput.value = '';
    updateDay17WhatsappHref();

    if (!keepLumos) {
      day17LumosTriggered = false;
      if (day17MirrorView) day17MirrorView.classList.remove('lumos-active');
      if (day17LumosOverlay) day17LumosOverlay.classList.remove('hidden-lumos');
      if (day17CandlesContainer) {
        day17CandlesContainer.querySelectorAll('.day17-candle-wrap').forEach((c) => c.classList.remove('lit'));
      }
    }
    drawDay17RealisticFrost();
  }

  function stopDay17Loops() {
    day17IsActive = false;
    if (day17AnimRafId) {
      cancelAnimationFrame(day17AnimRafId);
      day17AnimRafId = null;
    }
    if (day17ParallaxRafId) {
      cancelAnimationFrame(day17ParallaxRafId);
      day17ParallaxRafId = null;
    }
    if (day17CelebrationInterval) {
      clearInterval(day17CelebrationInterval);
      day17CelebrationInterval = null;
    }
    if (day17SnitchLoopTimer) {
      clearInterval(day17SnitchLoopTimer);
      day17SnitchLoopTimer = null;
    }
    if (day17SnitchAnimId) {
      cancelAnimationFrame(day17SnitchAnimId);
      day17SnitchAnimId = null;
    }
    clearTimeout(day17OpenEnvelopeTimer);
    clearTimeout(day17LumosFrostTimer);
    clearTimeout(day17RevealEnvelopeTimer);
    clearTimeout(day17DownloadToastTimer);
    if (day17GoldenSnitch) {
      day17GoldenSnitch.style.opacity = '0';
      day17GoldenSnitch.classList.remove('catchable');
    }
    if (day17LetterModal) day17LetterModal.classList.add('hidden');
    if (day17WishModal) day17WishModal.classList.add('hidden');
  }

  function openDay17MirrorView() {
    stopDay17Loops();
    day17IsActive = true;
    day17Particles = [];
    day17ShootingStars = [];

    buildDay17Candles();
    resetDay17MirrorState(false);

    try {
      playSongForDay(17);
    } catch { }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));

    requestAnimationFrame(() => {
      if (!day17IsActive) return;
      resizeDay17Canvases();
      initDay17Snow();
      drawDay17RealisticFrost();
      day17AnimRafId = requestAnimationFrame(animateDay17Loop);
      day17ParallaxRafId = requestAnimationFrame(updateDay17ParallaxLoop);
    });
  }

  function day17RoundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  async function downloadDay17OfficialPostal() {
    try {
      playDay17MagicTone([523.25, 659.25, 783.99, 1046.5], 0.8);
      const W = 1080;
      const H = 1620;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const bg = ctx.createRadialGradient(W / 2, H * 0.25, 80, W / 2, H / 2, H * 0.8);
      bg.addColorStop(0, '#19203d');
      bg.addColorStop(0.6, '#101429');
      bg.addColorStop(1, '#0a0e1f');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = '#d9b25f';
      ctx.lineWidth = 4;
      day17RoundRectPath(ctx, 36, 36, W - 72, H - 72, 34);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(217, 178, 95, 0.62)';
      ctx.lineWidth = 2;
      day17RoundRectPath(ctx, 52, 52, W - 104, H - 104, 24);
      ctx.stroke();

      function drawCornerFiligree(cx, cy, sx, sy) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(sx, sy);
        ctx.strokeStyle = '#e5bf69';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(0, 95);
        ctx.quadraticCurveTo(8, 22, 95, 0);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(24, 24, 14, 0, Math.PI * 1.5);
        ctx.stroke();
        ctx.fillStyle = '#f7dc8d';
        ctx.beginPath();
        ctx.arc(16, 16, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      drawCornerFiligree(56, 56, 1, 1);
      drawCornerFiligree(W - 56, 56, -1, 1);
      drawCornerFiligree(56, H - 56, 1, -1);
      drawCornerFiligree(W - 56, H - 56, -1, -1);

      function drawHollyCluster(hx, hy, sc = 1) {
        ctx.save();
        ctx.translate(hx, hy);
        ctx.scale(sc, sc);
        ctx.fillStyle = '#15803d';
        ctx.strokeStyle = '#052e16';
        ctx.lineWidth = 2;
        [-0.7, 0.5, 2.3].forEach((rot) => {
          ctx.save();
          ctx.rotate(rot);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(-22, -16, -34, 0);
          ctx.quadraticCurveTo(-22, 16, 0, 0);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        });
        [[-6, -4], [7, 2], [-2, 8]].forEach(([bx, by]) => {
          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fecaca';
          ctx.beginPath();
          ctx.arc(bx - 2, by - 2, 2, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }
      drawHollyCluster(132, 138, 1.05);
      drawHollyCluster(W - 132, 138, 1.05);
      drawHollyCluster(138, H - 150, 0.95);
      drawHollyCluster(W - 138, H - 150, 0.95);

      const starSpots = [
        [115, 320, 14], [140, 460, 9], [965, 330, 15], [935, 450, 9],
        [165, 1235, 11], [915, 1235, 11], [290, 1525, 10], [790, 1525, 10],
      ];
      starSpots.forEach(([sx, sy, sr]) => drawDay17Star(ctx, sx, sy, sr, '#f4d47c', 0.9));

      ctx.strokeStyle = '#e9c878';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(390, 96);
      ctx.quadraticCurveTo(470, 74, 540, 72);
      ctx.quadraticCurveTo(610, 74, 690, 96);
      ctx.stroke();

      ctx.fillStyle = '#e9c878';
      ctx.font = 'bold 34px "Cinzel", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('PUERTA 17 • EL ESPEJO DE OESED', W / 2, 148);

      // Polaroid centrada con proporción 3:4 exacta de img/puerta17-oesed.jpg (540x720)
      const artW = 540;
      const artH = 720;
      const polW = artW + 64;
      const polH = artH + 115;
      const polX = (W - polW) / 2;
      const polY = 188;

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
      ctx.shadowBlur = 45;
      ctx.shadowOffsetY = 20;
      ctx.fillStyle = '#faf6eb';
      day17RoundRectPath(ctx, polX, polY, polW, polH, 14);
      ctx.fill();
      ctx.restore();

      const photoImg = await new Promise((resolve) => {
        if (day17PolaroidImg && day17PolaroidImg.complete && day17PolaroidImg.naturalWidth > 0) {
          resolve(day17PolaroidImg);
          return;
        }
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = 'img/puerta17-oesed.jpg';
      });

      const artX = polX + 32;
      const artY = polY + 32;
      if (photoImg && photoImg.naturalWidth > 0) {
        ctx.save();
        day17RoundRectPath(ctx, artX, artY, artW, artH, 8);
        ctx.clip();
        ctx.drawImage(photoImg, artX, artY, artW, artH);
        ctx.restore();
      }

      function drawPolaroidCorner(px, py, sx, sy) {
        ctx.save();
        ctx.translate(px, py);
        ctx.scale(sx, sy);
        ctx.fillStyle = '#d9ab50';
        ctx.strokeStyle = '#7c5210';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(70, 0);
        ctx.lineTo(0, 70);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f6da8b';
        ctx.beginPath();
        ctx.moveTo(8, 8);
        ctx.lineTo(50, 8);
        ctx.lineTo(8, 50);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      drawPolaroidCorner(polX - 6, polY - 6, 1, 1);
      drawPolaroidCorner(polX + polW + 6, polY - 6, -1, 1);
      drawPolaroidCorner(polX - 6, polY + polH + 6, 1, -1);
      drawPolaroidCorner(polX + polW + 6, polY + polH + 6, -1, -1);

      drawHollyCluster(polX + 52, polY + polH - 110, 0.78);
      drawHollyCluster(polX + polW - 52, polY + polH - 110, 0.78);

      ctx.fillStyle = '#111827';
      ctx.font = 'italic 600 32px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(`17 de diciembre • P + S por siempre ${DAY17_HEART_EMOJI}`, W / 2, polY + polH - 36);

      ctx.fillStyle = '#e7c979';
      ctx.font = 'italic 600 38px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('“No reflejo tu rostro, sino el deseo más profundo', W / 2, 1126);
      ctx.fillText('de mi corazón: estar siempre contigo”', W / 2, 1178);

      ctx.fillStyle = '#f8fafc';
      ctx.font = '500 33px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Gracias por ser la mujer tan noble, hermosa y real', W / 2, 1264);
      ctx.fillText('que ilumina mis días y me devuelve la paz.', W / 2, 1312);
      ctx.fillText(`¡Te pinguiamo muchísimo mi amor! 🐧🪞${DAY17_HEART_EMOJI}✨`, W / 2, 1364);

      if (day17SavedCustomWish) {
        ctx.fillStyle = '#fde68a';
        ctx.font = 'italic 600 26px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(`🪄 Tu deseo: “${day17SavedCustomWish}” ✨`, W / 2, 1418);
      }

      ctx.strokeStyle = '#e5bf69';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(330, 1512);
      ctx.quadraticCurveTo(410, 1490, 488, 1512);
      ctx.moveTo(592, 1512);
      ctx.quadraticCurveTo(670, 1490, 750, 1512);
      ctx.stroke();

      drawDay17Heart(ctx, W / 2, 1478, 66, '#e2b24e', 1);
      ctx.fillStyle = '#2b1a04';
      ctx.font = 'bold 22px "Cinzel", Georgia, serif';
      ctx.fillText('P+S', W / 2, 1516);

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (blob) {
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = 'Puerta17_El_Espejo_de_Oesed.png';
        link.href = blobUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
      }

      if (day17DownloadToast) {
        day17DownloadToast.classList.remove('hidden');
        day17DownloadToast.classList.add('day17-ink-reveal');
        clearTimeout(day17DownloadToastTimer);
        day17DownloadToastTimer = setTimeout(() => {
          if (day17DownloadToast) day17DownloadToast.classList.add('hidden');
        }, 3200);
      }
    } catch (err) {
      console.error('Error al generar la postal del Día 17:', err);
    }
  }

  if (day17LumosOverlay) {
    day17LumosOverlay.addEventListener('click', castDay17Lumos);
    day17LumosOverlay.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') castDay17Lumos();
    });
  }

  if (day17FrostCanvasWrap && day17FrostCanvas) {
    const getDay17LocalCoords = (e) => {
      const rect = day17FrostCanvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * (day17FrostCanvas.width / Math.max(1, rect.width)),
        y: (e.clientY - rect.top) * (day17FrostCanvas.height / Math.max(1, rect.height)),
      };
    };

    day17FrostCanvasWrap.addEventListener('pointerdown', (e) => {
      if (!day17IsActive || day17IsRevealed) return;
      day17IsRubbing = true;
      day17RubDistance = 0;
      day17LastPointer = { x: e.clientX, y: e.clientY };
      const loc = getDay17LocalCoords(e);
      meltDay17FrostAt(loc.x, loc.y, 30);
      spawnDay17GoldenTrail(e.clientX, e.clientY, 6);
    });

    day17FrostCanvasWrap.addEventListener('pointermove', (e) => {
      if (!day17IsActive || !day17IsRubbing || day17IsRevealed) return;
      const loc = getDay17LocalCoords(e);
      meltDay17FrostAt(loc.x, loc.y, 26);
      if (Math.random() < 0.45) spawnDay17GoldenTrail(e.clientX, e.clientY, 2);

      if (day17LastPointer) {
        day17RubDistance += Math.hypot(e.clientX - day17LastPointer.x, e.clientY - day17LastPointer.y);
        day17LastPointer = { x: e.clientX, y: e.clientY };
        if (day17RubDistance > 68) {
          day17RubDistance = 0;
          advanceDay17Step(e.clientX, e.clientY);
        }
      }
    });

    day17FrostCanvasWrap.addEventListener('pointerup', (e) => {
      if (!day17IsRubbing) return;
      day17IsRubbing = false;
      if (day17RubDistance < 35 && day17IsActive && !day17IsRevealed) {
        advanceDay17Step(e.clientX, e.clientY);
      }
      day17LastPointer = null;
    });

    day17FrostCanvasWrap.addEventListener('pointercancel', () => {
      day17IsRubbing = false;
      day17LastPointer = null;
    });

    day17FrostCanvasWrap.addEventListener('pointerleave', () => {
      day17IsRubbing = false;
      day17LastPointer = null;
    });
  }

  if (day17InnerPenguinsGroup) {
    day17InnerPenguinsGroup.addEventListener('click', (e) => {
      if (!day17IsActive || !day17IsRevealed) return;
      e.stopPropagation();
      day17InnerPenguinsGroup.classList.remove('snuggle-pop');
      void day17InnerPenguinsGroup.offsetWidth;
      day17InnerPenguinsGroup.classList.add('snuggle-pop');

      if (day17PatronumRing) {
        day17PatronumRing.classList.remove('cast');
        void day17PatronumRing.offsetWidth;
        day17PatronumRing.classList.add('cast');
      }

      if (navigator.vibrate) navigator.vibrate([45, 65, 80]);
      showDay17SkyToast(
        e.clientX,
        e.clientY - 36,
        DAY17_PENGUIN_COMPLIMENTS[day17PenguinTapIndex % DAY17_PENGUIN_COMPLIMENTS.length]
      );
      day17PenguinTapIndex++;

      playDay17MagicTone([587.33, 880, 1174.66, 1318.5], 0.95);
      for (let i = 0; i < 16; i++) spawnDay17HeartOrStar(e.clientX, e.clientY, true);
      for (let i = 0; i < 18; i++) {
        day17Particles.push({
          kind: 'spark',
          x: e.clientX + (Math.random() - 0.5) * 30,
          y: e.clientY + (Math.random() - 0.5) * 30,
          vx: (Math.random() - 0.5) * 3.4,
          vy: (Math.random() - 0.5) * 3.4 - 0.6,
          size: 2 + Math.random() * 3,
          alpha: 1,
          decay: 0.02,
          color: Math.random() > 0.4 ? '#e0f2fe' : '#93c5fd',
        });
      }
    });
  }

  function toggleDay17ArchTranslation(e) {
    if (!day17IsActive) return;
    e.stopPropagation();
    day17IsArchTranslated = !day17IsArchTranslated;
    if (day17ArchInscriptionPath) {
      day17ArchInscriptionPath.textContent = day17IsArchTranslated
        ? 'NO REFLEJO TU ROSTRO, SINO EL DESEO DE MI CORAZÓN'
        : 'ERISED STRA EHRU OYT UBE CAFRU OYT ON WOHSI';
    }
    spawnDay17GoldenTrail(e.clientX, e.clientY, 18);
    playDay17MagicTone(day17IsArchTranslated ? [523.25, 659.25, 987.77] : [659.25, 523.25, 440], 0.65);
  }
  if (day17ArchHitArea) day17ArchHitArea.addEventListener('click', toggleDay17ArchTranslation);
  if (day17ArchInscription) day17ArchInscription.addEventListener('click', toggleDay17ArchTranslation);

  if (day17GoldenSnitch) {
    day17GoldenSnitch.addEventListener('pointerdown', (e) => {
      if (!day17IsActive || !day17GoldenSnitch.classList.contains('catchable')) return;
      e.stopPropagation();
      if (day17SnitchAnimId) {
        cancelAnimationFrame(day17SnitchAnimId);
        day17SnitchAnimId = null;
      }
      day17GoldenSnitch.style.opacity = '0';
      day17GoldenSnitch.classList.remove('catchable');
      if (navigator.vibrate) navigator.vibrate([50, 40, 90]);
      playDay17MagicTone([523.25, 659.25, 783.99, 1046.5, 1318.5], 1.15);
      for (let i = 0; i < 28; i++) spawnDay17HeartOrStar(e.clientX, e.clientY, true);
      spawnDay17GoldenTrail(e.clientX, e.clientY, 26);
      showDay17SnitchPrize();
    });
  }

  if (day17MirrorView) {
    day17MirrorView.addEventListener('click', (e) => {
      if (!day17IsActive || !day17LumosTriggered) return;
      if (day17LetterModal && !day17LetterModal.classList.contains('hidden')) return;
      if (day17WishModal && !day17WishModal.classList.contains('hidden')) return;
      if (e.target.closest('#day17-mirror-stage, #day17-envelope-section, #day17-phrase-card, .day17-fs-topbar, .day17-candle-wrap, button, input, textarea, a')) {
        return;
      }
      spawnDay17ShootingStar(e.clientX, e.clientY);
      spawnDay17GoldenTrail(e.clientX, e.clientY, 10);
      showDay17SkyToast(
        e.clientX,
        e.clientY,
        DAY17_SKY_WISHES[Math.floor(Math.random() * DAY17_SKY_WISHES.length)]
      );
      playDay17MagicTone([659.25, 987.77], 0.45);
    });
  }

  if (day17OpenWishBtn && day17WishModal) {
    day17OpenWishBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      day17WishModal.classList.remove('hidden');
      setTimeout(() => day17CustomWishInput && day17CustomWishInput.focus(), 80);
    });
  }

  if (day17CancelWishBtn && day17WishModal) {
    day17CancelWishBtn.addEventListener('click', () => {
      day17WishModal.classList.add('hidden');
    });
  }

  if (day17SaveWishBtn && day17WishModal) {
    day17SaveWishBtn.addEventListener('click', () => {
      const wish = day17CustomWishInput ? day17CustomWishInput.value.trim() : '';
      if (wish && day17ArchSubPath) {
        day17SavedCustomWish = wish;
        day17ArchSubPath.textContent = `✨ ${wish} • P + S ✨`;
        if (day17ArchSubInscription) {
          day17ArchSubInscription.style.fill = '#fffbe0';
          day17ArchSubInscription.style.filter = 'drop-shadow(0 0 10px rgba(255, 224, 128, 1))';
        }
        if (day17PostalCustomWishWrap && day17PostalCustomWishText) {
          day17PostalCustomWishText.textContent = `🪄 Tu deseo en el espejo: “${wish}” ✨`;
          day17PostalCustomWishWrap.classList.remove('hidden');
        }
        if (day17WaMessageInput && !day17WaMessageInput.value.trim()) {
          day17WaMessageInput.value = `Mi deseo en el Espejo de Oesed es: "${wish}"`;
        }
        updateDay17WhatsappHref();
        triggerDay17LightWave();
        playDay17MagicTone([523.25, 659.25, 783.99, 1046.5], 1.0);
        if (day17MirrorStage) {
          const r = day17MirrorStage.getBoundingClientRect();
          for (let i = 0; i < 20; i++) {
            spawnDay17HeartOrStar(r.left + r.width / 2, r.top + r.height * 0.45, true);
          }
        }
      }
      day17WishModal.classList.add('hidden');
    });
  }

  function openDay17HogwartsLetter() {
    if (!day17IsActive) return;
    if (day17HogwartsEnvelope) day17HogwartsEnvelope.classList.add('opening');
    playDay17MagicTone([523.25, 659.25, 783.99], 0.8);
    updateDay17WhatsappHref();
    clearTimeout(day17OpenEnvelopeTimer);
    day17OpenEnvelopeTimer = setTimeout(() => {
      if (day17IsActive && day17LetterModal) {
        day17LetterModal.classList.remove('hidden');
      }
    }, 520);
  }

  if (day17EnvelopeWrapper) {
    day17EnvelopeWrapper.addEventListener('click', openDay17HogwartsLetter);
    day17EnvelopeWrapper.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') openDay17HogwartsLetter();
    });
  }

  if (day17CloseModalBtn && day17LetterModal) {
    day17CloseModalBtn.addEventListener('click', () => {
      day17LetterModal.classList.add('hidden');
      if (day17HogwartsEnvelope) day17HogwartsEnvelope.classList.remove('opening');
    });
  }

  if (day17LetterModal) {
    day17LetterModal.addEventListener('click', (e) => {
      if (e.target === day17LetterModal) {
        day17LetterModal.classList.add('hidden');
        if (day17HogwartsEnvelope) day17HogwartsEnvelope.classList.remove('opening');
      }
    });
  }

  if (day17ReplayBtn) {
    day17ReplayBtn.addEventListener('click', () => resetDay17MirrorState(true));
  }

  if (day17DownloadPostalBtn) {
    day17DownloadPostalBtn.addEventListener('click', downloadDay17OfficialPostal);
  }

  if (day17WaMessageInput) {
    day17WaMessageInput.addEventListener('input', updateDay17WhatsappHref);
  }

  if (day17SendWhatsappBtn) {
    day17SendWhatsappBtn.addEventListener('click', () => {
      playDay17MagicTone([523.25, 659.25, 783.99], 0.65);
      updateDay17WhatsappHref();
      if (day17LatestWhatsappMessage) {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(day17LatestWhatsappMessage).catch(() => { });
          }
        } catch { }
      }
    });
  }

  if (day17FsBackBtn) {
    day17FsBackBtn.addEventListener('click', () => {
      playSparkleTap();
      closeModal();
    });
  }

  if (day17FsResetBtn) {
    day17FsResetBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay17MirrorState(true);
    });
  }

  window.addEventListener('mousemove', (e) => {
    if (!day17IsActive) return;
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    day17TargetPx = nx * 14;
    day17TargetPy = ny * 10;
  });

  window.addEventListener('pointermove', (e) => {
    if (!day17IsActive || !day17LumosTriggered) return;
    const now = performance.now();
    if (now - day17LastWandTrailTime < 42) return;
    day17LastWandTrailTime = now;
    spawnDay17GoldenTrail(e.clientX, e.clientY, 1);
  });

  window.addEventListener('deviceorientation', (e) => {
    if (!day17IsActive) return;
    if (typeof e.gamma === 'number' && typeof e.beta === 'number') {
      const clampedG = Math.max(-25, Math.min(25, e.gamma));
      const clampedB = Math.max(-25, Math.min(25, e.beta - 45));
      day17TargetPx = (clampedG / 25) * 16;
      day17TargetPy = (clampedB / 25) * 12;
    }
  });

  window.addEventListener('resize', () => {
    if (!day17IsActive) return;
    resizeDay17Canvases();
  });

  // =====================================================
  //  PUERTA 18 · EL MAPA ESTELAR DEL REENCUENTRO (P + S)
  // =====================================================
  const DAY18_HEART_EMOJI = String.fromCodePoint(0x2764, 0xFE0F);
  const DAY18_DINNER_TARGET_ISO = '2026-12-19T19:30:00-06:00';
  const DAY18_STEP_MESSAGES = [
    'Estrella 1 • Hoy el cielo entre Xela y Quiché brilla distinto, porque en cada kilómetro pienso en tu sonrisa.',
    'Estrella 2 • No hay distancia que pese cuando sé que al final del camino me espera el abrazo más bonito del mundo.',
    'Estrella 3 • Muero por tomar tu manita, mirarte despacito a los ojos y recordarte en persona cuánto te amo.',
    'Estrella 4 • Voy a sentarme frente a tu papá con calma y respeto, orgulloso de que sepa que quiero cuidar tu corazón.',
    `Estrella 5 • Mi lugar favorito no está en ningún mapa: eres tú. Mañana somos un equipo, amor mío ${DAY18_HEART_EMOJI}`,
  ];

  let day18IsActive = false;
  let day18StepCount = 0;
  let day18MeetProgress = 0;
  let day18TargetMeetProgress = 0;
  let day18IsCompleted = false;
  let day18SoundEnabled = true;
  let day18ShareText = '';
  let day18ActiveAmulets = [];
  let day18SelectedMood = '';

  let day18Sparkles = [];
  let day18FloatingHearts = [];
  let day18ShootingStars = [];
  let day18BgStars = [];

  let day18CountdownInterval = null;
  let day18BreathInterval = null;
  let day18ToastTimer = null;
  let day18RevealCardTimer = null;
  let day18BgStarsRafId = null;
  let day18MapRafId = null;
  let day18CelRafId = null;

  const day18SceneStars = Array.from({ length: 48 }, (_, i) => ({
    x: ((i * 79 + 13) % 98) / 100,
    y: ((i * 53 + 7) % 86) / 100,
    r: 0.9 + (i % 3) * 0.65,
    phase: i * 0.7,
  }));

  const day18SnowFlakes = Array.from({ length: 40 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1 + Math.random() * 1.9,
    vy: 0.001 + Math.random() * 0.0022,
    drift: Math.random() * Math.PI * 2,
  }));

  function day18SafePositive(v, fallback = 1, minVal = 0.5) {
    if (typeof v !== 'number' || !Number.isFinite(v)) return Math.max(minVal, fallback);
    return v < minVal ? Math.max(minVal, fallback) : v;
  }

  function day18Pad2(num) {
    return String(Math.max(0, Math.floor(num))).padStart(2, '0');
  }

  function drawDay18RoundRect(c, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + radius, y);
    c.lineTo(x + w - radius, y);
    c.quadraticCurveTo(x + w, y, x + w, y + radius);
    c.lineTo(x + w, y + h - radius);
    c.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    c.lineTo(x + radius, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - radius);
    c.lineTo(x, y + radius);
    c.quadraticCurveTo(x, y, x + radius, y);
    c.closePath();
  }

  function encodeDay18WhatsappTextWithEmojis(rawText) {
    const cleanWithHearts = String(rawText)
      .replace(/\uFFFD/g, DAY18_HEART_EMOJI)
      .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, DAY18_HEART_EMOJI)
      .replace(/[\uD800-\uDFFF]/g, DAY18_HEART_EMOJI);
    return encodeURIComponent(cleanWithHearts);
  }

  function updateDay18DinnerCountdown() {
    if (!day18CdDays || !day18CdHours || !day18CdMins || !day18CdSecs) return;
    const targetMs = new Date(DAY18_DINNER_TARGET_ISO).getTime();
    const diff = targetMs - Date.now();

    if (diff <= 0) {
      day18CdDays.textContent = '00';
      day18CdHours.textContent = '00';
      day18CdMins.textContent = '00';
      day18CdSecs.textContent = '00';
      if (day18CdHeadline) day18CdHeadline.textContent = '¡Llegó la hora de vernos! 🍽️💛';
      if (day18CdSubtext) day18CdSubtext.textContent = `Respira profundo amor, vamos en equipo ${DAY18_HEART_EMOJI}🐧`;
      if (day18FinalCdSummary) day18FinalCdSummary.textContent = '¡0 horas! Ya estamos juntos';
      return;
    }

    if (day18CdHeadline) day18CdHeadline.textContent = 'Cuenta regresiva • Nuestro Encuentro del Sábado';
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    day18CdDays.textContent = day18Pad2(days);
    day18CdHours.textContent = day18Pad2(hours);
    day18CdMins.textContent = day18Pad2(mins);
    day18CdSecs.textContent = day18Pad2(secs);

    const totalHours = days * 24 + hours;
    if (day18CdSubtext) {
      if (days === 0) {
        day18CdSubtext.textContent = `¡Hoy nos vemos! Solo ${hours}h ${day18Pad2(mins)}m para abrazarte ✨`;
      } else if (days === 1) {
        day18CdSubtext.textContent = `Mañana nos vemos • Solo ${totalHours} horas y ${day18Pad2(mins)} min ✨`;
      } else {
        day18CdSubtext.textContent = `Faltan ${days}d ${day18Pad2(hours)}h ${day18Pad2(mins)}m para nuestro encuentro ✨`;
      }
    }

    if (day18FinalCdSummary) {
      day18FinalCdSummary.textContent = `${totalHours} horas y ${day18Pad2(mins)} minutos`;
    }
  }

  function initDay18BgStars() {
    if (!day18BgStarsCanvas) return;
    day18BgStarsCanvas.width = window.innerWidth;
    day18BgStarsCanvas.height = window.innerHeight;
    day18BgStars = Array.from({ length: 82 }, () => ({
      x: Math.random() * day18BgStarsCanvas.width,
      y: Math.random() * day18BgStarsCanvas.height,
      r: 0.7 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.014 + Math.random() * 0.025,
      gold: Math.random() > 0.6,
    }));
  }

  function animateDay18BgStars() {
    if (!day18IsActive || !day18BgStarsCanvas) return;
    const bgCtx = day18BgStarsCanvas.getContext('2d');
    if (!bgCtx) return;
    bgCtx.clearRect(0, 0, day18BgStarsCanvas.width, day18BgStarsCanvas.height);
    for (const s of day18BgStars) {
      s.phase += s.speed;
      const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
      bgCtx.beginPath();
      bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      bgCtx.fillStyle = s.gold ? `rgba(246, 207, 110, ${a})` : `rgba(255, 255, 255, ${a})`;
      bgCtx.fill();
    }
    day18BgStarsRafId = requestAnimationFrame(animateDay18BgStars);
  }

  function playDay18StarChime(isFinal = false) {
    if (!day18SoundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const aCtx = new AC();
      const notes = isFinal
        ? [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51, 1567.98]
        : [659.25, 880, 1174.66];
      notes.forEach((f, idx) => {
        const osc = aCtx.createOscillator();
        const gain = aCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, aCtx.currentTime + idx * 0.1);
        gain.gain.setValueAtTime(0.001, aCtx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.08, aCtx.currentTime + idx * 0.1 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, aCtx.currentTime + idx * 0.1 + 0.78);
        osc.connect(gain);
        gain.connect(aCtx.destination);
        osc.start(aCtx.currentTime + idx * 0.1);
        osc.stop(aCtx.currentTime + idx * 0.1 + 0.82);
      });
    } catch { }
  }

  function getDay18BridgePoint(t, w, h) {
    const x0 = w * 0.14;
    const y0 = h * 0.67;
    const cx = w * 0.50;
    const cy = h * 0.41;
    const x1 = w * 0.86;
    const y1 = h * 0.67;
    const inv = 1 - t;
    return {
      x: inv * inv * x0 + 2 * inv * t * cx + t * t * x1,
      y: inv * inv * y0 + 2 * inv * t * cy + t * t * y1,
    };
  }

  function drawDay18SkyConstellationHeart(c, cx, cy, scale, alpha) {
    c.save();
    c.globalAlpha = Math.max(0, Math.min(1, alpha));
    const pts = [];
    const total = 18;
    for (let i = 0; i < total; i++) {
      const t = (i / total) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      pts.push({
        x: cx + (hx / 16) * scale,
        y: cy + (hy / 16) * scale,
      });
    }

    c.strokeStyle = 'rgba(254, 240, 138, 0.58)';
    c.lineWidth = 1.4;
    c.shadowBlur = 10;
    c.shadowColor = '#f59e0b';
    c.beginPath();
    pts.forEach((p, idx) => {
      if (idx === 0) c.moveTo(p.x, p.y);
      else c.lineTo(p.x, p.y);
    });
    c.closePath();
    c.stroke();

    pts.forEach((p, idx) => {
      const r = idx % 3 === 0 ? 2.6 : 1.7;
      c.fillStyle = idx % 2 === 0 ? '#fef9c3' : '#fde047';
      c.beginPath();
      c.arc(p.x, p.y, r, 0, Math.PI * 2);
      c.fill();
    });

    c.font = `700 ${Math.round(scale * 0.42)}px "Cinzel", Georgia, serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#fef9c3';
    c.shadowBlur = 14;
    c.shadowColor = '#f59e0b';
    c.fillText('P + S', cx, cy + scale * 0.04);
    c.restore();
  }

  function drawDay18StarShape(c, x, y, outerR, innerR, color, glow = false) {
    c.save();
    c.translate(x, y);
    if (glow) {
      c.shadowBlur = 16;
      c.shadowColor = '#fef08a';
    }
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (Math.PI * i) / 5 - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
    c.restore();
  }

  function drawDay18CozyVillage(c, baseX, baseY, alignRight) {
    c.save();
    c.translate(baseX, baseY);
    const dir = alignRight ? -1 : 1;
    const houses = [
      { dx: 0, width: 18, height: 14 },
      { dx: 18 * dir, width: 14, height: 11 },
      { dx: 32 * dir, width: 16, height: 13 },
    ];
    houses.forEach((hs) => {
      const x = Math.min(hs.dx, hs.dx + hs.width * dir);
      c.fillStyle = '#141c3d';
      c.fillRect(x, -hs.height, hs.width, hs.height);

      c.fillStyle = '#e2e8f0';
      c.beginPath();
      c.moveTo(x - 2, -hs.height);
      c.lineTo(x + hs.width * 0.5, -hs.height - 7);
      c.lineTo(x + hs.width + 2, -hs.height);
      c.closePath();
      c.fill();

      c.fillStyle = '#fde047';
      c.shadowBlur = 8;
      c.shadowColor = '#f59e0b';
      c.fillRect(x + hs.width * 0.36, -hs.height + 4, 4.5, 4.5);
      c.shadowBlur = 0;
    });
    c.restore();
  }

  function drawDay18SnowPine(c, x, y, scale) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);

    c.fillStyle = '#2b1810';
    c.fillRect(-3.5, 10, 7, 12);

    const tiers = [
      { top: -38, bot: -12, w: 14 },
      { top: -24, bot: 0, w: 19 },
      { top: -10, bot: 12, w: 25 },
    ];
    tiers.forEach((tr) => {
      const g = c.createLinearGradient(-tr.w, tr.top, tr.w, tr.bot);
      g.addColorStop(0, '#14532d');
      g.addColorStop(1, '#092a17');
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(0, tr.top);
      c.lineTo(-tr.w, tr.bot);
      c.lineTo(tr.w, tr.bot);
      c.closePath();
      c.fill();

      c.fillStyle = '#f1f5f9';
      c.beginPath();
      c.moveTo(0, tr.top);
      c.lineTo(-tr.w * 0.48, tr.top + (tr.bot - tr.top) * 0.48);
      c.lineTo(tr.w * 0.48, tr.top + (tr.bot - tr.top) * 0.48);
      c.closePath();
      c.fill();
    });
    c.restore();
  }

  function drawDay18Penguin(c, x, y, scale, opts = {}) {
    const s = day18SafePositive(scale, 0.82, 0.25);
    const isBarca = opts.house === 'barca';
    c.save();
    c.translate(x, y);
    c.scale(s, s);

    c.fillStyle = 'rgba(0, 0, 0, 0.35)';
    c.beginPath();
    c.ellipse(0, 29, 18, 5, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#f97316';
    c.beginPath();
    c.ellipse(-8.5, 27, 7.5, 3.8, -0.15, 0, Math.PI * 2);
    c.ellipse(8.5, 27, 7.5, 3.8, 0.15, 0, Math.PI * 2);
    c.fill();

    const bGrad = c.createRadialGradient(-5, -16, 4, 0, 4, 34);
    bGrad.addColorStop(0, '#334155');
    bGrad.addColorStop(0.65, '#1e293b');
    bGrad.addColorStop(1, '#0f172a');
    c.fillStyle = bGrad;
    c.beginPath();
    c.ellipse(0, 10, 20, 19, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#f8fafc';
    c.beginPath();
    c.ellipse(0, 12, 13.5, 14, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = bGrad;
    c.beginPath();
    c.arc(0, -18, 17, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#ffffff';
    c.beginPath();
    c.ellipse(-5, -18, 7.2, 8.8, -0.08, 0, Math.PI * 2);
    c.ellipse(5, -18, 7.2, 8.8, 0.08, 0, Math.PI * 2);
    c.fill();

    if (!isBarca) {
      c.save();
      c.translate(8, -33.5);
      c.rotate(0.26);
      c.fillStyle = '#15803d';
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(-8.5, -6.5, -10, -1);
      c.quadraticCurveTo(-8.5, 4.5, 0, 0);
      c.moveTo(0, 0);
      c.quadraticCurveTo(8.5, -6.5, 10, -1);
      c.quadraticCurveTo(8.5, 4.5, 0, 0);
      c.fill();
      c.fillStyle = '#4ade80';
      c.beginPath();
      c.arc(0, 0, 2.4, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    c.strokeStyle = '#0f172a';
    c.lineWidth = 2.1;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(-5.6, -19, 3, Math.PI * 1.1, Math.PI * 1.9);
    c.stroke();
    c.beginPath();
    c.arc(5.6, -19, 3, Math.PI * 1.1, Math.PI * 1.9);
    c.stroke();

    c.fillStyle = 'rgba(251, 113, 133, 0.65)';
    c.beginPath();
    c.ellipse(-9, -15, 3.5, 2.1, 0, 0, Math.PI * 2);
    c.ellipse(9, -15, 3.5, 2.1, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#fb923c';
    c.beginPath();
    c.ellipse(0, -14.5, 4.6, 3, 0, 0, Math.PI * 2);
    c.fill();

    const pColor = isBarca ? '#1d4ed8' : '#15803d';
    const sColor = isBarca ? '#dc2626' : '#f8fafc';
    c.save();
    drawDay18RoundRect(c, -17.5, -5.5, 35, 8.2, 4);
    c.clip();
    for (let bx = -19; bx < 19; bx += 6) {
      c.fillStyle = Math.floor((bx + 19) / 6) % 2 === 0 ? pColor : sColor;
      c.fillRect(bx, -6, 6.2, 9.5);
    }
    c.restore();

    const tailX = isBarca ? -14.5 : 7.2;
    c.save();
    drawDay18RoundRect(c, tailX, 2, 7.2, 13.5, 2.5);
    c.clip();
    for (let sy = 2; sy < 16; sy += 4.5) {
      c.fillStyle = Math.floor((sy - 2) / 4.5) % 2 === 0 ? pColor : sColor;
      c.fillRect(tailX, sy, 8, 4.8);
    }
    c.restore();

    c.fillStyle = '#1e293b';
    const hugOffset = opts.hugging ? (isBarca ? 0.55 : -0.55) : 0;
    c.save();
    c.translate(isBarca ? -18 : 18, 9);
    c.rotate(isBarca ? 0.25 : -0.25);
    c.beginPath();
    c.ellipse(0, 0, 4.8, 10.5, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();

    c.save();
    c.translate(isBarca ? 14 : -14, 10);
    c.rotate((isBarca ? -0.9 : 0.9) - hugOffset);
    c.beginPath();
    c.ellipse(0, 0, 4.8, 11.5, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();

    c.restore();
  }

  function drawDay18MapScene(c, rawW, rawH, nowMs) {
    const w = day18SafePositive(rawW, 340, 40);
    const h = day18SafePositive(rawH, 380, 40);
    const doneState = day18IsCompleted;
    const progState = day18MeetProgress;

    c.clearRect(0, 0, w, h);

    const skyGrad = c.createRadialGradient(w * 0.5, h * 0.32, 12, w * 0.5, h * 0.5, h * 0.82);
    skyGrad.addColorStop(0, doneState ? '#2c316e' : '#18204d');
    skyGrad.addColorStop(0.55, '#0d122e');
    skyGrad.addColorStop(1, '#050714');
    c.fillStyle = skyGrad;
    c.fillRect(0, 0, w, h);

    day18SceneStars.forEach((st) => {
      const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(nowMs * 0.003 + st.phase));
      c.fillStyle = `rgba(255, 250, 235, ${a})`;
      c.beginPath();
      c.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
      c.fill();
    });

    c.save();
    const moonX = w * 0.16;
    const moonY = h * 0.14;
    const moonAura = c.createRadialGradient(moonX, moonY, 4, moonX, moonY, 42);
    moonAura.addColorStop(0, 'rgba(254, 240, 138, 0.38)');
    moonAura.addColorStop(1, 'rgba(254, 240, 138, 0)');
    c.fillStyle = moonAura;
    c.beginPath();
    c.arc(moonX, moonY, 42, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#fef9c3';
    c.beginPath();
    c.arc(moonX, moonY, 13, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = doneState ? '#252b63' : '#151c45';
    c.beginPath();
    c.arc(moonX + 5.5, moonY - 3, 11.5, 0, Math.PI * 2);
    c.fill();
    c.restore();

    day18ShootingStars = day18ShootingStars.filter((ss) => ss.alpha > 0.03);
    for (const ss of day18ShootingStars) {
      ss.x += ss.vx;
      ss.y += ss.vy;
      ss.alpha *= 0.96;
      c.save();
      c.globalAlpha = ss.alpha;
      const tailGrad = c.createLinearGradient(ss.x, ss.y, ss.x - ss.vx * 8, ss.y - ss.vy * 8);
      tailGrad.addColorStop(0, '#fffbeb');
      tailGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
      c.strokeStyle = tailGrad;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(ss.x, ss.y);
      c.lineTo(ss.x - ss.vx * 8, ss.y - ss.vy * 8);
      c.stroke();
      c.restore();
    }

    drawDay18SkyConstellationHeart(c, w * 0.5, h * 0.21, w * 0.16, 0.15 + progState * 0.85);

    const mtnGrad = c.createLinearGradient(0, h * 0.62, 0, h * 0.84);
    mtnGrad.addColorStop(0, '#1e2f5e');
    mtnGrad.addColorStop(1, '#090f24');
    c.fillStyle = mtnGrad;
    c.beginPath();
    c.moveTo(0, h * 0.81);
    c.lineTo(w * 0.16, h * 0.62);
    c.lineTo(w * 0.34, h * 0.74);
    c.lineTo(w * 0.52, h * 0.60);
    c.lineTo(w * 0.72, h * 0.73);
    c.lineTo(w * 0.87, h * 0.61);
    c.lineTo(w, h * 0.71);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    const riverGrad = c.createLinearGradient(0, h * 0.76, 0, h);
    riverGrad.addColorStop(0, '#0b1a3a');
    riverGrad.addColorStop(0.55, '#112852');
    riverGrad.addColorStop(1, '#060b1d');
    c.fillStyle = riverGrad;
    c.fillRect(0, h * 0.78, w, h * 0.22);

    const waterGlow = c.createRadialGradient(w * 0.5, h * 0.83, 8, w * 0.5, h * 0.83, w * 0.42);
    waterGlow.addColorStop(0, `rgba(254, 240, 138, ${0.14 + progState * 0.26})`);
    waterGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
    c.fillStyle = waterGlow;
    c.fillRect(0, h * 0.78, w, h * 0.22);

    for (let r = 0; r < 9; r++) {
      const ry = h * 0.80 + r * (h * 0.02);
      const rw = 26 + (r % 4) * 16;
      const rx = w * 0.5 + Math.sin(nowMs * 0.002 + r) * 26;
      c.strokeStyle = `rgba(254, 240, 138, ${0.1 + progState * 0.18})`;
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(rx - rw * 0.5, ry);
      c.lineTo(rx + rw * 0.5, ry);
      c.stroke();
    }

    drawDay18SnowPine(c, w * 0.06, h * 0.74, 0.78);
    drawDay18SnowPine(c, w * 0.14, h * 0.77, 0.62);
    drawDay18SnowPine(c, w * 0.86, h * 0.77, 0.62);
    drawDay18SnowPine(c, w * 0.94, h * 0.74, 0.78);

    drawDay18CozyVillage(c, w * 0.04, h * 0.81, false);
    drawDay18CozyVillage(c, w * 0.96, h * 0.81, true);

    c.save();
    const bLeft = w * 0.14;
    const bRight = w * 0.86;
    const bTopMid = h * 0.54;
    const bSideY = h * 0.69;
    const bBottomY = h * 0.82;

    c.beginPath();
    c.moveTo(bLeft, bSideY);
    c.quadraticCurveTo(w * 0.5, bTopMid, bRight, bSideY);
    c.lineTo(bRight, bBottomY);
    c.lineTo(w * 0.72, bBottomY);
    c.quadraticCurveTo(w * 0.5, h * 0.64, w * 0.28, bBottomY);
    c.lineTo(bLeft, bBottomY);
    c.closePath();

    const stoneGrad = c.createLinearGradient(bLeft, bTopMid, bRight, bBottomY);
    stoneGrad.addColorStop(0, '#7c6858');
    stoneGrad.addColorStop(0.5, '#9c8572');
    stoneGrad.addColorStop(1, '#6b594b');
    c.fillStyle = stoneGrad;
    c.fill();

    c.strokeStyle = '#d6c5b3';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(w * 0.28, bBottomY);
    c.quadraticCurveTo(w * 0.5, h * 0.64, w * 0.72, bBottomY);
    c.stroke();

    c.strokeStyle = 'rgba(45, 34, 26, 0.38)';
    c.lineWidth = 1.2;
    for (let i = 1; i < 16; i++) {
      const t = i / 16;
      const bx = bLeft + (bRight - bLeft) * t;
      const by = (1 - t) * (1 - t) * bSideY + 2 * (1 - t) * t * bTopMid + t * t * bSideY;
      c.beginPath();
      c.moveTo(bx, by + 6);
      c.lineTo(bx, Math.min(bBottomY, by + 28));
      c.stroke();
    }

    c.strokeStyle = '#cbd5e1';
    c.lineWidth = 12;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(bLeft, bSideY - 4);
    c.quadraticCurveTo(w * 0.5, bTopMid - 4, bRight, bSideY - 4);
    c.stroke();

    c.strokeStyle = '#f8fafc';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(bLeft, bSideY - 7);
    c.quadraticCurveTo(w * 0.5, bTopMid - 7, bRight, bSideY - 7);
    c.stroke();

    for (let i = 0; i <= 10; i++) {
      const pt = getDay18BridgePoint(i / 10, w, h);
      c.fillStyle = '#8c7a6b';
      c.fillRect(pt.x - 2.5, pt.y - 16, 5, 16);
    }

    const litT = Math.max(0.02, progState * 0.5);
    c.strokeStyle = 'rgba(253, 224, 71, 0.92)';
    c.shadowBlur = 16;
    c.shadowColor = '#f59e0b';
    c.lineWidth = 4;
    c.beginPath();
    for (let i = 0; i <= 30; i++) {
      const pt = getDay18BridgePoint((i / 30) * litT, w, h);
      if (i === 0) c.moveTo(pt.x, pt.y - 2);
      else c.lineTo(pt.x, pt.y - 2);
    }
    c.stroke();
    c.beginPath();
    for (let i = 0; i <= 30; i++) {
      const pt = getDay18BridgePoint(1 - (i / 30) * litT, w, h);
      if (i === 0) c.moveTo(pt.x, pt.y - 2);
      else c.lineTo(pt.x, pt.y - 2);
    }
    c.stroke();
    c.shadowBlur = 0;

    [0.06, 0.22, 0.78, 0.94].forEach((lt, idx) => {
      const pt = getDay18BridgePoint(lt, w, h);
      const lx = pt.x;
      const ly = pt.y - 28;
      const pulse = 0.85 + 0.15 * Math.sin(nowMs * 0.005 + idx);

      c.fillStyle = '#1e293b';
      c.fillRect(lx - 1.8, ly, 3.6, 28);

      const aura = c.createRadialGradient(lx, ly - 2, 1, lx, ly - 2, 26);
      aura.addColorStop(0, `rgba(254, 240, 138, ${0.85 * pulse})`);
      aura.addColorStop(0.45, `rgba(245, 158, 11, ${0.28 * pulse})`);
      aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
      c.fillStyle = aura;
      c.beginPath();
      c.arc(lx, ly - 2, 26, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = '#fef9c3';
      c.fillRect(lx - 3.5, ly - 7, 7, 9);
      c.fillStyle = '#0f172a';
      c.beginPath();
      c.moveTo(lx - 5.5, ly - 7);
      c.lineTo(lx, ly - 12);
      c.lineTo(lx + 5.5, ly - 7);
      c.closePath();
      c.fill();
    });
    c.restore();

    for (const sf of day18SnowFlakes) {
      sf.y += sf.vy;
      sf.drift += 0.022;
      if (sf.y > 1) {
        sf.y = -0.02;
        sf.x = Math.random();
      }
      const sx = sf.x * w + Math.sin(sf.drift) * 6;
      const sy = sf.y * h;
      c.fillStyle = 'rgba(255, 255, 255, 0.78)';
      c.beginPath();
      c.arc(sx, sy, sf.r, 0, Math.PI * 2);
      c.fill();
    }

    const pLeftCity = getDay18BridgePoint(0, w, h);
    const pRightCity = getDay18BridgePoint(1, w, h);
    [
      { pt: pLeftCity, label: 'Xela', color: '#60a5fa' },
      { pt: pRightCity, label: 'Quiché', color: '#4ade80' },
    ].forEach((city) => {
      const glow = c.createRadialGradient(city.pt.x, city.pt.y, 2, city.pt.x, city.pt.y, 28);
      glow.addColorStop(0, 'rgba(255, 250, 220, 0.95)');
      glow.addColorStop(0.5, 'rgba(250, 204, 21, 0.28)');
      glow.addColorStop(1, 'rgba(250, 204, 21, 0)');
      c.fillStyle = glow;
      c.beginPath();
      c.arc(city.pt.x, city.pt.y, 28, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = city.color;
      c.beginPath();
      c.arc(city.pt.x, city.pt.y, 5.5, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = 'rgba(10, 15, 38, 0.85)';
      c.strokeStyle = 'rgba(254, 240, 138, 0.65)';
      c.lineWidth = 1;
      drawDay18RoundRect(c, city.pt.x - 28, city.pt.y + 14, 56, 20, 10);
      c.fill();
      c.stroke();

      c.fillStyle = '#fef9c3';
      c.font = `700 ${Math.round(w * 0.032)}px "Plus Jakarta Sans", sans-serif`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(city.label, city.pt.x, city.pt.y + 24);
    });

    [0.16, 0.33, 0.50, 0.67, 0.84].forEach((t, idx) => {
      const pt = getDay18BridgePoint(t, w, h);
      const lit = doneState || day18StepCount >= idx + 1;
      const isNext = !doneState && day18StepCount === idx;
      const pulse = isNext ? 1 + Math.sin(nowMs * 0.008) * 0.16 : 1;
      drawDay18StarShape(
        c,
        pt.x,
        pt.y - (idx === 2 ? 2 : 0),
        (lit ? 11.5 : 8.5) * pulse,
        (lit ? 5 : 3.8) * pulse,
        lit ? '#fef08a' : isNext ? '#fcd34d' : 'rgba(255, 255, 255, 0.35)',
        lit || isNext
      );
    });

    const tBarca = 0.06 + progState * 0.39;
    const tSlyth = 0.94 - progState * 0.39;
    const pBarca = getDay18BridgePoint(tBarca, w, h);
    const pSlyth = getDay18BridgePoint(tSlyth, w, h);
    const penScale = day18SafePositive(w / 415, 0.84, 0.5);

    drawDay18Penguin(c, pBarca.x, pBarca.y - 26 * penScale, penScale, {
      house: 'barca',
      hugging: doneState,
    });
    drawDay18Penguin(c, pSlyth.x, pSlyth.y - 26 * penScale, penScale, {
      house: 'slytherin',
      hugging: doneState,
    });

    if (doneState) {
      const midPt = getDay18BridgePoint(0.5, w, h);
      const pulse = Math.sin(nowMs * 0.006) * 3;
      c.save();
      c.font = `${Math.round(w * 0.082)}px serif`;
      c.textAlign = 'center';
      c.fillText(DAY18_HEART_EMOJI, midPt.x, midPt.y - 68 * penScale + pulse);
      c.font = `italic 700 ${Math.round(w * 0.05)}px "Cormorant Garamond", Georgia, serif`;
      c.fillStyle = '#fef08a';
      c.shadowBlur = 12;
      c.shadowColor = '#f59e0b';
      c.fillText('Mañana somos un equipo • P + S', midPt.x, h * 0.91);
      c.restore();
    } else {
      c.fillStyle = 'rgba(254, 240, 138, 0.78)';
      c.font = `italic 600 ${Math.round(w * 0.042)}px "Cormorant Garamond", Georgia, serif`;
      c.textAlign = 'center';
      c.fillText('Mañana nos vemos en persona ✨', w * 0.5, h * 0.91);
    }

    day18Sparkles = day18Sparkles.filter((sp) => sp.alpha > 0.04);
    for (const sp of day18Sparkles) {
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.alpha *= 0.93;
      c.save();
      c.globalAlpha = sp.alpha;
      c.fillStyle = sp.color;
      c.beginPath();
      c.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    day18FloatingHearts = day18FloatingHearts.filter((fh) => fh.alpha > 0.03);
    for (const fh of day18FloatingHearts) {
      fh.y += fh.vy;
      fh.x += Math.sin(nowMs * 0.005 + fh.phase) * 0.8;
      fh.alpha *= 0.975;
      c.save();
      c.globalAlpha = fh.alpha;
      c.font = `${fh.size}px serif`;
      c.textAlign = 'center';
      c.fillText(fh.glyph, fh.x, fh.y);
      c.restore();
    }
  }

  function syncDay18CanvasSize() {
    if (!day18MapWrapper || !day18StarMapCanvas) return;
    const ctx = day18StarMapCanvas.getContext('2d');
    if (!ctx) return;
    const rect = day18MapWrapper.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(day18SafePositive(rect.width, 340, 40));
    const h = Math.round(day18SafePositive(rect.height, 380, 40));
    day18StarMapCanvas.width = Math.round(w * dpr);
    day18StarMapCanvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function day18Loop(nowMs) {
    if (!day18IsActive) return;
    day18MeetProgress += (day18TargetMeetProgress - day18MeetProgress) * 0.075;
    if (day18MapWrapper && day18StarMapCanvas) {
      const ctx = day18StarMapCanvas.getContext('2d');
      if (ctx) {
        const rect = day18MapWrapper.getBoundingClientRect();
        drawDay18MapScene(ctx, rect.width || 340, rect.height || 380, nowMs);
      }
    }
    day18MapRafId = requestAnimationFrame(day18Loop);
  }

  function showDay18Toast(text) {
    if (!day18MapToast) return;
    day18MapToast.textContent = text;
    day18MapToast.classList.remove('visible');
    void day18MapToast.offsetWidth;
    day18MapToast.classList.add('visible');
    clearTimeout(day18ToastTimer);
    day18ToastTimer = setTimeout(() => {
      if (day18MapToast) day18MapToast.classList.remove('visible');
    }, 4600);
  }

  function spawnDay18ShootingStar(w, h) {
    day18ShootingStars.push({
      x: w * (0.2 + Math.random() * 0.5),
      y: h * (0.08 + Math.random() * 0.14),
      vx: 3.4 + Math.random() * 2,
      vy: 1.5 + Math.random() * 1.2,
      alpha: 1,
    });
  }

  function spawnDay18SparkleBurst(x, y, count = 18) {
    const colors = ['#fef08a', '#fde047', '#60a5fa', '#4ade80', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count;
      const spd = 1.2 + Math.random() * 2.5;
      day18Sparkles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.5,
        r: 2 + Math.random() * 2,
        color: colors[i % colors.length],
        alpha: 1,
      });
    }
  }

  function spawnDay18HeartRain(count = 22) {
    const rect = day18MapWrapper ? day18MapWrapper.getBoundingClientRect() : null;
    const w = (rect && rect.width) || 340;
    const h = (rect && rect.height) || 380;
    const glyphs = [DAY18_HEART_EMOJI, '💛', '🐧', '✨'];
    for (let i = 0; i < count; i++) {
      day18FloatingHearts.push({
        x: w * 0.5 + (Math.random() - 0.5) * 145,
        y: h * 0.5 + (Math.random() - 0.5) * 50,
        vy: -(1.2 + Math.random() * 1.8),
        phase: Math.random() * Math.PI * 2,
        size: 16 + Math.random() * 10,
        glyph: glyphs[i % glyphs.length],
        alpha: 1,
      });
    }
  }

  function day18LaunchCelebration() {
    if (!day18CelebrationOverlay || !day18CelebrationCanvas) return;
    if (day18CelRafId) {
      cancelAnimationFrame(day18CelRafId);
      day18CelRafId = null;
    }
    day18CelebrationOverlay.classList.add('active');
    const cCtx = day18CelebrationCanvas.getContext('2d');
    if (!cCtx) return;
    day18CelebrationCanvas.width = window.innerWidth;
    day18CelebrationCanvas.height = window.innerHeight;

    const items = Array.from({ length: 44 }, () => ({
      x: Math.random() * day18CelebrationCanvas.width,
      y: day18CelebrationCanvas.height + 20 + Math.random() * 220,
      vx: (Math.random() - 0.5) * 2.4,
      vy: -(180 + Math.random() * 220),
      glyph: [DAY18_HEART_EMOJI, '⭐', '🐧', '💛'][Math.floor(Math.random() * 4)],
      size: 20 + Math.random() * 14,
    }));

    const startMs = performance.now();
    let prevMs = startMs;
    function step(nowMs) {
      if (!day18IsActive) return;
      const dt = Math.min(0.05, Math.max(0.008, (nowMs - prevMs) / 1000));
      prevMs = nowMs;
      cCtx.clearRect(0, 0, day18CelebrationCanvas.width, day18CelebrationCanvas.height);
      for (const it of items) {
        it.x += it.vx * dt * 60;
        it.y += it.vy * dt;
        cCtx.font = `${it.size}px serif`;
        cCtx.textAlign = 'center';
        cCtx.fillText(it.glyph, it.x, it.y);
      }
      if (nowMs - startMs < 2000) {
        day18CelRafId = requestAnimationFrame(step);
      } else {
        day18CelebrationOverlay.classList.remove('active');
        day18CelRafId = null;
      }
    }
    day18CelRafId = requestAnimationFrame(step);
  }

  function updateDay18ShareText() {
    const extra = day18CustomNoteInput ? day18CustomNoteInput.value.trim() : '';
    const lines = [
      `🗺️✨ Puerta 18 • El Mapa Estelar del Reencuentro (P + S) 🐧${DAY18_HEART_EMOJI}`,
      '¡Nuestros pingüinitos ya se abrazaron en el centro del puente dorado entre Xela y Quiché!',
      'Mañana vamos en equipo para la cena y todo nos va a salir súper bien.',
    ];
    if (day18ActiveAmulets.length > 0) {
      lines.push(`Amuleto activo: ${day18ActiveAmulets.join(' • ')} 🛡️`);
    }
    if (day18SelectedMood) {
      lines.push(`Mi corazón hoy: ${day18SelectedMood}`);
    }
    if (extra) {
      lines.push(`Mi mensajito para ti: “${extra}”`);
    }
    lines.push('¡Te pingui-amo muchísimo, ya casi nos vemos! 💛');
    day18ShareText = lines.join('\n');

    if (day18BtnWhatsapp) {
      const encoded = encodeDay18WhatsappTextWithEmojis(day18ShareText);
      const phoneClean = String(WHATSAPP_PHONE || '').replace(/\D/g, '');
      const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      const base = isMobile ? 'https://api.whatsapp.com/send/' : 'https://web.whatsapp.com/send';
      day18BtnWhatsapp.href = phoneClean
        ? `${base}?phone=${phoneClean}&text=${encoded}`
        : `${base}?text=${encoded}`;
    }
  }

  function advanceDay18Star() {
    if (!day18IsActive || !day18MapWrapper) return;
    const rect = day18MapWrapper.getBoundingClientRect();
    const w = rect.width || 340;
    const h = rect.height || 380;

    if (day18StepCount < DAY18_STEP_MESSAGES.length) {
      const msg = DAY18_STEP_MESSAGES[day18StepCount];
      day18StepCount++;
      day18TargetMeetProgress = day18StepCount / DAY18_STEP_MESSAGES.length;
      if (day18CounterText) day18CounterText.textContent = `${day18StepCount}/5`;
      if (day18StarDots[day18StepCount - 1]) {
        day18StarDots[day18StepCount - 1].classList.add('lit');
      }

      const starPt = getDay18BridgePoint([0.16, 0.33, 0.50, 0.67, 0.84][day18StepCount - 1], w, h);
      spawnDay18SparkleBurst(starPt.x, starPt.y, 18);
      spawnDay18ShootingStar(w, h);
      showDay18Toast(msg);

      if (day18NotesSection && day18NotesList) {
        day18NotesSection.classList.remove('hidden');
        const card = document.createElement('div');
        card.className = 'day18-step-note-card';
        card.textContent = `⭐ ${msg}`;
        day18NotesList.appendChild(card);
      }

      const finished = day18StepCount === DAY18_STEP_MESSAGES.length;
      playDay18StarChime(finished);

      if (finished) {
        day18IsCompleted = true;
        day18MapWrapper.classList.add('completed');
        if (day18BtnNextStar) {
          day18BtnNextStar.textContent = `¡Juntos en el centro! ${DAY18_HEART_EMOJI}⭐`;
        }
        spawnDay18HeartRain(30);
        day18LaunchCelebration();

        clearTimeout(day18RevealCardTimer);
        day18RevealCardTimer = setTimeout(() => {
          if (!day18IsActive || !day18FinalCardSection) return;
          day18FinalCardSection.classList.remove('hidden', 'final-card-anim');
          void day18FinalCardSection.offsetWidth;
          day18FinalCardSection.classList.add('final-card-anim');
          day18FinalCardSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 650);
      }
    } else {
      spawnDay18HeartRain(20);
      spawnDay18ShootingStar(w, h);
      showDay18Toast(`Mañana todo saldrá bonito, amor. ¡Somos un equipo! ${DAY18_HEART_EMOJI}🐧`);
      playDay18StarChime(false);
    }
  }

  async function loadDay18PhotoForPostal() {
    if (typeof loadSafeCanvasImage === 'function') {
      const safeImg = await loadSafeCanvasImage('img/puerta18-mapa.jpg', 'img/puerta18-mapa.jpg');
      if (safeImg && safeImg.naturalWidth > 0) return safeImg;
    }
    if (
      window.location.protocol !== 'file:' &&
      day18LetterPhoto &&
      day18LetterPhoto.complete &&
      day18LetterPhoto.naturalWidth > 0
    ) {
      return day18LetterPhoto;
    }
    return null;
  }

  function renderDay18PostalCanvas(photoImg) {
    const post = document.createElement('canvas');
    post.width = 900;
    post.height = 1360;
    const pCtx = post.getContext('2d');
    if (!pCtx) return null;

    const bg = pCtx.createLinearGradient(0, 0, 0, 1360);
    bg.addColorStop(0, '#0b102d');
    bg.addColorStop(1, '#050714');
    pCtx.fillStyle = bg;
    pCtx.fillRect(0, 0, 900, 1360);

    pCtx.strokeStyle = 'rgba(246, 207, 110, 0.85)';
    pCtx.lineWidth = 4;
    drawDay18RoundRect(pCtx, 26, 26, 848, 1308, 36);
    pCtx.stroke();

    pCtx.fillStyle = '#f6cf6e';
    pCtx.font = 'bold 28px "Cinzel", Georgia, serif';
    pCtx.textAlign = 'center';
    pCtx.fillText('PUERTA 18 • EL MAPA ESTELAR', 450, 84);

    pCtx.fillStyle = 'rgba(246, 207, 110, 0.9)';
    pCtx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    pCtx.fillText('XELA ⟷ QUICHÉ • P + S', 450, 114);

    const photoX = 217;
    const photoY = 136;
    const photoW = 466;
    const photoH = 620;

    pCtx.save();
    drawDay18RoundRect(pCtx, photoX, photoY, photoW, photoH, 26);
    pCtx.clip();
    if (photoImg && photoImg.naturalWidth > 0) {
      const imgAspect = photoImg.naturalWidth / Math.max(1, photoImg.naturalHeight);
      const boxAspect = photoW / photoH;
      let sx = 0;
      let sy = 0;
      let sw = photoImg.naturalWidth;
      let sh = photoImg.naturalHeight;
      if (imgAspect > boxAspect) {
        sw = sh * boxAspect;
        sx = (photoImg.naturalWidth - sw) / 2;
      } else {
        sh = sw / boxAspect;
        sy = (photoImg.naturalHeight - sh) / 2;
      }
      pCtx.drawImage(photoImg, sx, sy, sw, sh, photoX, photoY, photoW, photoH);
    } else {
      const fallbackCanvas = document.createElement('canvas');
      fallbackCanvas.width = photoW;
      fallbackCanvas.height = photoH;
      const fCtx = fallbackCanvas.getContext('2d');
      if (fCtx) drawDay18MapScene(fCtx, photoW, photoH, 0);
      pCtx.drawImage(fallbackCanvas, photoX, photoY, photoW, photoH);
    }
    pCtx.restore();

    pCtx.strokeStyle = 'rgba(246, 207, 110, 0.72)';
    pCtx.lineWidth = 3;
    drawDay18RoundRect(pCtx, photoX, photoY, photoW, photoH, 26);
    pCtx.stroke();

    pCtx.fillStyle = '#fef08a';
    pCtx.font = 'italic bold 36px "Cormorant Garamond", Georgia, serif';
    pCtx.fillText('Mañana somos un equipo • 19 de Diciembre', 450, 814);

    pCtx.fillStyle = '#fffaf0';
    pCtx.font = 'italic bold 32px "Cormorant Garamond", Georgia, serif';
    pCtx.fillText('Mi amorcito,', 450, 876);

    pCtx.font = 'italic 29px "Cormorant Garamond", Georgia, serif';
    pCtx.fillText('Cada estrella que iluminamos hoy acortó la distancia', 450, 922);
    pCtx.fillText('entre nosotros. Mañana el camino termina en tu abrazo.', 450, 962);
    pCtx.fillText('No vas sola; voy contigo, con toda la ilusión del mundo', 450, 1002);
    pCtx.fillText('y el corazón listo para cuidarte. Mañana somos un', 450, 1042);
    pCtx.fillText('equipo, hoy y siempre.', 450, 1082);

    pCtx.fillStyle = '#fef08a';
    pCtx.font = 'italic bold 34px "Cormorant Garamond", Georgia, serif';
    pCtx.fillText('¡Te pingui-amo muchísimo!', 450, 1148);
    pCtx.font = 'italic bold 26px "Cormorant Garamond", Georgia, serif';
    pCtx.fillText('• P + S •', 450, 1186);

    const extra = day18CustomNoteInput ? day18CustomNoteInput.value.trim() : '';
    if (extra) {
      pCtx.fillStyle = '#f6cf6e';
      pCtx.font = 'italic bold 23px "Cormorant Garamond", Georgia, serif';
      pCtx.fillText(`“${extra}”`, 450, 1230);
    }

    pCtx.save();
    pCtx.translate(765, 1235);
    pCtx.fillStyle = '#991b1b';
    pCtx.strokeStyle = '#fef08a';
    pCtx.lineWidth = 4;
    pCtx.beginPath();
    pCtx.arc(0, 0, 44, 0, Math.PI * 2);
    pCtx.fill();
    pCtx.stroke();
    pCtx.fillStyle = '#fef9c3';
    pCtx.font = 'bold 26px "Cinzel", Georgia, serif';
    pCtx.textAlign = 'center';
    pCtx.textBaseline = 'middle';
    pCtx.fillText('P+S', 0, 2);
    pCtx.restore();

    pCtx.fillStyle = 'rgba(255, 250, 240, 0.78)';
    pCtx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    pCtx.fillText('18 de Diciembre • Pinguinavidad • Xela ⟷ Quiché • P + S', 450, 1288);

    return post;
  }

  async function exportDay18PostalCanvasToPng(postCanvas) {
    if (typeof postCanvas.toBlob === 'function') {
      const blob = await new Promise((resolve) => {
        let settled = false;
        const finish = (b) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve(b || null);
        };
        const timer = setTimeout(() => finish(null), 1800);
        try {
          postCanvas.toBlob((b) => finish(b), 'image/png');
        } catch {
          finish(null);
        }
      });
      if (blob) {
        return { url: URL.createObjectURL(blob), isObjectUrl: true };
      }
    }
    const dataUrl = postCanvas.toDataURL('image/png');
    return { url: dataUrl, isObjectUrl: false };
  }

  async function downloadDay18OfficialPostal() {
    try {
      playDay18StarChime(false);
      const photoImg = await loadDay18PhotoForPostal();
      let post = renderDay18PostalCanvas(photoImg);
      if (!post) return;

      let exported;
      try {
        exported = await exportDay18PostalCanvasToPng(post);
      } catch {
        // Si el navegador bloquea la exportación por canvas contaminado, re-renderiza con ilustración limpia
        post = renderDay18PostalCanvas(null);
        exported = await exportDay18PostalCanvasToPng(post);
      }

      const link = document.createElement('a');
      link.download = 'Postal_Oficial_Dia18_Mapa_Estelar_PS.png';
      link.href = exported.url;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (exported.isObjectUrl) {
        setTimeout(() => URL.revokeObjectURL(exported.url), 2500);
      }

      if (day18StatusFeedback) {
        day18StatusFeedback.textContent = '¡Postal Oficial del Día 18 descargada! 🖼️✨';
        day18StatusFeedback.classList.remove('hidden');
      }
    } catch {
      if (day18StatusFeedback) {
        day18StatusFeedback.textContent = 'No se pudo descargar el PNG en este entorno.';
        day18StatusFeedback.classList.remove('hidden');
      }
    }
  }

  function closeDay18CalmModal() {
    if (day18CalmModal) day18CalmModal.classList.add('hidden');
    clearInterval(day18BreathInterval);
    day18BreathInterval = null;
  }

  function stopDay18Loops() {
    day18IsActive = false;
    if (day18BgStarsRafId) {
      cancelAnimationFrame(day18BgStarsRafId);
      day18BgStarsRafId = null;
    }
    if (day18MapRafId) {
      cancelAnimationFrame(day18MapRafId);
      day18MapRafId = null;
    }
    if (day18CelRafId) {
      cancelAnimationFrame(day18CelRafId);
      day18CelRafId = null;
    }
    clearInterval(day18CountdownInterval);
    day18CountdownInterval = null;
    clearInterval(day18BreathInterval);
    day18BreathInterval = null;
    clearTimeout(day18ToastTimer);
    day18ToastTimer = null;
    clearTimeout(day18RevealCardTimer);
    day18RevealCardTimer = null;
    if (day18CelebrationOverlay) day18CelebrationOverlay.classList.remove('active');
    closeDay18CalmModal();
  }

  function resetDay18MapState() {
    day18StepCount = 0;
    day18MeetProgress = 0;
    day18TargetMeetProgress = 0;
    day18IsCompleted = false;
    day18ActiveAmulets = [];
    day18SelectedMood = '';
    day18Sparkles = [];
    day18FloatingHearts = [];
    day18ShootingStars = [];

    clearTimeout(day18ToastTimer);
    clearTimeout(day18RevealCardTimer);
    if (day18MapToast) day18MapToast.classList.remove('visible');
    if (day18CelebrationOverlay) day18CelebrationOverlay.classList.remove('active');
    if (day18CounterText) day18CounterText.textContent = '0/5';
    day18StarDots.forEach((dot) => dot.classList.remove('lit'));
    if (day18MapWrapper) day18MapWrapper.classList.remove('completed');
    if (day18BtnNextStar) day18BtnNextStar.textContent = 'Acercar un paso más ⭐✨';
    if (day18NotesList) day18NotesList.innerHTML = '';
    if (day18NotesSection) day18NotesSection.classList.add('hidden');
    if (day18FinalCardSection) {
      day18FinalCardSection.classList.add('hidden');
      day18FinalCardSection.classList.remove('final-card-anim');
    }

    day18AmuletPills.forEach((pill) => {
      pill.classList.remove('activated');
      const badge = pill.querySelector('.day18-amulet-badge');
      if (badge) badge.textContent = 'Activar ✨';
    });
    day18MoodBtns.forEach((btn) => btn.classList.remove('is-selected'));

    if (day18CustomNoteInput) day18CustomNoteInput.value = '';
    if (day18StatusFeedback) {
      day18StatusFeedback.textContent = '';
      day18StatusFeedback.classList.add('hidden');
    }
    closeDay18CalmModal();
    updateDay18ShareText();
  }

  function openDay18MapView() {
    stopDay18Loops();
    day18IsActive = true;
    resetDay18MapState();

    try {
      playSongForDay(18);
    } catch { }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));

    updateDay18DinnerCountdown();
    day18CountdownInterval = setInterval(updateDay18DinnerCountdown, 1000);

    requestAnimationFrame(() => {
      if (!day18IsActive) return;
      initDay18BgStars();
      syncDay18CanvasSize();
      day18BgStarsRafId = requestAnimationFrame(animateDay18BgStars);
      day18MapRafId = requestAnimationFrame(day18Loop);
    });
  }

  if (day18BtnNextStar) day18BtnNextStar.addEventListener('click', advanceDay18Star);
  if (day18MapWrapper) day18MapWrapper.addEventListener('click', advanceDay18Star);

  if (day18BtnSound) {
    day18BtnSound.addEventListener('click', (e) => {
      e.stopPropagation();
      day18SoundEnabled = !day18SoundEnabled;
      day18BtnSound.textContent = day18SoundEnabled ? '🔔' : '🔕';
    });
  }

  day18AmuletPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const isOn = pill.classList.toggle('activated');
      const badge = pill.querySelector('.day18-amulet-badge');
      if (badge) badge.textContent = isOn ? `Activado ${DAY18_HEART_EMOJI}` : 'Activar ✨';
      if (isOn) playDay18StarChime(false);
      day18ActiveAmulets = Array.from(day18AmuletPills)
        .filter((p) => p.classList.contains('activated'))
        .map((p) => p.dataset.amulet)
        .filter(Boolean);
      updateDay18ShareText();
    });
  });

  day18MoodBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      day18MoodBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      day18SelectedMood = btn.dataset.mood || '';
      playDay18StarChime(false);
      updateDay18ShareText();
    });
  });

  if (day18BtnOpenCalm && day18CalmModal) {
    day18BtnOpenCalm.addEventListener('click', () => {
      day18CalmModal.classList.remove('hidden');
      const cues = [
        'Inhala profundo 4 segundos… ✨',
        'Sostén la calma en tu corazón… 💛',
        `Exhala despacio, vamos en equipo… 🐧${DAY18_HEART_EMOJI}`,
      ];
      let cIdx = 0;
      if (day18BreathCueText) day18BreathCueText.textContent = cues[0];
      clearInterval(day18BreathInterval);
      day18BreathInterval = setInterval(() => {
        cIdx = (cIdx + 1) % cues.length;
        if (day18BreathCueText) day18BreathCueText.textContent = cues[cIdx];
      }, 2400);
    });
  }

  if (day18BtnCloseCalm) {
    day18BtnCloseCalm.addEventListener('click', closeDay18CalmModal);
  }

  if (day18CalmModal) {
    day18CalmModal.addEventListener('click', (e) => {
      if (e.target === day18CalmModal) closeDay18CalmModal();
    });
  }

  if (day18CustomNoteInput) {
    day18CustomNoteInput.addEventListener('input', updateDay18ShareText);
  }

  if (day18BtnWhatsapp) {
    day18BtnWhatsapp.addEventListener('click', () => {
      updateDay18ShareText();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(day18ShareText).catch(() => { });
        }
      } catch { }
    });
  }

  if (day18BtnCopyMsg) {
    day18BtnCopyMsg.addEventListener('click', async () => {
      updateDay18ShareText();
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(day18ShareText);
          copied = true;
        }
      } catch { }
      if (!copied) {
        const helper = document.createElement('textarea');
        helper.value = day18ShareText;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand('copy');
        } catch { }
        document.body.removeChild(helper);
      }
      if (day18StatusFeedback) {
        day18StatusFeedback.textContent = copied
          ? `¡Carta copiada! Solo pégala en WhatsApp ${DAY18_HEART_EMOJI}`
          : 'No se pudo copiar automáticamente.';
        day18StatusFeedback.classList.remove('hidden');
      }
    });
  }

  if (day18BtnDownloadCard) {
    day18BtnDownloadCard.addEventListener('click', downloadDay18OfficialPostal);
  }

  if (day18FsBackBtn) {
    day18FsBackBtn.addEventListener('click', () => {
      playSparkleTap();
      closeModal();
    });
  }

  if (day18FsResetBtn) {
    day18FsResetBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay18MapState();
    });
  }

  window.addEventListener('resize', () => {
    if (day18IsActive) {
      initDay18BgStars();
      syncDay18CanvasSize();
    }
    if (day19IsActive) {
      initDay19BgStars();
      syncDay19CanvasSize();
    }
    if (day20IsActive) {
      initDay20BgStars();
      syncDay20CanvasSize();
    }
  });

  // ===================== PUERTA 19: FELIX FELICIS (NUESTRA SUERTE LIQUIDA) =====================
  const DAY19_DINNER_TARGET_ISO = '2026-12-19T19:30:00-06:00';
  const DAY19_HIS_DROPS = [
    {
      title: 'Gota 1 (Mía) • Nuestra primera cita',
      desc: 'El nervio bonito de verte por primera vez y saber, casi sin pensarlo, que contigo quería repetirlo todo.',
      isHers: false,
    },
    {
      title: 'Gota 2 (Mía) • Nuestra primera vez en el cine',
      desc: 'Más que la película, recuerdo lo bonito que fue tenerte cerquita y compartir ese ratito tan nuestro.',
      isHers: false,
    },
    {
      title: 'Gota 3 (Mía) • El viaje a Quiché para pedirte que fueras mi novia',
      desc: 'El día que crucé el camino con el corazón lleno de ilusión para preguntarte si querías caminar conmigo.',
      isHers: false,
    },
  ];
  const DAY19_DROP_LABELS_DEFAULT = [
    '1 · Primera Cita',
    '2 · Primer Cine',
    '3 · Cuando Novios',
    '4 · Tu gota 1',
    '5 · Tu gota 2',
    '6 · Tu gota 3',
  ];

  let day19IsActive = false;
  let day19Drops = [];
  let day19DropLabels = DAY19_DROP_LABELS_DEFAULT.slice();
  let day19FillProgress = 0;
  let day19TargetFillProgress = 0;
  let day19IsCompleted = false;
  let day19SoundEnabled = true;
  let day19SelectedWaReply = '¡Lista para hoy, te pingui-amo! 💛';
  let day19ShareText = '';

  let day19BgStars = [];
  let day19Sparkles = [];
  let day19FloatingHearts = [];
  let day19SnowFlakes = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1 + Math.random() * 1.9,
    vy: 0.001 + Math.random() * 0.0022,
    drift: Math.random() * Math.PI * 2,
  }));
  let day19Bubbles = Array.from({ length: 18 }, () => ({
    xOff: (Math.random() - 0.5) * 0.72,
    y: Math.random(),
    r: 1.6 + Math.random() * 2.8,
    speed: 0.004 + Math.random() * 0.006,
    phase: Math.random() * Math.PI * 2,
  }));

  let day19CountdownInterval = null;
  let day19ToastTimer = null;
  let day19RevealTimer = null;
  let day19BgStarsRafId = null;
  let day19PotionRafId = null;

  function stopDay19Loops() {
    day19IsActive = false;
    if (day19CountdownInterval) {
      clearInterval(day19CountdownInterval);
      day19CountdownInterval = null;
    }
    if (day19BgStarsRafId) {
      cancelAnimationFrame(day19BgStarsRafId);
      day19BgStarsRafId = null;
    }
    if (day19PotionRafId) {
      cancelAnimationFrame(day19PotionRafId);
      day19PotionRafId = null;
    }
    if (day19ToastTimer) {
      clearTimeout(day19ToastTimer);
      day19ToastTimer = null;
    }
    if (day19RevealTimer) {
      clearTimeout(day19RevealTimer);
      day19RevealTimer = null;
    }
  }

  function updateDay19Countdown() {
    if (!day19CdDays || !day19CdHours || !day19CdMins || !day19CdSecs) return;
    const diff = new Date(DAY19_DINNER_TARGET_ISO).getTime() - Date.now();
    if (diff <= 0) {
      day19CdDays.textContent = '00';
      day19CdHours.textContent = '00';
      day19CdMins.textContent = '00';
      day19CdSecs.textContent = '00';
      if (day19CdHeadline) day19CdHeadline.textContent = '¡Llegó la hora de nuestra cena! 🍽️💛';
      if (day19CdSubtext) {
        day19CdSubtext.textContent = `Respira hondo, mi amor. Vamos en equipo ${DAY18_HEART_EMOJI}🐧`;
      }
      return;
    }

    if (day19CdHeadline) day19CdHeadline.textContent = 'Cuenta regresiva • Sábado 19 de Diciembre';
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    day19CdDays.textContent = day18Pad2(days);
    day19CdHours.textContent = day18Pad2(hours);
    day19CdMins.textContent = day18Pad2(mins);
    day19CdSecs.textContent = day18Pad2(secs);
    if (day19CdSubtext) {
      day19CdSubtext.textContent =
        days === 0
          ? `¡Es hoy! Solo ${hours}h ${day18Pad2(mins)}m para abrazarnos ✨`
          : `Faltan ${days}d ${day18Pad2(hours)}h ${day18Pad2(mins)}m para vernos en persona ✨`;
    }
  }

  function initDay19BgStars() {
    if (!day19BgStarsCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth || 360;
    const h = window.innerHeight || 640;
    day19BgStarsCanvas.width = w * dpr;
    day19BgStarsCanvas.height = h * dpr;
    day19BgStarsCanvas.style.width = `${w}px`;
    day19BgStarsCanvas.style.height = `${h}px`;
    day19BgStars = Array.from({ length: 64 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.03,
      gold: Math.random() < 0.35,
    }));
  }

  function animateDay19BgStars() {
    if (!day19IsActive || !day19BgStarsCanvas) return;
    const c = day19BgStarsCanvas.getContext('2d');
    if (c) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth || 360;
      const h = window.innerHeight || 640;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, h);
      for (const s of day19BgStars) {
        s.phase += s.speed;
        const a = 0.22 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
        c.fillStyle = s.gold ? `rgba(254, 240, 138, ${a})` : `rgba(255, 250, 240, ${a})`;
        c.beginPath();
        c.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        c.fill();
      }
    }
    day19BgStarsRafId = requestAnimationFrame(animateDay19BgStars);
  }

  function syncDay19CanvasSize() {
    if (!day19StageCard || !day19PotionCanvas) return;
    const rect = day19StageCard.getBoundingClientRect();
    const w = Math.max(240, rect.width || 340);
    const h = Math.max(260, rect.height || 360);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    day19PotionCanvas.width = Math.round(w * dpr);
    day19PotionCanvas.height = Math.round(h * dpr);
  }

  function spawnDay19Sparkles(cx, cy, count = 20) {
    const colors = ['#fef08a', '#fde047', '#f59e0b', '#4ade80', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count;
      const spd = 1.2 + Math.random() * 2.5;
      day19Sparkles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.5,
        r: 2 + Math.random() * 2,
        color: colors[i % colors.length],
        alpha: 1,
      });
    }
  }

  function spawnDay19Hearts(count = 12) {
    const rect = day19StageCard ? day19StageCard.getBoundingClientRect() : null;
    const w = (rect && rect.width) || 340;
    const h = (rect && rect.height) || 360;
    const glyphs = ['💛', '✨', '💧', '🐧', DAY18_HEART_EMOJI];
    for (let i = 0; i < count; i++) {
      day19FloatingHearts.push({
        x: w * 0.5 + (Math.random() - 0.5) * 140,
        y: h * 0.55 + (Math.random() - 0.5) * 50,
        vy: -(1.2 + Math.random() * 1.8),
        phase: Math.random() * Math.PI * 2,
        size: 16 + Math.random() * 10,
        glyph: glyphs[i % glyphs.length],
        alpha: 1,
      });
    }
  }

  function playDay19PotionChime(finalStep = false) {
    if (!day19SoundEnabled) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const notes = finalStep
        ? [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51, 1567.98]
        : [659.25, 880, 1174.66];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        gain.gain.setValueAtTime(0.001, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.1 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.1 + 0.78);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.82);
      });
    } catch { }
  }

  function showDay19Toast(title, desc) {
    if (!day19StageToast || !day19ToastTitle || !day19ToastDesc) return;
    day19ToastTitle.textContent = title;
    day19ToastDesc.textContent = desc;
    day19StageToast.classList.remove('visible');
    void day19StageToast.offsetWidth;
    day19StageToast.classList.add('visible');
    clearTimeout(day19ToastTimer);
    day19ToastTimer = setTimeout(() => {
      if (day19StageToast) day19StageToast.classList.remove('visible');
    }, 4200);
  }

  function drawDay19FloatingDrop(c, x, y, r, label, lit, nowMs, idx) {
    c.save();
    const bob = Math.sin(nowMs * 0.0028 + idx * 1.1) * 3;
    c.translate(x, y + bob);

    if (lit) {
      const glow = c.createRadialGradient(0, 0, 2, 0, 0, r * 2.1);
      glow.addColorStop(0, 'rgba(254, 240, 138, 0.6)');
      glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      c.fillStyle = glow;
      c.beginPath();
      c.arc(0, 0, r * 2.1, 0, Math.PI * 2);
      c.fill();
    }

    c.beginPath();
    c.moveTo(0, -r * 1.45);
    c.bezierCurveTo(r * 0.95, -r * 0.35, r * 1.1, r * 0.85, 0, r * 1.05);
    c.bezierCurveTo(-r * 1.1, r * 0.85, -r * 0.95, -r * 0.35, 0, -r * 1.45);
    c.closePath();

    if (lit) {
      const g = c.createRadialGradient(-r * 0.25, -r * 0.2, 1, 0, r * 0.1, r * 1.25);
      g.addColorStop(0, '#fffbeb');
      g.addColorStop(0.55, '#fde047');
      g.addColorStop(1, '#d97706');
      c.fillStyle = g;
      c.strokeStyle = '#fef9c3';
    } else {
      c.fillStyle = 'rgba(15, 23, 42, 0.62)';
      c.strokeStyle = 'rgba(254, 240, 138, 0.32)';
    }
    c.lineWidth = 1.4;
    c.fill();
    c.stroke();

    c.font = `700 ${Math.round(Math.max(8.5, r * 0.68))}px "Plus Jakarta Sans", sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = lit ? '#fef9c3' : 'rgba(226, 232, 240, 0.45)';
    c.fillText(label, 0, r * 1.65);

    c.restore();
  }

  function drawDay19Penguin(c, x, y, scale, house) {
    const s = day18SafePositive(scale, 0.72, 0.3);
    const isBarca = house === 'barca';
    c.save();
    c.translate(x, y);
    c.scale(s, s);

    c.fillStyle = 'rgba(0, 0, 0, 0.35)';
    c.beginPath();
    c.ellipse(0, 29, 17, 4.8, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#f97316';
    c.beginPath();
    c.ellipse(-8, 27, 7, 3.6, -0.15, 0, Math.PI * 2);
    c.ellipse(8, 27, 7, 3.6, 0.15, 0, Math.PI * 2);
    c.fill();

    const bGrad = c.createRadialGradient(-5, -16, 4, 0, 4, 32);
    bGrad.addColorStop(0, '#334155');
    bGrad.addColorStop(0.65, '#1e293b');
    bGrad.addColorStop(1, '#0f172a');
    c.fillStyle = bGrad;
    c.beginPath();
    c.ellipse(0, 10, 18.5, 19.5, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#f8fafc';
    c.beginPath();
    c.ellipse(0, 12, 12.2, 14, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = bGrad;
    c.beginPath();
    c.arc(0, -18, 16, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#ffffff';
    c.beginPath();
    c.ellipse(-4.6, -18, 6.8, 8.2, -0.08, 0, Math.PI * 2);
    c.ellipse(4.6, -18, 6.8, 8.2, 0.08, 0, Math.PI * 2);
    c.fill();

    if (!isBarca) {
      c.save();
      c.translate(7.5, -32.5);
      c.rotate(0.24);
      c.fillStyle = '#15803d';
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(-8, -6, -9.5, -1);
      c.quadraticCurveTo(-8, 4, 0, 0);
      c.moveTo(0, 0);
      c.quadraticCurveTo(8, -6, 9.5, -1);
      c.quadraticCurveTo(8, 4, 0, 0);
      c.fill();
      c.fillStyle = '#4ade80';
      c.beginPath();
      c.arc(0, 0, 2.2, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    c.strokeStyle = '#0f172a';
    c.lineWidth = 2;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(-5.2, -19, 2.8, Math.PI * 1.1, Math.PI * 1.9);
    c.stroke();
    c.beginPath();
    c.arc(5.2, -19, 2.8, Math.PI * 1.1, Math.PI * 1.9);
    c.stroke();

    c.fillStyle = 'rgba(251, 113, 133, 0.65)';
    c.beginPath();
    c.ellipse(-8.5, -15, 3.2, 2, 0, 0, Math.PI * 2);
    c.ellipse(8.5, -15, 3.2, 2, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#fb923c';
    c.beginPath();
    c.ellipse(0, -14.5, 4.4, 2.8, 0, 0, Math.PI * 2);
    c.fill();

    const pColor = isBarca ? '#1d4ed8' : '#15803d';
    const sColor = isBarca ? '#dc2626' : '#f8fafc';
    c.save();
    drawDay18RoundRect(c, -16.5, -5.5, 33, 7.8, 3.8);
    c.clip();
    for (let bx = -18; bx < 18; bx += 6) {
      c.fillStyle = Math.floor((bx + 18) / 6) % 2 === 0 ? pColor : sColor;
      c.fillRect(bx, -6, 6.2, 9);
    }
    c.restore();

    const tailX = isBarca ? -13.5 : 6.5;
    c.save();
    drawDay18RoundRect(c, tailX, 2, 6.8, 13, 2.4);
    c.clip();
    for (let sy = 2; sy < 15.5; sy += 4.3) {
      c.fillStyle = Math.floor((sy - 2) / 4.3) % 2 === 0 ? pColor : sColor;
      c.fillRect(tailX, sy, 7.5, 4.6);
    }
    c.restore();

    c.fillStyle = '#1e293b';
    c.save();
    c.translate(isBarca ? -17 : 17, 9);
    c.rotate(isBarca ? 0.28 : -0.28);
    c.beginPath();
    c.ellipse(0, 0, 4.4, 10, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();

    c.save();
    c.translate(isBarca ? 14 : -14, 11);
    c.rotate(isBarca ? -1.05 : 1.05);
    c.beginPath();
    c.ellipse(0, 0, 4.4, 11.5, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();

    c.restore();
  }

  function drawDay19PotionFlask(c, cx, cy, scale, nowMs) {
    const s = day18SafePositive(scale, 1, 0.5);
    const bulbR = 46 * s;
    const neckW = 24 * s;
    const neckH = 42 * s;
    const neckTop = cy - bulbR - neckH + 10 * s;

    c.save();

    const auraR = bulbR * (1.7 + day19FillProgress * 1.15);
    const aura = c.createRadialGradient(cx, cy, bulbR * 0.2, cx, cy, auraR);
    aura.addColorStop(0, `rgba(254, 240, 138, ${0.18 + day19FillProgress * 0.44})`);
    aura.addColorStop(0.55, `rgba(245, 158, 11, ${0.08 + day19FillProgress * 0.2})`);
    aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
    c.fillStyle = aura;
    c.beginPath();
    c.arc(cx, cy, auraR, 0, Math.PI * 2);
    c.fill();

    if (day19IsCompleted || day19FillProgress > 0.92) {
      c.save();
      c.translate(cx, cy);
      c.rotate(nowMs * 0.00035);
      for (let i = 0; i < 12; i++) {
        c.rotate((Math.PI * 2) / 12);
        const rGrad = c.createLinearGradient(0, 0, 0, -bulbR * 2.5);
        rGrad.addColorStop(0, 'rgba(254, 240, 138, 0.32)');
        rGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
        c.fillStyle = rGrad;
        c.beginPath();
        c.moveTo(-5 * s, -bulbR * 0.8);
        c.lineTo(0, -bulbR * 2.4);
        c.lineTo(5 * s, -bulbR * 0.8);
        c.closePath();
        c.fill();
      }
      c.restore();
    }

    c.save();
    c.beginPath();
    c.ellipse(cx, cy + 4 * s, bulbR * 0.86, bulbR * 1.02, 0, 0, Math.PI * 2);
    c.clip();

    if (day19FillProgress > 0.005) {
      const bottomY = cy + bulbR * 1.06;
      const fillTopY = bottomY - day19FillProgress * (bulbR * 2.02);
      const liqGrad = c.createLinearGradient(cx, fillTopY, cx, bottomY);
      liqGrad.addColorStop(0, '#fef9c3');
      liqGrad.addColorStop(0.28, '#facc15');
      liqGrad.addColorStop(0.7, '#f59e0b');
      liqGrad.addColorStop(1, '#b45309');

      c.fillStyle = liqGrad;
      c.beginPath();
      c.moveTo(cx - bulbR - 10, bottomY + 10);
      for (let px = -bulbR - 4; px <= bulbR + 4; px += 4) {
        const wave = Math.sin(px * 0.065 + nowMs * 0.0045) * (3 * s);
        c.lineTo(cx + px, fillTopY + wave);
      }
      c.lineTo(cx + bulbR + 10, bottomY + 10);
      c.closePath();
      c.fill();

      day19Bubbles.forEach((b) => {
        b.y -= b.speed;
        if (b.y < 0) {
          b.y = 1;
          b.xOff = (Math.random() - 0.5) * 0.65;
        }
        const bx = cx + b.xOff * bulbR * 1.3 + Math.sin(nowMs * 0.003 + b.phase) * 2.5 * s;
        const by = bottomY - b.y * (day19FillProgress * bulbR * 1.85);
        if (by > fillTopY + 3 * s) {
          c.fillStyle = 'rgba(255, 251, 235, 0.82)';
          c.beginPath();
          c.arc(bx, by, b.r * s, 0, Math.PI * 2);
          c.fill();
        }
      });
    }
    c.restore();

    const glassStroke = 'rgba(226, 232, 240, 0.82)';
    c.fillStyle = 'rgba(255, 255, 255, 0.06)';
    c.strokeStyle = glassStroke;
    c.lineWidth = 2.2 * s;
    drawDay18RoundRect(c, cx - neckW / 2, neckTop, neckW, neckH, 4 * s);
    c.fill();
    c.stroke();

    c.strokeStyle = day19IsCompleted ? '#fef08a' : glassStroke;
    c.lineWidth = 2.4 * s;
    c.beginPath();
    c.ellipse(cx, cy + 4 * s, bulbR * 0.86, bulbR * 1.02, 0, 0, Math.PI * 2);
    c.stroke();

    c.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    c.lineWidth = 3 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(cx, cy + 4 * s, bulbR * 0.72, Math.PI * 1.12, Math.PI * 1.42);
    c.stroke();

    c.fillStyle = 'rgba(241, 245, 249, 0.25)';
    c.strokeStyle = glassStroke;
    c.lineWidth = 2 * s;
    drawDay18RoundRect(c, cx - neckW * 0.7, neckTop - 5 * s, neckW * 1.4, 8 * s, 4 * s);
    c.fill();
    c.stroke();

    const corkGrad = c.createLinearGradient(cx - 10 * s, neckTop - 20 * s, cx + 10 * s, neckTop - 4 * s);
    corkGrad.addColorStop(0, '#d6a16b');
    corkGrad.addColorStop(1, '#855830');
    c.fillStyle = corkGrad;
    drawDay18RoundRect(c, cx - neckW * 0.45, neckTop - 20 * s, neckW * 0.9, 17 * s, 3.5 * s);
    c.fill();
    c.strokeStyle = '#5c3a1e';
    c.lineWidth = 1.2 * s;
    c.stroke();

    c.strokeStyle = '#eab308';
    c.lineWidth = 2.4 * s;
    c.beginPath();
    c.moveTo(cx - neckW * 0.58, neckTop + 12 * s);
    c.quadraticCurveTo(cx, neckTop + 18 * s, cx + neckW * 0.58, neckTop + 12 * s);
    c.stroke();
    c.font = `${Math.round(13 * s)}px serif`;
    c.textAlign = 'center';
    c.fillText('⭐', cx + neckW * 0.55, neckTop + 26 * s);

    c.fillStyle = '#fef3c7';
    c.strokeStyle = '#b45309';
    c.lineWidth = 1.2 * s;
    drawDay18RoundRect(c, cx - 26 * s, cy - 11 * s, 52 * s, 26 * s, 5 * s);
    c.fill();
    c.stroke();

    c.fillStyle = '#451a03';
    c.font = `700 ${Math.round(8.2 * s)}px "Cinzel", Georgia, serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('FELIX', cx, cy - 3 * s);
    c.fillText('FELICIS', cx, cy + 6.5 * s);

    c.restore();
  }

  function drawDay19PotionScene(c, w, h, timeMs) {
    const bg = c.createRadialGradient(w * 0.5, h * 0.34, 10, w * 0.5, h * 0.5, h * 0.85);
    bg.addColorStop(0, `rgba(48, 62, 120, ${0.75 + day19FillProgress * 0.2})`);
    bg.addColorStop(0.55, '#111738');
    bg.addColorStop(1, '#050714');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Luna creciente arriba a la derecha
    c.save();
    const mx = w * 0.83;
    const my = h * 0.14;
    const mAura = c.createRadialGradient(mx, my, 3, mx, my, 34);
    mAura.addColorStop(0, 'rgba(254, 240, 138, 0.36)');
    mAura.addColorStop(1, 'rgba(254, 240, 138, 0)');
    c.fillStyle = mAura;
    c.beginPath();
    c.arc(mx, my, 34, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fef9c3';
    c.beginPath();
    c.arc(mx, my, 12, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#141b40';
    c.beginPath();
    c.arc(mx - 5, my - 2.5, 10.5, 0, Math.PI * 2);
    c.fill();
    c.restore();

    drawDay18SkyConstellationHeart(c, w * 0.5, h * 0.2, w * 0.135, 0.45 + day19FillProgress * 0.55);

    const mtnGrad = c.createLinearGradient(0, h * 0.46, 0, h * 0.72);
    mtnGrad.addColorStop(0, '#334155');
    mtnGrad.addColorStop(1, '#0f172a');
    c.fillStyle = mtnGrad;
    c.beginPath();
    c.moveTo(0, h * 0.7);
    c.lineTo(w * 0.2, h * 0.49);
    c.lineTo(w * 0.42, h * 0.62);
    c.lineTo(w * 0.66, h * 0.52);
    c.lineTo(w * 0.88, h * 0.47);
    c.lineTo(w, h * 0.6);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    drawDay18SnowPine(c, w * 0.06, h * 0.68, 0.78);
    drawDay18SnowPine(c, w * 0.94, h * 0.68, 0.78);

    c.save();
    c.fillStyle = '#e2e8f0';
    c.beginPath();
    c.ellipse(w * 0.5, h * 0.86, w * 0.68, h * 0.16, 0, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = '#5c3d28';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(0, h * 0.62);
    c.lineTo(w * 0.26, h * 0.74);
    c.moveTo(w, h * 0.62);
    c.lineTo(w * 0.74, h * 0.74);
    c.stroke();

    c.strokeStyle = '#f8fafc';
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(0, h * 0.61);
    c.lineTo(w * 0.26, h * 0.73);
    c.moveTo(w, h * 0.61);
    c.lineTo(w * 0.74, h * 0.73);
    c.stroke();

    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const lx1 = t * (w * 0.25);
      const ly1 = h * 0.62 + t * (h * 0.12) + Math.sin(t * Math.PI) * 5;
      const lx2 = w - t * (w * 0.25);
      const ly2 = h * 0.62 + t * (h * 0.12) + Math.sin(t * Math.PI) * 5;
      const pulse = 0.6 + 0.4 * Math.sin(timeMs * 0.004 + i);
      [
        { x: lx1, y: ly1 },
        { x: lx2, y: ly2 },
      ].forEach((pt) => {
        const g = c.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, 10);
        g.addColorStop(0, `rgba(254, 240, 138, ${0.9 * pulse})`);
        g.addColorStop(1, 'rgba(245, 158, 11, 0)');
        c.fillStyle = g;
        c.beginPath();
        c.arc(pt.x, pt.y, 10, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#fef9c3';
        c.beginPath();
        c.arc(pt.x, pt.y, 2.2, 0, Math.PI * 2);
        c.fill();
      });
    }
    c.restore();

    const dropCoords = [
      { x: w * 0.16, y: h * 0.31 },
      { x: w * 0.28, y: h * 0.19 },
      { x: w * 0.72, y: h * 0.19 },
      { x: w * 0.84, y: h * 0.31 },
      { x: w * 0.85, y: h * 0.48 },
      { x: w * 0.15, y: h * 0.48 },
    ];
    dropCoords.forEach((dc, idx) => {
      drawDay19FloatingDrop(
        c,
        dc.x,
        dc.y,
        11,
        day19DropLabels[idx] || `${idx + 1}`,
        day19Drops.length >= idx + 1,
        timeMs,
        idx
      );
    });

    const flaskScale = day18SafePositive(w / 370, 0.92, 0.65);
    drawDay19PotionFlask(c, w * 0.5, h * 0.56, flaskScale, timeMs);

    const penScale = day18SafePositive(w / 435, 0.78, 0.5);
    drawDay19Penguin(c, w * 0.33, h * 0.69, penScale, 'barca');
    drawDay19Penguin(c, w * 0.67, h * 0.69, penScale, 'slytherin');

    for (const sf of day19SnowFlakes) {
      sf.y += sf.vy;
      sf.drift += 0.02;
      if (sf.y > 1) {
        sf.y = -0.02;
        sf.x = Math.random();
      }
      c.fillStyle = 'rgba(255, 255, 255, 0.74)';
      c.beginPath();
      c.arc(sf.x * w + Math.sin(sf.drift) * 5, sf.y * h, sf.r, 0, Math.PI * 2);
      c.fill();
    }

    day19Sparkles = day19Sparkles.filter((sp) => sp.alpha > 0.04);
    for (const sp of day19Sparkles) {
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.alpha *= 0.93;
      c.save();
      c.globalAlpha = sp.alpha;
      c.fillStyle = sp.color;
      c.beginPath();
      c.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    day19FloatingHearts = day19FloatingHearts.filter((fh) => fh.alpha > 0.03);
    for (const fh of day19FloatingHearts) {
      fh.y += fh.vy;
      fh.x += Math.sin(timeMs * 0.005 + fh.phase) * 0.8;
      fh.alpha *= 0.975;
      c.save();
      c.globalAlpha = fh.alpha;
      c.font = `${fh.size}px serif`;
      c.textAlign = 'center';
      c.fillText(fh.glyph, fh.x, fh.y);
      c.restore();
    }

    c.save();
    c.textAlign = 'center';
    c.fillStyle = 'rgba(254, 240, 138, 0.88)';
    c.font = `italic 700 ${Math.round(w * 0.046)}px "Cormorant Garamond", Georgia, serif`;
    c.shadowBlur = 10;
    c.shadowColor = '#f59e0b';
    c.fillText(
      day19IsCompleted ? '¡Hoy somos un equipo! • P + S' : 'Toca el frasquito para llenar nuestra poción ✨',
      w * 0.5,
      h * 0.93
    );
    c.restore();
  }

  function day19Loop(timeMs) {
    if (!day19IsActive) return;
    if (day19PotionCanvas) {
      const c = day19PotionCanvas.getContext('2d');
      if (c) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = day19PotionCanvas.width / dpr;
        const h = day19PotionCanvas.height / dpr;
        day19FillProgress += (day19TargetFillProgress - day19FillProgress) * 0.08;
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        c.clearRect(0, 0, w, h);
        drawDay19PotionScene(c, w, h, timeMs || 0);
      }
    }
    day19PotionRafId = requestAnimationFrame(day19Loop);
  }

  function updateDay19WhatsappLink() {
    const herDropsList = day19Drops.filter((d) => d.isHers).map((d) => d.desc);
    const lines = [
      '🧪✨ ¡Ya cargué mi Felix Felicis del Día 19! (P + S) 💛',
      `${day19SelectedWaReply}`,
    ];
    if (herDropsList.length > 0) {
      lines.push('Mis 3 gotas para la poción:');
      herDropsList.forEach((m, i) => lines.push(`${i + 1}. ${m}`));
    }
    day19ShareText = lines.join('\n');

    if (day19BtnWhatsapp) {
      const encoded = encodeDay18WhatsappTextWithEmojis(day19ShareText);
      const phoneClean = String(WHATSAPP_PHONE || '').replace(/\D/g, '');
      const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      const base = isMobile ? 'https://api.whatsapp.com/send/' : 'https://web.whatsapp.com/send';
      day19BtnWhatsapp.href = phoneClean
        ? `${base}?phone=${phoneClean}&text=${encoded}`
        : `${base}?text=${encoded}`;
    }
  }

  function appendDay19Drop(dropObj) {
    day19Drops.push(dropObj);
    const count = day19Drops.length;
    const pct = Math.round((count / 6) * 100);
    day19TargetFillProgress = count / 6;

    if (day19CounterText) day19CounterText.textContent = `${count}/6`;
    if (day19PercentText) day19PercentText.textContent = `${pct}%`;
    if (day19ProgressDots[count - 1]) {
      day19ProgressDots[count - 1].classList.add('lit');
    }

    if (dropObj.isHers) {
      day19DropLabels[count - 1] = `${count} · ${dropObj.desc.slice(0, 14)}${dropObj.desc.length > 14 ? '…' : ''}`;
    }

    if (day19MemoriesSection && day19MemoriesList) {
      day19MemoriesSection.classList.remove('hidden');
      const card = document.createElement('div');
      card.className = `day19-memory-card${dropObj.isHers ? ' is-hers' : ''}`;
      const titleEl = document.createElement('div');
      titleEl.className = 'day19-memory-title';
      titleEl.textContent = dropObj.title;
      const descEl = document.createElement('div');
      descEl.className = 'day19-memory-desc';
      descEl.textContent = dropObj.desc;
      card.appendChild(titleEl);
      card.appendChild(descEl);
      day19MemoriesList.appendChild(card);
    }

    if (day19StageCard) {
      const rect = day19StageCard.getBoundingClientRect();
      spawnDay19Sparkles((rect.width || 320) * 0.5, (rect.height || 340) * 0.48, count === 6 ? 24 : 22);
    }
    spawnDay19Hearts(count === 6 ? 28 : 10);
    showDay19Toast(dropObj.title, dropObj.desc);
    playDay19PotionChime(count === 6);

    if (count < 3) {
      if (day19BtnCharge) {
        day19BtnCharge.classList.remove('hidden');
        day19BtnCharge.textContent = `Agregar mi gota ${count + 1}/3 ✨`;
      }
      if (day19HerDropsPanel) day19HerDropsPanel.classList.add('hidden');
    } else if (count < 6) {
      if (day19BtnCharge) {
        day19BtnCharge.classList.remove('hidden');
        day19BtnCharge.textContent = 'Ahora escribe tus 3 gotas 👇💛';
      }
      if (day19HerDropsPanel) day19HerDropsPanel.classList.remove('hidden');
      if (day19HerDropCountLabel) {
        day19HerDropCountLabel.textContent = `Gota ${count + 1} de 6`;
      }
      if (day19HerDropInput) {
        day19HerDropInput.value = '';
        if (count === 3) {
          setTimeout(() => {
            if (day19IsActive && day19HerDropInput) day19HerDropInput.focus();
          }, 200);
        }
      }
    } else {
      day19IsCompleted = true;
      if (day19HerDropsPanel) day19HerDropsPanel.classList.add('hidden');
      if (day19BtnCharge) {
        day19BtnCharge.classList.remove('hidden');
        day19BtnCharge.textContent = '¡Poción cargada al 100%! ✨';
      }
      if (day19StageCard) day19StageCard.classList.add('charged');
      updateDay19WhatsappLink();
      clearTimeout(day19RevealTimer);
      day19RevealTimer = setTimeout(() => {
        if (!day19IsActive || !day19FinalCard) return;
        day19FinalCard.classList.remove('hidden', 'final-card-anim');
        void day19FinalCard.offsetWidth;
        day19FinalCard.classList.add('final-card-anim');
        day19FinalCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 350);
    }
    updateDay19WhatsappLink();
  }

  function advanceDay19Drop() {
    if (!day19IsActive) return;
    const rect = day19StageCard ? day19StageCard.getBoundingClientRect() : null;
    const w = (rect && rect.width) || 340;
    const h = (rect && rect.height) || 360;

    if (day19Drops.length < 3) {
      appendDay19Drop(DAY19_HIS_DROPS[day19Drops.length]);
    } else if (day19Drops.length < 6) {
      if (day19HerDropsPanel) {
        day19HerDropsPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (day19HerDropInput) day19HerDropInput.focus();
      showDay19Toast('¡Ahora te toca a ti!', 'Escribe tu gota abajo para seguir llenando el frasco 💛');
    } else {
      spawnDay19Sparkles(w * 0.5, h * 0.48, 24);
      spawnDay19Hearts(14);
      playDay19PotionChime(false);
      showDay19Toast('Felix Felicis 100%', 'Hoy todo va a salir increíble, mi amor. 💛');
    }
  }

  function addDay19HerDrop() {
    if (!day19IsActive || day19Drops.length < 3 || day19Drops.length >= 6) return;
    const text = day19HerDropInput ? day19HerDropInput.value.trim() : '';
    if (!text) {
      if (day19HerDropInput) day19HerDropInput.focus();
      showDay19Toast('Escribe un mensajito', 'Pon una palabrita o recuerdo para tu gota 💧');
      return;
    }
    appendDay19Drop({
      title: `Gota ${day19Drops.length + 1} (Tuya) • Elegida por ti`,
      desc: text,
      isHers: true,
    });
  }

  async function downloadDay19OfficialPostal() {
    try {
      playDay19PotionChime(false);
      const photoImg = await loadSafeCanvasImage('img/puerta19-felix.jpg', 'img/puerta19-felix.jpg');
      const post = document.createElement('canvas');
      post.width = 900;
      post.height = 1380;
      const pCtx = post.getContext('2d');
      if (!pCtx) return;

      const bg = pCtx.createLinearGradient(0, 0, 0, 1380);
      bg.addColorStop(0, '#0b102d');
      bg.addColorStop(1, '#050714');
      pCtx.fillStyle = bg;
      pCtx.fillRect(0, 0, 900, 1380);

      pCtx.strokeStyle = 'rgba(246, 207, 110, 0.85)';
      pCtx.lineWidth = 4;
      drawDay18RoundRect(pCtx, 26, 26, 848, 1328, 36);
      pCtx.stroke();

      pCtx.fillStyle = '#fef08a';
      pCtx.font = 'bold 30px "Cinzel", Georgia, serif';
      pCtx.textAlign = 'center';
      pCtx.fillText('PUERTA 19 • FELIX FELICIS', 450, 88);

      pCtx.fillStyle = 'rgba(246, 207, 110, 0.9)';
      pCtx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      pCtx.fillText('NUESTRA SUERTE LÍQUIDA • P + S', 450, 118);

      // Marco con la foto enviada para Puerta 19 (3:4 sin deformar)
      const photoX = 210;
      const photoY = 148;
      const photoW = 480;
      const photoH = 640;
      pCtx.save();
      drawDay18RoundRect(pCtx, photoX, photoY, photoW, photoH, 26);
      pCtx.clip();
      if (photoImg && photoImg.naturalWidth > 0) {
        const imgAspect = photoImg.naturalWidth / Math.max(1, photoImg.naturalHeight);
        const boxAspect = photoW / photoH;
        let sx = 0;
        let sy = 0;
        let sw = photoImg.naturalWidth;
        let sh = photoImg.naturalHeight;
        if (imgAspect > boxAspect) {
          sw = sh * boxAspect;
          sx = (photoImg.naturalWidth - sw) / 2;
        } else {
          sh = sw / boxAspect;
          sy = (photoImg.naturalHeight - sh) / 2;
        }
        pCtx.drawImage(photoImg, sx, sy, sw, sh, photoX, photoY, photoW, photoH);
      } else {
        const fallbackCanvas = document.createElement('canvas');
        fallbackCanvas.width = photoW;
        fallbackCanvas.height = photoH;
        const fCtx = fallbackCanvas.getContext('2d');
        if (fCtx) drawDay19PotionScene(fCtx, photoW, photoH, 0);
        pCtx.drawImage(fallbackCanvas, photoX, photoY, photoW, photoH);
      }
      pCtx.restore();

      pCtx.strokeStyle = 'rgba(246, 207, 110, 0.72)';
      pCtx.lineWidth = 3;
      drawDay18RoundRect(pCtx, photoX, photoY, photoW, photoH, 26);
      pCtx.stroke();

      pCtx.fillStyle = '#fef08a';
      pCtx.font = 'italic bold 34px "Cormorant Garamond", Georgia, serif';
      pCtx.fillText('Hoy somos un equipo • 19 de Diciembre', 450, 846);

      pCtx.fillStyle = '#fffaf0';
      pCtx.font = 'italic 27px "Cormorant Garamond", Georgia, serif';
      pCtx.fillText('“Respira hondo, mi amor. Hoy todo va a salir increíble.', 450, 898);
      pCtx.fillText('Nos vemos en unas horitas.”', 450, 934);

      pCtx.textAlign = 'left';
      pCtx.fillStyle = '#fde047';
      pCtx.font = 'bold 20px "Cinzel", Georgia, serif';
      pCtx.fillText('MIS 3 GOTAS:', 90, 996);
      pCtx.fillStyle = '#e2e8f0';
      pCtx.font = 'italic 24px "Cormorant Garamond", Georgia, serif';
      pCtx.fillText('1. Nuestra primera cita', 90, 1030);
      pCtx.fillText('2. Nuestra primera vez en el cine', 90, 1064);
      pCtx.fillText('3. El viaje a Quiché para pedirte que fueras mi novia', 90, 1098);

      const herList = day19Drops.filter((d) => d.isHers).map((d) => d.desc);
      pCtx.fillStyle = '#86efac';
      pCtx.font = 'bold 20px "Cinzel", Georgia, serif';
      pCtx.fillText('TUS 3 GOTAS:', 90, 1152);
      pCtx.fillStyle = '#fffaf0';
      pCtx.font = 'italic 24px "Cormorant Garamond", Georgia, serif';
      herList.slice(0, 3).forEach((m, idx) => {
        pCtx.fillText(`${idx + 4}. ${m}`, 90, 1186 + idx * 34, 610);
      });

      pCtx.save();
      pCtx.translate(765, 1230);
      pCtx.fillStyle = '#991b1b';
      pCtx.strokeStyle = '#fef08a';
      pCtx.lineWidth = 4;
      pCtx.beginPath();
      pCtx.arc(0, 0, 44, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.stroke();
      pCtx.fillStyle = '#fef9c3';
      pCtx.font = 'bold 26px "Cinzel", Georgia, serif';
      pCtx.textAlign = 'center';
      pCtx.textBaseline = 'middle';
      pCtx.fillText('P+S', 0, 2);
      pCtx.restore();

      const exported = await exportDay18PostalCanvasToPng(post);
      const link = document.createElement('a');
      link.download = 'Postal_Puerta19_Felix_Felicis_PS.png';
      link.href = exported.url;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (exported.isObjectUrl) {
        setTimeout(() => URL.revokeObjectURL(exported.url), 12000);
      }
      if (day19StatusFeedback) {
        day19StatusFeedback.textContent = `¡Postal de la Puerta 19 descargada! ${DAY18_HEART_EMOJI}🖼️✨`;
        day19StatusFeedback.classList.remove('hidden');
      }
    } catch {
      if (day19StatusFeedback) {
        day19StatusFeedback.textContent = 'No se pudo descargar el PNG en este entorno.';
        day19StatusFeedback.classList.remove('hidden');
      }
    }
  }

  function resetDay19FelixState() {
    day19Drops = [];
    day19DropLabels = DAY19_DROP_LABELS_DEFAULT.slice();
    day19FillProgress = 0;
    day19TargetFillProgress = 0;
    day19IsCompleted = false;
    day19Sparkles = [];
    day19FloatingHearts = [];
    clearTimeout(day19ToastTimer);
    clearTimeout(day19RevealTimer);

    if (day19StageToast) day19StageToast.classList.remove('visible');
    if (day19CounterText) day19CounterText.textContent = '0/6';
    if (day19PercentText) day19PercentText.textContent = '0%';
    day19ProgressDots.forEach((d) => d.classList.remove('lit'));
    if (day19StageCard) day19StageCard.classList.remove('charged');
    if (day19BtnCharge) {
      day19BtnCharge.classList.remove('hidden');
      day19BtnCharge.textContent = 'Agregar mi gota 1/3 ✨';
    }
    if (day19HerDropCountLabel) day19HerDropCountLabel.textContent = 'Gota 4 de 6';
    if (day19HerDropsPanel) day19HerDropsPanel.classList.add('hidden');
    if (day19HerDropInput) day19HerDropInput.value = '';
    if (day19MemoriesList) day19MemoriesList.innerHTML = '';
    if (day19MemoriesSection) day19MemoriesSection.classList.add('hidden');
    if (day19FinalCard) {
      day19FinalCard.classList.add('hidden');
      day19FinalCard.classList.remove('final-card-anim');
    }
    if (day19StatusFeedback) {
      day19StatusFeedback.textContent = '';
      day19StatusFeedback.classList.add('hidden');
    }
    updateDay19WhatsappLink();
  }

  function openDay19FelixView() {
    stopDay19Loops();
    day19IsActive = true;
    resetDay19FelixState();
    try {
      playSongForDay(19);
    } catch { }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));

    updateDay19Countdown();
    day19CountdownInterval = setInterval(updateDay19Countdown, 1000);

    requestAnimationFrame(() => {
      if (!day19IsActive) return;
      initDay19BgStars();
      syncDay19CanvasSize();
      day19BgStarsRafId = requestAnimationFrame(animateDay19BgStars);
      day19PotionRafId = requestAnimationFrame(day19Loop);
    });
  }

  if (day19BtnCharge) day19BtnCharge.addEventListener('click', advanceDay19Drop);
  if (day19BtnAddHerDrop) day19BtnAddHerDrop.addEventListener('click', addDay19HerDrop);
  if (day19StageCard) day19StageCard.addEventListener('click', advanceDay19Drop);
  if (day19HerDropInput) {
    day19HerDropInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addDay19HerDrop();
      }
    });
  }
  if (day19BtnSound) {
    day19BtnSound.addEventListener('click', (e) => {
      e.stopPropagation();
      day19SoundEnabled = !day19SoundEnabled;
      day19BtnSound.textContent = day19SoundEnabled ? '🔔' : '🔕';
    });
  }
  day19WaChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      day19WaChips.forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      day19SelectedWaReply = chip.dataset.msg || '';
      playDay19PotionChime(false);
      updateDay19WhatsappLink();
    });
  });
  if (day19BtnDownloadPostcard) {
    day19BtnDownloadPostcard.addEventListener('click', downloadDay19OfficialPostal);
  }
  if (day19BtnReplay) {
    day19BtnReplay.addEventListener('click', () => {
      playSparkleTap();
      resetDay19FelixState();
    });
  }
  if (day19FsResetBtn) {
    day19FsResetBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay19FelixState();
    });
  }
  if (day19FsBackBtn) {
    day19FsBackBtn.addEventListener('click', () => {
      playSparkleTap();
      closeModal();
    });
  }

  // ===================== PUERTA 20: LA BUFANDA COMPARTIDA EN EL AMANECER =====================
  const DAY20_PROMISES = [
    {
      title: 'Destello 1 • Seguir cuidándote',
      desc: 'Prometo seguir cuidando tu corazón con calma, con paciencia y con hechos, cada día.',
    },
    {
      title: 'Destello 2 • Hacer las cosas bien',
      desc: 'Ir paso a paso, con respeto y con ganas sinceras de construir algo bonito y firme contigo.',
    },
    {
      title: 'Destello 3 • No soltarte la mano',
      desc: 'Que en los días tranquilos y en los días movidos siempre sientas que vamos en equipo.',
    },
    {
      title: 'Destello 4 • Reír mucho contigo',
      desc: 'Seguir coleccionando tus risas, nuestras tonterías y ese calor bonito de estar cerca.',
    },
    {
      title: 'Destello 5 • Seguir eligiéndote',
      desc: 'Porque entre todos los amaneceres posibles, mi lugar favorito siempre es el que tiene tu nombre.',
    },
  ];

  let day20IsActive = false;
  let day20StepCount = 0;
  let day20DawnProgress = 0;
  let day20TargetDawnProgress = 0;
  let day20IsCompleted = false;
  let day20SoundEnabled = true;
  let day20ShareText = '';
  let day20BgStars = [];
  let day20Sparkles = [];
  let day20SteamParticles = Array.from({ length: 16 }, () => ({
    x: (Math.random() - 0.5) * 44,
    y: Math.random() * 48,
    vy: 0.25 + Math.random() * 0.35,
    r: 4 + Math.random() * 6,
    alpha: 0.1 + Math.random() * 0.28,
    drift: Math.random() * Math.PI * 2,
  }));
  const day20SceneStars = Array.from({ length: 38 }, (_, i) => ({
    x: ((i * 73 + 17) % 98) / 100,
    y: ((i * 41 + 9) % 44) / 100,
    r: 0.7 + (i % 3) * 0.55,
    phase: i * 0.9,
  }));
  let day20ToastTimer = null;
  let day20RevealTimer = null;
  let day20BgStarsRafId = null;
  let day20DawnRafId = null;

  function stopDay20Loops() {
    day20IsActive = false;
    if (day20BgStarsRafId) {
      cancelAnimationFrame(day20BgStarsRafId);
      day20BgStarsRafId = null;
    }
    if (day20DawnRafId) {
      cancelAnimationFrame(day20DawnRafId);
      day20DawnRafId = null;
    }
    if (day20ToastTimer) {
      clearTimeout(day20ToastTimer);
      day20ToastTimer = null;
    }
    if (day20RevealTimer) {
      clearTimeout(day20RevealTimer);
      day20RevealTimer = null;
    }
  }

  function initDay20BgStars() {
    if (!day20BgStarsCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth || 360;
    const h = window.innerHeight || 640;
    day20BgStarsCanvas.width = w * dpr;
    day20BgStarsCanvas.height = h * dpr;
    day20BgStarsCanvas.style.width = `${w}px`;
    day20BgStarsCanvas.style.height = `${h}px`;
    day20BgStars = Array.from({ length: 54 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.014 + Math.random() * 0.025,
    }));
  }

  function animateDay20BgStars() {
    if (!day20IsActive || !day20BgStarsCanvas) return;
    const c = day20BgStarsCanvas.getContext('2d');
    if (c) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth || 360;
      const h = window.innerHeight || 640;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, h);
      const fade = Math.max(0.25, 1 - day20DawnProgress * 0.55);
      for (const s of day20BgStars) {
        s.phase += s.speed;
        const a = fade * (0.2 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase)));
        c.fillStyle = `rgba(255, 245, 224, ${a})`;
        c.beginPath();
        c.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        c.fill();
      }
    }
    day20BgStarsRafId = requestAnimationFrame(animateDay20BgStars);
  }

  function syncDay20CanvasSize() {
    if (!day20StageCard || !day20DawnCanvas) return;
    const rect = day20StageCard.getBoundingClientRect();
    const w = Math.max(240, rect.width || 340);
    const h = Math.max(260, rect.height || 360);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    day20DawnCanvas.width = Math.round(w * dpr);
    day20DawnCanvas.height = Math.round(h * dpr);
  }

  function playDay20Chime(isFinal = false) {
    if (!day20SoundEnabled) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      const aCtx = new AudioCtx();
      const notes = isFinal
        ? [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51]
        : [587.33, 739.99, 880];
      notes.forEach((f, idx) => {
        const osc = aCtx.createOscillator();
        const gain = aCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, aCtx.currentTime + idx * 0.11);
        gain.gain.setValueAtTime(0.001, aCtx.currentTime + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.075, aCtx.currentTime + idx * 0.11 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, aCtx.currentTime + idx * 0.11 + 0.85);
        osc.connect(gain);
        gain.connect(aCtx.destination);
        osc.start(aCtx.currentTime + idx * 0.11);
        osc.stop(aCtx.currentTime + idx * 0.11 + 0.9);
      });
    } catch { }
  }

  function day20Lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function day20LerpColor(c1, c2, t) {
    const r = Math.round(day20Lerp(c1[0], c2[0], t));
    const g = Math.round(day20Lerp(c1[1], c2[1], t));
    const b = Math.round(day20Lerp(c1[2], c2[2], t));
    return `rgb(${r}, ${g}, ${b})`;
  }

  function drawDay20PenguinBack(c, x, y, scale, house) {
    const s = day18SafePositive(scale, 0.85, 0.3);
    const isBarca = house === 'barca';
    c.save();
    c.translate(x, y);
    c.scale(s, s);

    c.fillStyle = 'rgba(30, 18, 36, 0.32)';
    c.beginPath();
    c.ellipse(0, 29, 19, 5, 0, 0, Math.PI * 2);
    c.fill();

    const bGrad = c.createRadialGradient(-4, -14, 4, 0, 8, 34);
    bGrad.addColorStop(0, '#334155');
    bGrad.addColorStop(0.6, '#1e293b');
    bGrad.addColorStop(1, '#0f172a');
    c.fillStyle = bGrad;
    c.beginPath();
    c.ellipse(0, 10, 19.5, 20.5, 0, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = `rgba(254, 215, 170, ${0.15 + day20DawnProgress * 0.55})`;
    c.lineWidth = 1.6;
    c.beginPath();
    c.ellipse(0, 10, 19.5, 20.5, 0, Math.PI * 1.1, Math.PI * 1.9);
    c.stroke();

    c.fillStyle = bGrad;
    c.beginPath();
    c.arc(0, -17, 16, 0, Math.PI * 2);
    c.fill();

    const faceDir = isBarca ? 1 : -1;
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.ellipse(faceDir * 9.5, -17, 5.5, 7, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#fb923c';
    c.beginPath();
    c.ellipse(faceDir * 14.5, -15, 4.2, 2.5, faceDir * 0.1, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = '#0f172a';
    c.lineWidth = 1.9;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(faceDir * 9.8, -18, 2.5, Math.PI * 1.15, Math.PI * 1.85);
    c.stroke();

    if (!isBarca) {
      c.save();
      c.translate(-6, -32);
      c.rotate(-0.22);
      c.fillStyle = '#15803d';
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(-8, -6, -9.5, -1);
      c.quadraticCurveTo(-8, 4, 0, 0);
      c.moveTo(0, 0);
      c.quadraticCurveTo(8, -6, 9.5, -1);
      c.quadraticCurveTo(8, 4, 0, 0);
      c.fill();
      c.fillStyle = '#4ade80';
      c.beginPath();
      c.arc(0, 0, 2.2, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    const pColor = isBarca ? '#1d4ed8' : '#15803d';
    const sColor = isBarca ? '#dc2626' : '#f8fafc';
    c.save();
    drawDay18RoundRect(c, -16.5, -6, 33, 8, 4);
    c.clip();
    for (let bx = -18; bx < 18; bx += 6) {
      c.fillStyle = Math.floor((bx + 18) / 6) % 2 === 0 ? pColor : sColor;
      c.fillRect(bx, -6.5, 6.2, 9);
    }
    c.restore();

    c.fillStyle = '#1e293b';
    c.save();
    c.translate(isBarca ? -18 : 18, 10);
    c.rotate(isBarca ? 0.25 : -0.25);
    c.beginPath();
    c.ellipse(0, 0, 4.4, 10.5, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();

    c.restore();
  }

  function drawDay20SharedScarfBridge(c, cx, cy, scale) {
    c.save();
    c.translate(cx, cy);
    c.scale(scale, scale);

    c.save();
    drawDay18RoundRect(c, -22, -4, 44, 9.5, 4.5);
    c.clip();
    const stripes = ['#1d4ed8', '#dc2626', '#1d4ed8', '#15803d', '#f8fafc', '#15803d', '#f8fafc'];
    stripes.forEach((col, i) => {
      c.fillStyle = col;
      c.fillRect(-22 + i * 6.5, -5, 7, 12);
    });
    c.restore();

    c.save();
    drawDay18RoundRect(c, -7, 2, 7.2, 16, 2.5);
    c.clip();
    for (let y = 2; y < 18; y += 4) {
      c.fillStyle = Math.floor((y - 2) / 4) % 2 === 0 ? '#1d4ed8' : '#dc2626';
      c.fillRect(-7, y, 8, 4.2);
    }
    c.restore();

    c.save();
    drawDay18RoundRect(c, 0.5, 2, 7.2, 16, 2.5);
    c.clip();
    for (let y = 2; y < 18; y += 4) {
      c.fillStyle = Math.floor((y - 2) / 4) % 2 === 0 ? '#15803d' : '#f8fafc';
      c.fillRect(0.5, y, 8, 4.2);
    }
    c.restore();

    c.restore();
  }

  function spawnDay20Sparkles(cx, cy, count = 20) {
    const colors = ['#fef08a', '#fdba74', '#fda4af', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count;
      const spd = 1.1 + Math.random() * 2.4;
      day20Sparkles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.5,
        r: 1.8 + Math.random() * 2.2,
        color: colors[i % colors.length],
        alpha: 1,
      });
    }
  }

  function showDay20Toast(title, desc) {
    if (!day20StageToast || !day20ToastTitle || !day20ToastDesc) return;
    day20ToastTitle.textContent = title;
    day20ToastDesc.textContent = desc;
    day20StageToast.classList.remove('visible');
    void day20StageToast.offsetWidth;
    day20StageToast.classList.add('visible');
    clearTimeout(day20ToastTimer);
    day20ToastTimer = setTimeout(() => {
      if (day20StageToast) day20StageToast.classList.remove('visible');
    }, 4400);
  }

  function drawDay20DawnScene(c, w, h, timeMs) {
    const p = day20DawnProgress;

    const skyTop = day20LerpColor([15, 23, 56], [88, 44, 78], p);
    const skyMid = day20LerpColor([46, 32, 72], [198, 102, 114], p);
    const skyBot = day20LerpColor([92, 54, 74], [254, 215, 140], p);

    const skyGrad = c.createLinearGradient(0, 0, 0, h * 0.76);
    skyGrad.addColorStop(0, skyTop);
    skyGrad.addColorStop(0.55, skyMid);
    skyGrad.addColorStop(1, skyBot);
    c.fillStyle = skyGrad;
    c.fillRect(0, 0, w, h);

    const starFade = Math.max(0.12, 1 - p * 0.85);
    day20SceneStars.forEach((st) => {
      const a = (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(timeMs * 0.003 + st.phase))) * starFade;
      c.fillStyle = `rgba(255, 247, 237, ${a})`;
      c.beginPath();
      c.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
      c.fill();
    });

    const sunX = w * 0.5;
    const sunY = day20Lerp(h * 0.68, h * 0.44, p);
    const sunR = w * (0.11 + p * 0.045);

    const halo = c.createRadialGradient(sunX, sunY, sunR * 0.25, sunX, sunY, sunR * (2.6 + p * 1.4));
    halo.addColorStop(0, `rgba(254, 249, 195, ${0.42 + p * 0.5})`);
    halo.addColorStop(0.35, `rgba(253, 186, 116, ${0.28 + p * 0.35})`);
    halo.addColorStop(0.7, `rgba(251, 113, 133, ${0.12 + p * 0.18})`);
    halo.addColorStop(1, 'rgba(251, 113, 133, 0)');
    c.fillStyle = halo;
    c.beginPath();
    c.arc(sunX, sunY, sunR * (2.6 + p * 1.4), 0, Math.PI * 2);
    c.fill();

    const sunGrad = c.createRadialGradient(sunX, sunY, 4, sunX, sunY, sunR);
    sunGrad.addColorStop(0, '#fffbeb');
    sunGrad.addColorStop(0.7, '#fde047');
    sunGrad.addColorStop(1, '#fb923c');
    c.fillStyle = sunGrad;
    c.beginPath();
    c.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = day20LerpColor([48, 38, 72], [148, 86, 108], p);
    c.beginPath();
    c.moveTo(0, h * 0.72);
    c.lineTo(w * 0.18, h * 0.48);
    c.lineTo(w * 0.36, h * 0.62);
    c.lineTo(w * 0.52, h * 0.46);
    c.lineTo(w * 0.72, h * 0.6);
    c.lineTo(w * 0.88, h * 0.49);
    c.lineTo(w, h * 0.64);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    c.fillStyle = day20LerpColor([28, 24, 52], [94, 52, 74], p);
    c.beginPath();
    c.moveTo(0, h * 0.76);
    c.lineTo(w * 0.24, h * 0.56);
    c.lineTo(w * 0.46, h * 0.68);
    c.lineTo(w * 0.68, h * 0.55);
    c.lineTo(w * 0.9, h * 0.66);
    c.lineTo(w, h * 0.58);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    const snowGrad = c.createLinearGradient(0, h * 0.72, 0, h);
    snowGrad.addColorStop(0, day20LerpColor([180, 175, 200], [255, 228, 220], p));
    snowGrad.addColorStop(1, day20LerpColor([90, 82, 118], [186, 128, 138], p));
    c.fillStyle = snowGrad;
    c.beginPath();
    c.ellipse(w * 0.5, h * 0.92, w * 0.74, h * 0.24, 0, 0, Math.PI * 2);
    c.fill();

    const penScale = day18SafePositive(w / 390, 0.92, 0.55);
    const penY = h * 0.73;
    drawDay20PenguinBack(c, w * 0.5 - 22 * penScale, penY, penScale, 'barca');
    drawDay20PenguinBack(c, w * 0.5 + 22 * penScale, penY, penScale, 'slytherin');
    drawDay20SharedScarfBridge(c, w * 0.5, penY - 2 * penScale, penScale);

    day20SteamParticles.forEach((sp) => {
      sp.y -= sp.vy;
      sp.drift += 0.025;
      if (sp.y < -62) {
        sp.y = 12;
        sp.x = (Math.random() - 0.5) * 44;
      }
      const sx = w * 0.5 + sp.x + Math.sin(sp.drift) * 6;
      const sy = penY - 34 * penScale + sp.y;
      c.fillStyle = `rgba(255, 247, 237, ${sp.alpha * (0.4 + p * 0.6)})`;
      c.beginPath();
      c.arc(sx, sy, sp.r, 0, Math.PI * 2);
      c.fill();
    });

    const rayPositions = [
      { x: w * 0.18, y: h * 0.34 },
      { x: w * 0.32, y: h * 0.21 },
      { x: w * 0.5, y: h * 0.15 },
      { x: w * 0.68, y: h * 0.21 },
      { x: w * 0.82, y: h * 0.34 },
    ];
    rayPositions.forEach((rp, idx) => {
      const lit = day20StepCount >= idx + 1;
      const pulse = !lit && day20StepCount === idx ? 1 + Math.sin(timeMs * 0.008) * 0.22 : 1;
      c.save();
      c.translate(rp.x, rp.y);
      c.scale(pulse, pulse);
      if (lit) {
        const rg = c.createRadialGradient(0, 0, 1, 0, 0, 18);
        rg.addColorStop(0, 'rgba(254, 249, 195, 0.95)');
        rg.addColorStop(1, 'rgba(251, 113, 133, 0)');
        c.fillStyle = rg;
        c.beginPath();
        c.arc(0, 0, 18, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = lit ? '#fef9c3' : 'rgba(255, 250, 240, 0.35)';
      c.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? (lit ? 9 : 6) : 2.6;
        const ang = (Math.PI * i) / 4;
        if (i === 0) c.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        else c.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
      c.closePath();
      c.fill();
      c.restore();
    });

    day20Sparkles = day20Sparkles.filter((sp) => sp.alpha > 0.04);
    for (const sp of day20Sparkles) {
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.alpha *= 0.94;
      c.save();
      c.globalAlpha = sp.alpha;
      c.fillStyle = sp.color;
      c.beginPath();
      c.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    c.save();
    c.textAlign = 'center';
    c.fillStyle = day20IsCompleted ? '#fff7ed' : 'rgba(255, 247, 237, 0.85)';
    c.font = `italic 700 ${Math.round(w * 0.046)}px "Cormorant Garamond", Georgia, serif`;
    c.shadowBlur = 10;
    c.shadowColor = 'rgba(136, 19, 55, 0.7)';
    c.fillText(
      day20IsCompleted ? 'Nuestro primer amanecer juntos • P + S' : 'Toca para encender la mañana ✨',
      w * 0.5,
      h * 0.93
    );
    c.restore();
  }

  function day20Loop(timeMs) {
    if (!day20IsActive) return;
    if (day20DawnCanvas) {
      const c = day20DawnCanvas.getContext('2d');
      if (c) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = day20DawnCanvas.width / dpr;
        const h = day20DawnCanvas.height / dpr;
        day20DawnProgress += (day20TargetDawnProgress - day20DawnProgress) * 0.065;
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        c.clearRect(0, 0, w, h);
        drawDay20DawnScene(c, w, h, timeMs || 0);
      }
    }
    day20DawnRafId = requestAnimationFrame(day20Loop);
  }

  function updateDay20WhatsappLink() {
    day20ShareText =
      '🌅🧣 ¡Ya encendí nuestro amanecer del Domingo 20! (P + S) Gracias por esas 5 promesas tan bonitas. ¡Te pingui-amo! 💛';
    if (day20BtnWhatsapp) {
      const encoded = encodeDay18WhatsappTextWithEmojis(day20ShareText);
      const phoneClean = String(WHATSAPP_PHONE || '').replace(/\D/g, '');
      const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      const base = isMobile ? 'https://api.whatsapp.com/send/' : 'https://web.whatsapp.com/send';
      day20BtnWhatsapp.href = phoneClean
        ? `${base}?phone=${phoneClean}&text=${encoded}`
        : `${base}?text=${encoded}`;
    }
  }

  function advanceDay20Ray() {
    if (!day20IsActive) return;
    if (day20StepCount < DAY20_PROMISES.length) {
      const promise = DAY20_PROMISES[day20StepCount];
      day20StepCount++;
      day20TargetDawnProgress = day20StepCount / DAY20_PROMISES.length;
      if (day20CounterText) day20CounterText.textContent = `${day20StepCount}/5`;
      if (day20DawnDots[day20StepCount - 1]) {
        day20DawnDots[day20StepCount - 1].classList.add('lit');
      }

      if (day20PromisesSection && day20PromisesList) {
        day20PromisesSection.classList.remove('hidden');
        const card = document.createElement('div');
        card.className = 'day20-promise-card';
        const titleEl = document.createElement('div');
        titleEl.className = 'day20-promise-title';
        titleEl.textContent = promise.title;
        const descEl = document.createElement('div');
        descEl.className = 'day20-promise-desc';
        descEl.textContent = promise.desc;
        card.appendChild(titleEl);
        card.appendChild(descEl);
        day20PromisesList.appendChild(card);
      }

      if (day20StageCard) {
        const rect = day20StageCard.getBoundingClientRect();
        spawnDay20Sparkles((rect.width || 320) * 0.5, (rect.height || 340) * 0.35, 22);
      }
      showDay20Toast(promise.title, promise.desc);
      playDay20Chime(day20StepCount === DAY20_PROMISES.length);

      if (day20StepCount === DAY20_PROMISES.length) {
        day20IsCompleted = true;
        if (day20StageCard) day20StageCard.classList.add('completed');
        const modalCardEl = dayModal ? dayModal.querySelector('.modal-card') : null;
        if (modalCardEl) modalCardEl.classList.add('dawn-complete');
        if (day20BtnNextRay) day20BtnNextRay.textContent = `¡Amanecer completo! 🌅${DAY18_HEART_EMOJI}`;
        updateDay20WhatsappLink();
        clearTimeout(day20RevealTimer);
        day20RevealTimer = setTimeout(() => {
          if (!day20IsActive || !day20FinalSection) return;
          day20FinalSection.classList.remove('hidden', 'final-reveal-anim');
          void day20FinalSection.offsetWidth;
          day20FinalSection.classList.add('final-reveal-anim');
          day20FinalSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 550);
      }
    } else {
      if (day20StageCard) {
        const rect = day20StageCard.getBoundingClientRect();
        spawnDay20Sparkles((rect.width || 320) * 0.5, (rect.height || 340) * 0.38, 18);
      }
      showDay20Toast('Domingo 20 • P + S', 'Gracias por existir y compartir tu calor conmigo. 🧣💛');
      playDay20Chime(false);
    }
  }

  async function downloadDay20OfficialPostal() {
    try {
      playDay20Chime(false);
      const photoImg = await loadSafeCanvasImage('img/puerta20-amanecer.jpg', 'img/puerta20-amanecer.jpg');
      const post = document.createElement('canvas');
      post.width = 900;
      post.height = 1360;
      const pCtx = post.getContext('2d');
      if (!pCtx) return;

      const bg = pCtx.createLinearGradient(0, 0, 0, 1360);
      bg.addColorStop(0, '#241838');
      bg.addColorStop(0.55, '#4c243d');
      bg.addColorStop(1, '#1c1229');
      pCtx.fillStyle = bg;
      pCtx.fillRect(0, 0, 900, 1360);

      pCtx.strokeStyle = 'rgba(254, 215, 170, 0.88)';
      pCtx.lineWidth = 4;
      drawDay18RoundRect(pCtx, 26, 26, 848, 1308, 36);
      pCtx.stroke();

      pCtx.fillStyle = '#fde68a';
      pCtx.font = 'bold 28px "Cinzel", Georgia, serif';
      pCtx.textAlign = 'center';
      pCtx.fillText('POSTAL OFICIAL • DOMINGO 20', 450, 88);

      pCtx.fillStyle = '#fda4af';
      pCtx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      pCtx.fillText('LA BUFANDA COMPARTIDA EN EL AMANECER • P + S', 450, 118);

      const photoX = 210;
      const photoY = 148;
      const photoW = 480;
      const photoH = 640;
      pCtx.save();
      drawDay18RoundRect(pCtx, photoX, photoY, photoW, photoH, 26);
      pCtx.clip();
      if (photoImg && photoImg.naturalWidth > 0) {
        const imgAspect = photoImg.naturalWidth / Math.max(1, photoImg.naturalHeight);
        const boxAspect = photoW / photoH;
        let sx = 0;
        let sy = 0;
        let sw = photoImg.naturalWidth;
        let sh = photoImg.naturalHeight;
        if (imgAspect > boxAspect) {
          sw = sh * boxAspect;
          sx = (photoImg.naturalWidth - sw) / 2;
        } else {
          sh = sw / boxAspect;
          sy = (photoImg.naturalHeight - sh) / 2;
        }
        pCtx.drawImage(photoImg, sx, sy, sw, sh, photoX, photoY, photoW, photoH);
      } else {
        const fallbackCanvas = document.createElement('canvas');
        fallbackCanvas.width = photoW;
        fallbackCanvas.height = photoH;
        const fCtx = fallbackCanvas.getContext('2d');
        if (fCtx) drawDay20DawnScene(fCtx, photoW, photoH, 0);
        pCtx.drawImage(fallbackCanvas, photoX, photoY, photoW, photoH);
      }
      pCtx.restore();

      pCtx.strokeStyle = 'rgba(254, 215, 170, 0.72)';
      pCtx.lineWidth = 3;
      drawDay18RoundRect(pCtx, photoX, photoY, photoW, photoH, 26);
      pCtx.stroke();

      pCtx.fillStyle = '#fff7ed';
      pCtx.font = 'italic 28px "Cormorant Garamond", Georgia, serif';
      pCtx.fillText('“Después de cada nervio, de cada distancia y de cada', 450, 858);
      pCtx.fillText('espera, lo más bonito es amanecer en paz contigo.', 450, 896);
      pCtx.fillText('Mi promesa sigue siendo cuidarte bonito y no', 450, 934);
      pCtx.fillText('soltarte la mano.”', 450, 972);

      pCtx.fillStyle = '#fde68a';
      pCtx.font = 'italic bold 32px "Cormorant Garamond", Georgia, serif';
      pCtx.fillText('¡Te pingui-amo muchísimo!', 450, 1066);

      pCtx.fillStyle = '#fda4af';
      pCtx.font = 'italic bold 22px "Cormorant Garamond", Georgia, serif';
      pCtx.fillText('• P + S • Domingo 20 de Diciembre', 450, 1106);

      pCtx.save();
      pCtx.translate(755, 1185);
      pCtx.fillStyle = '#be123c';
      pCtx.strokeStyle = '#fde68a';
      pCtx.lineWidth = 4;
      pCtx.beginPath();
      pCtx.arc(0, 0, 44, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.stroke();
      pCtx.fillStyle = '#fef9c3';
      pCtx.font = 'bold 26px "Cinzel", Georgia, serif';
      pCtx.textAlign = 'center';
      pCtx.textBaseline = 'middle';
      pCtx.fillText('P+S', 0, 2);
      pCtx.restore();

      const exported = await exportDay18PostalCanvasToPng(post);
      const link = document.createElement('a');
      link.download = 'Postal_Domingo20_Amanecer_PS.png';
      link.href = exported.url;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (exported.isObjectUrl) {
        setTimeout(() => URL.revokeObjectURL(exported.url), 12000);
      }
      if (day20StatusFeedback) {
        day20StatusFeedback.textContent = `¡Postal del Domingo 20 descargada! ${DAY18_HEART_EMOJI}🖼️✨`;
        day20StatusFeedback.classList.remove('hidden');
      }
    } catch {
      if (day20StatusFeedback) {
        day20StatusFeedback.textContent = 'No se pudo descargar el PNG en este entorno.';
        day20StatusFeedback.classList.remove('hidden');
      }
    }
  }

  function resetDay20DawnState() {
    day20StepCount = 0;
    day20DawnProgress = 0;
    day20TargetDawnProgress = 0;
    day20IsCompleted = false;
    day20Sparkles = [];
    clearTimeout(day20ToastTimer);
    clearTimeout(day20RevealTimer);

    const modalCardEl = dayModal ? dayModal.querySelector('.modal-card') : null;
    if (modalCardEl) modalCardEl.classList.remove('dawn-complete');
    if (day20StageToast) day20StageToast.classList.remove('visible');
    if (day20CounterText) day20CounterText.textContent = '0/5';
    day20DawnDots.forEach((d) => d.classList.remove('lit'));
    if (day20StageCard) day20StageCard.classList.remove('completed');
    if (day20BtnNextRay) day20BtnNextRay.textContent = 'Encender el amanecer 🌅✨';
    if (day20PromisesList) day20PromisesList.innerHTML = '';
    if (day20PromisesSection) day20PromisesSection.classList.add('hidden');
    if (day20FinalSection) {
      day20FinalSection.classList.add('hidden');
      day20FinalSection.classList.remove('final-reveal-anim');
    }
    if (day20StatusFeedback) {
      day20StatusFeedback.textContent = '';
      day20StatusFeedback.classList.add('hidden');
    }
    if (
      day20PostcardImg &&
      window.DAY8_INLINE_ASSETS &&
      window.DAY8_INLINE_ASSETS['img/puerta20-amanecer.jpg'] &&
      window.location.protocol === 'file:'
    ) {
      day20PostcardImg.src = window.DAY8_INLINE_ASSETS['img/puerta20-amanecer.jpg'];
    }
    updateDay20WhatsappLink();
  }

  function openDay20DawnView() {
    stopDay20Loops();
    day20IsActive = true;
    resetDay20DawnState();
    try {
      playSongForDay(20);
    } catch { }
    updateMusicUI(Boolean(bgMusic && !bgMusic.paused && !bgMusic.muted));

    requestAnimationFrame(() => {
      if (!day20IsActive) return;
      initDay20BgStars();
      syncDay20CanvasSize();
      day20BgStarsRafId = requestAnimationFrame(animateDay20BgStars);
      day20DawnRafId = requestAnimationFrame(day20Loop);
    });
  }

  if (day20BtnNextRay) day20BtnNextRay.addEventListener('click', advanceDay20Ray);
  if (day20StageCard) day20StageCard.addEventListener('click', advanceDay20Ray);
  if (day20BtnSound) {
    day20BtnSound.addEventListener('click', (e) => {
      e.stopPropagation();
      day20SoundEnabled = !day20SoundEnabled;
      day20BtnSound.textContent = day20SoundEnabled ? '🔔' : '🔕';
    });
  }
  if (day20BtnDownloadPostcard) {
    day20BtnDownloadPostcard.addEventListener('click', downloadDay20OfficialPostal);
  }
  if (day20BtnReplay) {
    day20BtnReplay.addEventListener('click', () => {
      playSparkleTap();
      resetDay20DawnState();
    });
  }
  if (day20FsResetBtn) {
    day20FsResetBtn.addEventListener('click', () => {
      playSparkleTap();
      resetDay20DawnState();
    });
  }
  if (day20FsBackBtn) {
    day20FsBackBtn.addEventListener('click', () => {
      playSparkleTap();
      closeModal();
    });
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
    const hasDay8Capsule = item.tema === 'capsule' || item.dia === 8;
    const hasDay9Tree = item.tema === 'tree' || item.dia === 9;
    const hasDay10Chest = item.tema === 'chest' || item.dia === 10;
    const hasDay11Puzzle = item.tema === 'puzzle' || item.dia === 11;
    const hasDay12Lights = item.tema === 'lights' || item.dia === 12;
    const hasDay13Sky = item.tema === 'sky' || item.dia === 13;
    const hasDay14SnowGlobe = item.tema === 'snowglobe' || item.dia === 14;
    const hasDay15AuroraSkate = item.tema === 'aurora-skate' || item.dia === 15;
    const hasDay16LanternWishes = item.tema === 'lantern-wishes' || item.dia === 16;
    const hasDay17ErisedMirror = item.tema === 'erised-mirror' || item.dia === 17;
    const hasDay18StarMap = item.tema === 'star-map' || item.dia === 18;
    const hasDay19Felix = item.tema === 'felix-felicis' || item.dia === 19;
    const hasDay20Dawn = item.tema === 'shared-scarf-dawn' || item.dia === 20;
    const hasDay21Kitchen = item.tema === 'kitchen-cookies' || item.dia === 21;
    const hasDay22Rx = item.tema === 'dr-pinguibaby' || item.dia === 22;
    const hasDay23Camera = item.tema === 'time-turner-camera' || item.dia === 23;
    const hasDay24Dinner = item.tema === 'nochebuena-dinner' || item.dia === 24;
    const hasDay25Gifts = item.tema === 'christmas-gifts' || item.dia === 25;
    const hasPages = Array.isArray(item.paginas) && item.paginas.length > 0;

    document.body.classList.toggle('modal-scrapbook-open', hasScrapbook);
    document.body.classList.toggle('modal-day9-open', hasDay9Tree);
    document.body.classList.toggle('modal-day10-open', hasDay10Chest);
    document.body.classList.toggle('modal-day11-open', hasDay11Puzzle);
    document.body.classList.toggle('modal-day12-open', hasDay12Lights);
    document.body.classList.toggle('modal-day13-open', hasDay13Sky);
    document.body.classList.toggle('modal-day14-open', hasDay14SnowGlobe);
    document.body.classList.toggle('modal-day15-open', hasDay15AuroraSkate);
    document.body.classList.toggle('modal-day16-open', hasDay16LanternWishes);
    document.body.classList.toggle('modal-day17-open', hasDay17ErisedMirror);
    document.body.classList.toggle('modal-day18-open', hasDay18StarMap);
    document.body.classList.toggle('modal-day19-open', hasDay19Felix);
    document.body.classList.toggle('modal-day20-open', hasDay20Dawn);
    document.body.classList.toggle('modal-day21-open', hasDay21Kitchen);
    document.body.classList.toggle('modal-day22-open', hasDay22Rx);
    document.body.classList.toggle('modal-day23-open', hasDay23Camera);
    document.body.classList.toggle('modal-day24-open', hasDay24Dinner);
    document.body.classList.toggle('modal-day25-open', hasDay25Gifts);
    if (!hasDay9Tree) {
      document.body.classList.remove('day9-sheet-open');
    }

    const modalCardEl = dayModal.querySelector('.modal-card');
    if (modalCardEl) {
      modalCardEl.classList.toggle('theme-scrapbook', hasScrapbook);
      modalCardEl.classList.toggle('theme-day4-golden', hasDay4Golden);
      modalCardEl.classList.toggle('theme-day5-wrapped', hasDay5Wrapped);
      modalCardEl.classList.toggle('theme-day6-wishlist', hasDay6Wishlist);
      modalCardEl.classList.toggle('theme-day7-senses', hasDay7Senses);
      modalCardEl.classList.toggle('theme-day8-capsule', hasDay8Capsule);
      modalCardEl.classList.toggle('theme-day9-tree', hasDay9Tree);
      modalCardEl.classList.toggle('theme-day10-chest', hasDay10Chest);
      modalCardEl.classList.toggle('theme-day11-puzzle', hasDay11Puzzle);
      modalCardEl.classList.toggle('theme-day12-lights', hasDay12Lights);
      modalCardEl.classList.toggle('theme-day13-sky', hasDay13Sky);
      modalCardEl.classList.toggle('theme-day14-globe', hasDay14SnowGlobe);
      modalCardEl.classList.toggle('theme-day15-skate', hasDay15AuroraSkate);
      modalCardEl.classList.toggle('theme-day16-lantern', hasDay16LanternWishes);
      modalCardEl.classList.toggle('theme-day17-mirror', hasDay17ErisedMirror);
      modalCardEl.classList.toggle('theme-day18-map', hasDay18StarMap);
      modalCardEl.classList.toggle('theme-day19-felix', hasDay19Felix);
      modalCardEl.classList.toggle('theme-day20-dawn', hasDay20Dawn);
      modalCardEl.classList.toggle('theme-day21-kitchen', hasDay21Kitchen);
      modalCardEl.classList.toggle('theme-day22-rx', hasDay22Rx);
      modalCardEl.classList.toggle('theme-day23-camera', hasDay23Camera);
      modalCardEl.classList.toggle('theme-day24-dinner', hasDay24Dinner);
      modalCardEl.classList.toggle('theme-day25-gifts', hasDay25Gifts);
      if (!hasDay20Dawn) modalCardEl.classList.remove('dawn-complete');
    }

    modalDayBadge.textContent = hasScrapbook
      ? `Día ${item.dia} · ${item.dia} de diciembre`
      : item.etiqueta
        ? `Día ${item.dia} · ${item.dia} de diciembre · ${item.etiqueta}`
        : `Día ${item.dia} · ${item.dia} de diciembre`;

    modalTitle.textContent = hasTitle ? item.titulo : `Sorpresa del Día ${item.dia}`;

    if (day10ChestView) day10ChestView.classList.add('hidden');
    if (day11PuzzleView) day11PuzzleView.classList.add('hidden');
    if (day12LightsView) day12LightsView.classList.add('hidden');
    if (day13SkyView) day13SkyView.classList.add('hidden');
    if (day14GlobeView) day14GlobeView.classList.add('hidden');
    if (day15SkateView) day15SkateView.classList.add('hidden');
    if (day16LanternView) day16LanternView.classList.add('hidden');
    if (day17MirrorView) day17MirrorView.classList.add('hidden');
    if (day18MapView) day18MapView.classList.add('hidden');
    if (day19FelixView) day19FelixView.classList.add('hidden');
    const day21KitchenView = document.getElementById('day21-kitchen-view');
    const day22RxView = document.getElementById('day22-rx-view');
    const day23CameraView = document.getElementById('day23-camera-view');
    const day24DinnerView = document.getElementById('day24-dinner-view');
    const day25GiftsView = document.getElementById('day25-gifts-view');
    if (day20DawnView) day20DawnView.classList.add('hidden');
    if (day21KitchenView) day21KitchenView.classList.add('hidden');
    if (day22RxView) day22RxView.classList.add('hidden');
    if (day23CameraView) day23CameraView.classList.add('hidden');
    if (day24DinnerView) day24DinnerView.classList.add('hidden');
    if (day25GiftsView) day25GiftsView.classList.add('hidden');
    if (!hasDay14SnowGlobe) stopDay14Loops();
    if (!hasDay15AuroraSkate) stopDay15Loops();
    if (!hasDay16LanternWishes) stopDay16Loops();
    if (!hasDay17ErisedMirror) stopDay17Loops();
    if (!hasDay18StarMap) stopDay18Loops();
    if (!hasDay19Felix) stopDay19Loops();
    if (!hasDay20Dawn) stopDay20Loops();
    if (!hasDay21Kitchen) stopDay21Loops();
    if (!hasDay22Rx) stopDay22Loops();
    if (!hasDay23Camera) stopDay23Loops();
    if (!hasDay24Dinner) stopDay24Loops();
    if (!hasDay25Gifts) stopDay25Loops();

    if (hasDay25Gifts && day25GiftsView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day25GiftsView.classList.remove('hidden');
      openDay25GiftsView();
    } else if (hasDay24Dinner && day24DinnerView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day24DinnerView.classList.remove('hidden');
      openDay24DinnerView();
    } else if (hasDay23Camera && day23CameraView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day23CameraView.classList.remove('hidden');
      openDay23CameraView();
    } else if (hasDay22Rx && day22RxView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day22RxView.classList.remove('hidden');
      openDay22RxView();
    } else if (hasDay21Kitchen && day21KitchenView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day21KitchenView.classList.remove('hidden');
      openDay21KitchenView();
    } else if (hasDay20Dawn && day20DawnView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day20DawnView.classList.remove('hidden');
      openDay20DawnView();
    } else if (hasDay19Felix && day19FelixView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day19FelixView.classList.remove('hidden');
      openDay19FelixView();
    } else if (hasDay18StarMap && day18MapView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day18MapView.classList.remove('hidden');
      openDay18MapView();
    } else if (hasDay17ErisedMirror && day17MirrorView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day17MirrorView.classList.remove('hidden');
      openDay17MirrorView();
    } else if (hasDay16LanternWishes && day16LanternView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day16LanternView.classList.remove('hidden');
      openDay16LanternView();
    } else if (hasDay15AuroraSkate && day15SkateView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day15SkateView.classList.remove('hidden');
      openDay15SkateView();
    } else if (hasDay14SnowGlobe && day14GlobeView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day14GlobeView.classList.remove('hidden');
      openDay14GlobeView();
    } else if (hasDay13Sky && day13SkyView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day13SkyView.classList.remove('hidden');
      openDay13SkyView();
    } else if (hasDay12Lights && day12LightsView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      cleanupDay11Drag();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day12LightsView.classList.remove('hidden');
      openDay12LightsView();
    } else if (hasDay11Puzzle && day11PuzzleView) {
      stopGoldenEmblemTimer();
      stopDay10LoveTimer();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day11PuzzleView.classList.remove('hidden');
      openDay11PuzzleView();
    } else if (hasDay10Chest && day10ChestView) {
      stopGoldenEmblemTimer();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day10ChestView.classList.remove('hidden');
      openDay10ChestView();
    } else if (hasDay9Tree && day9TreeView) {
      stopGoldenEmblemTimer();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day9TreeView.classList.remove('hidden');
      openDay9TreeView();
    } else if (hasDay8Capsule && day8CapsuleView) {
      stopGoldenEmblemTimer();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (day4GoldenView) day4GoldenView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day8CapsuleView.classList.remove('hidden');
      openDay8CapsuleView();
    } else if (hasDay7Senses && day7SensesView) {
      stopGoldenEmblemTimer();
      activeScrapItems = null;
      activeGoldenGift = null;
      activePages = null;
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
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
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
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
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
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
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
      if (day5WrappedView) day5WrappedView.classList.add('hidden');
      if (scrapbookGallery) scrapbookGallery.classList.add('hidden');
      if (letterCarousel) letterCarousel.classList.add('hidden');
      modalImageWrap.classList.add('hidden');
      modalMessage.classList.add('hidden');
      day4GoldenView.classList.remove('hidden');
      renderDay4GoldenView(item);
    } else if (hasScrapbook && scrapbookGallery) {
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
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
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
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
      if (day9TreeView) day9TreeView.classList.add('hidden');
      if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
      if (day7SensesView) day7SensesView.classList.add('hidden');
      if (day6WishlistView) day6WishlistView.classList.add('hidden');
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
    const prevModalDay = activeModalDay;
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
    if (day8CapsuleView) day8CapsuleView.classList.add('hidden');
    if (day9TreeView) day9TreeView.classList.add('hidden');
    if (day10ChestView) day10ChestView.classList.add('hidden');
    if (day11PuzzleView) day11PuzzleView.classList.add('hidden');
    if (day12LightsView) day12LightsView.classList.add('hidden');
    if (day13SkyView) day13SkyView.classList.add('hidden');
    if (day14GlobeView) day14GlobeView.classList.add('hidden');
    if (day15SkateView) day15SkateView.classList.add('hidden');
    if (day16LanternView) day16LanternView.classList.add('hidden');
    if (day17MirrorView) day17MirrorView.classList.add('hidden');
    if (day18MapView) day18MapView.classList.add('hidden');
    if (day19FelixView) day19FelixView.classList.add('hidden');
    if (day20DawnView) day20DawnView.classList.add('hidden');
    const day21KitchenView = document.getElementById('day21-kitchen-view');
    if (day21KitchenView) day21KitchenView.classList.add('hidden');
    const day22RxView = document.getElementById('day22-rx-view');
    if (day22RxView) day22RxView.classList.add('hidden');
    const day23CameraView = document.getElementById('day23-camera-view');
    if (day23CameraView) day23CameraView.classList.add('hidden');
    const day24DinnerView = document.getElementById('day24-dinner-view');
    if (day24DinnerView) day24DinnerView.classList.add('hidden');
    const day25GiftsView = document.getElementById('day25-gifts-view');
    if (day25GiftsView) day25GiftsView.classList.add('hidden');
    stopDay14Loops();
    stopDay15Loops();
    stopDay16Loops();
    stopDay17Loops();
    stopDay18Loops();
    stopDay19Loops();
    stopDay20Loops();
    stopDay21Loops();
    stopDay22Loops();
    stopDay23Loops();
    stopDay24Loops();
    stopDay25Loops();
    cleanupDay11Drag();
    stopDay10LoveTimer();
    if ([9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25].includes(prevModalDay) && bgMusic) {
      cancelFade();
      try {
        if (!bgMusic.paused) bgMusic.pause();
      } catch { }
      updateMusicUI(false);
    }
    if (day10ArtToastTimer) {
      clearTimeout(day10ArtToastTimer);
      day10ArtToastTimer = null;
    }
    if (day10ConfirmPulseTimer) {
      clearTimeout(day10ConfirmPulseTimer);
      day10ConfirmPulseTimer = null;
    }
    if (day10OpeningTimer) {
      clearTimeout(day10OpeningTimer);
      day10OpeningTimer = null;
    }
    if (day12GreetTimer) {
      clearTimeout(day12GreetTimer);
      day12GreetTimer = null;
    }
    if (day13ShootTimer) {
      clearTimeout(day13ShootTimer);
      day13ShootTimer = null;
    }
    if (day13ShootingStar) day13ShootingStar.classList.remove('is-shooting');
    if (day12CozyPenguins) day12CozyPenguins.classList.remove('is-greeting');
    if (day9ExportToast) day9ExportToast.classList.add('hidden');
    closeDay9GiftCard();
    closeDay9StarModal();
    document.body.classList.remove(
      'modal-scrapbook-open',
      'modal-day9-open',
      'modal-day10-open',
      'modal-day11-open',
      'modal-day12-open',
      'modal-day13-open',
      'modal-day14-open',
      'modal-day15-open',
      'modal-day16-open',
      'modal-day17-open',
      'modal-day18-open',
      'modal-day19-open',
      'modal-day20-open',
      'modal-day21-open',
      'modal-day22-open',
      'modal-day23-open',
      'modal-day24-open',
      'modal-day25-open',
      'day9-sheet-open'
    );
    const modalCardEl = dayModal.querySelector('.modal-card');
    if (modalCardEl) {
      modalCardEl.classList.remove(
        'theme-scrapbook',
        'theme-day4-golden',
        'theme-day5-wrapped',
        'theme-day6-wishlist',
        'theme-day7-senses',
        'theme-day8-capsule',
        'theme-day9-tree',
        'theme-day10-chest',
        'theme-day11-puzzle',
        'theme-day12-lights',
        'theme-day13-sky',
        'theme-day14-globe',
        'theme-day15-skate',
        'theme-day16-lantern',
        'theme-day17-mirror',
        'theme-day18-map',
        'theme-day19-felix',
        'theme-day20-dawn',
        'theme-day21-kitchen',
        'theme-day22-rx',
        'theme-day23-camera',
        'theme-day24-dinner',
        'theme-day25-gifts',
        'dawn-complete',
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
              } catch { }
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

  // Puerta 8 · Cápsula del Tiempo de Navidad
  if (day8GoldSeal) {
    day8GoldSeal.addEventListener('click', () => {
      playMagicBell();
      celebrateDay8Penguin();
      pulseDay8GoldSeal();
      if (day8CapsuleForm && !day8CapsuleForm.classList.contains('hidden') && day8CapsuleInput) {
        day8CapsuleInput.focus();
      }
    });
  }

  day8PromptButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      playSparkleTap();
      const starter = btn.dataset.starter || '';
      if (day8CapsuleForm && day8CapsuleForm.classList.contains('hidden')) {
        renderDay8CapsuleState(true, false);
      }
      if (day8CapsuleInput) {
        if (!day8CapsuleInput.value.trim() && starter) {
          day8CapsuleInput.value = starter;
          updateDay8CharCount();
        }
        day8CapsuleInput.classList.remove('is-prompt-highlight');
        void day8CapsuleInput.offsetWidth;
        day8CapsuleInput.classList.add('is-prompt-highlight');
        day8CapsuleInput.focus();
        const endPos = day8CapsuleInput.value.length;
        try {
          day8CapsuleInput.setSelectionRange(endPos, endPos);
        } catch { }
      }
    });
  });

  day8VibeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      playSparkleTap();
      const vibe = btn.dataset.vibe || '';
      day8SelectedVibe = day8SelectedVibe === vibe ? '' : vibe;
      if (day8VibeCustomInput) {
        day8VibeCustomInput.value = day8SelectedVibe;
      }
      syncDay8VibePills();
    });
  });

  if (day8VibeCustomInput) {
    day8VibeCustomInput.addEventListener('input', () => {
      day8SelectedVibe = day8VibeCustomInput.value.trim();
      syncDay8VibePills();
    });
  }

  if (day8CapsuleInput) {
    day8CapsuleInput.addEventListener('input', () => {
      updateDay8CharCount();
      if (day8FormHint) {
        day8FormHint.classList.add('hidden');
      }
    });
  }

  if (day8PhotoFileInput) {
    day8PhotoFileInput.addEventListener('change', async () => {
      const file = day8PhotoFileInput.files && day8PhotoFileInput.files[0];
      if (!file) return;
      try {
        const compressedDataUrl = await compressUploadedPhoto(file);
        day8DraftCustomPhoto = compressedDataUrl;
        syncDay8PhotoEditThumb();
        playSparkleTap();
      } catch (uploadErr) {
        if (day8FormHint) {
          day8FormHint.textContent = uploadErr?.message || 'No se pudo cargar esa foto, intenta con otra.';
          day8FormHint.classList.remove('hidden');
        }
      } finally {
        day8PhotoFileInput.value = '';
      }
    });
  }

  if (day8PhotoResetBtn) {
    day8PhotoResetBtn.addEventListener('click', () => {
      playSparkleTap();
      day8DraftCustomPhoto = '';
      syncDay8PhotoEditThumb();
    });
  }

  if (day8CapsuleForm && day8CapsuleInput) {
    day8CapsuleForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = day8CapsuleInput.value.trim();
      const customVibe = day8VibeCustomInput ? day8VibeCustomInput.value.trim() : day8SelectedVibe;
      const customPlan = day8PlanInput ? day8PlanInput.value.trim() : '';
      const customCaption = day8CaptionInput ? day8CaptionInput.value.trim() : '';
      const customPromise = day8PromiseInput
        ? (day8PromiseInput.value.trim() || DAY8_DEFAULT_PROMISE)
        : DAY8_DEFAULT_PROMISE;

      if (!text) {
        if (day8FormHint) {
          day8FormHint.textContent = 'Escribe aquí lo que quieras guardar antes de sellar tu cápsula ✨';
          day8FormHint.classList.remove('hidden');
        }
        day8CapsuleInput.focus();
        return;
      }

      day8SelectedVibe = customVibe;
      day8CapsuleData = {
        text,
        vibe: customVibe,
        plan: customPlan,
        caption: customCaption,
        promise: customPromise,
        customPhotoDataUrl: day8DraftCustomPhoto,
        savedAt: new Date().toISOString(),
        photoIdx: day8SelectedPhotoIdx,
      };
      saveDay8Capsule(day8CapsuleData);
      playMagicBell();
      celebrateDay8Penguin();
      renderDay8CapsuleState(false, true);
      refreshDay8LivePreviewIfOpen();
    });
  }

  if (day8CapsuleEditBtn) {
    day8CapsuleEditBtn.addEventListener('click', () => {
      playSparkleTap();
      renderDay8CapsuleState(true, false);
      if (day8CapsuleInput) {
        day8CapsuleInput.focus();
      }
    });
  }

  if (day8CapsuleCancelBtn) {
    day8CapsuleCancelBtn.addEventListener('click', () => {
      playSparkleTap();
      day8SelectedVibe = day8CapsuleData.vibe || '';
      day8DraftCustomPhoto = day8CapsuleData.customPhotoDataUrl || '';
      renderDay8CapsuleState(false, false);
    });
  }

  if (day8WaBtn) {
    day8WaBtn.addEventListener('click', () => {
      playMagicBell();
      const isFormOpen = day8CapsuleForm && !day8CapsuleForm.classList.contains('hidden');
      const typedText = day8CapsuleInput ? day8CapsuleInput.value.trim() : '';
      const typedVibe = day8VibeCustomInput ? day8VibeCustomInput.value.trim() : day8SelectedVibe;
      const typedPlan = day8PlanInput ? day8PlanInput.value.trim() : '';
      const typedCaption = day8CaptionInput ? day8CaptionInput.value.trim() : '';
      const typedPromise = day8PromiseInput
        ? (day8PromiseInput.value.trim() || DAY8_DEFAULT_PROMISE)
        : (day8CapsuleData.promise || DAY8_DEFAULT_PROMISE);

      const activeText = isFormOpen ? typedText : (day8CapsuleData.text || '').trim();
      const activeVibe = isFormOpen ? typedVibe : (day8CapsuleData.vibe || '').trim();
      const activePlan = isFormOpen ? typedPlan : (day8CapsuleData.plan || '').trim();
      const chosenPol = day8Polaroids[day8SelectedPhotoIdx] || day8Polaroids[0];
      const activeCaption =
        (isFormOpen ? typedCaption : (day8CapsuleData.caption || '').trim()) ||
        (chosenPol ? chosenPol.caption : '');

      if (
        activeText &&
        (activeText !== day8CapsuleData.text ||
          activeVibe !== day8CapsuleData.vibe ||
          activePlan !== day8CapsuleData.plan ||
          activeCaption !== day8CapsuleData.caption ||
          typedPromise !== day8CapsuleData.promise ||
          (isFormOpen && day8DraftCustomPhoto !== day8CapsuleData.customPhotoDataUrl))
      ) {
        day8SelectedVibe = activeVibe;
        day8CapsuleData = {
          text: activeText,
          vibe: activeVibe,
          plan: activePlan,
          caption: activeCaption,
          promise: typedPromise,
          customPhotoDataUrl: isFormOpen ? day8DraftCustomPhoto : day8CapsuleData.customPhotoDataUrl,
          savedAt: new Date().toISOString(),
          photoIdx: day8SelectedPhotoIdx,
        };
        saveDay8Capsule(day8CapsuleData);
        renderDay8CapsuleState(false, true);
        refreshDay8LivePreviewIfOpen();
      }

      if (day8WaReminder) {
        day8WaReminder.classList.remove('hidden');
      }

      let message = '';
      if (activeText) {
        const vibePart = activeVibe ? ` (${activeVibe})` : '';
        const timestampLabel = formatDay8Timestamp(day8CapsuleData.savedAt);
        const lines = [
          `Hola mi amor 🐧💛 Acabo de sellar nuestra Puerta 8 · Cápsula del Tiempo de Navidad${vibePart}:`,
          '',
          `💌 "${activeText}"`,
        ];
        if (activePlan) {
          lines.push('');
          lines.push(`✨ Deseo / plan: ${activePlan} ✨`);
        }
        if (activeCaption) {
          lines.push('');
          lines.push(`📸 Foto Polaroid: ${activeCaption}`);
        }
        if (timestampLabel) {
          lines.push('');
          lines.push(`💛 ${timestampLabel}`);
        }
        message = lines.join('\n');
      } else {
        message =
          'Hola mi amor 🐧💛 Acabo de abrir nuestra Puerta 8 · Cápsula del Tiempo de Navidad ✨ Ya quiero cerrar este año contigo 🎄🥂';
      }

      const waUrl = buildWhatsAppUrl(message);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* =========================================================
     PUERTA 8 · GENERADOR DE POSTAL NAVIDEÑA 1080×1440 (PNG)
     ========================================================= */
  function wrapCanvasText(ctx, text, maxWidth, maxLines = 6) {
    const paragraphs = String(text || '').split(/\r?\n/);
    const lines = [];

    for (const para of paragraphs) {
      const words = para.trim().split(/\s+/).filter(Boolean);
      if (!words.length) continue;
      let current = words[0];

      for (let i = 1; i < words.length; i += 1) {
        const next = `${current} ${words[i]}`;
        if (ctx.measureText(next).width <= maxWidth) {
          current = next;
        } else {
          lines.push(current);
          current = words[i];
          if (lines.length >= maxLines - 1) break;
        }
      }
      lines.push(current);
      if (lines.length >= maxLines) break;
    }

    if (lines.length > maxLines) {
      lines.length = maxLines;
    }
    if (lines.length === maxLines) {
      let last = lines[maxLines - 1];
      while (last.length > 3 && ctx.measureText(`${last}…`).width > maxWidth) {
        last = last.slice(0, -1).trimEnd();
      }
      if (String(text || '').trim().length > lines.join(' ').length + 4) {
        lines[maxLines - 1] = `${last}…`;
      }
    }
    return lines;
  }

  function drawCanvasPineBranch(ctx, x, y, angle, length, flip = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(1, flip);

    // Tallo de rama
    ctx.strokeStyle = '#3b4e2f';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(length * 0.5, -10, length, 4);
    ctx.stroke();

    // Agujas de pino en dos tonos verdes cálidos
    const steps = Math.max(12, Math.floor(length / 10));
    for (let i = 1; i <= steps; i += 1) {
      const t = i / steps;
      const bx = t * length;
      const by = Math.sin(t * Math.PI) * -5;
      const needleLen = (1 - t * 0.45) * 34;

      ctx.strokeStyle = i % 2 === 0 ? '#355939' : '#4d7349';
      ctx.lineWidth = 2.4;

      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx - needleLen * 0.42, by - needleLen);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx - needleLen * 0.25, by + needleLen * 0.88);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawCanvasPinecone(ctx, cx, cy, scale = 1, angle = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    ctx.fillStyle = '#6c492d';
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Escamas de la piña
    const rows = [-22, -11, 0, 11, 21];
    rows.forEach((ry, rIdx) => {
      const cols = rIdx === 0 || rIdx === 4 ? [-7, 7] : [-14, 0, 14];
      cols.forEach((rx) => {
        ctx.fillStyle = (rx + ry) % 2 === 0 ? '#8c613d' : '#583920';
        ctx.strokeStyle = '#d7b78c';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(rx, ry, 9, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    });

    ctx.restore();
  }

  function drawCanvasHollyCluster(ctx, cx, cy, scale = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const drawLeaf = (rot) => {
      ctx.save();
      ctx.rotate(rot);
      ctx.fillStyle = '#385e3c';
      ctx.strokeStyle = '#244127';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(18, -18, 42, -8);
      ctx.quadraticCurveTo(32, 0, 44, 10);
      ctx.quadraticCurveTo(18, 16, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    drawLeaf(-0.7);
    drawLeaf(0.45);
    drawLeaf(2.35);

    const berries = [
      { x: -7, y: -4 },
      { x: 7, y: -5 },
      { x: 0, y: 7 },
    ];
    berries.forEach((b) => {
      ctx.fillStyle = '#b9262e';
      ctx.beginPath();
      ctx.arc(b.x, b.y, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 235, 235, 0.72)';
      ctx.beginPath();
      ctx.arc(b.x - 2.3, b.y - 2.3, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  function drawCanvasGoldStar(ctx, cx, cy, outerR, innerR, color = '#C59B27') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCanvasSnowflake(ctx, cx, cy, r, color = 'rgba(197, 155, 39, 0.55)') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i += 1) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.moveTo(0, -r * 0.58);
      ctx.lineTo(-r * 0.25, -r * 0.78);
      ctx.moveTo(0, -r * 0.58);
      ctx.lineTo(r * 0.25, -r * 0.78);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCanvasHuggingPenguins(ctx, cx, cy, scale = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // Sombra suave bajo la pareja
    ctx.fillStyle = 'rgba(74, 53, 32, 0.14)';
    ctx.beginPath();
    ctx.ellipse(0, 82, 114, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pingüinito izquierdo (bufanda roja/azul)
    ctx.save();
    ctx.translate(-52, 0);
    // Patitas
    ctx.fillStyle = '#E5A238';
    ctx.strokeStyle = '#382a20';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-20, 74, 16, 8, 0, 0, Math.PI * 2);
    ctx.ellipse(18, 74, 16, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Cuerpo y panza
    ctx.fillStyle = '#3d4658';
    ctx.beginPath();
    ctx.ellipse(0, 14, 52, 62, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.ellipse(4, 24, 34, 44, 0, 0, Math.PI * 2);
    ctx.fill();
    // Cabecita
    ctx.fillStyle = '#3d4658';
    ctx.beginPath();
    ctx.arc(0, -44, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.ellipse(4, -38, 32, 27, 0, 0, Math.PI * 2);
    ctx.fill();
    // Alita izquierda
    ctx.fillStyle = '#3d4658';
    ctx.beginPath();
    ctx.ellipse(-48, 12, 14, 34, 0.25, 0, Math.PI * 2);
    ctx.fill();
    // Bufanda azul/roja
    drawRoundedRectPath(ctx, -40, -14, 80, 17, 8);
    ctx.fillStyle = '#243a69';
    ctx.fill();
    ctx.fillStyle = '#b43038';
    ctx.fillRect(-26, -14, 12, 17);
    ctx.fillRect(10, -14, 12, 17);
    drawRoundedRectPath(ctx, -28, -2, 22, 34, 6);
    ctx.fillStyle = '#b43038';
    ctx.fill();
    ctx.fillStyle = '#243a69';
    ctx.fillRect(-28, 10, 22, 10);
    // Ojitos felices cerrados, mejillas y piquito
    ctx.strokeStyle = '#2b2018';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-10, -44, 7, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(16, -44, 7, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.fillStyle = 'rgba(235, 138, 146, 0.65)';
    ctx.beginPath();
    ctx.ellipse(-20, -34, 8, 5, 0, 0, Math.PI * 2);
    ctx.ellipse(26, -34, 8, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#E59B34';
    ctx.beginPath();
    ctx.moveTo(-4, -36);
    ctx.lineTo(12, -36);
    ctx.lineTo(4, -26);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Pingüinita derecha (bufanda verde/blanca + moñito verde)
    ctx.save();
    ctx.translate(46, 8);
    // Patitas
    ctx.fillStyle = '#E5A238';
    ctx.strokeStyle = '#382a20';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-18, 66, 15, 7.5, 0, 0, Math.PI * 2);
    ctx.ellipse(18, 66, 15, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Cuerpo y panza
    ctx.fillStyle = '#485266';
    ctx.beginPath();
    ctx.ellipse(0, 12, 48, 56, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.ellipse(-3, 20, 31, 40, 0, 0, Math.PI * 2);
    ctx.fill();
    // Cabecita
    ctx.fillStyle = '#485266';
    ctx.beginPath();
    ctx.arc(0, -40, 39, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.ellipse(-3, -34, 30, 25, 0, 0, Math.PI * 2);
    ctx.fill();
    // Moñito verde arriba
    ctx.fillStyle = '#2d6847';
    ctx.beginPath();
    ctx.ellipse(10, -76, 13, 8, -0.35, 0, Math.PI * 2);
    ctx.ellipse(28, -70, 13, 8, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(19, -73, 5.5, 0, Math.PI * 2);
    ctx.fill();
    // Bufanda verde/blanca
    drawRoundedRectPath(ctx, -38, -12, 76, 16, 8);
    ctx.fillStyle = '#2d6847';
    ctx.fill();
    ctx.fillStyle = '#e8efe9';
    ctx.fillRect(-20, -12, 10, 16);
    ctx.fillRect(8, -12, 10, 16);
    drawRoundedRectPath(ctx, 8, 0, 20, 32, 6);
    ctx.fillStyle = '#2d6847';
    ctx.fill();
    ctx.fillStyle = '#e8efe9';
    ctx.fillRect(8, 12, 20, 8);
    // Alitas abrazando
    ctx.fillStyle = '#485266';
    ctx.beginPath();
    ctx.ellipse(44, 12, 13, 30, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3d4658';
    ctx.beginPath();
    ctx.ellipse(-34, 12, 24, 12, 0.15, 0, Math.PI * 2);
    ctx.fill();
    // Ojitos felices cerrados, mejillas y piquito
    ctx.strokeStyle = '#2b2018';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-14, -40, 6.5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(12, -40, 6.5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.fillStyle = 'rgba(235, 138, 146, 0.65)';
    ctx.beginPath();
    ctx.ellipse(-24, -30, 7.5, 4.5, 0, 0, Math.PI * 2);
    ctx.ellipse(22, -30, 7.5, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#E59B34';
    ctx.beginPath();
    ctx.moveTo(-8, -32);
    ctx.lineTo(6, -32);
    ctx.lineTo(-1, -23);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  function drawCanvasCornerPinguibaby(ctx, cx, cy, scale = 1, scarfColor = '#2d6847', flip = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale * flip, scale);

    ctx.fillStyle = 'rgba(74, 53, 32, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 44, 28, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Patitas
    ctx.fillStyle = '#E5A238';
    ctx.beginPath();
    ctx.ellipse(-12, 40, 9, 4.5, 0, 0, Math.PI * 2);
    ctx.ellipse(12, 40, 9, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cuerpo y panza
    ctx.fillStyle = '#3d4557';
    ctx.beginPath();
    ctx.ellipse(0, 12, 28, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.ellipse(0, 15, 19, 23, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cabecita
    ctx.fillStyle = '#3d4557';
    ctx.beginPath();
    ctx.arc(0, -14, 23, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.ellipse(0, -11, 17, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Gorrito navideño rojo
    ctx.fillStyle = '#B8333B';
    ctx.beginPath();
    ctx.moveTo(-22, -26);
    ctx.quadraticCurveTo(-4, -52, 22, -32);
    ctx.lineTo(18, -22);
    ctx.closePath();
    ctx.fill();
    drawRoundedRectPath(ctx, -23, -29, 44, 9, 4.5);
    ctx.fillStyle = '#FFFDF8';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(24, -31, 6, 0, Math.PI * 2);
    ctx.fill();

    // Bufanda
    drawRoundedRectPath(ctx, -20, 2, 40, 9, 4.5);
    ctx.fillStyle = scarfColor;
    ctx.fill();
    drawRoundedRectPath(ctx, 4, 8, 10, 16, 4);
    ctx.fillStyle = scarfColor === '#2d6847' ? '#b8333b' : '#2d6847';
    ctx.fill();

    // Ojitos, mejillas y piquito
    ctx.fillStyle = '#241b13';
    ctx.beginPath();
    ctx.arc(-8, -13, 3.2, 0, Math.PI * 2);
    ctx.arc(8, -13, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-7, -14.2, 1.1, 0, Math.PI * 2);
    ctx.arc(9, -14.2, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(235, 138, 146, 0.68)';
    ctx.beginPath();
    ctx.ellipse(-15, -7, 4.5, 2.6, 0, 0, Math.PI * 2);
    ctx.ellipse(15, -7, 4.5, 2.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#E5A238';
    ctx.beginPath();
    ctx.moveTo(-4.5, -9);
    ctx.lineTo(4.5, -9);
    ctx.lineTo(0, -3.5);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function getDay8ActivePlanOrWish() {
    try {
      const topWish = Array.isArray(day6WishlistItems)
        ? (day6WishlistItems.find((w) => w.isTopFav) || day6WishlistItems[0])
        : null;
      if (topWish && topWish.nombre) {
        return `Deseo guardado: ${topWish.nombre}`;
      }
    } catch { }
    try {
      if (Array.isArray(day5CheckedPlans) && day5CheckedPlans.length) {
        return `Plan elegido: ${day5CheckedPlans[0]}`;
      }
    } catch { }
    return 'Para abrir juntos en Navidad';
  }

  function loadDataUrlImage(dataUrl) {
    return new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = dataUrl;
    });
  }

  function getInlineDay8Asset(key) {
    const store = window.DAY8_INLINE_ASSETS;
    if (!store || !key) return null;
    const cleanKey = String(key).replace(/^\.\//, '');
    return store[key] || store[cleanKey] || null;
  }

  async function loadSafeCanvasImage(src, inlineKey = '') {
    const lookupKey = inlineKey || src;
    const inlineDataUrl = getInlineDay8Asset(lookupKey);

    // En file://, los Data URLs locales evitan por completo "Tainted canvases may not be exported"
    if (window.location.protocol === 'file:' && inlineDataUrl) {
      try {
        return await loadDataUrlImage(inlineDataUrl);
      } catch { }
    }

    // 1. En http/https cargar vía fetch -> Blob (alta resolución y sin contaminación CORS)
    if (src && window.location.protocol !== 'file:' && typeof fetch === 'function') {
      try {
        const res = await fetch(src, { mode: 'cors', cache: 'force-cache' });
        if (res.ok) {
          const blob = await res.blob();
          const objUrl = URL.createObjectURL(blob);
          try {
            const img = await loadDataUrlImage(objUrl);
            URL.revokeObjectURL(objUrl);
            return img;
          } catch {
            try {
              URL.revokeObjectURL(objUrl);
            } catch { }
          }
        }
      } catch { }
    }

    // 2. Respaldo con Data URL incrustada (cero taint en cualquier entorno)
    if (inlineDataUrl) {
      try {
        return await loadDataUrlImage(inlineDataUrl);
      } catch { }
    }

    // 3. Respaldo con img.crossOrigin = 'anonymous'
    if (src) {
      try {
        return await new Promise((resolve, reject) => {
          const el = new Image();
          if (window.location.protocol !== 'file:') {
            el.crossOrigin = 'anonymous';
          }
          el.onload = () => resolve(el);
          el.onerror = reject;
          el.src = src;
        });
      } catch {
        return null;
      }
    }
    return null;
  }

  function drawPolaroidFallbackIllustration(ctx, px, py, pw, ph) {
    ctx.save();
    // Fondo nocturno cálido con lucecitas navideñas doradas
    const skyGrad = ctx.createLinearGradient(px, py, px, py + ph);
    skyGrad.addColorStop(0, '#3a2a1c');
    skyGrad.addColorStop(0.55, '#594028');
    skyGrad.addColorStop(1, '#7a5934');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(px, py, pw, ph);

    // Guirnalda de lucecitas doradas bokeh arriba
    ctx.strokeStyle = 'rgba(246, 220, 146, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px, py + 44);
    ctx.quadraticCurveTo(px + pw / 2, py + 84, px + pw, py + 40);
    ctx.stroke();

    const bokeh = [
      { x: 0.16, y: 0.18, r: 9 },
      { x: 0.34, y: 0.22, r: 12 },
      { x: 0.52, y: 0.24, r: 10 },
      { x: 0.7, y: 0.21, r: 13 },
      { x: 0.86, y: 0.17, r: 9 },
    ];
    bokeh.forEach((b) => {
      const gx = px + pw * b.x;
      const gy = py + ph * b.y;
      const glow = ctx.createRadialGradient(gx, gy, 1, gx, gy, b.r * 1.9);
      glow.addColorStop(0, 'rgba(255, 246, 206, 0.95)');
      glow.addColorStop(0.5, 'rgba(229, 193, 98, 0.45)');
      glow.addColorStop(1, 'rgba(229, 193, 98, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(gx, gy, b.r * 1.9, 0, Math.PI * 2);
      ctx.fill();
    });

    // Nieve suave en la parte inferior
    ctx.fillStyle = 'rgba(253, 248, 238, 0.92)';
    ctx.beginPath();
    ctx.ellipse(px + pw / 2, py + ph + 16, pw * 0.72, 66, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pareja tierna de pingüinitos acurrucados dentro de la Polaroid
    drawCanvasHuggingPenguins(ctx, px + pw / 2, py + ph * 0.65, 0.76);

    // Corazón dorado arriba de la pareja
    ctx.fillStyle = '#F2CF72';
    ctx.font = '700 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✦ 💛 ✦', px + pw / 2, py + ph * 0.34);
    ctx.restore();
  }

  function getDay8CapsuleRenderState() {
    const isFormOpen = day8CapsuleForm && !day8CapsuleForm.classList.contains('hidden');
    const typedText = day8CapsuleInput ? day8CapsuleInput.value.trim() : '';
    const typedVibe = day8VibeCustomInput ? day8VibeCustomInput.value.trim() : day8SelectedVibe;
    const typedPlan = day8PlanInput ? day8PlanInput.value.trim() : '';
    const typedCaption = day8CaptionInput ? day8CaptionInput.value.trim() : '';
    const typedPromise = day8PromiseInput ? day8PromiseInput.value.trim() : '';

    // 100% personalizable: refleja exactamente lo que ella escribió en cada campo
    const capsuleMsg = isFormOpen ? typedText : (day8CapsuleData.text || '').trim();
    const capsuleVibe = isFormOpen ? typedVibe : (day8CapsuleData.vibe || '').trim();
    const rawPlan = isFormOpen ? typedPlan : (day8CapsuleData.plan || '').trim();
    const planLabel = rawPlan ? `✨ ${rawPlan} ✨` : '';
    const promiseText =
      (isFormOpen ? typedPromise : (day8CapsuleData.promise || '').trim()) || DAY8_DEFAULT_PROMISE;
    const stampTime = day8CapsuleData.savedAt ? formatDay8Timestamp(day8CapsuleData.savedAt) : '';
    const basePolaroid = day8Polaroids[day8SelectedPhotoIdx] || {
      src: 'image_9d2be4.jpg',
      fallbackSrc: 'image_9d2be4.jpg',
      caption: '',
    };
    const customPhoto = isFormOpen ? day8DraftCustomPhoto : (day8CapsuleData.customPhotoDataUrl || '');
    const customCap = isFormOpen ? typedCaption : (day8CapsuleData.caption || '').trim();
    const chosenPolaroid = {
      src: customPhoto || basePolaroid.src,
      fallbackSrc: basePolaroid.fallbackSrc || 'image_9d2be4.jpg',
      caption: customCap || basePolaroid.caption || '',
      isCustomDataUrl: Boolean(customPhoto),
    };
    return { capsuleMsg, capsuleVibe, planLabel, promiseText, stampTime, chosenPolaroid };
  }

  async function renderDay8CapsuleCanvas(options = {}) {
    const safeMode = Boolean(options && options.safeMode);
    const width = 1080;
    const height = 1440;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const { capsuleMsg, capsuleVibe, planLabel, promiseText, stampTime, chosenPolaroid } =
      getDay8CapsuleRenderState();
    const polaroidCaption = chosenPolaroid.caption || '';

    // MODO FIEL A LA REFERENCIA: carga la plantilla real (img/plantilla-capsula-dia8.jpg / image_46a7a2.jpg)
    // como capa base de 1080x1440 para conservar exactamente los pingüinos, piñas, ramas y adornos.
    if (!safeMode) {
      let refImg = await loadSafeCanvasImage('./img/plantilla-capsula-dia8.jpg', 'base');
      if (!refImg) {
        refImg = await loadSafeCanvasImage('./image_46a7a2.jpg', 'base');
      }

      if (refImg && refImg.naturalWidth > 0 && refImg.naturalHeight > 0) {
        try {
          ctx.drawImage(refImg, 0, 0, width, height);

          // 1. Cargar la foto real activa de la cápsula (foto subida DataURL o foto seleccionada del collage)
          let photoImg = chosenPolaroid.isCustomDataUrl
            ? await loadDataUrlImage(chosenPolaroid.src).catch(() => null)
            : await loadSafeCanvasImage(chosenPolaroid.src, chosenPolaroid.src);
          if (!photoImg && chosenPolaroid.fallbackSrc) {
            photoImg = await loadSafeCanvasImage(chosenPolaroid.fallbackSrc, chosenPolaroid.fallbackSrc);
          }
          if (!photoImg) {
            photoImg = await loadSafeCanvasImage('image_9d2be4.jpg', 'image_9d2be4.jpg');
          }

          ctx.save();
          ctx.translate(438, 628);
          ctx.rotate(-0.092);

          const pw = 322;
          const ph = 336;
          const px = -pw / 2;
          const py = -ph / 2;

          ctx.save();
          drawRoundedRectPath(ctx, px, py, pw, ph, 3);
          ctx.clip();
          ctx.fillStyle = '#EFE3CA';
          ctx.fillRect(px, py, pw, ph);

          if (photoImg && photoImg.naturalWidth > 0 && photoImg.naturalHeight > 0) {
            const boxRatio = pw / ph;
            let sx = 0;
            let sy = 0;
            let sw = photoImg.naturalWidth;
            let sh = photoImg.naturalHeight;

            if (imgRatio > boxRatio) {
              sw = photoImg.naturalHeight * boxRatio;
              sx = (photoImg.naturalWidth - sw) / 2;
            } else {
              sh = photoImg.naturalWidth / boxRatio;
              sy = (photoImg.naturalHeight - sh) / 2;
            }
            ctx.drawImage(photoImg, sx, sy, sw, sh, px, py, pw, ph);
          } else {
            drawPolaroidFallbackIllustration(ctx, px, py, pw, ph);
          }
          ctx.restore();

          // Pie de foto activo ajustado dinámicamente para no salirse de los bordes blancos de la Polaroid
          ctx.fillStyle = '#EFF0E8';
          ctx.fillRect(px - 2, py + ph + 4, pw + 4, 62);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          let capSize = 29;
          ctx.font = `italic 700 ${capSize}px Georgia, "Times New Roman", serif`;
          while (capSize > 18 && ctx.measureText(polaroidCaption).width > pw - 16) {
            capSize -= 1;
            ctx.font = `italic 700 ${capSize}px Georgia, "Times New Roman", serif`;
          }
          ctx.fillStyle = '#3f2e1d';
          ctx.fillText(polaroidCaption, 0, py + ph + 35, pw - 12);

          // Conservar la cinta dorada superior pegada sobre el borde de la Polaroid
          ctx.save();
          ctx.translate(2, py - 12);
          ctx.rotate(-0.03);
          drawRoundedRectPath(ctx, -74, -19, 148, 38, 3);
          const refTapeGrad = ctx.createLinearGradient(-74, 0, 74, 0);
          refTapeGrad.addColorStop(0, 'rgba(206, 170, 74, 0.88)');
          refTapeGrad.addColorStop(0.5, 'rgba(239, 212, 128, 0.94)');
          refTapeGrad.addColorStop(1, 'rgba(191, 152, 54, 0.88)');
          ctx.fillStyle = refTapeGrad;
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = 'rgba(162, 124, 34, 0.45)';
          ctx.stroke();
          ctx.restore();
          ctx.restore();

          // 2. Limpiar únicamente el centro crema entre las guirnaldas y los pinguibabys inferiores
          ctx.fillStyle = '#F8F5E9';
          ctx.fillRect(262, 904, 556, 296);
          ctx.fillRect(274, 1196, 532, 198);

          // 3. Recuadro "MI PROMESA PARA TI:" completa (sin "...") y 100% legible
          const promX = 264;
          const promY = 906;
          const promW = 552;
          const promH = 150;

          drawRoundedRectPath(ctx, promX, promY, promW, promH, 20);
          ctx.fillStyle = 'rgba(255, 253, 247, 0.97)';
          ctx.fill();
          ctx.lineWidth = 2.8;
          ctx.strokeStyle = '#C59B27';
          ctx.stroke();

          drawRoundedRectPath(ctx, promX + 8, promY + 8, promW - 16, promH - 16, 14);
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = 'rgba(197, 155, 39, 0.65)';
          ctx.stroke();

          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '800 23px Georgia, "Times New Roman", serif';
          ctx.fillStyle = '#4A3520';
          ctx.fillText('MI PROMESA PARA TI:', width / 2, promY + 32);

          ctx.font = '600 19px Georgia, "Times New Roman", serif';
          ctx.fillStyle = '#533b22';
          const refPromiseLines = wrapCanvasText(ctx, promiseText, promW - 50, 4);
          const promLineH = 24;
          const promStartY = promY + 56 + ((promH - 66 - refPromiseLines.length * promLineH) / 2) + 10;
          refPromiseLines.forEach((line, idx) => {
            ctx.fillText(line, width / 2, promStartY + idx * promLineH);
          });

          // 4. Listón dorado real "LO QUE GUARDÉ HOY" tomado fielmente de la plantilla
          ctx.drawImage(refImg, 192, 878, 380, 52, 270, 1064, 540, 66);

          // 5. Bloque compacto y continuo "LO QUE GUARDÉ HOY" reflejando solo lo escrito por ella
          const boxX = 278;
          const boxY = 1136;
          const boxW = 524;

          const msgLen = capsuleMsg.length;
          const msgFontSize = msgLen > 220 ? 17 : msgLen > 120 ? 19 : 21;
          const msgLineH = msgFontSize + 6;
          const maxMsgLines = msgLen > 220 ? 5 : 4;
          ctx.font = `italic 600 ${msgFontSize}px Georgia, "Times New Roman", serif`;
          const refMsgLines = capsuleMsg ? wrapCanvasText(ctx, `"${capsuleMsg}"`, boxW - 44, maxMsgLines) : [];

          const topLineText = capsuleVibe
            ? `PARA ABRIR JUNTOS EN NAVIDAD  ·  ${capsuleVibe.toUpperCase()}`
            : 'PARA ABRIR JUNTOS EN NAVIDAD';
          const hasFooterLines = Boolean(planLabel || stampTime);

          const vibeH = 22;
          const gapAfterVibe = refMsgLines.length ? 14 : (hasFooterLines ? 12 : 0);
          const msgBlockH = refMsgLines.length * msgLineH;
          const gapBeforeDivider = hasFooterLines ? 14 : 0;
          const footerH = (planLabel ? 22 : 0) + (stampTime ? 20 : 0);
          const innerTotalH = vibeH + gapAfterVibe + msgBlockH + gapBeforeDivider + footerH;
          const boxH = Math.min(252, Math.max(116, innerTotalH + 40));

          drawRoundedRectPath(ctx, boxX, boxY, boxW, boxH, 18);
          ctx.fillStyle = 'rgba(255, 253, 248, 0.95)';
          ctx.fill();
          ctx.lineWidth = 1.8;
          ctx.strokeStyle = 'rgba(197, 155, 39, 0.64)';
          ctx.stroke();

          let curY = boxY + Math.max(16, (boxH - innerTotalH) / 2);

          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '800 15px "Segoe UI", system-ui, sans-serif';
          ctx.fillStyle = '#9a7412';
          ctx.fillText(topLineText, width / 2, curY + vibeH / 2, boxW - 32);
          curY += vibeH + gapAfterVibe;

          if (refMsgLines.length) {
            ctx.font = `italic 600 ${msgFontSize}px Georgia, "Times New Roman", serif`;
            ctx.fillStyle = '#4A3520';
            refMsgLines.forEach((line, idx) => {
              ctx.fillText(line, width / 2, curY + idx * msgLineH + msgLineH / 2);
            });
            curY += msgBlockH;
          }

          if (hasFooterLines) {
            curY += gapBeforeDivider;
            ctx.strokeStyle = 'rgba(197, 155, 39, 0.4)';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(boxX + 40, curY);
            ctx.lineTo(boxX + boxW - 40, curY);
            ctx.stroke();

            let footY = curY + 18;
            if (planLabel) {
              ctx.font = '700 16px Georgia, "Times New Roman", serif';
              ctx.fillStyle = '#5f4426';
              ctx.fillText(planLabel, width / 2, footY, boxW - 34);
              footY += 22;
            }
            if (stampTime) {
              ctx.font = '700 14px "Segoe UI", system-ui, sans-serif';
              ctx.fillStyle = '#9a7412';
              ctx.fillText(stampTime, width / 2, footY, boxW - 34);
            }
          }

          return canvas;
        } catch (refErr) {
          console.warn('[Puerta 8] Respaldo a composición vectorial por error con plantilla:', refErr);
        }
      }
    }

    // MODO RESPALDO VECTORIAL LIMPIO (0 píxeles externos: garantiza exportación sin Tainted Canvas)
    // 1. Fondo crema cálido (#FDF8EE) con textura sutil de papel postal
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, '#FFFDF9');
    bgGrad.addColorStop(0.5, '#FDF8EE');
    bgGrad.addColorStop(1, '#F5E7C9');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Marco doble dorado (#C59B27)
    drawRoundedRectPath(ctx, 34, 34, width - 68, height - 68, 22);
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = '#C59B27';
    ctx.stroke();

    drawRoundedRectPath(ctx, 48, 48, width - 96, height - 96, 16);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = 'rgba(197, 155, 39, 0.58)';
    ctx.stroke();

    // 2. Adornos navideños en bordes y esquinas (pino, piñas, frutos rojos, copos y estrellas doradas)
    drawCanvasPineBranch(ctx, 10, 22, 0.25, 240, 1);
    drawCanvasPineBranch(ctx, 14, 70, 1.15, 210, -1);
    drawCanvasPinecone(ctx, 74, 72, 1.15, -0.25);
    drawCanvasHollyCluster(ctx, 74, 156, 1.0);

    drawCanvasPineBranch(ctx, width - 10, 20, Math.PI - 0.25, 240, -1);
    drawCanvasPineBranch(ctx, width - 12, 84, Math.PI - 1.18, 210, 1);
    drawCanvasHollyCluster(ctx, width - 66, 72, 1.05);
    drawCanvasPinecone(ctx, width - 58, 214, 1.0, 0.2);

    drawCanvasHollyCluster(ctx, 56, 650, 0.95);
    drawCanvasPinecone(ctx, 48, 760, 0.85, 0.25);
    drawCanvasHollyCluster(ctx, width - 56, 650, 0.95);
    drawCanvasPineBranch(ctx, width - 16, 700, Math.PI - 0.55, 165, 1);

    drawCanvasPineBranch(ctx, 18, height - 24, -0.35, 215, -1);
    drawCanvasPineBranch(ctx, width - 18, height - 24, Math.PI + 0.35, 215, 1);
    drawCanvasHollyCluster(ctx, 64, height - 62, 0.92);

    // Copos y destellos dorados repartidos con elegancia
    drawCanvasSnowflake(ctx, 128, 305, 24);
    drawCanvasSnowflake(ctx, width - 134, 300, 22);
    drawCanvasSnowflake(ctx, 102, 855, 20);
    drawCanvasSnowflake(ctx, width - 98, 865, 20);
    drawCanvasGoldStar(ctx, 678, 104, 18, 8, '#C59B27');
    drawCanvasGoldStar(ctx, 305, 114, 11, 5, '#D9B146');
    drawCanvasGoldStar(ctx, 152, 690, 14, 6, '#C59B27');
    drawCanvasGoldStar(ctx, width - 118, 560, 15, 6.5, '#C59B27');
    drawCanvasGoldStar(ctx, width - 132, 920, 16, 7, '#D2A634');

    // 3. Sello dorado "08 DIC" en la esquina superior derecha
    ctx.save();
    ctx.translate(width - 148, 122);
    drawRoundedRectPath(ctx, -56, -62, 112, 124, 12);
    const stampGrad = ctx.createLinearGradient(-56, -62, 56, 62);
    stampGrad.addColorStop(0, '#F1D482');
    stampGrad.addColorStop(0.55, '#C59B27');
    stampGrad.addColorStop(1, '#987213');
    ctx.fillStyle = stampGrad;
    ctx.fill();
    ctx.setLineDash([7, 5]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#FDF8EE';
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#FDF8EE';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 44px Georgia, "Times New Roman", serif';
    ctx.fillText('08', 0, -14);
    ctx.font = '800 28px Georgia, "Times New Roman", serif';
    ctx.fillText('DIC', 0, 28);
    ctx.restore();

    // 4. Encabezados principales centrados en el espacio libre sin tocar el sello "08 DIC"
    const headerCenterX = (130 + (width - 220)) / 2;
    const headerMaxW = width - 360;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 33px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#4A3520';
    ctx.fillText('DÍA 8 · CÁPSULA DEL TIEMPO DE NAVIDAD', headerCenterX, 196, headerMaxW);

    ctx.font = 'italic 600 27px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#5c4228';
    ctx.fillText('Un recuerdo guardado para abrir juntos', headerCenterX, 244, headerMaxW);

    // Ornamento divisor dorado bajo el subtítulo
    ctx.strokeStyle = '#C59B27';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(310, 274);
    ctx.lineTo(495, 274);
    ctx.moveTo(585, 274);
    ctx.lineTo(770, 274);
    ctx.stroke();
    drawCanvasGoldStar(ctx, width / 2, 274, 10, 4.5, '#C59B27');

    // 5. Sobre kraft + sello de lacre + rama de pino detrás de la Polaroid
    ctx.save();
    ctx.translate(585, 470);
    ctx.rotate(0.08);
    drawRoundedRectPath(ctx, -205, -132, 410, 264, 10);
    ctx.fillStyle = '#d3b385';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(136, 98, 48, 0.35)';
    ctx.stroke();
    ctx.restore();

    drawCanvasPineBranch(ctx, 680, 505, -1.12, 165, 1);

    // Sello de lacre rojo navideño
    ctx.save();
    ctx.translate(682, 512);
    ctx.fillStyle = '#a8272e';
    ctx.beginPath();
    ctx.arc(0, 0, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#7c181e';
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.stroke();
    drawCanvasGoldStar(ctx, 0, 0, 10, 4.5, '#f2d792');
    ctx.restore();

    // 6. Tarjeta Polaroid con cinta dorada y foto recortada proporcionalmente (object-fit: cover)
    let photoImg = null;
    if (!safeMode) {
      photoImg = await loadSafeCanvasImage(chosenPolaroid.src);
      if (!photoImg && chosenPolaroid.fallbackSrc) {
        photoImg = await loadSafeCanvasImage(chosenPolaroid.fallbackSrc);
      }
      if (!photoImg) {
        photoImg = await loadSafeCanvasImage('image_9d2be4.jpg');
      }
    }

    ctx.save();
    ctx.translate(396, 516);
    ctx.rotate(-0.065);

    // Sombra cálida de la Polaroid
    ctx.save();
    ctx.shadowColor = 'rgba(74, 53, 32, 0.25)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 14;
    drawRoundedRectPath(ctx, -184, -206, 368, 412, 8);
    ctx.fillStyle = '#FFFDF9';
    ctx.fill();
    ctx.restore();

    drawRoundedRectPath(ctx, -184, -206, 368, 412, 8);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(197, 155, 39, 0.55)';
    ctx.stroke();

    // Área de foto (332×314) con recorte object-fit: cover centrado
    const px = -166;
    const py = -186;
    const pw = 332;
    const ph = 314;

    ctx.save();
    drawRoundedRectPath(ctx, px, py, pw, ph, 4);
    ctx.clip();
    ctx.fillStyle = '#EFE3CA';
    ctx.fillRect(px, py, pw, ph);

    if (!safeMode && photoImg && photoImg.naturalWidth > 0 && photoImg.naturalHeight > 0) {
      try {
        const imgRatio = photoImg.naturalWidth / photoImg.naturalHeight;
        const boxRatio = pw / ph;
        let sx = 0;
        let sy = 0;
        let sw = photoImg.naturalWidth;
        let sh = photoImg.naturalHeight;

        if (imgRatio > boxRatio) {
          sw = photoImg.naturalHeight * boxRatio;
          sx = (photoImg.naturalWidth - sw) / 2;
        } else {
          sh = photoImg.naturalWidth / boxRatio;
          sy = (photoImg.naturalHeight - sh) / 2;
        }
        ctx.drawImage(photoImg, sx, sy, sw, sh, px, py, pw, ph);
      } catch (drawErr) {
        console.warn('[Puerta 8] No se pudo dibujar la foto Polaroid, usando ilustración:', drawErr);
        drawPolaroidFallbackIllustration(ctx, px, py, pw, ph);
      }
    } else {
      drawPolaroidFallbackIllustration(ctx, px, py, pw, ph);
    }
    ctx.restore();

    // Cinta dorada translúcida pegada arriba de la Polaroid
    ctx.save();
    ctx.translate(0, -206);
    ctx.rotate(-0.04);
    drawRoundedRectPath(ctx, -64, -18, 128, 36, 4);
    const tapeGrad = ctx.createLinearGradient(-64, 0, 64, 0);
    tapeGrad.addColorStop(0, 'rgba(218, 179, 78, 0.78)');
    tapeGrad.addColorStop(0.5, 'rgba(244, 218, 140, 0.9)');
    tapeGrad.addColorStop(1, 'rgba(197, 155, 39, 0.76)');
    ctx.fillStyle = tapeGrad;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(176, 134, 24, 0.42)';
    ctx.stroke();
    ctx.restore();

    // Pie de foto estilo manuscrito
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 700 31px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#4A3520';
    ctx.fillText(polaroidCaption, 0, 166, 326);
    ctx.restore();

    // 7. Pareja de pingüinitos abrazados al costado derecho de la Polaroid
    drawCanvasHuggingPenguins(ctx, 764, 622, 1.02);

    // 8. Recuadro dorado "MI PROMESA PARA TI:"
    const promX = 160;
    const promY = 758;
    const promW = width - 320;
    const promH = 176;

    drawRoundedRectPath(ctx, promX, promY, promW, promH, 24);
    ctx.fillStyle = 'rgba(255, 253, 247, 0.94)';
    ctx.fill();
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = '#C59B27';
    ctx.stroke();

    drawRoundedRectPath(ctx, promX + 10, promY + 10, promW - 20, promH - 20, 16);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = 'rgba(197, 155, 39, 0.62)';
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 28px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#4A3520';
    ctx.fillText('MI PROMESA PARA TI:', width / 2, promY + 42);

    ctx.font = '600 22px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#573d23';
    const promiseLines = wrapCanvasText(ctx, promiseText, promW - 76, 4);
    promiseLines.forEach((line, idx) => {
      ctx.fillText(line, width / 2, promY + 76 + idx * 29);
    });

    // 9. Sección "LO QUE GUARDÉ HOY" (listón dorado + tarjeta de mensaje sellado)
    const ribbonY = 964;
    const ribbonW = 540;
    const ribbonH = 54;
    const ribbonX = (width - ribbonW) / 2;

    // Colitas del listón dorado
    ctx.fillStyle = '#9e7615';
    ctx.beginPath();
    ctx.moveTo(ribbonX - 42, ribbonY + 14);
    ctx.lineTo(ribbonX + 14, ribbonY + 14);
    ctx.lineTo(ribbonX + 14, ribbonY + ribbonH + 8);
    ctx.lineTo(ribbonX - 42, ribbonY + ribbonH + 8);
    ctx.lineTo(ribbonX - 24, ribbonY + ribbonH / 2 + 10);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(ribbonX + ribbonW + 42, ribbonY + 14);
    ctx.lineTo(ribbonX + ribbonW - 14, ribbonY + 14);
    ctx.lineTo(ribbonX + ribbonW - 14, ribbonY + ribbonH + 8);
    ctx.lineTo(ribbonX + ribbonW + 42, ribbonY + ribbonH + 8);
    ctx.lineTo(ribbonX + ribbonW + 24, ribbonY + ribbonH / 2 + 10);
    ctx.closePath();
    ctx.fill();

    drawRoundedRectPath(ctx, ribbonX, ribbonY, ribbonW, ribbonH, 10);
    const ribGrad = ctx.createLinearGradient(ribbonX, ribbonY, ribbonX + ribbonW, ribbonY);
    ribGrad.addColorStop(0, '#B98E20');
    ribGrad.addColorStop(0.5, '#E9C86B');
    ribGrad.addColorStop(1, '#B98E20');
    ctx.fillStyle = ribGrad;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#8b6610';
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 30px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#4A3520';
    ctx.fillText('LO QUE GUARDÉ HOY', width / 2, ribbonY + ribbonH / 2 + 1);

    // Tarjeta central compacta de mensaje guardado (sin huecos vacíos en medio)
    const msgCardX = 224;
    const msgCardY = 1034;
    const msgCardW = width - 448;

    ctx.font = 'italic 600 22px Georgia, "Times New Roman", serif';
    const msgLines = capsuleMsg ? wrapCanvasText(ctx, `"${capsuleMsg}"`, msgCardW - 52, 5) : [];
    const msgLineHeight = 30;
    const hasFallFooter = Boolean(planLabel || stampTime);
    const fallFooterH = (planLabel ? 24 : 0) + (stampTime ? 22 : 0);
    const cardInnerH =
      26 + (msgLines.length ? 14 + msgLines.length * msgLineHeight : 0) + (hasFallFooter ? 16 + fallFooterH : 0);
    const msgCardH = Math.min(314, Math.max(120, cardInnerH + 38));

    drawRoundedRectPath(ctx, msgCardX, msgCardY, msgCardW, msgCardH, 22);
    ctx.fillStyle = 'rgba(255, 253, 248, 0.94)';
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = 'rgba(197, 155, 39, 0.72)';
    ctx.stroke();

    let flowY = msgCardY + Math.max(18, (msgCardH - cardInnerH) / 2);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 17px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = '#9a7412';
    const fallTopText = capsuleVibe
      ? `PARA ABRIR JUNTOS EN NAVIDAD  ·  ${capsuleVibe.toUpperCase()}`
      : 'PARA ABRIR JUNTOS EN NAVIDAD';
    ctx.fillText(fallTopText, width / 2, flowY + 12, msgCardW - 40);
    flowY += 26;

    if (msgLines.length) {
      flowY += 14;
      ctx.font = 'italic 600 22px Georgia, "Times New Roman", serif';
      ctx.fillStyle = '#4A3520';
      msgLines.forEach((line, idx) => {
        ctx.fillText(line, width / 2, flowY + idx * msgLineHeight + 12);
      });
      flowY += msgLines.length * msgLineHeight;
    }

    if (hasFallFooter) {
      flowY += 16;
      ctx.strokeStyle = 'rgba(197, 155, 39, 0.42)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(msgCardX + 46, flowY);
      ctx.lineTo(msgCardX + msgCardW - 46, flowY);
      ctx.stroke();

      let fY = flowY + 20;
      if (planLabel) {
        ctx.font = '700 18px Georgia, "Times New Roman", serif';
        ctx.fillStyle = '#6a4d2c';
        ctx.fillText(planLabel, width / 2, fY, msgCardW - 44);
        fY += 24;
      }
      if (stampTime) {
        ctx.font = '700 16px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = '#9a7412';
        ctx.fillText(stampTime, width / 2, fY, msgCardW - 44);
      }
    }

    // 10. Pinguibabys navideños en la parte inferior izquierda y derecha
    drawCanvasCornerPinguibaby(ctx, 102, 1264, 1.15, '#2d6847', 1);
    drawCanvasCornerPinguibaby(ctx, 166, 1306, 1.22, '#b8333b', 1);
    drawCanvasCornerPinguibaby(ctx, width - 102, 1264, 1.15, '#2d6847', -1);
    drawCanvasCornerPinguibaby(ctx, width - 166, 1306, 1.22, '#b8333b', -1);

    // Firma inferior
    ctx.textAlign = 'center';
    ctx.font = '800 16px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = '#8f6b14';
    ctx.fillText('PINGUINAVIDAD 2026 · PUERTA 8', width / 2, height - 62);

    return canvas;
  }

  function exportCanvasSafely(canvas) {
    return new Promise((resolve, reject) => {
      const exportDataUrl = () => {
        try {
          const dataUrl = canvas.toDataURL('image/png');
          resolve({ url: dataUrl, isObjectUrl: false });
        } catch (err) {
          reject(err);
        }
      };

      if (typeof canvas.toBlob === 'function') {
        try {
          canvas.toBlob((blob) => {
            if (blob && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
              resolve({ url: URL.createObjectURL(blob), isObjectUrl: true });
            } else {
              exportDataUrl();
            }
          }, 'image/png');
        } catch (err) {
          reject(err);
        }
      } else {
        exportDataUrl();
      }
    });
  }

  async function descargarPostalCapsulaDay8() {
    console.log('[Puerta 8] Generando postal descargable 1080x1440...');
    if (day8PngPreviewWrap) day8PngPreviewWrap.classList.remove('hidden');
    if (day8PngStatus) {
      day8PngStatus.textContent = 'Creando tu postal navideña (1080×1440)... ✨';
    }

    try {
      const isFormOpen = day8CapsuleForm && !day8CapsuleForm.classList.contains('hidden');
      const typedText = day8CapsuleInput ? day8CapsuleInput.value.trim() : '';
      const typedVibe = day8VibeCustomInput ? day8VibeCustomInput.value.trim() : day8SelectedVibe;
      const typedPlan = day8PlanInput ? day8PlanInput.value.trim() : '';
      const typedCaption = day8CaptionInput ? day8CaptionInput.value.trim() : '';
      const typedPromise = day8PromiseInput
        ? (day8PromiseInput.value.trim() || DAY8_DEFAULT_PROMISE)
        : (day8CapsuleData.promise || DAY8_DEFAULT_PROMISE);
      if (isFormOpen && typedText) {
        day8SelectedVibe = typedVibe;
        day8CapsuleData = {
          text: typedText,
          vibe: typedVibe,
          plan: typedPlan,
          caption: typedCaption,
          promise: typedPromise,
          customPhotoDataUrl: day8DraftCustomPhoto,
          savedAt: new Date().toISOString(),
          photoIdx: day8SelectedPhotoIdx,
        };
        saveDay8Capsule(day8CapsuleData);
        renderDay8CapsuleState(false, true);
      }

      let canvas = await renderDay8CapsuleCanvas({ safeMode: false });
      if (!canvas) {
        throw new Error('No se pudo inicializar el lienzo 2D.');
      }

      let exported = null;
      let usedCleanIllustration = false;

      try {
        exported = await exportCanvasSafely(canvas);
      } catch (taintErr) {
        console.warn(
          '[Puerta 8] Canvas contaminado (SecurityError / Tainted), re-renderizando postal segura sin píxeles externos:',
          taintErr
        );
        usedCleanIllustration = true;
        canvas = await renderDay8CapsuleCanvas({ safeMode: true });
        if (!canvas) {
          throw new Error('No se pudo generar la postal segura.');
        }
        exported = await exportCanvasSafely(canvas);
      }

      const { url, isObjectUrl } = exported;

      if (day8PngPreviewImg && day8PngPreviewWrap) {
        day8PngPreviewImg.src = url;
        day8PngPreviewWrap.classList.remove('hidden');
      }
      if (day8WaReminder) {
        day8WaReminder.classList.remove('hidden');
      }

      try {
        const link = document.createElement('a');
        link.href = url;
        link.download = 'capsula-dia-8-pinguinavidad.png';
        link.rel = 'noopener';
        document.body.appendChild(link);
        link.click();
        link.remove();
        console.log('[Puerta 8] Postal descargada correctamente: capsula-dia-8-pinguinavidad.png');
        if (day8PngStatus) {
          day8PngStatus.textContent = usedCleanIllustration
            ? '¡Postal ilustrada descargada! (capsula-dia-8-pinguinavidad.png) · Lista para adjuntar en WhatsApp 💛'
            : '¡Postal descargada! (capsula-dia-8-pinguinavidad.png) · Lista para adjuntar en WhatsApp 💛';
        }
      } catch (dlErr) {
        console.warn('[Puerta 8] Descarga directa bloqueada, vista previa disponible:', dlErr);
        if (day8PngStatus) {
          day8PngStatus.textContent =
            'Mantén presionada la postal de arriba para guardarla y adjuntarla en WhatsApp 💛';
        }
      } finally {
        if (isObjectUrl) {
          setTimeout(() => {
            try {
              URL.revokeObjectURL(url);
            } catch { }
          }, 60000);
        }
      }
    } catch (err) {
      console.error('[Puerta 8] Error al generar la postal:', err);
      if (day8PngPreviewWrap) day8PngPreviewWrap.classList.remove('hidden');
      if (day8PngStatus) {
        day8PngStatus.textContent = 'No se pudo exportar la postal en este navegador, pero puedes enviar tu mensaje por WhatsApp 💛';
      }
    }
  }

  window.renderDay8CapsuleCanvas = renderDay8CapsuleCanvas;
  window.descargarPostalCapsulaDay8 = descargarPostalCapsulaDay8;

  if (day8DownloadPngBtn) {
    day8DownloadPngBtn.addEventListener('click', () => {
      playMagicBell();
      celebrateDay8Penguin();
      pulseDay8GoldSeal();
      descargarPostalCapsulaDay8();
    });
  }

  if (day8PngCloseBtn && day8PngPreviewWrap) {
    day8PngCloseBtn.addEventListener('click', () => {
      playSparkleTap();
      day8PngPreviewWrap.classList.add('hidden');
    });
  }

  // Puerta 9 · Pinguicolochita & Pinguibaby (eventos fullscreen y drawers)
  if (day9FsBackBtn) {
    day9FsBackBtn.addEventListener('click', () => {
      playSparkleTap();
      closeModal();
    });
  }

  day9DockDrawerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playSparkleTap();
      const targetTab = btn.dataset.openDrawer || 'baubles';
      const isAlreadyOpen =
        day9DecorDrawer &&
        !day9DecorDrawer.classList.contains('hidden') &&
        btn.classList.contains('is-active');
      if (isAlreadyOpen) {
        closeDay9DecorDrawer();
      } else {
        openDay9DecorDrawer(targetTab);
      }
    });
  });

  if (day9DrawerCloseBtn) {
    day9DrawerCloseBtn.addEventListener('click', () => {
      playSparkleTap();
      closeDay9DecorDrawer();
    });
  }

  if (day9SpotCloseBtn) {
    day9SpotCloseBtn.addEventListener('click', () => {
      playSparkleTap();
      day9SelectedOrnamentId = null;
      renderDay9Tree();
    });
  }

  if (day9TreeStage) {
    day9TreeStage.addEventListener('click', (e) => {
      if (e.target.closest('.day9-bauble, .day9-empty-slot, .day9-gift-box, .day9-star-hotspot, .day9-stage-hud')) return;
      const drawerOpen = day9DecorDrawer && !day9DecorDrawer.classList.contains('hidden');
      const spotOpen = day9Spotlight && !day9Spotlight.classList.contains('hidden');
      const giftOpen = day9GiftCard && !day9GiftCard.classList.contains('hidden');
      if (drawerOpen) {
        closeDay9DecorDrawer();
      }
      if (giftOpen) {
        closeDay9GiftCard();
      }
      if (spotOpen) {
        day9SelectedOrnamentId = null;
        renderDay9Tree();
      }
    });
  }

  if (day9MagicSnowBtn) {
    day9MagicSnowBtn.addEventListener('click', () => {
      day9MagicSnowOn = !day9MagicSnowOn;
      saveDay9MagicSnowState(day9MagicSnowOn);
      syncDay9MagicSnowUI();
      if (day9MagicSnowOn) {
        playMagicBell();
        celebrateDay9Penguin();
      } else {
        playSparkleTap();
      }
    });
  }

  if (day9StarBtn) {
    day9StarBtn.addEventListener('click', () => {
      playMagicBell();
      openDay9StarModal();
    });
  }

  if (day9StarBackdrop) {
    day9StarBackdrop.addEventListener('click', () => {
      playSparkleTap();
      closeDay9StarModal();
    });
  }

  if (day9StarCloseBtn) {
    day9StarCloseBtn.addEventListener('click', () => {
      playSparkleTap();
      closeDay9StarModal();
    });
  }

  day9WishAuthorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playSparkleTap();
      day9WishAuthor = btn.dataset.wishAuthor || 'Pinguicolochita 💛';
      syncDay9WishAuthorPills();
    });
  });

  if (day9StarForm && day9StarWishInput) {
    day9StarForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const wishText = day9StarWishInput.value.trim();
      if (!wishText) {
        if (day9StarStatus) {
          day9StarStatus.textContent = 'Escribe su deseo navideño antes de guardarlo en la estrella ✨';
          day9StarStatus.classList.remove('hidden');
        }
        return;
      }

      playMagicBell();
      const nowIso = new Date().toISOString();
      day9StarWish = {
        text: wishText,
        author: day9WishAuthor || 'Pinguicolochita 💛',
        updatedAt: nowIso,
        dbId: day9WishDbId || null,
      };
      saveDay9StarWishLocal(day9StarWish);
      renderDay9StarUI();

      const savedRow = await saveDay9StarWishToMysql(day9StarWish);
      if (savedRow && savedRow.id) {
        day9StarWish = {
          ...day9StarWish,
          dbId: Number(savedRow.id),
          updatedAt: savedRow.actualizado_en || savedRow.creado_en || nowIso,
        };
        saveDay9StarWishLocal(day9StarWish);
        renderDay9StarUI();
      }

      celebrateDay9Penguin();
      if (day9StarStatus) {
        day9StarStatus.textContent = day9StarWish.dbId
          ? '¡Deseo guardado en la estrella y sincronizado con MySQL! ⭐🟢'
          : '¡Deseo guardado en la estrella (respaldo local activo)! ⭐🟡';
        day9StarStatus.classList.remove('hidden');
      }
    });
  }

  if (day9GiftCardClose) {
    day9GiftCardClose.addEventListener('click', () => {
      playSparkleTap();
      closeDay9GiftCard();
    });
  }

  if (day9GiftCardAddMore) {
    day9GiftCardAddMore.addEventListener('click', () => {
      playSparkleTap();
      openDay9DecorDrawer('gifts');
    });
  }

  if (day9GiftCardRemove) {
    day9GiftCardRemove.addEventListener('click', async () => {
      if (!day9SelectedGiftId) return;
      const targetGift = day9Ornaments.find((o) => o.id === day9SelectedGiftId);
      playSparkleTap();
      if (targetGift && targetGift.dbId) {
        await day9ApiFetch('borrar_adorno.php', {
          method: 'POST',
          body: JSON.stringify({ id: targetGift.dbId, sala: DAY9_ROOM }),
        });
      }
      day9Ornaments = day9Ornaments.filter((o) => o.id !== day9SelectedGiftId);
      saveDay9Ornaments(day9Ornaments);
      closeDay9GiftCard();
      renderDay9Tree();
    });
  }

  day9DecorTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      playSparkleTap();
      const targetTab = tab.dataset.decorTab || 'baubles';
      switchDay9DecorTab(targetTab);
      if (day9DecorDrawer) day9DecorDrawer.scrollTop = 0;
      day9DockDrawerBtns.forEach((b) => {
        b.classList.toggle('is-active', b.dataset.openDrawer === targetTab);
      });
    });
  });

  if (day9SyncBtn) {
    day9SyncBtn.addEventListener('click', async () => {
      playSparkleTap();
      await syncDay9FromServer(true);
    });
  }

  if (day9DownloadBtn) {
    day9DownloadBtn.addEventListener('click', async () => {
      playSparkleTap();
      await exportDay9TreeToPng();
    });
  }

  if (day9ClearTreeBtn && day9ClearConfirm) {
    day9ClearTreeBtn.addEventListener('click', () => {
      playSparkleTap();
      day9ClearConfirm.classList.toggle('hidden');
    });
  }

  if (day9ClearCancelBtn && day9ClearConfirm) {
    day9ClearCancelBtn.addEventListener('click', () => {
      playSparkleTap();
      day9ClearConfirm.classList.add('hidden');
    });
  }

  if (day9ClearYesBtn) {
    day9ClearYesBtn.addEventListener('click', async () => {
      playMagicBell();
      const toDelete = day9Ornaments.filter((o) => o.dbId);
      for (const item of toDelete) {
        await day9ApiFetch('borrar_adorno.php', {
          method: 'POST',
          body: JSON.stringify({ id: item.dbId, sala: DAY9_ROOM }),
        });
      }
      if (day9LightsDbId) {
        await day9ApiFetch('borrar_adorno.php', {
          method: 'POST',
          body: JSON.stringify({ id: day9LightsDbId, sala: DAY9_ROOM }),
        });
        day9LightsDbId = null;
      }
      day9Ornaments = [];
      day9SelectedOrnamentId = null;
      day9TargetSlotKey = '';
      day9LightsCfg = { garland: 'off', midnight: false };
      saveDay9Ornaments(day9Ornaments);
      saveDay9LightsConfig(day9LightsCfg);
      syncDay9LightsUI();
      if (day9ClearConfirm) day9ClearConfirm.classList.add('hidden');
      renderDay9Tree();
      if (day9FormStatus) {
        day9FormStatus.textContent = 'Árbol vaciado ✨ ¡Listo para volver a decorarlo juntos!';
        day9FormStatus.classList.remove('hidden');
      }
    });
  }

  day9GarlandButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      day9LightsCfg.garland = btn.dataset.garland || 'off';
      saveDay9LightsConfig(day9LightsCfg);
      syncDay9LightsUI();
      playMagicBell();
      celebrateDay9Penguin();
      await saveDay9LightsToMysql();
    });
  });

  if (day9LightsToggle) {
    day9LightsToggle.addEventListener('click', async () => {
      day9LightsCfg.midnight = !day9LightsCfg.midnight;
      if (day9LightsCfg.midnight && day9LightsCfg.garland === 'off') {
        day9LightsCfg.garland = 'twinkle';
      }
      saveDay9LightsConfig(day9LightsCfg);
      syncDay9LightsUI();
      playMagicBell();
      celebrateDay9Penguin();
      await saveDay9LightsToMysql();
    });
  }

  day9GiftStyleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      playSparkleTap();
      day9SelectedGiftStyle = btn.dataset.giftStyle || 'gold';
      day9GiftStyleButtons.forEach((b) => {
        const act = b.dataset.giftStyle === day9SelectedGiftStyle;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-pressed', act ? 'true' : 'false');
      });
    });
  });

  if (day9GiftForm) {
    day9GiftForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const label = day9GiftLabelInput ? day9GiftLabelInput.value.trim() : '';
      const finalLabel = label || 'Un regalito lleno de amor para Navidad 💛';
      const giftSlot = `gift-${day9SelectedGiftStyle || 'gold'}`;

      const apiRes = await day9ApiFetch('guardar_adorno.php', {
        method: 'POST',
        body: JSON.stringify({
          sala: DAY9_ROOM,
          autor: day9SelectedTag || 'Pinguicolochita 💛',
          pie_foto: finalLabel.slice(0, 180),
          nota: finalLabel,
          foto_data: '',
          posicion_slot: giftSlot,
          es_medianoche: day9MidnightLightsOn ? 1 : 0,
        }),
      });

      const newGift =
        apiRes && apiRes.adorno
          ? mapDbRowToDay9Ornament(apiRes.adorno)
          : {
            id: `gift-${Date.now()}`,
            type: 'gift',
            giftStyle: day9SelectedGiftStyle || 'gold',
            src: '',
            caption: finalLabel,
            note: finalLabel,
            tag: day9SelectedTag || 'Pinguicolochita 💛',
            slot: giftSlot,
            isCustom: true,
            addedAt: new Date().toISOString(),
            reacciones: [],
          };

      day9Ornaments = [...day9Ornaments, newGift];
      saveDay9Ornaments(day9Ornaments);
      if (day9GiftLabelInput) day9GiftLabelInput.value = '';
      playMagicBell();
      celebrateDay9Penguin();
      renderDay9Tree();

      if (day9FormStatus) {
        day9FormStatus.textContent = apiRes
          ? '¡Regalito guardado en MySQL y colocado en la base! 🎁🟢'
          : '¡Regalito colocado en la base del árbol! (Respaldo local) 🎁🟡';
        day9FormStatus.classList.remove('hidden');
      }
    });
  }

  day9TagButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      playSparkleTap();
      day9SelectedTag = btn.dataset.tag || 'Pinguicolochita 💛';
      syncDay9TagPills();
    });
  });

  if (day9FileInput) {
    day9FileInput.addEventListener('change', async () => {
      const file = day9FileInput.files && day9FileInput.files[0];
      if (!file) return;
      if (day9FormStatus) {
        day9FormStatus.classList.add('hidden');
      }
      try {
        const compressed = await compressDay9OrnamentPhoto(file);
        day9PendingPhotoDataUrl = compressed;
        if (day9UploadPreviewImg) {
          day9UploadPreviewImg.src = compressed;
          day9UploadPreviewImg.classList.remove('hidden');
        }
        if (day9UploadPlaceholder) {
          day9UploadPlaceholder.classList.add('hidden');
        }
        if (day9FileName) {
          day9FileName.textContent = `Foto lista: ${file.name} ✨`;
        }
        playSparkleTap();
      } catch (err) {
        if (day9FormStatus) {
          day9FormStatus.textContent = err?.message || 'No se pudo cargar esa imagen, intenta con otra 💛';
          day9FormStatus.classList.remove('hidden');
        }
      } finally {
        day9FileInput.value = '';
      }
    });
  }

  if (day9AddForm) {
    day9AddForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const caption = day9CaptionInput ? day9CaptionInput.value.trim() : '';
      const note = day9NoteInput ? day9NoteInput.value.trim() : '';

      if (!day9PendingPhotoDataUrl) {
        if (day9FormStatus) {
          day9FormStatus.textContent = 'Primero elige una foto bonita para colgar en la esfera 📷🎄';
          day9FormStatus.classList.remove('hidden');
        }
        return;
      }

      const photoToSave = day9PendingPhotoDataUrl;
      const finalCaption = caption || note || 'Nuestro recuerdo en el Pingüiárbol ✨';
      const finalNote = note || finalCaption;
      const finalTag = day9SelectedTag || 'Pinguicolochita 💛';
      const usedSlots = new Set(day9Ornaments.filter((o) => o.type !== 'gift').map((o) => o.slot));
      const freeSlot = DAY9_TREE_SLOTS.find((s) => !usedSlots.has(s.key));
      const slotName = day9TargetSlotKey || (freeSlot ? freeSlot.key : `slot-${day9Ornaments.length + 1}`);

      const apiRes = await day9ApiFetch('guardar_adorno.php', {
        method: 'POST',
        body: JSON.stringify({
          sala: DAY9_ROOM,
          autor: finalTag,
          pie_foto: finalCaption.slice(0, 180),
          nota: finalNote,
          foto_data: photoToSave,
          posicion_slot: slotName,
          es_medianoche: day9MidnightLightsOn ? 1 : 0,
        }),
      });

      const newOrnament =
        apiRes && apiRes.adorno
          ? mapDbRowToDay9Ornament(apiRes.adorno)
          : {
            id: `custom-${Date.now()}`,
            type: 'bauble',
            src: photoToSave,
            fallbackSrc: 'image_9d2be4.jpg',
            caption: finalCaption.slice(0, 180),
            note: finalNote,
            tag: finalTag,
            slot: slotName,
            esMedianoche: day9MidnightLightsOn,
            isCustom: true,
            addedAt: new Date().toISOString(),
            reacciones: [],
          };

      day9Ornaments = [...day9Ornaments, newOrnament];
      day9SelectedOrnamentId = newOrnament.id;
      day9TargetSlotKey = '';
      if (day9SlotHint) day9SlotHint.textContent = 'Elige qué quieres poner en el árbol 🎄';
      const saveResult = saveDay9Ornaments(day9Ornaments);

      day9PendingPhotoDataUrl = '';
      if (day9CaptionInput) day9CaptionInput.value = '';
      if (day9NoteInput) day9NoteInput.value = '';
      if (day9UploadPreviewImg) {
        day9UploadPreviewImg.src = '';
        day9UploadPreviewImg.classList.add('hidden');
      }
      if (day9UploadPlaceholder) {
        day9UploadPlaceholder.classList.remove('hidden');
      }
      if (day9FileName) {
        day9FileName.textContent = 'Aún no has elegido una foto';
      }

      playMagicBell();
      celebrateDay9Penguin();
      renderDay9Tree(newOrnament.id);

      if (day9FormStatus) {
        day9FormStatus.textContent = apiRes
          ? '¡Esfera guardada en MySQL y colgada en el Pingüiárbol! 🎄🟢'
          : saveResult.quotaExceeded
            ? 'Tu esfera ya está colgada en el árbol 🎄 (el espacio local se llenó; puedes quitar alguna para guardar más 💛).'
            : '¡Esfera colgada en nuestro Pingüiárbol! (Respaldo local) 🎄🟡';
        day9FormStatus.classList.remove('hidden');
      }
    });
  }

  if (day9SpotEditBtn && day9EditForm) {
    day9SpotEditBtn.addEventListener('click', () => {
      const selected = day9Ornaments.find((o) => o.id === day9SelectedOrnamentId);
      if (!selected) return;
      playSparkleTap();
      day9EditDraftPhoto = '';
      if (day9EditAuthor) day9EditAuthor.value = selected.tag || '';
      if (day9EditCaption) day9EditCaption.value = selected.caption || selected.note || '';
      if (day9EditNote) day9EditNote.value = selected.note || '';
      day9EditForm.classList.toggle('hidden');
    });
  }

  if (day9EditCancelBtn && day9EditForm) {
    day9EditCancelBtn.addEventListener('click', () => {
      playSparkleTap();
      day9EditDraftPhoto = '';
      day9EditForm.classList.add('hidden');
    });
  }

  if (day9EditFile) {
    day9EditFile.addEventListener('change', async () => {
      const file = day9EditFile.files && day9EditFile.files[0];
      if (!file) return;
      try {
        day9EditDraftPhoto = await compressDay9OrnamentPhoto(file);
        if (day9SpotImg) day9SpotImg.src = day9EditDraftPhoto;
        playSparkleTap();
      } catch { } finally {
        day9EditFile.value = '';
      }
    });
  }

  if (day9EditForm) {
    day9EditForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const idx = day9Ornaments.findIndex((o) => o.id === day9SelectedOrnamentId);
      if (idx === -1) return;

      const current = day9Ornaments[idx];
      const nextAutor = (day9EditAuthor ? day9EditAuthor.value.trim() : '') || current.tag;
      const nextCaption = (day9EditCaption ? day9EditCaption.value.trim() : '') || current.caption || current.note;
      const nextNote = (day9EditNote ? day9EditNote.value.trim() : '') || nextCaption;
      const nextPhoto = day9EditDraftPhoto || current.src;

      if (current.dbId) {
        const payload = {
          id: current.dbId,
          sala: DAY9_ROOM,
          autor: nextAutor,
          pie_foto: nextCaption,
          nota: nextNote,
          es_medianoche: day9MidnightLightsOn ? 1 : 0,
        };
        if (day9EditDraftPhoto) {
          payload.foto_data = day9EditDraftPhoto;
        }
        const updRes = await day9ApiFetch('actualizar_adorno.php', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        if (updRes && updRes.adorno) {
          day9Ornaments[idx] = mapDbRowToDay9Ornament(updRes.adorno);
        } else {
          day9Ornaments[idx] = { ...current, tag: nextAutor, caption: nextCaption, note: nextNote, src: nextPhoto };
        }
      } else {
        day9Ornaments[idx] = { ...current, tag: nextAutor, caption: nextCaption, note: nextNote, src: nextPhoto };
      }

      day9EditDraftPhoto = '';
      saveDay9Ornaments(day9Ornaments);
      playMagicBell();
      renderDay9Tree();
    });
  }

  async function addDay9Reaction(emoji, commentText = '') {
    const idx = day9Ornaments.findIndex((o) => o.id === day9SelectedOrnamentId);
    if (idx === -1) return;
    const target = day9Ornaments[idx];

    let savedRx = {
      id: Date.now(),
      autor: day9SelectedTag || 'Puesto por ella 💛',
      reaccion: emoji || '💛',
      comentario: commentText || null,
      creado_en: new Date().toISOString(),
    };

    if (target.dbId) {
      const rxRes = await day9ApiFetch('reaccionar_adorno.php', {
        method: 'POST',
        body: JSON.stringify({
          adorno_id: target.dbId,
          autor: savedRx.autor,
          reaccion: savedRx.reaccion,
          comentario: savedRx.comentario,
        }),
      });
      if (rxRes && rxRes.reaccion) {
        savedRx = rxRes.reaccion;
      }
    }

    const existing = Array.isArray(target.reacciones) ? target.reacciones : [];
    day9Ornaments[idx] = { ...target, reacciones: [...existing, savedRx] };
    saveDay9Ornaments(day9Ornaments);
    playSparkleTap();
    renderDay9Reactions(day9Ornaments[idx]);
  }

  day9RxButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      addDay9Reaction(btn.dataset.rx || '💛', '');
    });
  });

  if (day9ReactionForm && day9ReactionInput) {
    day9ReactionForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = day9ReactionInput.value.trim();
      if (!text) return;
      day9ReactionInput.value = '';
      await addDay9Reaction('💛', text);
    });
  }

  if (day9SpotRemoveBtn) {
    day9SpotRemoveBtn.addEventListener('click', async () => {
      if (!day9SelectedOrnamentId) return;
      const target = day9Ornaments.find((o) => o.id === day9SelectedOrnamentId);
      playSparkleTap();

      if (target && target.dbId) {
        await day9ApiFetch('borrar_adorno.php', {
          method: 'POST',
          body: JSON.stringify({ id: target.dbId, sala: DAY9_ROOM }),
        });
      }

      day9Ornaments = day9Ornaments.filter((o) => o.id !== day9SelectedOrnamentId);
      day9SelectedOrnamentId = day9Ornaments[0] ? day9Ornaments[0].id : null;
      saveDay9Ornaments(day9Ornaments);
      renderDay9Tree();
    });
  }

  if (day9WaBtn) {
    day9WaBtn.addEventListener('click', () => {
      playMagicBell();
      const baubles = day9Ornaments.filter((o) => o.type !== 'gift');
      const gifts = day9Ornaments.filter((o) => o.type === 'gift');
      const selected =
        baubles.find((o) => o.id === day9SelectedOrnamentId) || baubles[0] || null;

      const lines = [
        'Hola mi amor 🐧💛 Acabo de decorar nuestra Puerta 9 · Pinguicolochita & Pinguibaby 🎄✨',
        '',
        `🎄 Esferas colgadas: ${baubles.length} · Regalos en la base: ${gifts.length}`,
      ];

      if (day9LightsCfg.garland !== 'off' || day9MidnightLightsOn) {
        const lightsDesc = [
          day9LightsCfg.garland === 'twinkle'
            ? 'Guirnalda destello ✨'
            : day9LightsCfg.garland === 'warm'
              ? 'Guirnalda cálida ✨'
              : '',
          day9MidnightLightsOn ? 'Luces de medianoche ✨' : '',
        ].filter(Boolean).join(' · ');
        lines.push(`✨ Luces activas: ${lightsDesc}`);
      }

      if (baubles.length) {
        lines.push('');
        lines.push('✨ Nuestros adornos en el Pingüiárbol:');
        baubles.forEach((o, idx) => {
          lines.push(`${idx + 1}. [${o.tag}] "${o.note || o.caption}"`);
        });
      }

      if (gifts.length) {
        lines.push('');
        lines.push('💛 Regalos en la base:');
        gifts.forEach((g, idx) => {
          lines.push(`${idx + 1}. "${g.note || g.caption}"`);
        });
      }

      if (day9StarWish && day9StarWish.text) {
        lines.push('');
        lines.push(`⭐ Deseo en la estrella (${day9StarWish.author}): "${day9StarWish.text}"`);
      }

      if (selected) {
        lines.push('');
        lines.push(`🐧 Esfera destacada ahora: [${selected.tag}] "${selected.note || selected.caption}"`);
      }

      lines.push('');
      lines.push('¡Me encanta decorar nuestra Navidad contigo! 🐧🎄💛');

      const waUrl = buildWhatsAppUrl(lines.join('\n'));
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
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
      } else {
        cancelFade();
        updateMusicUI(false);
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
      const response = await fetch('dias.json?v=20261225b', { cache: 'no-store' });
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
        if (dia === 8) {
          return {
            dia: 8,
            tema: 'capsule',
            titulo: 'Cápsula del Tiempo de Navidad',
            mensaje: '',
            imagen: 'img/capsula-4.jpg',
            link: '',
            especial: true,
            etiqueta: 'Cápsula',
          };
        }
        if (dia === 9) {
          return {
            dia: 9,
            tema: 'tree',
            titulo: 'Pinguicolochita & Pinguibaby',
            mensaje: '',
            imagen: 'img/capsula-1.jpg',
            link: '',
            especial: true,
            etiqueta: 'Árbol 🎄',
          };
        }
        if (dia === 10) {
          return {
            dia: 10,
            tema: 'chest',
            titulo: 'El Cofre de los Pingüinitos · 3 Meses',
            mensaje: '',
            imagen: 'img/puerta10-cofre.jpg',
            link: '',
            especial: true,
            etiqueta: '3 Meses 🐧',
          };
        }
        if (dia === 11) {
          return {
            dia: 11,
            tema: 'puzzle',
            titulo: 'Nuestro Momento Navideño',
            mensaje: '',
            imagen: 'img/puerta10-navidad.jpg',
            link: '',
            especial: true,
            etiqueta: 'Puzzle 🎄',
          };
        }
        if (dia === 12) {
          return {
            dia: 12,
            tema: 'lights',
            titulo: 'Luces de Pinguinavidad',
            mensaje: '',
            imagen: 'img/puerta12-luces.jpg',
            link: '',
            especial: true,
            etiqueta: 'Luces ✨',
          };
        }
        if (dia === 13) {
          return {
            dia: 13,
            tema: 'sky',
            titulo: 'Nuestro Cielo de Pinguinavidad',
            mensaje: '',
            imagen: 'img/puerta13-cielo.jpg',
            link: '',
            especial: true,
            etiqueta: 'Cielo ✨',
          };
        }
        if (dia === 14) {
          return {
            dia: 14,
            tema: 'snowglobe',
            titulo: 'Nuestra 1ra Navidad',
            mensaje: '',
            imagen: 'img/puerta14-carta.jpg',
            link: '',
            especial: true,
            etiqueta: 'Esfera ❄️',
          };
        }
        if (dia === 15) {
          return {
            dia: 15,
            tema: 'aurora-skate',
            titulo: 'Pista de Patinaje Bajo la Aurora',
            mensaje: '',
            imagen: 'img/puerta15-patinaje.jpg',
            link: '',
            especial: true,
            etiqueta: 'Aurora ⛸️',
          };
        }
        if (dia === 16) {
          return {
            dia: 16,
            tema: 'lantern-wishes',
            titulo: 'El Farolillo Flotante de los Deseos',
            mensaje: '',
            imagen: 'img/puerta16-farolillo.jpg',
            link: '',
            especial: true,
            etiqueta: 'Farolillo 🏮',
          };
        }
        if (dia === 17) {
          return {
            dia: 17,
            tema: 'erised-mirror',
            titulo: 'El Espejo de Oesed',
            mensaje: '',
            imagen: 'img/puerta17-oesed.jpg',
            link: '',
            especial: true,
            etiqueta: 'Oesed 🪞',
          };
        }
        if (dia === 18) {
          return {
            dia: 18,
            tema: 'star-map',
            titulo: 'El Mapa Estelar del Reencuentro',
            mensaje: '',
            imagen: 'img/puerta18-mapa.jpg',
            link: '',
            especial: true,
            etiqueta: 'Mapa ⭐',
          };
        }
        if (dia === 19) {
          return {
            dia: 19,
            tema: 'felix-felicis',
            titulo: 'Felix Felicis: Nuestra Suerte Líquida',
            mensaje: '',
            imagen: 'img/puerta19-felix.jpg',
            link: '',
            especial: true,
            etiqueta: 'Felix 🧪',
          };
        }
        if (dia === 20) {
          return {
            dia: 20,
            tema: 'shared-scarf-dawn',
            titulo: 'La Bufanda Compartida en el Amanecer',
            mensaje: '',
            imagen: 'img/puerta20-amanecer.jpg',
            link: '',
            especial: true,
            etiqueta: 'Amanecer 🌅',
          };
        }
        if (dia === 21) {
          return {
            dia: 21,
            tema: 'kitchen-cookies',
            titulo: 'Los 2 Pingüinitos en la Cocina Navideña',
            mensaje: '',
            imagen: 'img/puerta21-cocina.jpg',
            link: '',
            especial: true,
            etiqueta: 'Cocina 🍪',
          };
        }
        if (dia === 22) {
          return {
            dia: 22,
            tema: 'dr-pinguibaby',
            titulo: 'La Receta Mágica del Dr. Pinguibaby',
            mensaje: '',
            imagen: 'img/puerta22-receta.jpg',
            link: '',
            especial: true,
            etiqueta: 'Dr. Pinguibaby 🍵',
          };
        }
        if (dia === 23) {
          return {
            dia: 23,
            tema: 'time-turner-camera',
            titulo: 'El Giratiempo Fotográfico',
            mensaje: '',
            imagen: 'img/puerta23-camara.jpg',
            link: '',
            especial: true,
            etiqueta: 'Cámara 📸',
          };
        }
        if (dia === 24) {
          return {
            dia: 24,
            tema: 'nochebuena-dinner',
            titulo: 'Nuestra Primera Nochebuena • La Cena a la Luz de las Velas',
            mensaje: '',
            imagen: 'img/puerta24-nochebuena.jpg',
            link: '',
            especial: true,
            etiqueta: 'Nochebuena 🕯️',
          };
        }
        if (dia === 25) {
          return {
            dia: 25,
            tema: 'christmas-gifts',
            titulo: 'Los 5 Regalos Bajo el Árbol',
            mensaje: '',
            imagen: 'img/puerta25-navidad.jpg',
            link: '',
            especial: true,
            etiqueta: 'Navidad 🎄',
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

  let day21Initialized = false;
  let day21BgRaf = null;
  let day21SceneRaf = null;

  function stopDay21Loops() {
    if (day21BgRaf) {
      cancelAnimationFrame(day21BgRaf);
      day21BgRaf = null;
    }
    if (day21SceneRaf) {
      cancelAnimationFrame(day21SceneRaf);
      day21SceneRaf = null;
    }
  }

  function openDay21KitchenView() {
    const stageCard = document.getElementById('day21-stage-card');
    const canvas = document.getElementById('day21-kitchen-canvas');
    if (!stageCard || !canvas) return;
    const ctx = canvas.getContext('2d');
    const bgCanvas = document.getElementById('day21-bg-sparkles');
    const bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null;

    if (!day21Initialized) {
      day21Initialized = true;
      const COOKIES = [
        { short: 'La más dulce', title: 'Galleta 1 • Glaseado blanco', desc: '“La más dulce eres tú”' },
        { short: 'P + S', title: 'Galleta 2 • Corazón de azúcar', desc: '“P + S” escrito en glaseado blanco' },
        { short: 'Mi favorita', title: 'Galleta 3 • Con chispitas', desc: '“Mi galletita favorita”' },
        { short: 'Te pinguiamo', title: 'Galleta 4 • Recién salida del horno', desc: '“Te pinguiamo”' },
        { short: 'Casi Navidad', title: 'Galleta 5 • Estrella de canela', desc: '“Ya casi es Navidad”' }
      ];

      const stageToast = document.getElementById('day21-stage-toast');
      const toastTitle = document.getElementById('day21-toast-title');
      const toastDesc = document.getElementById('day21-toast-desc');
      const cookieDots = document.querySelectorAll('#day21-cookie-track .cookie-dot');
      const counterText = document.getElementById('day21-counter-text');
      const btnDecorate = document.getElementById('day21-btn-decorate');
      const btnSound = document.getElementById('day21-btn-sound');
      const notesSection = document.getElementById('day21-notes-section');
      const notesList = document.getElementById('day21-notes-list');
      const finalSection = document.getElementById('day21-final-section');
      const btnWhatsapp = document.getElementById('day21-btn-whatsapp');
      const btnDownloadVoucher = document.getElementById('day21-btn-download-voucher');
      const btnReplay = document.getElementById('day21-btn-replay');
      const statusFeedback = document.getElementById('day21-status-feedback');
      const icingBtns = document.querySelectorAll('#day21-kitchen-view .icing-btn');
      const dessertBtns = document.querySelectorAll('#day21-kitchen-view .dessert-btn');
      const voucherDessertLabel = document.getElementById('day21-voucher-dessert-label');
      const backBtn = document.getElementById('day21-fs-back-btn');
      const resetBtn = document.getElementById('day21-fs-reset-btn');

      if (backBtn) backBtn.addEventListener('click', closeModal);

      let step = 0;
      let isCompleted = false;
      let soundEnabled = true;
      let toastTimer = null;
      let sparkles = [];
      let toastProgress = 0;
      let penguinBounce = 0;
      let selectedIcingColor = '#fffaf2';
      let cookieIcingColors = ['#fffaf2', '#fffaf2', '#fffaf2', '#fffaf2', '#fffaf2'];
      let selectedDessert = 'Galletas Oreo con leche 🥛🍪';

      function updateWhatsappHref() {
        const waMsg = `🍪🥛 ¡Ya decoré las 5 galletitas de la Puerta 21! (P + S) Quiero canjear mi Vale por: ${selectedDessert}. ¡Te pinguiamo! 💛`;
        if (btnWhatsapp) {
          const encoded = encodeDay18WhatsappTextWithEmojis(waMsg);
          const phoneClean = String(WHATSAPP_PHONE || '').replace(/\D/g, '');
          const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
          const base = isMobile ? 'https://api.whatsapp.com/send/' : 'https://web.whatsapp.com/send';
          btnWhatsapp.href = phoneClean
            ? `${base}?phone=${phoneClean}&text=${encoded}`
            : `${base}?text=${encoded}`;
        }
      }
      updateWhatsappHref();

      function playChime(isFinal = false) {
        if (!soundEnabled) return;
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          const aCtx = new AudioCtx();
          const notes = isFinal ? [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51] : [659.25, 880, 1174.66];
          notes.forEach((f, idx) => {
            const osc = aCtx.createOscillator();
            const gain = aCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, aCtx.currentTime + idx * 0.09);
            gain.gain.setValueAtTime(0.001, aCtx.currentTime + idx * 0.09);
            gain.gain.exponentialRampToValueAtTime(0.075, aCtx.currentTime + idx * 0.09 + 0.025);
            gain.gain.exponentialRampToValueAtTime(0.0001, aCtx.currentTime + idx * 0.09 + 0.78);
            osc.connect(gain);
            gain.connect(aCtx.destination);
            osc.start(aCtx.currentTime + idx * 0.09);
            osc.stop(aCtx.currentTime + idx * 0.09 + 0.82);
          });
        } catch { }
      }

      icingBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          selectedIcingColor = btn.dataset.icing;
          icingBtns.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          playChime(false);
        });
      });

      dessertBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedDessert = btn.dataset.dessert;
          if (voucherDessertLabel) voucherDessertLabel.textContent = selectedDessert;
          dessertBtns.forEach((b) => {
            b.classList.remove('active');
            const badge = b.querySelector('span:last-child');
            if (badge) { badge.textContent = 'Elegir'; badge.style.opacity = '0.6'; }
          });
          btn.classList.add('active');
          const activeBadge = btn.querySelector('span:last-child');
          if (activeBadge) { activeBadge.textContent = '✓'; activeBadge.style.opacity = '0.9'; }
          updateWhatsappHref();
          playChime(false);
        });
      });

      if (btnSound) {
        btnSound.addEventListener('click', (e) => {
          e.stopPropagation();
          soundEnabled = !soundEnabled;
          btnSound.textContent = soundEnabled ? '🔔' : '🔕';
        });
      }

      function safePos(v, fallback = 1, minVal = 0.4) {
        if (typeof v !== 'number' || !Number.isFinite(v)) return Math.max(minVal, fallback);
        return v < minVal ? Math.max(minVal, fallback) : v;
      }

      function spawnSparkles(x, y, count = 20) {
        const colors = ['#fffaf2', '#fef08a', '#fb7185', '#4ade80'];
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count;
          const spd = 1.2 + Math.random() * 2.4;
          sparkles.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 0.6, r: 2 + Math.random() * 2.2, color: colors[i % colors.length], alpha: 1 });
        }
      }

      function showToast(title, desc) {
        if (toastTitle) toastTitle.textContent = title;
        if (toastDesc) toastDesc.textContent = desc;
        if (stageToast) {
          stageToast.classList.remove('visible');
          void stageToast.offsetWidth;
          stageToast.classList.add('visible');
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => stageToast.classList.remove('visible'), 4000);
        }
      }

      function decorateNextCookie() {
        const rect = stageCard.getBoundingClientRect();
        const w = rect.width || 340;
        const h = rect.height || 360;

        if (step < COOKIES.length) {
          const item = COOKIES[step];
          const cx = w * (0.24 + step * 0.13);
          const cy = h * 0.74;

          cookieIcingColors[step] = selectedIcingColor;
          step++;
          penguinBounce = 1.0;
          if (counterText) counterText.textContent = `${step}/5`;
          if (cookieDots[step - 1]) cookieDots[step - 1].classList.add('lit');

          spawnSparkles(cx, cy, 20);
          showToast(item.title, item.desc);

          if (notesSection) { notesSection.classList.remove('hidden'); notesSection.style.display = 'flex'; }
          if (notesList) {
            const card = document.createElement('div');
            card.style.cssText = 'border-radius:16px;background:rgba(255,255,255,0.06);border:1px solid rgba(253,230,138,0.35);padding:10px 16px;text-align:left;';
            card.innerHTML = `<div class="font-cinzel" style="font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#fed7aa;">${item.title}</div><p class="font-serif-romantic" style="font-style:italic;font-size:16px;color:#fffaf2;margin:2px 0 0;">${item.desc}</p>`;
            notesList.appendChild(card);
          }

          const finished = step === COOKIES.length;
          playChime(finished);

          if (!finished) {
            if (btnDecorate) btnDecorate.textContent = `Decorar galletita ${step + 1}/5 🍪✨`;
          } else {
            isCompleted = true;
            stageCard.classList.add('completed');
            spawnSparkles(w * 0.5, h * 0.45, 36);
            if (btnDecorate) btnDecorate.textContent = '¡Brindis listo y vale desbloqueado! 🥛❤️';
            setTimeout(() => {
              if (finalSection) {
                finalSection.classList.remove('hidden');
                finalSection.style.display = 'flex';
                finalSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }, 550);
          }
        } else {
          penguinBounce = 1.0;
          spawnSparkles(w * 0.5, h * 0.48, 22);
          playChime(false);
          showToast('¡Salud, mi amor!', 'Ya casi es Navidad y te pinguiamo muchísimo. 🥛💛');
        }
      }

      function resetKitchen() {
        step = 0;
        isCompleted = false;
        toastProgress = 0;
        stageCard.classList.remove('completed');
        if (counterText) counterText.textContent = '0/5';
        if (btnDecorate) btnDecorate.textContent = 'Decorar galletita 1/5 🍪✨';
        cookieDots.forEach((d) => d.classList.remove('lit'));
        if (notesList) notesList.innerHTML = '';
        if (notesSection) { notesSection.classList.add('hidden'); notesSection.style.display = 'none'; }
        if (finalSection) { finalSection.classList.add('hidden'); finalSection.style.display = 'none'; }
        if (stageToast) stageToast.classList.remove('visible');
        if (statusFeedback) statusFeedback.classList.add('hidden');
      }

      if (btnDownloadVoucher) {
        btnDownloadVoucher.addEventListener('click', () => {
          const vImg = document.getElementById('day21-voucher-img');
          if (vImg && vImg.complete && vImg.naturalWidth > 0) {
            const link = document.createElement('a');
            link.download = 'Vale_Puerta21_Galletas_Postre_PS.jpg';
            link.href = vImg.src;
            link.click();
            if (statusFeedback) {
              statusFeedback.textContent = '¡Vale de la Puerta 21 descargado! 🖼️✨';
              statusFeedback.classList.remove('hidden');
            }
          }
        });
      }

      if (btnDecorate) btnDecorate.addEventListener('click', decorateNextCookie);
      stageCard.addEventListener('click', decorateNextCookie);
      if (btnReplay) btnReplay.addEventListener('click', resetKitchen);
      if (resetBtn) resetBtn.addEventListener('click', resetKitchen);

      // Full canvas scene from Puerta 21
      function drawGingerCookie(c, x, y, r, idx, decorated, isNext, nowMs) {
        c.save();
        const pulse = isNext ? 1 + Math.sin(nowMs * 0.008) * 0.09 : 1;
        c.translate(x, y);
        c.scale(pulse, pulse);

        c.fillStyle = 'rgba(0, 0, 0, 0.25)';
        c.beginPath();
        c.ellipse(0, r * 0.92, r * 0.75, r * 0.22, 0, 0, Math.PI * 2);
        c.fill();

        const doughGrad = c.createRadialGradient(-r * 0.2, -r * 0.2, 2, 0, 0, r * 1.15);
        doughGrad.addColorStop(0, '#d97736');
        doughGrad.addColorStop(1, '#9a4a1c');
        c.fillStyle = doughGrad;
        c.strokeStyle = decorated ? '#fffaf2' : isNext ? '#fde047' : '#6b3212';
        c.lineWidth = decorated ? 2.4 : isNext ? 2.2 : 1.5;

        c.beginPath();
        if (idx === 0) {
          c.moveTo(0, -r * 1.12);
          c.lineTo(r * 0.42, -r * 0.42);
          c.lineTo(r * 0.2, -r * 0.42);
          c.lineTo(r * 0.65, r * 0.16);
          c.lineTo(r * 0.32, r * 0.16);
          c.lineTo(r * 0.85, r * 0.72);
          c.lineTo(r * 0.22, r * 0.72);
          c.lineTo(r * 0.22, r * 1.02);
          c.lineTo(-r * 0.22, r * 1.02);
          c.lineTo(-r * 0.22, r * 0.72);
          c.lineTo(-r * 0.85, r * 0.72);
          c.lineTo(-r * 0.32, r * 0.16);
          c.lineTo(-r * 0.65, r * 0.16);
          c.lineTo(-r * 0.2, -r * 0.42);
          c.lineTo(-r * 0.42, -r * 0.42);
          c.closePath();
        } else if (idx === 1) {
          const s = r * 0.068;
          for (let i = 0; i <= 30; i++) {
            const t = (i / 30) * Math.PI * 2;
            const hx = 16 * Math.pow(Math.sin(t), 3) * s;
            const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s;
            if (i === 0) c.moveTo(hx, hy);
            else c.lineTo(hx, hy);
          }
          c.closePath();
        } else if (idx === 2) {
          c.arc(0, -r * 0.56, r * 0.38, Math.PI * 0.85, Math.PI * 2.15);
          c.lineTo(r * 0.78, -r * 0.12);
          c.quadraticCurveTo(r * 0.92, r * 0.02, r * 0.7, r * 0.16);
          c.lineTo(r * 0.36, r * 0.16);
          c.lineTo(r * 0.54, r * 0.88);
          c.quadraticCurveTo(r * 0.46, r * 1.06, r * 0.22, r * 0.94);
          c.lineTo(0, r * 0.58);
          c.lineTo(-r * 0.22, r * 0.94);
          c.quadraticCurveTo(-r * 0.46, r * 1.06, -r * 0.54, r * 0.88);
          c.lineTo(-r * 0.36, r * 0.16);
          c.lineTo(-r * 0.7, r * 0.16);
          c.quadraticCurveTo(-r * 0.92, r * 0.02, -r * 0.78, -r * 0.12);
          c.closePath();
        } else if (idx === 3) {
          c.moveTo(0, -r * 0.95);
          c.bezierCurveTo(r * 0.58, -r * 0.92, r * 0.62, -r * 0.08, r * 0.86, r * 0.52);
          c.quadraticCurveTo(r * 0.92, r * 0.72, r * 0.72, r * 0.74);
          c.lineTo(r * 0.22, r * 0.74);
          c.arc(0, r * 0.76, r * 0.22, 0, Math.PI, false);
          c.lineTo(-r * 0.72, r * 0.74);
          c.quadraticCurveTo(-r * 0.92, r * 0.72, -r * 0.86, r * 0.52);
          c.bezierCurveTo(-r * 0.62, -r * 0.08, -r * 0.58, -r * 0.92, 0, -r * 0.95);
          c.closePath();
        } else {
          for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? r * 1.08 : r * 0.54;
            const ang = (Math.PI * i) / 5 - Math.PI / 2;
            if (i === 0) c.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            else c.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          }
          c.closePath();
        }
        c.fill();
        c.stroke();

        if (decorated) {
          const icingCol = cookieIcingColors[idx] || '#fffaf2';
          c.strokeStyle = icingCol;
          c.lineWidth = 2;
          c.lineCap = 'round';
          if (idx === 0) {
            c.beginPath();
            c.moveTo(-r * 0.34, -r * 0.14);
            c.quadraticCurveTo(0, r * 0.04, r * 0.34, -r * 0.14);
            c.moveTo(-r * 0.58, r * 0.42);
            c.quadraticCurveTo(0, r * 0.6, r * 0.58, r * 0.42);
            c.stroke();
            c.fillStyle = '#fef08a';
            c.beginPath();
            c.arc(0, -r * 1.06, 3.2, 0, Math.PI * 2);
            c.fill();
            [
              { x: -r * 0.18, y: r * 0.18, col: '#e11d48' },
              { x: r * 0.22, y: r * 0.24, col: '#fef08a' },
              { x: -r * 0.28, y: r * 0.56, col: '#22c55e' }
            ].forEach((b) => {
              c.fillStyle = b.col;
              c.beginPath();
              c.arc(b.x, b.y, 2.3, 0, Math.PI * 2);
              c.fill();
            });
          } else if (idx === 1) {
            c.fillStyle = icingCol;
            c.font = `700 ${Math.round(r * 0.44)}px "Cormorant Garamond", Georgia, serif`;
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText('P+S', 0, 1);
          } else if (idx === 2) {
            c.fillStyle = icingCol;
            c.beginPath();
            c.arc(-r * 0.13, -r * 0.62, 1.8, 0, Math.PI * 2);
            c.arc(r * 0.13, -r * 0.62, 1.8, 0, Math.PI * 2);
            c.fill();
            c.beginPath();
            c.arc(0, -r * 0.46, r * 0.14, 0.15 * Math.PI, 0.85 * Math.PI);
            c.stroke();
            c.fillStyle = '#e11d48';
            c.beginPath();
            c.arc(0, -r * 0.04, 2.2, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = '#22c55e';
            c.beginPath();
            c.arc(0, r * 0.24, 2.2, 0, Math.PI * 2);
            c.fill();
          } else if (idx === 3) {
            c.beginPath();
            c.moveTo(-r * 0.62, r * 0.42);
            c.quadraticCurveTo(0, r * 0.56, r * 0.62, r * 0.42);
            c.stroke();
            c.fillStyle = '#e11d48';
            c.beginPath();
            c.ellipse(-r * 0.22, -r * 0.84, r * 0.22, r * 0.12, -0.35, 0, Math.PI * 2);
            c.ellipse(r * 0.22, -r * 0.84, r * 0.22, r * 0.12, 0.35, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = '#fef08a';
            c.beginPath();
            c.arc(0, -r * 0.84, 2.4, 0, Math.PI * 2);
            c.fill();
          } else {
            c.setLineDash([3, 3]);
            c.beginPath();
            c.arc(0, 0, r * 0.42, 0, Math.PI * 2);
            c.stroke();
            c.setLineDash([]);
            const sprinkleColors = ['#e11d48', '#22c55e', '#fef08a'];
            for (let s = 0; s < 5; s++) {
              const ang = (s / 5) * Math.PI * 2 - Math.PI / 2;
              c.fillStyle = sprinkleColors[s % 3];
              c.beginPath();
              c.arc(Math.cos(ang) * (r * 0.66), Math.sin(ang) * (r * 0.66), 2.1, 0, Math.PI * 2);
              c.fill();
            }
          }
        } else if (isNext) {
          c.fillStyle = 'rgba(255, 250, 242, 0.9)';
          c.font = `700 ${Math.round(r * 0.31)}px "Plus Jakarta Sans", sans-serif`;
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillText('Tocar', 0, 2);
        }
        c.restore();
      }

      function drawKitchenPenguin(c, x, y, scale, opts = {}) {
        const s = safePos(scale, 0.82, 0.3);
        const isBarca = opts.house === 'barca';
        c.save();
        c.translate(x, y);
        c.scale(s, s);

        c.fillStyle = 'rgba(0, 0, 0, 0.35)';
        c.beginPath();
        c.ellipse(0, 29, 18, 5, 0, 0, Math.PI * 2);
        c.fill();

        const bGrad = c.createRadialGradient(-5, -16, 4, 0, 4, 32);
        bGrad.addColorStop(0, '#334155');
        bGrad.addColorStop(0.65, '#1e293b');
        bGrad.addColorStop(1, '#0f172a');
        c.fillStyle = bGrad;
        c.beginPath();
        c.ellipse(0, 10, 19, 19.5, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#f8fafc';
        c.beginPath();
        c.ellipse(0, 12, 12.8, 13.5, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = bGrad;
        c.beginPath();
        c.arc(0, -18, 16.5, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#ffffff';
        c.beginPath();
        c.ellipse(-5, -18, 7, 8.5, -0.08, 0, Math.PI * 2);
        c.ellipse(5, -18, 7, 8.5, 0.08, 0, Math.PI * 2);
        c.fill();

        if (isBarca) {
          c.fillStyle = '#fffaf2';
          c.beginPath();
          c.arc(-6, -37, 7, 0, Math.PI * 2);
          c.arc(0, -40, 8, 0, Math.PI * 2);
          c.arc(6, -37, 7, 0, Math.PI * 2);
          c.fill();
          c.fillRect(-10, -34, 20, 6);
        } else {
          c.save();
          c.translate(8, -33);
          c.rotate(0.24);
          c.fillStyle = '#15803d';
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(-8.5, -6.5, -10, -1);
          c.quadraticCurveTo(-8.5, 4.5, 0, 0);
          c.moveTo(0, 0);
          c.quadraticCurveTo(8.5, -6.5, 10, -1);
          c.quadraticCurveTo(8.5, 4.5, 0, 0);
          c.fill();
          c.fillStyle = '#4ade80';
          c.beginPath();
          c.arc(0, 0, 2.3, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }

        c.strokeStyle = '#0f172a';
        c.lineWidth = 2;
        c.lineCap = 'round';
        c.beginPath();
        c.arc(-5.4, -19, 2.9, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();
        c.beginPath();
        c.arc(5.4, -19, 2.9, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();

        c.fillStyle = 'rgba(251, 113, 133, 0.65)';
        c.beginPath();
        c.ellipse(-8.8, -15, 3.3, 2, 0, 0, Math.PI * 2);
        c.ellipse(8.8, -15, 3.3, 2, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#fb923c';
        c.beginPath();
        c.ellipse(0, -14.5, 4.5, 2.8, 0, 0, Math.PI * 2);
        c.fill();

        const pColor = isBarca ? '#1d4ed8' : '#15803d';
        const sColor = isBarca ? '#dc2626' : '#f8fafc';
        c.save();
        c.beginPath();
        c.roundRect(-16.5, -5.5, 33, 7.8, 4);
        c.clip();
        for (let bx = -18; bx < 18; bx += 6) {
          c.fillStyle = Math.floor((bx + 18) / 6) % 2 === 0 ? pColor : sColor;
          c.fillRect(bx, -6, 6.2, 9);
        }
        c.restore();

        if (!opts.toasting) {
          if (isBarca) {
            c.save();
            c.translate(15, 8 + Math.sin(penguinBounce * Math.PI) * 5);
            c.rotate(-0.55 - penguinBounce * 0.25);
            c.fillStyle = '#fffaf2';
            c.strokeStyle = '#cbd5e1';
            c.lineWidth = 1;
            c.beginPath();
            c.moveTo(-4, -10);
            c.lineTo(10, 6);
            c.lineTo(4, 10);
            c.closePath();
            c.fill();
            c.stroke();
            c.fillStyle = selectedIcingColor;
            c.beginPath();
            c.arc(9, 9, 2.6, 0, Math.PI * 2);
            c.fill();
            c.restore();
          } else {
            c.save();
            c.translate(-16, 10 - Math.sin(penguinBounce * Math.PI) * 4);
            c.rotate(0.4 + penguinBounce * 0.22);
            c.fillStyle = '#d97736';
            c.beginPath();
            c.roundRect(-10, -3.5, 20, 7, 3);
            c.fill();
            c.fillStyle = '#92400e';
            c.fillRect(-14, -1.8, 4, 3.6);
            c.fillRect(10, -1.8, 4, 3.6);
            c.restore();
          }
        }

        const dir = isBarca ? 1 : -1;
        const lift = opts.toasting ? toastProgress * 10 : 0;
        const tilt = opts.toasting ? toastProgress * 0.28 * dir : 0;
        c.save();
        c.translate(dir * (20 - toastProgress * 4), 10 - lift);
        c.rotate(tilt);

        c.fillStyle = 'rgba(255, 255, 255, 0.28)';
        c.strokeStyle = 'rgba(255, 250, 242, 0.85)';
        c.lineWidth = 1.4;
        c.beginPath();
        c.roundRect(-6.5, -9, 13, 17, 2.5);
        c.fill();
        c.stroke();

        c.fillStyle = '#fffbeb';
        c.beginPath();
        c.roundRect(-5.2, -4, 10.4, 10.8, 1.8);
        c.fill();
        c.restore();

        c.restore();
      }

      const cinnamonVapor = Array.from({ length: 14 }, () => ({
        x: 0.2 + Math.random() * 0.6,
        y: Math.random() * 0.45,
        vy: 0.001 + Math.random() * 0.0015,
        r: 6 + Math.random() * 8,
        alpha: 0.08 + Math.random() * 0.14
      }));

      const windowSnow = Array.from({ length: 18 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.9 + Math.random() * 1.4,
        vy: 0.004 + Math.random() * 0.006,
        drift: Math.random() * Math.PI * 2
      }));

      stageCard._day21Render = function (nowMs) {
        if (isCompleted) toastProgress += (1 - toastProgress) * 0.07;
        else toastProgress += (0 - toastProgress) * 0.08;
        penguinBounce *= 0.88;

        const rect = stageCard.getBoundingClientRect();
        const w = safePos(rect.width, 340, 40);
        const h = safePos(rect.height, 360, 40);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        ctx.clearRect(0, 0, w, h);

        const bg = ctx.createRadialGradient(w * 0.5, h * 0.3, 10, w * 0.5, h * 0.5, h * 0.9);
        bg.addColorStop(0, '#6b371b');
        bg.addColorStop(0.55, '#3a1b0e');
        bg.addColorStop(1, '#1a0b06');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        const winX = w * 0.36;
        const winY = h * 0.14;
        const winW = w * 0.28;
        const winH = h * 0.26;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(winX, winY, winW, winH, 10);
        ctx.fillStyle = '#0b142c';
        ctx.fill();
        ctx.clip();
        windowSnow.forEach((sf) => {
          sf.y += sf.vy;
          sf.drift += 0.03;
          if (sf.y > 1) { sf.y = 0; sf.x = Math.random(); }
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.beginPath();
          ctx.arc(winX + sf.x * winW + Math.sin(sf.drift) * 2.5, winY + sf.y * winH, sf.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
        ctx.strokeStyle = '#8c5332';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(winX, winY, winW, winH, 10);
        ctx.stroke();
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(winX + winW * 0.5, winY);
        ctx.lineTo(winX + winW * 0.5, winY + winH);
        ctx.moveTo(winX, winY + winH * 0.5);
        ctx.lineTo(winX + winW, winY + winH * 0.5);
        ctx.stroke();

        ctx.fillStyle = '#5c341d';
        ctx.fillRect(w * 0.05, h * 0.30, w * 0.24, 6);
        ctx.fillRect(w * 0.71, h * 0.30, w * 0.24, 6);
        [
          { x: w * 0.10, col: '#fffaf2', w: 14, h: 18 },
          { x: w * 0.19, col: '#d97736', w: 12, h: 15 },
          { x: w * 0.76, col: '#fde68a', w: 13, h: 16 },
          { x: w * 0.85, col: '#fb7185', w: 14, h: 18 }
        ].forEach((jar) => {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
          ctx.beginPath();
          ctx.roundRect(jar.x, h * 0.30 - jar.h, jar.w, jar.h, 3);
          ctx.fill();
          ctx.fillStyle = jar.col;
          ctx.beginPath();
          ctx.roundRect(jar.x + 2, h * 0.30 - jar.h + 5, jar.w - 4, jar.h - 7, 2);
          ctx.fill();
          ctx.fillStyle = '#8c5332';
          ctx.fillRect(jar.x + 1, h * 0.30 - jar.h - 3, jar.w - 2, 4);
        });

        ctx.strokeStyle = '#166534';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.08);
        ctx.quadraticCurveTo(w * 0.5, h * 0.19, w, h * 0.08);
        ctx.stroke();

        const bulbColors = ['#fef08a', '#fb7185', '#4ade80'];
        for (let i = 1; i <= 9; i++) {
          const t = i / 10;
          const bx = w * t;
          const by = (1 - t) * (1 - t) * (h * 0.08) + 2 * (1 - t) * t * (h * 0.19) + t * t * (h * 0.08);
          const col = bulbColors[i % 3];
          const pulse = 0.65 + 0.35 * Math.sin(nowMs * 0.005 + i);
          ctx.fillStyle = col;
          ctx.globalAlpha = pulse;
          ctx.beginPath();
          ctx.arc(bx, by + 3, 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }

        const tableGrad = ctx.createLinearGradient(0, h * 0.58, 0, h);
        tableGrad.addColorStop(0, '#6e3f23');
        tableGrad.addColorStop(0.35, '#4d2a16');
        tableGrad.addColorStop(1, '#261209');
        ctx.fillStyle = tableGrad;
        ctx.fillRect(0, h * 0.58, w, h * 0.42);

        const penScale = safePos(w / 400, 0.85, 0.5);
        const bobBarca = Math.sin(nowMs * 0.0045) * 2.5 - penguinBounce * 10;
        const bobSlyth = Math.sin(nowMs * 0.0045 + 1.4) * 2.5 - penguinBounce * 10;
        drawKitchenPenguin(ctx, w * 0.30, h * 0.50 + bobBarca, penScale, { house: 'barca', toasting: isCompleted });
        drawKitchenPenguin(ctx, w * 0.70, h * 0.50 + bobSlyth, penScale, { house: 'slytherin', toasting: isCompleted });

        if (!isCompleted && penguinBounce > 0.05) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, penguinBounce * 1.4);
          ctx.font = `${Math.round(w * 0.065)}px serif`;
          ctx.textAlign = 'center';
          ctx.fillText('💛', w * 0.5, h * 0.43 - (1 - penguinBounce) * 14);
          ctx.restore();
        }

        if (isCompleted) {
          const pulse = 1 + Math.sin(nowMs * 0.008) * 0.15;
          ctx.save();
          ctx.translate(w * 0.5, h * 0.45);
          ctx.scale(pulse, pulse);
          ctx.font = `${Math.round(w * 0.075)}px serif`;
          ctx.textAlign = 'center';
          ctx.fillText('✨❤️✨', 0, 0);
          ctx.restore();
        }

        ctx.fillStyle = '#475569';
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(w * 0.10, h * 0.62, w * 0.80, h * 0.25, 18);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.roundRect(w * 0.125, h * 0.642, w * 0.75, h * 0.205, 12);
        ctx.fill();

        const cookieR = safePos(w * 0.068, 22, 14);
        COOKIES.forEach((_, idx) => {
          const cx = w * (0.22 + idx * 0.14);
          const cy = h * 0.745;
          const isDecorated = step > idx;
          const isNext = !isCompleted && step === idx;
          drawGingerCookie(ctx, cx, cy, cookieR, idx, isDecorated, isNext, nowMs);
        });

        cinnamonVapor.forEach((v, idx) => {
          v.y -= v.vy;
          if (v.y < -0.05) {
            v.y = 0.62;
            v.x = 0.2 + Math.random() * 0.6;
          }
          if (idx % 3 === 0) {
            ctx.save();
            ctx.globalAlpha = Math.min(0.65, v.alpha * 2.6);
            ctx.font = `${Math.round(v.r * 1.35)}px serif`;
            ctx.textAlign = 'center';
            ctx.fillText('♡', v.x * w, v.y * h);
            ctx.restore();
          } else {
            ctx.fillStyle = `rgba(255, 247, 237, ${v.alpha})`;
            ctx.beginPath();
            ctx.arc(v.x * w, v.y * h, v.r, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        sparkles = sparkles.filter((sp) => sp.alpha > 0.04);
        for (const sp of sparkles) {
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.alpha *= 0.93;
          ctx.save();
          ctx.globalAlpha = sp.alpha;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.save();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fde68a';
        ctx.font = `italic 700 ${Math.round(w * 0.046)}px "Cormorant Garamond", Georgia, serif`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(0,0,0,0.65)';
        ctx.fillText(
          isCompleted ? '¡Salud con leche tibia! • P + S' : 'Toca para decorar cada galletita ✨',
          w * 0.5,
          h * 0.94
        );
        ctx.restore();
      };
    }

    stopDay21Loops();
    if (bgCanvas && bgCtx) {
      bgCanvas.width = window.innerWidth;
      bgCanvas.height = window.innerHeight;
    }
    function loop(nowMs) {
      if (stageCard._day21Render) stageCard._day21Render(nowMs);
      day21SceneRaf = requestAnimationFrame(loop);
    }
    day21SceneRaf = requestAnimationFrame(loop);
  }

  let day22Initialized = false;
  let day22SceneRaf = null;

  function stopDay22Loops() {
    if (day22SceneRaf) {
      cancelAnimationFrame(day22SceneRaf);
      day22SceneRaf = null;
    }
  }

  function openDay22RxView() {
    const stageCard = document.getElementById('day22-stage-card');
    const canvas = document.getElementById('day22-tea-canvas');
    if (!stageCard || !canvas) return;
    const ctx = canvas.getContext('2d');
    const bgCanvas = document.getElementById('day22-bg-sparkles');
    const bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null;

    if (!day22Initialized) {
      day22Initialized = true;
      const INGREDIENTS = [
        { icon: '🍯', title: 'Ingrediente 1 • Una cucharadita de miel', desc: 'Para consentirte y endulzar cada sorbito con mucho cariño.' },
        { icon: '☀️', title: 'Ingrediente 2 • Un rayito de calor', desc: 'Para quitarte el frío y abrazarte por dentro.' },
        { icon: '🕊️', title: 'Ingrediente 3 • Mucha paciencia', desc: 'Para que descanses tranquila y sin ninguna culpa.' },
        { icon: '🛏️', title: 'Ingrediente 4 • Una frazada suavecita', desc: 'Para envolverte en paz mientras te recuperas.' },
        { icon: '💋', title: 'Ingrediente 5 • Muchos pinguibesitos y un abrazo', desc: 'El ingrediente secreto de tu Dr. Pinguibaby para sanarte rápido.' }
      ];

      const stageToast = document.getElementById('day22-stage-toast');
      const toastTitle = document.getElementById('day22-toast-title');
      const toastDesc = document.getElementById('day22-toast-desc');
      const teaDots = document.querySelectorAll('#day22-tea-track .tea-dot');
      const counterText = document.getElementById('day22-counter-text');
      const btnAddIngredient = document.getElementById('day22-btn-add-ingredient');
      const btnSound = document.getElementById('day22-btn-sound');
      const ingredientsSection = document.getElementById('day22-ingredients-section');
      const ingredientsList = document.getElementById('day22-ingredients-list');
      const finalSection = document.getElementById('day22-final-section');
      const btnWhatsapp = document.getElementById('day22-btn-whatsapp');
      const btnDownloadRx = document.getElementById('day22-btn-download-rx');
      const btnReplay = document.getElementById('day22-btn-replay');
      const statusFeedback = document.getElementById('day22-status-feedback');
      const backBtn = document.getElementById('day22-fs-back-btn');
      const resetBtn = document.getElementById('day22-fs-reset-btn');

      if (backBtn) backBtn.addEventListener('click', closeModal);

      let step = 0;
      let isCompleted = false;
      let soundEnabled = true;
      let toastTimer = null;
      let sparkles = [];
      let kisses = [];
      let careProgress = 0;
      let penguinBounce = 0;

      const waMsg = '🍵💛 ¡Ya recibí mi té mágico, mis pinguibesitos y las órdenes médicas del Dr. Pinguibaby! Prometo tomar agüita, descansar mucho y dejarme querer. ¡Te pinguiamo! 🐧✨';
      if (btnWhatsapp) {
        const encoded = encodeDay18WhatsappTextWithEmojis(waMsg);
        const phoneClean = String(WHATSAPP_PHONE || '').replace(/\D/g, '');
        const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        const base = isMobile ? 'https://api.whatsapp.com/send/' : 'https://web.whatsapp.com/send';
        btnWhatsapp.href = phoneClean
          ? `${base}?phone=${phoneClean}&text=${encoded}`
          : `${base}?text=${encoded}`;
      }

      function playChime(isFinal = false) {
        if (!soundEnabled) return;
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          const aCtx = new AudioCtx();
          const notes = isFinal ? [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51] : [659.25, 880, 1174.66];
          notes.forEach((f, idx) => {
            const osc = aCtx.createOscillator();
            const gain = aCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, aCtx.currentTime + idx * 0.09);
            gain.gain.setValueAtTime(0.001, aCtx.currentTime + idx * 0.09);
            gain.gain.exponentialRampToValueAtTime(0.075, aCtx.currentTime + idx * 0.09 + 0.025);
            gain.gain.exponentialRampToValueAtTime(0.0001, aCtx.currentTime + idx * 0.09 + 0.78);
            osc.connect(gain);
            gain.connect(aCtx.destination);
            osc.start(aCtx.currentTime + idx * 0.09);
            osc.stop(aCtx.currentTime + idx * 0.09 + 0.82);
          });
        } catch { }
      }

      if (btnSound) {
        btnSound.addEventListener('click', (e) => {
          e.stopPropagation();
          soundEnabled = !soundEnabled;
          btnSound.textContent = soundEnabled ? '🔔' : '🔕';
        });
      }

      function safePos(v, fallback = 1, minVal = 0.4) {
        if (typeof v !== 'number' || !Number.isFinite(v)) return Math.max(minVal, fallback);
        return v < minVal ? Math.max(minVal, fallback) : v;
      }

      const windowSnow = Array.from({ length: 18 }, () => ({
        x: Math.random(), y: Math.random(), r: 0.9 + Math.random() * 1.4,
        vy: 0.004 + Math.random() * 0.006, drift: Math.random() * Math.PI * 2
      }));

      const teaSteam = Array.from({ length: 12 }, () => ({
        x: (Math.random() - 0.5) * 26, y: Math.random() * 36,
        vy: 0.3 + Math.random() * 0.35, r: 4 + Math.random() * 5, alpha: 0.14 + Math.random() * 0.24
      }));

      function drawDoctorPenguin(c, x, y, scale, reachAmount) {
        const s = safePos(scale, 0.85, 0.3);
        c.save();
        c.translate(x, y);
        c.scale(s, s);

        c.fillStyle = 'rgba(0, 0, 0, 0.35)';
        c.beginPath();
        c.ellipse(0, 29, 18, 5, 0, 0, Math.PI * 2);
        c.fill();

        const bGrad = c.createRadialGradient(-5, -16, 4, 0, 4, 32);
        bGrad.addColorStop(0, '#334155');
        bGrad.addColorStop(0.65, '#1e293b');
        bGrad.addColorStop(1, '#0f172a');
        c.fillStyle = bGrad;
        c.beginPath();
        c.ellipse(0, 10, 19, 19.5, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#f8fafc';
        c.beginPath();
        c.ellipse(0, 12, 12.8, 13.5, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = bGrad;
        c.beginPath();
        c.arc(0, -18, 16.5, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#ffffff';
        c.beginPath();
        c.ellipse(-5, -18, 7, 8.5, -0.08, 0, Math.PI * 2);
        c.ellipse(5, -18, 7, 8.5, 0.08, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#fffaf2';
        c.beginPath();
        c.arc(-6, -37, 7, 0, Math.PI * 2);
        c.arc(0, -40, 8, 0, Math.PI * 2);
        c.arc(6, -37, 7, 0, Math.PI * 2);
        c.fill();
        c.fillRect(-10, -34, 20, 6);
        c.fillStyle = '#e11d48';
        c.fillRect(-1.4, -39.5, 2.8, 6.2);
        c.fillRect(-3.1, -37.8, 6.2, 2.8);

        c.strokeStyle = '#0f172a';
        c.lineWidth = 2;
        c.lineCap = 'round';
        c.beginPath();
        c.arc(-5.4, -19, 2.9, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();
        c.beginPath();
        c.arc(5.4, -19, 2.9, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();

        c.fillStyle = 'rgba(251, 113, 133, 0.65)';
        c.beginPath();
        c.ellipse(-8.8, -15, 3.3, 2, 0, 0, Math.PI * 2);
        c.ellipse(8.8, -15, 3.3, 2, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#fb923c';
        c.beginPath();
        c.ellipse(0, -14.5, 4.5, 2.8, 0, 0, Math.PI * 2);
        c.fill();

        c.save();
        c.beginPath();
        c.roundRect(-16.5, -5.5, 33, 7.8, 4);
        c.clip();
        for (let bx = -18; bx < 18; bx += 6) {
          c.fillStyle = Math.floor((bx + 18) / 6) % 2 === 0 ? '#1d4ed8' : '#dc2626';
          c.fillRect(bx, -6, 6.2, 9);
        }
        c.restore();

        c.save();
        c.translate(14 + reachAmount * 14, 5 - reachAmount * 6);
        c.rotate(-0.35 - reachAmount * 0.15);
        c.strokeStyle = '#b45309';
        c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(24, 0);
        c.stroke();
        c.fillStyle = '#fde047';
        c.shadowBlur = 10;
        c.shadowColor = '#f59e0b';
        c.beginPath();
        c.ellipse(27, 0, 6.2, 3.8, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();

        c.restore();
      }

      function drawSickSlytherinPenguin(c, x, y, scale, healed) {
        const s = safePos(scale, 0.85, 0.3);
        c.save();
        c.translate(x, y);
        c.scale(s, s);

        c.fillStyle = 'rgba(0, 0, 0, 0.35)';
        c.beginPath();
        c.ellipse(0, 29, 16.5, 4.8, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#fda4af';
        c.beginPath();
        c.ellipse(0, 11.5, 17.5, 20, 0, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = '#fff1f2';
        c.lineWidth = 1.8;
        c.setLineDash([4, 3]);
        c.beginPath();
        c.ellipse(0, 11.5, 14, 16, 0, 0, Math.PI * 2);
        c.stroke();
        c.setLineDash([]);

        c.save();
        c.beginPath();
        c.roundRect(-13.5, -5.5, 27, 7.5, 3.8);
        c.clip();
        for (let bx = -16; bx < 16; bx += 5.5) {
          c.fillStyle = Math.floor((bx + 16) / 5.5) % 2 === 0 ? '#15803d' : '#f8fafc';
          c.fillRect(bx, -6, 5.8, 8.5);
        }
        c.restore();

        c.fillStyle = '#1e293b';
        c.beginPath();
        c.arc(0, -18, 14.2, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#ffffff';
        c.beginPath();
        c.ellipse(-4.3, -18, 6, 7.4, -0.08, 0, Math.PI * 2);
        c.ellipse(4.3, -18, 6, 7.4, 0.08, 0, Math.PI * 2);
        c.fill();

        c.save();
        c.translate(7, -30.5);
        c.rotate(0.24);
        c.fillStyle = '#15803d';
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(-7.2, -5.5, -8.5, -1);
        c.quadraticCurveTo(-7.2, 4, 0, 0);
        c.moveTo(0, 0);
        c.quadraticCurveTo(7.2, -5.5, 8.5, -1);
        c.quadraticCurveTo(7.2, 4, 0, 0);
        c.fill();
        c.fillStyle = '#4ade80';
        c.beginPath();
        c.arc(0, 0, 2, 0, Math.PI * 2);
        c.fill();
        c.restore();

        if (!healed) {
          c.fillStyle = '#fffaf2';
          c.strokeStyle = '#e2e8f0';
          c.lineWidth = 1.2;
          c.beginPath();
          c.roundRect(-8.5, -31, 17, 6.2, 3);
          c.fill();
          c.stroke();
        }

        c.strokeStyle = '#0f172a';
        c.lineWidth = 1.9;
        c.lineCap = 'round';
        c.beginPath();
        c.arc(-4.6, -18.8, 2.4, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();
        c.beginPath();
        c.arc(4.6, -18.8, 2.4, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();

        c.fillStyle = 'rgba(251, 113, 133, 0.72)';
        c.beginPath();
        c.ellipse(-7.8, -15, 3, 1.9, 0, 0, Math.PI * 2);
        c.ellipse(7.8, -15, 3, 1.9, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#fb923c';
        c.beginPath();
        c.ellipse(0, -14.5, 3.9, 2.5, 0, 0, Math.PI * 2);
        c.fill();

        c.restore();
      }

      function drawKawaiiTeaCup(c, cx, cy, scale, nowMs) {
        const s = safePos(scale, 1, 0.5);
        c.save();
        c.translate(cx, cy);
        c.scale(s, s);

        if (isCompleted || step > 0) {
          const glow = c.createRadialGradient(0, -4, 6, 0, -4, 52 + step * 6);
          glow.addColorStop(0, `rgba(254, 240, 138, ${0.18 + (step / 5) * 0.45})`);
          glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
          c.fillStyle = glow;
          c.beginPath();
          c.arc(0, -4, 52 + step * 6, 0, Math.PI * 2);
          c.fill();
        }

        c.fillStyle = '#fef3c7';
        c.strokeStyle = '#d97706';
        c.lineWidth = 1.6;
        c.beginPath();
        c.ellipse(0, 18, 34, 7.5, 0, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        c.strokeStyle = '#fffaf2';
        c.lineWidth = 4.5;
        c.beginPath();
        c.arc(23, 0, 9, -Math.PI * 0.5, Math.PI * 0.5);
        c.stroke();

        c.fillStyle = '#fffaf2';
        c.strokeStyle = '#fde68a';
        c.lineWidth = 1.8;
        c.beginPath();
        c.roundRect(-24, -14, 48, 32, [6, 6, 18, 18]);
        c.fill();
        c.stroke();

        c.fillStyle = isCompleted ? '#facc15' : '#d97706';
        c.beginPath();
        c.ellipse(0, -13, 21, 5.5, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#fef08a';
        c.strokeStyle = '#eab308';
        c.lineWidth = 1.5;
        c.beginPath();
        c.arc(16, -15, 7, Math.PI * 0.9, Math.PI * 2.1);
        c.fill();
        c.stroke();

        c.fillStyle = '#451a03';
        c.beginPath();
        c.arc(-7, 2, 2.2, 0, Math.PI * 2);
        c.arc(7, 2, 2.2, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = 'rgba(251, 113, 133, 0.7)';
        c.beginPath();
        c.ellipse(-11.5, 5, 3, 1.8, 0, 0, Math.PI * 2);
        c.ellipse(11.5, 5, 3, 1.8, 0, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = '#451a03';
        c.lineWidth = 1.6;
        c.beginPath();
        c.arc(0, 4, 4, 0.15 * Math.PI, 0.85 * Math.PI);
        c.stroke();

        teaSteam.forEach((st, idx) => {
          st.y -= st.vy;
          if (st.y < -38) { st.y = 0; st.x = (Math.random() - 0.5) * 26; }
          if (idx % 3 === 0) {
            c.save();
            c.globalAlpha = Math.min(0.8, st.alpha * 2.4);
            c.font = `${Math.round(st.r * 1.4)}px serif`;
            c.textAlign = 'center';
            c.fillText(isCompleted ? '💋' : '♡', st.x + Math.sin(nowMs * 0.004 + idx) * 3, -18 + st.y);
            c.restore();
          } else {
            c.fillStyle = `rgba(255, 250, 240, ${st.alpha})`;
            c.beginPath();
            c.arc(st.x, -18 + st.y, st.r, 0, Math.PI * 2);
            c.fill();
          }
        });

        c.restore();
      }

      function spawnSparkles(x, y, count = 20) {
        const colors = ['#fffaf2', '#fef08a', '#fb7185', '#f59e0b'];
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count;
          const spd = 1.2 + Math.random() * 2.4;
          sparkles.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 0.6, r: 2 + Math.random() * 2.2, color: colors[i % colors.length], alpha: 1 });
        }
      }

      function spawnKisses(count = 10) {
        const rect = stageCard.getBoundingClientRect();
        const w = rect.width || 340;
        const h = rect.height || 360;
        const glyphs = ['💋', '💛', '❤️', '✨'];
        for (let i = 0; i < count; i++) {
          kisses.push({ x: w * 0.5 + (Math.random() - 0.5) * 140, y: h * 0.5 + (Math.random() - 0.5) * 40, vy: -(1 + Math.random() * 1.4), size: 16 + Math.random() * 8, glyph: glyphs[i % glyphs.length], alpha: 1 });
        }
      }

      function showToast(title, desc) {
        if (toastTitle) toastTitle.textContent = title;
        if (toastDesc) toastDesc.textContent = desc;
        if (stageToast) {
          stageToast.classList.remove('visible');
          void stageToast.offsetWidth;
          stageToast.classList.add('visible');
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => stageToast.classList.remove('visible'), 4000);
        }
      }

      function addNextIngredient() {
        const rect = stageCard.getBoundingClientRect();
        const w = rect.width || 340;
        const h = rect.height || 360;

        if (step < INGREDIENTS.length) {
          const item = INGREDIENTS[step];
          step++;
          penguinBounce = 1.0;
          if (counterText) counterText.textContent = `${step}/5`;
          if (teaDots[step - 1]) teaDots[step - 1].classList.add('lit');

          spawnSparkles(w * 0.5, h * 0.68, 22);
          if (step === 5) spawnKisses(16);
          showToast(item.title, item.desc);

          if (ingredientsSection) { ingredientsSection.classList.remove('hidden'); ingredientsSection.style.display = 'flex'; }
          if (ingredientsList) {
            const card = document.createElement('div');
            card.style.cssText = 'border-radius:16px;background:rgba(255,255,255,0.06);border:1px solid rgba(253,230,138,0.35);padding:10px 16px;text-align:left;';
            card.innerHTML = `<div class="font-cinzel" style="font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#fed7aa;">${item.icon} ${item.title}</div><p class="font-serif-romantic" style="font-style:italic;font-size:16px;color:#fffaf2;margin:2px 0 0;">${item.desc}</p>`;
            ingredientsList.appendChild(card);
          }

          const finished = step === INGREDIENTS.length;
          playChime(finished);

          if (!finished) {
            if (btnAddIngredient) btnAddIngredient.textContent = `Añadir ingrediente ${step + 1}/5 🍵✨`;
          } else {
            isCompleted = true;
            stageCard.classList.add('completed');
            if (btnAddIngredient) btnAddIngredient.textContent = '¡Receta lista y pinguibesitos enviados! 💋💛';
            setTimeout(() => {
              if (finalSection) {
                finalSection.classList.remove('hidden');
                finalSection.style.display = 'flex';
                finalSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }, 550);
          }
        } else {
          penguinBounce = 1.0;
          spawnKisses(10);
          playChime(false);
          showToast('¡Muchos pinguibesitos!', 'Toma agüita, descansa y déjate querer. 💛');
        }
      }

      function resetTea() {
        step = 0;
        isCompleted = false;
        careProgress = 0;
        kisses = [];
        stageCard.classList.remove('completed');
        if (counterText) counterText.textContent = '0/5';
        if (btnAddIngredient) btnAddIngredient.textContent = 'Añadir ingrediente 1/5 🍯✨';
        teaDots.forEach((d) => d.classList.remove('lit'));
        if (ingredientsList) ingredientsList.innerHTML = '';
        if (ingredientsSection) { ingredientsSection.classList.add('hidden'); ingredientsSection.style.display = 'none'; }
        if (finalSection) { finalSection.classList.add('hidden'); finalSection.style.display = 'none'; }
        if (stageToast) stageToast.classList.remove('visible');
        if (statusFeedback) statusFeedback.classList.add('hidden');
      }

      if (btnDownloadRx) {
        btnDownloadRx.addEventListener('click', async () => {
          try {
            playChime(false);
            const rxImg = await loadSafeCanvasImage('img/puerta22-receta.jpg', 'img/puerta22-receta.jpg');
            const post = document.createElement('canvas');
            if (rxImg && rxImg.naturalWidth > 0) {
              post.width = rxImg.naturalWidth;
              post.height = rxImg.naturalHeight;
              const pCtx = post.getContext('2d');
              if (pCtx) pCtx.drawImage(rxImg, 0, 0);
            } else {
              post.width = 900;
              post.height = 1140;
              const pCtx = post.getContext('2d');
              if (pCtx) pCtx.drawImage(canvas, 0, 0, 900, 1140);
            }
            const exported = await exportDay18PostalCanvasToPng(post);
            const link = document.createElement('a');
            link.download = 'Receta_Dr_Pinguibaby_PS.png';
            link.href = exported.url;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            if (exported.isObjectUrl) {
              setTimeout(() => URL.revokeObjectURL(exported.url), 12000);
            }
            if (statusFeedback) {
              statusFeedback.textContent = '¡Receta descargada! 🖼️✨';
              statusFeedback.classList.remove('hidden');
            }
          } catch {
            if (statusFeedback) {
              statusFeedback.textContent = 'No se pudo descargar el PNG en este entorno.';
              statusFeedback.classList.remove('hidden');
            }
          }
        });
      }

      if (btnAddIngredient) btnAddIngredient.addEventListener('click', addNextIngredient);
      stageCard.addEventListener('click', addNextIngredient);
      if (btnReplay) btnReplay.addEventListener('click', resetTea);
      if (resetBtn) resetBtn.addEventListener('click', resetTea);

      stageCard._day22Render = function (nowMs) {
        const targetCare = step / INGREDIENTS.length;
        careProgress += (targetCare - careProgress) * 0.07;
        penguinBounce *= 0.88;

        const rect = stageCard.getBoundingClientRect();
        const w = safePos(rect.width, 340, 40);
        const h = safePos(rect.height, 360, 40);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        ctx.clearRect(0, 0, w, h);

        const bg = ctx.createRadialGradient(w * 0.5, h * 0.3, 10, w * 0.5, h * 0.5, h * 0.9);
        bg.addColorStop(0, '#6b371b');
        bg.addColorStop(0.55, '#3a1b0e');
        bg.addColorStop(1, '#1a0b06');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        const winX = w * 0.36;
        const winY = h * 0.12;
        const winW = w * 0.28;
        const winH = h * 0.24;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(winX, winY, winW, winH, 10);
        ctx.fillStyle = '#0b142c';
        ctx.fill();
        ctx.clip();
        windowSnow.forEach((sf) => {
          sf.y += sf.vy;
          sf.drift += 0.03;
          if (sf.y > 1) { sf.y = 0; sf.x = Math.random(); }
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.beginPath();
          ctx.arc(winX + sf.x * winW + Math.sin(sf.drift) * 2.5, winY + sf.y * winH, sf.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
        ctx.strokeStyle = '#8c5332';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(winX, winY, winW, winH, 10);
        ctx.stroke();

        const tableGrad = ctx.createLinearGradient(0, h * 0.62, 0, h);
        tableGrad.addColorStop(0, '#6e3f23');
        tableGrad.addColorStop(0.35, '#4d2a16');
        tableGrad.addColorStop(1, '#261209');
        ctx.fillStyle = tableGrad;
        ctx.fillRect(0, h * 0.62, w, h * 0.38);

        const penScale = safePos(w / 400, 0.86, 0.52);
        const bob = Math.sin(nowMs * 0.0045) * 2.5 - penguinBounce * 8;
        const barcaX = w * (0.28 + careProgress * 0.08);
        const slythX = w * 0.72;
        drawDoctorPenguin(ctx, barcaX, h * 0.54 + bob, penScale, careProgress);
        drawSickSlytherinPenguin(ctx, slythX, h * 0.54 + Math.sin(nowMs * 0.0045 + 1.2) * 2, penScale, isCompleted);

        if (isCompleted || penguinBounce > 0.05) {
          ctx.save();
          ctx.globalAlpha = isCompleted ? 0.95 : Math.min(1, penguinBounce * 1.4);
          ctx.font = `${Math.round(w * 0.068)}px serif`;
          ctx.textAlign = 'center';
          ctx.fillText(isCompleted ? '💋💛💋' : '💛', w * 0.5, h * 0.43 + Math.sin(nowMs * 0.005) * 4);
          ctx.restore();
        }

        drawKawaiiTeaCup(ctx, w * 0.5, h * 0.76, safePos(w / 380, 0.95, 0.6), nowMs);

        sparkles = sparkles.filter((sp) => sp.alpha > 0.04);
        for (const sp of sparkles) {
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.alpha *= 0.93;
          ctx.save();
          ctx.globalAlpha = sp.alpha;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        kisses = kisses.filter((k) => k.alpha > 0.03);
        for (const k of kisses) {
          k.y += k.vy;
          k.alpha *= 0.975;
          ctx.save();
          ctx.globalAlpha = k.alpha;
          ctx.font = `${k.size}px serif`;
          ctx.textAlign = 'center';
          ctx.fillText(k.glyph, k.x, k.y);
          ctx.restore();
        }

        ctx.save();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fde68a';
        ctx.font = `italic 700 ${Math.round(w * 0.045)}px "Cormorant Garamond", Georgia, serif`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(0,0,0,0.65)';
        ctx.fillText(
          isCompleted ? '¡Tómate tu té y recibe tus pinguibesitos! 💋' : 'Toca para añadir el siguiente ingrediente ✨',
          w * 0.5,
          h * 0.94
        );
        ctx.restore();
      };
    }

    stopDay22Loops();
    if (bgCanvas && bgCtx) {
      bgCanvas.width = window.innerWidth;
      bgCanvas.height = window.innerHeight;
    }
    function loop(nowMs) {
      if (stageCard._day22Render) stageCard._day22Render(nowMs);
      day22SceneRaf = requestAnimationFrame(loop);
    }
    day22SceneRaf = requestAnimationFrame(loop);
  }

  let day23Initialized = false;
  let day23DustRaf = null;

  function stopDay23Loops() {
    if (day23DustRaf) {
      cancelAnimationFrame(day23DustRaf);
      day23DustRaf = null;
    }
  }

  function openDay23CameraView() {
    const viewfinderShell = document.getElementById('day23-viewfinder-shell');
    const canvas = document.getElementById('day23-photo-canvas');
    if (!viewfinderShell || !canvas) return;
    const ctx = canvas.getContext('2d');
    const ambientDust = document.getElementById('day23-ambient-dust');
    const dCtx = ambientDust ? ambientDust.getContext('2d') : null;

    if (!day23Initialized) {
      day23Initialized = true;
      const PHOTOS = [
        {
          id: 1,
          era: 'FOTO 01 • EL INICIO',
          title: 'Nuestro Primer Cine',
          dateStamp: "'26 CINE",
          caption: 'El día que todo empezó quien diría que nuestra historia de amor empezaría en un cine cuando nervioso tome tu mano y supe que nunca te quiero soltar mi amor.',
          speech: '“¿Te acuerdas de lo nervioso que estaba en el cine?”',
          badge: '🎬❤️',
          bgTop: '#3b1720',
          bgBot: '#12070a',
          imgSrc: 'img/puerta23-foto1.jpg'
        },
        {
          id: 2,
          era: 'FOTO 02 • PROMESA',
          title: 'Nuestro Candado Eterno',
          dateStamp: "'26 P+S",
          caption: 'El día que colgamos nuestro candado haciendo una promesa eterna',
          speech: '“¡Ese candado guarda nuestro para siempre!”',
          badge: '🔒💛',
          bgTop: '#3e2712',
          bgBot: '#150c05',
          imgSrc: 'img/puerta23-foto2.jpg'
        },
        {
          id: 3,
          era: 'FOTO 03 • ANTIGUA',
          title: 'Primer Viaje a Antigua',
          dateStamp: "'26 ANTIGUA",
          caption: 'Nuestro Primer Viaje a Antigua, contigo ese viaje fue el mejor que he hecho en toda mi vida',
          speech: '“¡Caminar por Antigua contigo fue mágico!”',
          badge: '🏛️✨',
          bgTop: '#13352b',
          bgBot: '#081712',
          imgSrc: 'img/puerta23-foto3.jpg'
        },
        {
          id: 4,
          era: 'FOTO 04 • CARRETERA',
          title: 'Viaje Solos por Carretera',
          dateStamp: "'26 RUTA",
          caption: 'Nuestro Primer Viaje solos por carretera fue muy lindo viajar juntos por carretera mi amor y quiero hacerlos toda la vida junto a ti',
          speech: '“¡Quiero viajar toda la vida contigo!”',
          badge: '🚗💕',
          bgTop: '#182848',
          bgBot: '#0a1020',
          imgSrc: 'img/puerta23-foto4.jpg'
        },
        {
          id: 5,
          era: 'FOTO 05 • NEBAJ',
          title: 'Primer Viaje a Nebaj',
          dateStamp: "'26 12 19",
          caption: 'Primer Viaje a Nebaj recuerdo haber estado nervioso al conocer a tu papá mi amor pero contigo a mi lado todo es posible y me encanto estar contigo todo el fin de semana te amo.',
          speech: '“¡Contigo a mi lado todo es posible, te amo!”',
          badge: '⛰️🎄',
          bgTop: '#2c1d3d',
          bgBot: '#12091c',
          imgSrc: 'img/puerta23-foto5.jpg'
        }
      ];

      const loadedPhotoImages = {};
      PHOTOS.forEach((p) => {
        loadSafeCanvasImage(p.imgSrc, p.imgSrc).then((img) => {
          if (img && img.naturalWidth > 0) {
            loadedPhotoImages[p.id] = img;
            if (phase === 'shaking' && PHOTOS[currentPhotoIndex] && PHOTOS[currentPhotoIndex].id === p.id) {
              drawPhotoFrame(ctx, canvas.width, canvas.height, PHOTOS[currentPhotoIndex], revealProgress);
            }
          }
        }).catch(() => {});
      });

      const flashOverlay = document.getElementById('day23-flash-overlay');
      const lensFlare = document.getElementById('day23-lens-flare');
      const eraDial = document.getElementById('day23-era-dial');
      const penguinSpeech = document.getElementById('day23-penguin-speech');
      const penguinLeft = document.getElementById('day23-penguin-left');
      const penguinRight = document.getElementById('day23-penguin-right');
      const btnShutter = document.getElementById('day23-btn-shutter');
      const btnShake = document.getElementById('day23-btn-shake');
      const btnSound = document.getElementById('day23-btn-sound');
      const rollCounter = document.getElementById('day23-roll-counter');
      const rollDots = document.querySelectorAll('#day23-roll-dots .roll-dot');
      const secretCoupleTrigger = document.getElementById('day23-secret-couple-trigger');
      const secretCoupleMsg = document.getElementById('day23-secret-couple-msg');
      const memoriesSection = document.getElementById('day23-memories-section');
      const memoriesList = document.getElementById('day23-memories-list');
      const stripSection = document.getElementById('day23-strip-section');
      const stripCanvas = document.getElementById('day23-strip-canvas');
      const btnDownloadStrip = document.getElementById('day23-btn-download-strip');
      const btnWhatsapp = document.getElementById('day23-btn-whatsapp');
      const statusMsg = document.getElementById('day23-status-msg');
      const backBtn = document.getElementById('day23-fs-back-btn');
      const resetBtn = document.getElementById('day23-fs-reset-btn');

      if (backBtn) backBtn.addEventListener('click', closeModal);

      let currentPhotoIndex = 0;
      let phase = 'ready';
      let revealProgress = 0;
      let soundEnabled = true;
      let pointerDown = false;
      let lastPointerX = 0;
      let lastPointerY = 0;

      function playShutterSound() {
        if (!soundEnabled) return;
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          const aCtx = new AudioCtx();
          const osc = aCtx.createOscillator();
          const gain = aCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(160, aCtx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(42, aCtx.currentTime + 0.09);
          gain.gain.setValueAtTime(0.28, aCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, aCtx.currentTime + 0.11);
          osc.connect(gain);
          gain.connect(aCtx.destination);
          osc.start();
          osc.stop(aCtx.currentTime + 0.12);
        } catch {}
      }

      function playChime(isFinal = false) {
        if (!soundEnabled) return;
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          const aCtx = new AudioCtx();
          const notes = isFinal ? [523.25, 659.25, 783.99, 1046.5, 1318.51] : [659.25, 880, 1174.66];
          notes.forEach((f, idx) => {
            const osc = aCtx.createOscillator();
            const gain = aCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, aCtx.currentTime + idx * 0.09);
            gain.gain.setValueAtTime(0.001, aCtx.currentTime + idx * 0.09);
            gain.gain.exponentialRampToValueAtTime(0.075, aCtx.currentTime + idx * 0.09 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, aCtx.currentTime + idx * 0.09 + 0.65);
            osc.connect(gain);
            gain.connect(aCtx.destination);
            osc.start(aCtx.currentTime + idx * 0.09);
            osc.stop(aCtx.currentTime + idx * 0.09 + 0.7);
          });
        } catch {}
      }

      if (btnSound) {
        btnSound.addEventListener('click', () => {
          soundEnabled = !soundEnabled;
          btnSound.textContent = soundEnabled ? '🔔' : '🔕';
        });
      }

      function drawMiniPenguin(c, x, y, scale, house) {
        const isBarca = house === 'barca';
        c.save();
        c.translate(x, y);
        c.scale(scale, scale);

        c.fillStyle = 'rgba(0,0,0,0.28)';
        c.beginPath();
        c.ellipse(0, 26, 15, 4, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#f97316';
        c.beginPath();
        c.ellipse(-7, 24, 6, 3, 0, 0, Math.PI * 2);
        c.ellipse(7, 24, 6, 3, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#1e293b';
        c.beginPath();
        c.ellipse(0, 8, 16, 16, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#f8fafc';
        c.beginPath();
        c.ellipse(0, 10, 10.5, 11.5, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#1e293b';
        c.beginPath();
        c.arc(0, -14, 13.5, 0, Math.PI * 2);
        c.fill();

        if (!isBarca) {
          c.save();
          c.translate(7, -26);
          c.rotate(0.25);
          c.fillStyle = '#15803d';
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(-6, -5, -7, 0);
          c.quadraticCurveTo(-6, 4, 0, 0);
          c.moveTo(0, 0);
          c.quadraticCurveTo(6, -5, 7, 0);
          c.quadraticCurveTo(6, 4, 0, 0);
          c.fill();
          c.fillStyle = '#4ade80';
          c.beginPath();
          c.arc(0, 0, 1.8, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }

        c.fillStyle = '#ffffff';
        c.beginPath();
        c.ellipse(-4.5, -14, 5.5, 6.8, 0, 0, Math.PI * 2);
        c.ellipse(4.5, -14, 5.5, 6.8, 0, 0, Math.PI * 2);
        c.fill();

        c.strokeStyle = '#0f172a';
        c.lineWidth = 1.8;
        c.lineCap = 'round';
        c.beginPath();
        c.arc(-4.5, -14.5, 2.3, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();
        c.beginPath();
        c.arc(4.5, -14.5, 2.3, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();

        c.fillStyle = 'rgba(251, 113, 133, 0.72)';
        c.beginPath();
        c.ellipse(-7.5, -11, 2.6, 1.6, 0, 0, Math.PI * 2);
        c.ellipse(7.5, -11, 2.6, 1.6, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#fb923c';
        c.beginPath();
        c.ellipse(0, -11, 3.6, 2.4, 0, 0, Math.PI * 2);
        c.fill();

        const c1 = isBarca ? '#1d4ed8' : '#15803d';
        const c2 = isBarca ? '#dc2626' : '#f8fafc';
        c.save();
        c.beginPath();
        c.roundRect(-14, -4, 28, 6.5, 3);
        c.clip();
        for (let bx = -15; bx < 16; bx += 5) {
          c.fillStyle = Math.floor((bx + 15) / 5) % 2 === 0 ? c1 : c2;
          c.fillRect(bx, -5, 5.2, 8);
        }
        c.restore();

        c.restore();
      }

      function drawPhotoFrame(c, w, h, photo, revealAmt) {
        c.clearRect(0, 0, w, h);

        const pad = 13;
        const captionH = Math.round(h * 0.21);
        const photoBoxX = pad;
        const photoBoxY = pad;
        const photoBoxW = w - pad * 2;
        const photoBoxH = h - pad - captionH;

        const grad = c.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, photo.bgTop);
        grad.addColorStop(1, photo.bgBot);
        c.fillStyle = grad;
        c.fillRect(0, 0, w, h);

        const realImg = loadedPhotoImages[photo.id];
        if (realImg && realImg.naturalWidth > 0) {
          c.save();
          c.beginPath();
          c.rect(photoBoxX, photoBoxY, photoBoxW, photoBoxH);
          c.clip();

          // Soft darkened cover background so portrait photos have no harsh bars
          const imgAspect = realImg.naturalWidth / Math.max(1, realImg.naturalHeight);
          const boxAspect = photoBoxW / Math.max(1, photoBoxH);
          let bgW = photoBoxW;
          let bgH = photoBoxH;
          if (imgAspect > boxAspect) {
            bgW = photoBoxH * imgAspect;
          } else {
            bgH = photoBoxW / imgAspect;
          }
          c.globalAlpha = 0.28;
          c.drawImage(realImg, photoBoxX + (photoBoxW - bgW) * 0.5, photoBoxY + (photoBoxH - bgH) * 0.5, bgW, bgH);
          c.globalAlpha = 1;

          // Full photo centered with contain (zero face/head cropping!)
          let drawW = photoBoxW;
          let drawH = photoBoxH;
          if (imgAspect > boxAspect) {
            drawH = photoBoxW / imgAspect;
          } else {
            drawW = photoBoxH * imgAspect;
          }
          const drawX = photoBoxX + (photoBoxW - drawW) * 0.5;
          const drawY = photoBoxY + (photoBoxH - drawH) * 0.5;
          c.drawImage(realImg, drawX, drawY, drawW, drawH);
          c.restore();
        } else {
          c.fillStyle = 'rgba(254, 240, 138, 0.55)';
          for (let i = 0; i < 16; i++) {
            const sx = ((i * 59 + photo.id * 31) % 90) / 100 * w;
            const sy = ((i * 43 + photo.id * 17) % 62) / 100 * photoBoxH;
            c.beginPath();
            c.arc(sx, sy, (i % 2 === 0 ? 1.6 : 1), 0, Math.PI * 2);
            c.fill();
          }

          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.font = `${Math.round(h * 0.13)}px serif`;
          c.fillText(photo.badge, w * 0.5, photoBoxY + photoBoxH * 0.22);

          const penScale = Math.max(0.7, w / 310);
          const midY = photoBoxY + photoBoxH * 0.62;
          drawMiniPenguin(c, w * 0.37, midY, penScale, 'barca');
          drawMiniPenguin(c, w * 0.63, midY, penScale, 'slytherin');

          c.save();
          c.strokeStyle = '#0f172a';
          c.lineWidth = Math.max(4, 6 * penScale);
          c.lineCap = 'round';
          c.beginPath();
          c.moveTo(w * 0.42, midY + 4 * penScale);
          c.quadraticCurveTo(w * 0.5, midY + 11 * penScale, w * 0.58, midY + 4 * penScale);
          c.stroke();

          c.font = `${Math.round(h * 0.09)}px serif`;
          c.fillText('❤️', w * 0.5, midY - 12 * penScale);
          c.restore();
        }

        // Clean bottom plaque for era + title (never covers faces)
        const plaqueY = h - captionH;
        const plaqueGrad = c.createLinearGradient(0, plaqueY, 0, h - pad);
        plaqueGrad.addColorStop(0, 'rgba(26, 10, 14, 0.94)');
        plaqueGrad.addColorStop(1, 'rgba(14, 5, 8, 0.98)');
        c.fillStyle = plaqueGrad;
        c.fillRect(pad, plaqueY, w - pad * 2, captionH - pad);

        c.strokeStyle = 'rgba(230, 190, 90, 0.45)';
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(pad + 8, plaqueY);
        c.lineTo(w - pad - 8, plaqueY);
        c.stroke();

        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillStyle = '#fef08a';
        c.font = `700 ${Math.round(w * 0.036)}px "Cinzel", Georgia, serif`;
        c.fillText(photo.era, w * 0.5, plaqueY + (captionH - pad) * 0.34);

        c.fillStyle = '#fff8ee';
        c.font = `italic 700 ${Math.round(w * 0.062)}px "Cormorant Garamond", Georgia, serif`;
        c.fillText(photo.title, w * 0.5, plaqueY + (captionH - pad) * 0.72);

        // Date stamp positioned cleanly inside top-right of photo (never overlaps corner hearts)
        c.save();
        c.textAlign = 'right';
        c.textBaseline = 'top';
        c.font = `bold ${Math.round(w * 0.032)}px monospace`;
        c.fillStyle = 'rgba(254, 240, 138, 0.92)';
        c.shadowColor = 'rgba(0, 0, 0, 0.85)';
        c.shadowBlur = 4;
        c.fillText(photo.dateStamp, w - 34, 19);
        c.restore();

        c.save();
        c.strokeStyle = '#e6be5a';
        c.lineWidth = 5;
        c.strokeRect(7, 7, w - 14, h - 14);
        c.strokeStyle = 'rgba(254, 240, 138, 0.55)';
        c.lineWidth = 1.5;
        c.strokeRect(13, 13, w - 26, h - 26);

        c.font = `${Math.round(w * 0.052)}px serif`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('❤️', 17, 18);
        c.fillText('❤️', w - 17, 18);
        c.fillText('💛', 17, h - 18);
        c.fillText('💛', w - 17, h - 18);

        c.font = `${Math.round(w * 0.046)}px serif`;
        c.fillText('🐧', 17, h * 0.5);
        c.fillText('🐧', w - 17, h * 0.5);
        c.fillText('🐧', w * 0.5, 16);
        c.restore();

        const darkness = Math.max(0, 1 - revealAmt);
        if (darkness > 0.01) {
          c.fillStyle = `rgba(12, 6, 8, ${darkness * 0.94})`;
          c.fillRect(0, 0, w, h);

          c.fillStyle = `rgba(254, 240, 138, ${Math.min(1, darkness * 1.4)})`;
          c.font = `italic 700 ${Math.round(w * 0.056)}px "Cormorant Garamond", Georgia, serif`;
          c.textAlign = 'center';
          c.fillText('✨ Sacude o desliza para revelar ✨', w * 0.5, h * 0.48);
          c.font = `700 ${Math.round(w * 0.036)}px "Plus Jakarta Sans", sans-serif`;
          c.fillText(`${Math.round(revealAmt * 100)}% revelado`, w * 0.5, h * 0.58);
        }
      }

      function drawStandbyScreen() {
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        // 1. Fondo cálido borgoña y ámbar
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.44, 12, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
        grad.addColorStop(0, '#5a1e24');
        grad.addColorStop(0.55, '#2b0d12');
        grad.addColorStop(1, '#120507');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Estrellitas doradas
        for (let i = 0; i < 24; i++) {
          const sx = ((i * 67 + 19) % 94 + 3) / 100 * w;
          const sy = ((i * 43 + 11) % 88 + 6) / 100 * h;
          ctx.fillStyle = i % 3 === 0 ? 'rgba(254, 240, 138, 0.85)' : 'rgba(253, 186, 116, 0.45)';
          ctx.beginPath();
          ctx.arc(sx, sy, i % 3 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
          ctx.fill();
        }

        // Guirnalda navideña superior con lucecitas
        ctx.save();
        ctx.strokeStyle = '#166534';
        ctx.lineWidth = Math.max(3, w * 0.012);
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.06);
        ctx.quadraticCurveTo(w * 0.5, h * 0.16, w * 0.94, h * 0.06);
        ctx.stroke();

        const bulbColors = ['#fef08a', '#fb7185', '#4ade80', '#f59e0b'];
        for (let i = 1; i <= 9; i++) {
          const t = i / 10;
          const bx = w * (0.06 + 0.88 * t);
          const by = (1 - t) * (1 - t) * (h * 0.06) + 2 * (1 - t) * t * (h * 0.16) + t * t * (h * 0.06);
          ctx.fillStyle = bulbColors[i % bulbColors.length];
          ctx.shadowColor = ctx.fillStyle;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(bx, by + 3, Math.max(2.8, w * 0.01), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // 2. Lente / Giratiempo dorado en el centro con anillos ornamentados
        const cx = w * 0.5;
        const cy = h * 0.44;
        const lensR = Math.min(w, h) * 0.30;

        ctx.save();
        const halo = ctx.createRadialGradient(cx, cy, lensR * 0.4, cx, cy, lensR * 1.45);
        halo.addColorStop(0, 'rgba(254, 240, 138, 0.28)');
        halo.addColorStop(1, 'rgba(230, 190, 90, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, lensR * 1.45, 0, Math.PI * 2);
        ctx.fill();

        // Anillo exterior del Giratiempo
        ctx.strokeStyle = '#e6be5a';
        ctx.lineWidth = Math.max(2.5, w * 0.009);
        ctx.beginPath();
        ctx.arc(cx, cy, lensR, 0, Math.PI * 2);
        ctx.stroke();

        // Anillo punteado / graduado
        ctx.setLineDash([4, 5]);
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.72)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, lensR * 0.87, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Cristal interior del lente
        const glass = ctx.createRadialGradient(cx - lensR * 0.2, cy - lensR * 0.2, 4, cx, cy, lensR * 0.78);
        glass.addColorStop(0, '#451a1d');
        glass.addColorStop(1, '#16070a');
        ctx.fillStyle = glass;
        ctx.beginPath();
        ctx.arc(cx, cy, lensR * 0.78, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Pingüinitos (Barça + Slytherin) asomándose tomados de la mano dentro del lente
        ctx.beginPath();
        ctx.arc(cx, cy, lensR * 0.76, 0, Math.PI * 2);
        ctx.clip();

        const penScale = Math.max(0.55, lensR / 95);
        const penY = cy + lensR * 0.08;
        drawMiniPenguin(ctx, cx - lensR * 0.30, penY, penScale, 'barca');
        drawMiniPenguin(ctx, cx + lensR * 0.30, penY, penScale, 'slytherin');

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = Math.max(3, 4.5 * penScale);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - lensR * 0.16, penY + 4 * penScale);
        ctx.quadraticCurveTo(cx, penY + 11 * penScale, cx + lensR * 0.16, penY + 4 * penScale);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `${Math.round(lensR * 0.28)}px serif`;
        ctx.fillText('❤️', cx, cy - lensR * 0.32);
        ctx.restore();

        // 3. Marcas de enfoque retro en las 4 esquinas
        const m = 18;
        const bLen = Math.min(w, h) * 0.085;
        ctx.save();
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.82)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        // Top-left
        ctx.moveTo(m, m + bLen); ctx.lineTo(m, m); ctx.lineTo(m + bLen, m);
        // Top-right
        ctx.moveTo(w - m - bLen, m); ctx.lineTo(w - m, m); ctx.lineTo(w - m, m + bLen);
        // Bottom-left
        ctx.moveTo(m, h - m - bLen); ctx.lineTo(m, h - m); ctx.lineTo(m + bLen, h - m);
        // Bottom-right
        ctx.moveTo(w - m - bLen, h - m); ctx.lineTo(w - m, h - m); ctx.lineTo(w - m, h - m - bLen);
        ctx.stroke();
        ctx.restore();

        // 4. Llamado a la acción claro
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fef08a';
        ctx.font = `italic 700 ${Math.round(w * 0.056)}px "Cormorant Garamond", Georgia, serif`;
        ctx.fillText('Toca aquí para disparar ✨', w * 0.5, h * 0.84);
        ctx.fillStyle = 'rgba(243, 227, 201, 0.88)';
        ctx.font = `600 ${Math.round(w * 0.032)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText('y viaja a nuestro primer recuerdo', w * 0.5, h * 0.92);
      }

      function syncCanvasSize() {
        const rect = viewfinderShell.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(260, Math.round(rect.width * dpr));
        canvas.height = Math.max(210, Math.round(rect.height * dpr));
        if (phase === 'ready') drawStandbyScreen();
        else if (phase === 'shaking') drawPhotoFrame(ctx, canvas.width, canvas.height, PHOTOS[currentPhotoIndex], revealProgress);
        else if (phase === 'done') drawPhotoFrame(ctx, canvas.width, canvas.height, PHOTOS[PHOTOS.length - 1], 1);
      }

      function bouncePenguins() {
        if (penguinLeft) {
          penguinLeft.classList.remove('penguin-bounce');
          void penguinLeft.offsetWidth;
          penguinLeft.classList.add('penguin-bounce');
        }
        if (penguinRight) {
          penguinRight.classList.remove('penguin-bounce');
          void penguinRight.offsetWidth;
          penguinRight.classList.add('penguin-bounce');
        }
      }

      function updateWhatsappLink() {
        const msg = [
          '📸🎄 ¡Acabo de revelar las 5 fotos del Giratiempo Fotográfico (Puerta 23 • P + S)!',
          '1. Nuestro Primer Cine 🎬❤️',
          '2. Nuestro Candado Eterno 🔒💛',
          '3. Primer Viaje a Antigua 🏛️✨',
          '4. Viaje Solos por Carretera 🚗💕',
          '5. Primer Viaje a Nebaj ⛰️🎄',
          '¡Te pinguiamo muchísimo, amor mío! Ya casi es Nochebuena 🐧❤️'
        ].join('\n');
        if (btnWhatsapp) {
          const encoded = encodeDay18WhatsappTextWithEmojis(msg);
          const phoneClean = String(WHATSAPP_PHONE || '').replace(/\D/g, '');
          const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
          const base = isMobile ? 'https://api.whatsapp.com/send/' : 'https://web.whatsapp.com/send';
          btnWhatsapp.href = phoneClean
            ? `${base}?phone=${phoneClean}&text=${encoded}`
            : `${base}?text=${encoded}`;
        }
      }
      updateWhatsappLink();

      function buildElProfetaStrip() {
        stripCanvas.width = 640;
        stripCanvas.height = 2080;
        const s = stripCanvas.getContext('2d');

        const paper = s.createLinearGradient(0, 0, 0, 2080);
        paper.addColorStop(0, '#f9edd2');
        paper.addColorStop(0.5, '#f3e1b8');
        paper.addColorStop(1, '#e8d09a');
        s.fillStyle = paper;
        s.fillRect(0, 0, 640, 2080);

        s.fillStyle = '#2b160d';
        for (let py = 36; py < 2060; py += 58) {
          s.beginPath();
          s.roundRect(14, py, 20, 30, 5);
          s.roundRect(606, py, 20, 30, 5);
          s.fill();
        }

        s.strokeStyle = '#b8860b';
        s.lineWidth = 4;
        s.strokeRect(46, 26, 548, 2028);
        s.strokeStyle = 'rgba(184, 134, 11, 0.55)';
        s.lineWidth = 1.5;
        s.strokeRect(54, 34, 532, 2012);

        s.font = '26px serif';
        s.textAlign = 'center';
        s.textBaseline = 'middle';
        s.fillText('🎄', 72, 58);
        s.fillText('🎄', 568, 58);
        s.fillText('🎁', 72, 2022);
        s.fillText('🎁', 568, 2022);

        s.strokeStyle = '#166534';
        s.lineWidth = 4.5;
        s.beginPath();
        s.moveTo(96, 48);
        s.quadraticCurveTo(320, 72, 544, 48);
        s.stroke();
        const bulbColors = ['#ef4444', '#fef08a', '#22c55e', '#f59e0b'];
        for (let b = 0; b < 11; b++) {
          const t = b / 10;
          const bx = 96 + (544 - 96) * t;
          const by = (1 - t) * (1 - t) * 48 + 2 * (1 - t) * t * 72 + t * t * 48;
          s.fillStyle = bulbColors[b % bulbColors.length];
          s.beginPath();
          s.arc(bx, by + 4, 5.5, 0, Math.PI * 2);
          s.fill();
        }

        s.fillStyle = '#2b160d';
        s.font = 'bold 30px "Cinzel", Georgia, serif';
        s.fillText('EL PROFETA • EDICIÓN P + S', 320, 102);
        s.fillStyle = '#7a1f1f';
        s.font = 'italic bold 22px "Cormorant Garamond", Georgia, serif';
        s.fillText('“Nuestra Historia en 5 Fotografías • Navidad 2026”', 320, 134);

        const sepIcons = ['🎄 🐧 ❤️ 🐧 🎄', '🔔 ✨ 💛 ✨ 🔔', '❄️ 🐧 💖 🐧 ❄️', '🎅 🎄 ❤️ 🎄 🎅'];
        PHOTOS.forEach((photo, i) => {
          const y = 165 + i * 355;
          const off = document.createElement('canvas');
          off.width = 480;
          off.height = 310;
          drawPhotoFrame(off.getContext('2d'), 480, 310, photo, 1);

          s.save();
          s.shadowColor = 'rgba(0,0,0,0.3)';
          s.shadowBlur = 12;
          s.shadowOffsetY = 6;
          s.drawImage(off, 80, y, 480, 310);
          s.restore();

          if (i < PHOTOS.length - 1) {
            const sepY = y + 334;
            s.strokeStyle = 'rgba(184, 134, 11, 0.55)';
            s.lineWidth = 1.4;
            s.setLineDash([6, 6]);
            s.beginPath();
            s.moveTo(100, sepY);
            s.lineTo(245, sepY);
            s.moveTo(395, sepY);
            s.lineTo(540, sepY);
            s.stroke();
            s.setLineDash([]);
            s.font = '20px serif';
            s.fillText(sepIcons[i % sepIcons.length], 320, sepY);
          }
        });

        s.strokeStyle = '#b8860b';
        s.lineWidth = 2;
        s.beginPath();
        s.moveTo(95, 1942);
        s.lineTo(545, 1942);
        s.stroke();

        s.fillStyle = '#2b160d';
        s.font = 'italic bold 25px "Cormorant Garamond", Georgia, serif';
        s.fillText('“Te pinguiamo hoy, en Navidad y todo el 2027”', 320, 1978);
        s.font = 'bold 17px "Cinzel", Georgia, serif';
        s.fillStyle = '#7a1f1f';
        s.fillText('🎄 P + S • PUERTA 23 • FELIZ NAVIDAD 🎄', 320, 2012);

        s.save();
        s.translate(540, 1986);
        s.fillStyle = '#991b1b';
        s.strokeStyle = '#fef08a';
        s.lineWidth = 3;
        s.beginPath();
        s.arc(0, 0, 28, 0, Math.PI * 2);
        s.fill();
        s.stroke();
        s.fillStyle = '#fef9c3';
        s.font = 'bold 16px "Cinzel", Georgia, serif';
        s.fillText('P+S', 0, 1);
        s.restore();

        updateWhatsappLink();
      }

      function completeCurrentPhoto() {
        const photo = PHOTOS[currentPhotoIndex];
        const thumbUrl = canvas.toDataURL('image/png');

        if (rollDots[currentPhotoIndex]) rollDots[currentPhotoIndex].classList.add('done');
        if (rollCounter) rollCounter.textContent = `${currentPhotoIndex + 1}/5`;

        if (memoriesSection) { memoriesSection.classList.remove('hidden'); memoriesSection.style.display = 'flex'; }
        if (memoriesList) {
          const card = document.createElement('div');
          card.className = 'memory-card';
          card.innerHTML = `
            <div class="thumb-polaroid">
              <img src="${thumbUrl}" alt="${photo.title}" style="width:100%;height:auto;display:block;border-radius:3px;" />
            </div>
            <div style="flex:1;min-width:0;text-align:left;">
              <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:#fef08a;">${photo.era}</div>
              <div class="font-cinzel" style="font-size:12px;font-weight:700;color:#fff;margin-top:2px;">${photo.title}</div>
              <p class="font-romantic" style="font-style:italic;font-size:15px;line-height:1.3;color:rgba(255,248,238,0.95);margin:4px 0 0;">“${photo.caption}”</p>
            </div>
          `;
          memoriesList.appendChild(card);
        }

        currentPhotoIndex++;
        if (btnShake) btnShake.classList.add('hidden');

        if (currentPhotoIndex < PHOTOS.length) {
          phase = 'ready';
          playChime(false);
          if (btnShutter) {
            btnShutter.classList.remove('hidden');
            btnShutter.textContent = `📸 Disparar Foto ${currentPhotoIndex + 1} de 5`;
          }
        } else {
          phase = 'done';
          playChime(true);
          bouncePenguins();
          if (penguinSpeech) penguinSpeech.textContent = '“¡Imprimimos nuestra tira navideña de El Profeta!”';
          buildElProfetaStrip();
          if (stripSection) {
            stripSection.classList.remove('hidden');
            stripSection.style.display = 'flex';
            setTimeout(() => stripSection.scrollIntoView({ behavior: 'smooth', block: 'start' }), 400);
          }
        }
      }

      function addReveal(amount) {
        if (phase !== 'shaking') return;
        revealProgress = Math.min(1, revealProgress + amount);

        viewfinderShell.classList.remove('shaking');
        void viewfinderShell.offsetWidth;
        viewfinderShell.classList.add('shaking');

        const photo = PHOTOS[currentPhotoIndex];
        drawPhotoFrame(ctx, canvas.width, canvas.height, photo, revealProgress);
        if (btnShake) btnShake.textContent = `🪄 Sacudir foto para revelar (${Math.round(revealProgress * 100)}%)`;

        if (revealProgress >= 1) completeCurrentPhoto();
      }

      if (btnShutter) {
        btnShutter.addEventListener('click', () => {
          if (phase !== 'ready' || currentPhotoIndex >= PHOTOS.length) return;
          playShutterSound();
          bouncePenguins();

          if (flashOverlay) {
            flashOverlay.classList.add('active');
            setTimeout(() => flashOverlay.classList.remove('active'), 130);
          }
          if (lensFlare) {
            lensFlare.classList.remove('active');
            void lensFlare.offsetWidth;
            lensFlare.classList.add('active');
          }

          const photo = PHOTOS[currentPhotoIndex];
          if (eraDial) eraDial.textContent = photo.era;
          if (penguinSpeech) penguinSpeech.textContent = photo.speech;
          revealProgress = 0;
          phase = 'shaking';

          btnShutter.classList.add('hidden');
          if (btnShake) {
            btnShake.classList.remove('hidden');
            btnShake.textContent = '🪄 Sacudir foto para revelar (0%)';
          }
          drawPhotoFrame(ctx, canvas.width, canvas.height, photo, 0);
        });
      }

      if (btnShake) btnShake.addEventListener('click', () => addReveal(0.28));

      function handleMove(clientX, clientY) {
        if (!pointerDown || phase !== 'shaking') return;
        const dist = Math.hypot(clientX - lastPointerX, clientY - lastPointerY);
        if (dist > 14) {
          addReveal(Math.min(0.14, dist / 240));
          lastPointerX = clientX;
          lastPointerY = clientY;
        }
      }
      viewfinderShell.addEventListener('click', () => {
        if (phase === 'ready' && btnShutter) btnShutter.click();
      });
      viewfinderShell.addEventListener('mousedown', (e) => { pointerDown = true; lastPointerX = e.clientX; lastPointerY = e.clientY; });
      window.addEventListener('mouseup', () => { pointerDown = false; });
      window.addEventListener('mousemove', (e) => handleMove(e.clientX, e.clientY));
      viewfinderShell.addEventListener('touchstart', (e) => { pointerDown = true; lastPointerX = e.touches[0].clientX; lastPointerY = e.touches[0].clientY; }, { passive: true });
      window.addEventListener('touchend', () => { pointerDown = false; });
      window.addEventListener('touchmove', (e) => { if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });

      if (secretCoupleTrigger) {
        secretCoupleTrigger.addEventListener('click', () => {
          playChime(false);
          bouncePenguins();
          if (secretCoupleMsg) secretCoupleMsg.classList.remove('hidden');
          const rect = secretCoupleTrigger.getBoundingClientRect();
          const glyphs = ['❤️', '💛', '🐧', '✨', '🎄'];
          for (let i = 0; i < 10; i++) {
            const el = document.createElement('span');
            el.className = 'day23-secret-heart';
            el.textContent = glyphs[i % glyphs.length];
            el.style.left = `${rect.left + Math.random() * rect.width}px`;
            el.style.top = `${rect.top}px`;
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 1200);
          }
        });
      }

      if (btnDownloadStrip) {
        btnDownloadStrip.addEventListener('click', async () => {
          try {
            const exported = await exportDay18PostalCanvasToPng(stripCanvas);
            const link = document.createElement('a');
            link.download = 'Tira_El_Profeta_Navidad_PS_Puerta23.png';
            link.href = exported.url;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            if (exported.isObjectUrl) setTimeout(() => URL.revokeObjectURL(exported.url), 12000);
            if (statusMsg) {
              statusMsg.textContent = '¡Tira navideña de El Profeta descargada en PNG! 🖼️🎄';
              statusMsg.classList.remove('hidden');
            }
          } catch {
            if (statusMsg) {
              statusMsg.textContent = 'No se pudo descargar el PNG en este entorno.';
              statusMsg.classList.remove('hidden');
            }
          }
        });
      }

      function resetCamera() {
        currentPhotoIndex = 0;
        phase = 'ready';
        revealProgress = 0;
        rollDots.forEach((d) => d.classList.remove('done'));
        if (rollCounter) rollCounter.textContent = '0/5';
        if (eraDial) eraDial.textContent = 'GIRATIEMPO • P + S';
        if (penguinSpeech) penguinSpeech.textContent = '“¡Presiona el botón dorado para viajar en el tiempo!”';
        if (btnShutter) {
          btnShutter.classList.remove('hidden');
          btnShutter.textContent = '📸 Disparar Foto 1 de 5';
        }
        if (btnShake) btnShake.classList.add('hidden');
        if (memoriesList) memoriesList.innerHTML = '';
        if (memoriesSection) { memoriesSection.classList.add('hidden'); memoriesSection.style.display = 'none'; }
        if (stripSection) { stripSection.classList.add('hidden'); stripSection.style.display = 'none'; }
        if (statusMsg) statusMsg.classList.add('hidden');
        syncCanvasSize();
      }
      if (resetBtn) resetBtn.addEventListener('click', resetCamera);

      viewfinderShell._day23Sync = syncCanvasSize;
    }

    stopDay23Loops();
    if (ambientDust && dCtx) {
      ambientDust.width = window.innerWidth;
      ambientDust.height = window.innerHeight;
      const dustParticles = Array.from({ length: 42 }, () => ({
        x: Math.random() * ambientDust.width,
        y: Math.random() * ambientDust.height,
        r: 0.8 + Math.random() * 1.8,
        vy: -0.25 - Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2
      }));
      function animateDust() {
        dCtx.clearRect(0, 0, ambientDust.width, ambientDust.height);
        for (const p of dustParticles) {
          p.y += p.vy;
          p.phase += 0.02;
          if (p.y < -6) { p.y = ambientDust.height + 6; p.x = Math.random() * ambientDust.width; }
          const a = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(p.phase));
          dCtx.fillStyle = `rgba(254, 240, 138, ${a})`;
          dCtx.beginPath();
          dCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          dCtx.fill();
        }
        day23DustRaf = requestAnimationFrame(animateDust);
      }
      day23DustRaf = requestAnimationFrame(animateDust);
    }
    if (viewfinderShell._day23Sync) viewfinderShell._day23Sync();
  }

  let day24Initialized = false;
  let day24SceneRaf = null;
  let day24BgRaf = null;

  function stopDay24Loops() {
    if (day24SceneRaf) {
      cancelAnimationFrame(day24SceneRaf);
      day24SceneRaf = null;
    }
    if (day24BgRaf) {
      cancelAnimationFrame(day24BgRaf);
      day24BgRaf = null;
    }
  }

  function triggerSlytherinExtraDoorsMagic() {
    extraDaysUnlocked = true;
    saveExtraUnlocked();
    closeModal();
    playMagicBell();

    if (extraDaysSection) {
      extraDaysSection.classList.remove('hidden');
      updateHeaderStats();
      setTimeout(() => {
        extraDaysSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const firstExtraSlot = extraDaysSection.querySelector('.door-slot') || extraDaysSection;
        if (slytherinHelper && firstExtraSlot) {
          positionSlytherinHelper(firstExtraSlot);
          if (slytherinBubble) {
            slytherinBubble.textContent = '¡Alohomora! ✨ ¡Mira las 7 puertas secretas del 25 al 31 rumbo al 2027!';
          }
          slytherinHelper.classList.remove('hidden', 'is-leaving', 'is-casting', 'is-locked-msg', 'is-day4-clue');
          void slytherinHelper.offsetWidth;
          slytherinHelper.classList.add('is-casting');
          setTimeout(() => {
            if (slytherinHelper) {
              slytherinHelper.classList.add('is-leaving');
              setTimeout(() => {
                if (slytherinHelper && slytherinHelper.classList.contains('is-leaving')) {
                  slytherinHelper.classList.add('hidden');
                  slytherinHelper.classList.remove('is-casting', 'is-leaving');
                }
              }, 350);
            }
          }, 4200);
        }
      }, 220);
    }
  }

  function openDay24DinnerView() {
    const stageCard = document.getElementById('day24-stage-card');
    const canvas = document.getElementById('day24-dinner-canvas');
    if (!stageCard || !canvas) return;
    const ctx = canvas.getContext('2d');
    const bgCanvas = document.getElementById('day24-bg-stars');
    const bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null;

    if (!day24Initialized) {
      day24Initialized = true;
      const TOASTS = [
        {
          icon: '🍽️',
          title: '1. Entrada • El cine y nuestra primera Navidad',
          desc: 'Un <strong style="color:#fde047;font-weight:700;">par</strong> de corazones latiendo en aquella función de cine hasta llegar a nuestra primera Nochebuena.'
        },
        {
          icon: '🦐',
          title: '2. Plato fuerte • Ceviche, Antigua y Nebaj',
          desc: 'Un buen ceviche y como los <strong style="color:#fde047;font-weight:700;">cinco</strong> sentidos disfrutando cada calle iluminada, cada viaje y la calidez de caminar contigo.'
        },
        {
          icon: '🍷',
          title: '3. Acompañamiento • Nuestro candado',
          desc: '<strong style="color:#fde047;font-weight:700;">Tres</strong> deseos guardados en nuestro candado: cuidarnos, respetarnos y nunca soltarnos la mano.'
        },
        {
          icon: '🍰',
          title: '4. Postre • Cada kilómetro en carretera',
          desc: '<strong style="color:#fde047;font-weight:700;">Un</strong> solo equipo en carretera, entre pláticas eternas, música y la paz de tenerte a mi lado.'
        },
        {
          icon: '🥂',
          title: '5. Brindis final • ¡Feliz Nochebuena, mi amor!',
          desc: '¡Salud por nosotros dos y por nuestra primera Navidad juntos! 🥂✨'
        }
      ];

      const PENGUIN_SPEECHES = [
        '“Esta vela brilla por nuestro <strong style="color:#fde047;">par</strong> de llamas: tú y yo… aunque las mejores historias no terminan en el capítulo 24.”',
        '“¿Sientes el calorcito de la chimenea? Como los <strong style="color:#fde047;">cinco</strong> dedos de tu mano entrelazados en la mía… nos abrigará los días que vienen.”',
        '“Mira por la ventana, amor: junto a la luna titilan <strong style="color:#fde047;">tres</strong> estrellitas guardando nuestros deseos rumbo al 2027.”',
        '“Y al chocar las copas hoy, recuerda que somos <strong style="color:#fde047;">un</strong> solo corazón… aunque aún quedan noches por descubrir.”',
        '“Oye amor… si unes las <strong style="color:#fde047;">cuatro palabras doradas</strong> que te susurré, abrirás nuestro último secreto 👀.”'
      ];

      const COURSE_LABELS = [
        '🔔 Servir Entrada (1/5)',
        '🦐 Servir Ceviche (2/5)',
        '🔔 Servir Copas (3/5)',
        '🔔 Servir Postre (4/5)',
        '🥂 ¡Hacer Brindis Final! (5/5)'
      ];

      const lockOverlay = document.getElementById('day24-lock-overlay');
      const passInput = document.getElementById('day24-pass-input');
      const doorSlots = document.getElementById('day24-door-slots');
      const doorKeypad = document.getElementById('day24-door-keypad');
      const btnUnlock = document.getElementById('day24-btn-unlock');
      const lockBackBtn = document.getElementById('day24-lock-back-btn');
      const lockError = document.getElementById('day24-lock-error');

      const stageToast = document.getElementById('day24-stage-toast');
      const toastTitle = document.getElementById('day24-toast-title');
      const toastDesc = document.getElementById('day24-toast-desc');
      const courseDots = document.querySelectorAll('#day24-course-track .course-dot');
      const counterText = document.getElementById('day24-counter-text');
      const penguinSpeech = document.getElementById('day24-penguin-speech');
      const btnToast = document.getElementById('day24-btn-toast');
      const btnSound = document.getElementById('day24-btn-sound');
      const toastsSection = document.getElementById('day24-toasts-section');
      const toastsList = document.getElementById('day24-toasts-list');
      const finaleSection = document.getElementById('day24-finale-section');
      const finBadge = document.getElementById('day24-fin-badge');
      const secretGate = document.getElementById('day24-secret-gate');
      const secretSlots = document.getElementById('day24-secret-slots');
      const secretCodeInput = document.getElementById('day24-secret-code-input');
      const btnSecretUnlock = document.getElementById('day24-btn-secret-unlock');
      const secretCodeError = document.getElementById('day24-secret-code-error');
      const secretDoorsBox = document.getElementById('day24-secret-doors-box');
      const btnRevealCalendarDoors = document.getElementById('day24-btn-reveal-calendar-doors');
      const btnDownloadLetter = document.getElementById('day24-btn-download-letter');
      const wishInput = document.getElementById('day24-wish-input');
      const btnWhatsapp = document.getElementById('day24-btn-whatsapp');
      const btnDownloadCard = document.getElementById('day24-btn-download-card');
      const btnReplay = document.getElementById('day24-btn-replay');
      const statusFeedback = document.getElementById('day24-status-feedback');
      const backBtn = document.getElementById('day24-fs-back-btn');
      const resetBtn = document.getElementById('day24-fs-reset-btn');

      if (backBtn) backBtn.addEventListener('click', closeModal);
      if (lockBackBtn) lockBackBtn.addEventListener('click', closeModal);

      let step = 0;
      let isCompleted = false;
      let soundEnabled = true;
      let toastTimer = null;
      let finTapCount = 0;
      let fireworkTimer = 0;
      let sparkles = [];
      let hearts = [];
      let fireworks = [];
      let lanterns = [];

      function playChime(isFinal = false) {
        if (!soundEnabled) return;
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          const aCtx = new AudioCtx();
          const now = aCtx.currentTime;
          const freqs = isFinal ? [523.25, 659.25, 783.99, 1046.5, 1318.51] : [698.46, 987.77];
          freqs.forEach((f, idx) => {
            const osc = aCtx.createOscillator();
            const gain = aCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, now + idx * 0.08);
            gain.gain.setValueAtTime(0.001, now + idx * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.075, now + idx * 0.08 + 0.025);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.7);
            osc.connect(gain);
            gain.connect(aCtx.destination);
            osc.start(now + idx * 0.08);
            osc.stop(now + idx * 0.08 + 0.75);
          });
        } catch {}
      }

      if (btnSound) {
        btnSound.addEventListener('click', (e) => {
          e.stopPropagation();
          soundEnabled = !soundEnabled;
          btnSound.textContent = soundEnabled ? '🔔' : '🔕';
        });
      }

      function updateWhatsappHref() {
        const wish = wishInput ? wishInput.value.trim() : '';
        let msg = '🥂🕯️ ¡Feliz Primera Nochebuena, mi amor! (P + S) Ya disfruté nuestra cena a la luz de las velas y encontré el secreto 2531 rumbo al 2027. ✨';
        if (wish) msg += ` Mi deseo: "${wish}"`;
        if (btnWhatsapp) {
          const encoded = encodeDay18WhatsappTextWithEmojis(msg);
          const phoneClean = String(WHATSAPP_PHONE || '').replace(/\D/g, '');
          const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
          const base = isMobile ? 'https://api.whatsapp.com/send/' : 'https://web.whatsapp.com/send';
          btnWhatsapp.href = phoneClean
            ? `${base}?phone=${phoneClean}&text=${encoded}`
            : `${base}?text=${encoded}`;
        }
      }
      updateWhatsappHref();
      if (wishInput) wishInput.addEventListener('input', updateWhatsappHref);

      function syncDoorSlots() {
        const val = passInput ? passInput.value : '';
        if (!doorSlots) return;
        const slots = doorSlots.querySelectorAll('.magic-slot');
        slots.forEach((slot, idx) => {
          if (idx < val.length) { slot.textContent = '•'; slot.classList.add('filled'); }
          else { slot.textContent = '✦'; slot.classList.remove('filled'); }
        });
      }

      function tryUnlockDoor() {
        if (!passInput || !lockOverlay) return;
        if (passInput.value === '0409') {
          if (lockError) lockError.classList.add('hidden');
          lockOverlay.classList.add('unlocked');
          playChime(true);
        } else {
          if (lockError) lockError.classList.remove('hidden');
          if (doorSlots) {
            doorSlots.classList.remove('shake-slots');
            void doorSlots.offsetWidth;
            doorSlots.classList.add('shake-slots');
          }
          passInput.value = '';
          syncDoorSlots();
        }
      }

      if (doorKeypad) {
        doorKeypad.addEventListener('click', (e) => {
          const btn = e.target.closest('button[data-door-key]');
          if (!btn || !passInput) return;
          const key = btn.dataset.doorKey;
          if (key === 'clear') passInput.value = '';
          else if (key === 'back') passInput.value = passInput.value.slice(0, -1);
          else if (passInput.value.length < 4) { passInput.value += key; playChime(false); }
          syncDoorSlots();
          if (lockError) lockError.classList.add('hidden');
          if (passInput.value.length === 4) setTimeout(tryUnlockDoor, 220);
        });
      }

      if (passInput) {
        passInput.addEventListener('input', () => {
          passInput.value = passInput.value.replace(/\D/g, '').slice(0, 4);
          syncDoorSlots();
        });
        passInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') tryUnlockDoor(); });
      }
      if (btnUnlock) btnUnlock.addEventListener('click', tryUnlockDoor);

      function syncSecretSlots() {
        if (!secretCodeInput || !secretSlots) return;
        const val = secretCodeInput.value.replace(/\D/g, '').slice(0, 4);
        secretCodeInput.value = val;
        const slots = secretSlots.querySelectorAll('.magic-slot');
        slots.forEach((slot, idx) => {
          if (idx < val.length) { slot.textContent = val[idx]; slot.classList.add('filled'); }
          else { slot.textContent = '✦'; slot.classList.remove('filled'); }
        });
      }

      function unlockSecretDoors() {
        if (secretGate) secretGate.classList.add('hidden');
        if (secretDoorsBox) {
          secretDoorsBox.classList.remove('hidden');
          secretDoorsBox.style.display = 'flex';
        }
        extraDaysUnlocked = true;
        saveExtraUnlocked();
        if (extraDaysSection) {
          extraDaysSection.classList.remove('hidden');
          updateHeaderStats();
        }
        playChime(true);
      }

      if (secretCodeInput) {
        secretCodeInput.addEventListener('input', () => {
          syncSecretSlots();
          if (secretCodeError) secretCodeError.classList.add('hidden');
          if (secretCodeInput.value === '2531') setTimeout(unlockSecretDoors, 220);
        });
      }

      if (btnSecretUnlock) {
        btnSecretUnlock.addEventListener('click', () => {
          if (secretCodeInput && secretCodeInput.value === '2531') {
            unlockSecretDoors();
          } else {
            if (secretCodeError) secretCodeError.classList.remove('hidden');
            if (secretSlots) {
              secretSlots.classList.remove('shake-slots');
              void secretSlots.offsetWidth;
              secretSlots.classList.add('shake-slots');
            }
          }
        });
      }

      if (finBadge) {
        finBadge.addEventListener('click', () => {
          finTapCount++;
          if (finTapCount >= 3) unlockSecretDoors();
          else playChime(false);
        });
      }

      if (btnRevealCalendarDoors) {
        btnRevealCalendarDoors.addEventListener('click', triggerSlytherinExtraDoorsMagic);
      }

      function safePos(v, fallback = 1, minVal = 0.4) {
        if (typeof v !== 'number' || !Number.isFinite(v)) return Math.max(minVal, fallback);
        return v < minVal ? Math.max(minVal, fallback) : v;
      }

      function initWindowLanterns() {
        lanterns = Array.from({ length: 7 }, (_, i) => ({
          x: 0.14 + i * 0.12,
          y: 0.85 + Math.random() * 0.25,
          speed: 0.002 + Math.random() * 0.002,
          phase: Math.random() * Math.PI * 2
        }));
      }

      function spawnWindowFirework() {
        const rect = stageCard.getBoundingClientRect();
        const w = rect.width || 340;
        const h = rect.height || 357;
        const fx = w * (0.14 + Math.random() * 0.24);
        const fy = h * (0.16 + Math.random() * 0.16);
        const colors = ['#fef08a', '#fb7185', '#4ade80', '#fde047', '#ffffff'];
        for (let i = 0; i < 18; i++) {
          const ang = (Math.PI * 2 * i) / 18;
          const spd = 1.2 + Math.random() * 1.9;
          fireworks.push({ x: fx, y: fy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, color: colors[i % colors.length], alpha: 1 });
        }
      }

      function spawnSparkles(x, y, count = 20) {
        const colors = ['#fef08a', '#fde047', '#fb7185', '#4ade80', '#ffffff'];
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count;
          const spd = 1.1 + Math.random() * 2.3;
          sparkles.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 0.5, r: 2 + Math.random() * 2, color: colors[i % colors.length], alpha: 1 });
        }
      }

      function drawDinnerPenguin(c, x, y, scale, isBarca) {
        const s = safePos(scale, 0.85, 0.4);
        c.save();
        c.translate(x, y);
        c.scale(s, s);

        c.fillStyle = 'rgba(0, 0, 0, 0.35)';
        c.beginPath();
        c.ellipse(0, 29, 17, 4.8, 0, 0, Math.PI * 2);
        c.fill();

        const bGrad = c.createRadialGradient(-4, -14, 4, 0, 4, 30);
        bGrad.addColorStop(0, '#334155');
        bGrad.addColorStop(0.65, '#1e293b');
        bGrad.addColorStop(1, '#0f172a');
        c.fillStyle = bGrad;
        c.beginPath();
        c.ellipse(0, 10, 18, 19.5, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#f8fafc';
        c.beginPath();
        c.ellipse(0, 12, 11.8, 13.5, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = bGrad;
        c.beginPath();
        c.arc(0, -17, 15.8, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#ffffff';
        c.beginPath();
        c.ellipse(-4.6, -17, 6.6, 8, -0.08, 0, Math.PI * 2);
        c.ellipse(4.6, -17, 6.6, 8, 0.08, 0, Math.PI * 2);
        c.fill();

        if (!isBarca) {
          c.save();
          c.translate(7.5, -31.5);
          c.rotate(0.24);
          c.fillStyle = '#15803d';
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(-8, -6, -9.5, -1);
          c.quadraticCurveTo(-8, 4, 0, 0);
          c.moveTo(0, 0);
          c.quadraticCurveTo(8, -6, 9.5, -1);
          c.quadraticCurveTo(8, 4, 0, 0);
          c.fill();
          c.fillStyle = '#4ade80';
          c.beginPath();
          c.arc(0, 0, 2.2, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }

        c.strokeStyle = '#0f172a';
        c.lineWidth = 2;
        c.lineCap = 'round';
        c.beginPath();
        c.arc(-5, -18, 2.7, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();
        c.beginPath();
        c.arc(5, -18, 2.7, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();

        c.fillStyle = 'rgba(251, 113, 133, 0.68)';
        c.beginPath();
        c.ellipse(-8.2, -14, 3.2, 2, 0, 0, Math.PI * 2);
        c.ellipse(8.2, -14, 3.2, 2, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#fb923c';
        c.beginPath();
        c.ellipse(0, -13.5, 4.2, 2.7, 0, 0, Math.PI * 2);
        c.fill();

        const pColor = isBarca ? '#1d4ed8' : '#15803d';
        const sColor = isBarca ? '#dc2626' : '#f8fafc';
        c.save();
        c.beginPath();
        c.roundRect(-16, -5, 32, 7.5, 3.8);
        c.clip();
        for (let bx = -18; bx < 18; bx += 6) {
          c.fillStyle = Math.floor((bx + 18) / 6) % 2 === 0 ? pColor : sColor;
          c.fillRect(bx, -5.5, 6.2, 8.8);
        }
        c.restore();

        if (isCompleted) {
          const dir = isBarca ? 1 : -1;
          c.save();
          c.translate(dir * 20, -2);
          c.rotate(dir * 0.25);
          c.strokeStyle = '#fde68a';
          c.lineWidth = 1.6;
          c.fillStyle = 'rgba(254, 240, 138, 0.85)';
          c.beginPath();
          c.moveTo(-5, -8);
          c.lineTo(5, -8);
          c.lineTo(3, 0);
          c.lineTo(-3, 0);
          c.closePath();
          c.fill();
          c.stroke();
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(0, 8);
          c.moveTo(-4, 8);
          c.lineTo(4, 8);
          c.stroke();
          c.restore();
        }

        c.restore();
      }

      function showToast(title, desc) {
        if (toastTitle) toastTitle.textContent = title;
        if (toastDesc) toastDesc.innerHTML = desc;
        if (stageToast) {
          stageToast.classList.remove('visible');
          void stageToast.offsetWidth;
          stageToast.classList.add('visible');
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => stageToast.classList.remove('visible'), 4400);
        }
      }

      function triggerToast() {
        const rect = stageCard.getBoundingClientRect();
        const w = rect.width || 340;
        const h = rect.height || 357;

        if (step < TOASTS.length) {
          const item = TOASTS[step];
          step++;
          if (counterText) counterText.textContent = `${step}/5`;
          if (courseDots[step - 1]) courseDots[step - 1].classList.add('lit');
          if (penguinSpeech) penguinSpeech.innerHTML = PENGUIN_SPEECHES[step - 1];

          spawnSparkles(w * 0.5, h * 0.62, 24);
          showToast(item.title, item.desc);

          if (toastsSection) { toastsSection.classList.remove('hidden'); toastsSection.style.display = 'flex'; }
          if (toastsList) {
            const card = document.createElement('div');
            card.style.cssText = 'border-radius:16px;background:rgba(255,255,255,0.06);border:1px solid rgba(253,230,138,0.35);padding:10px 16px;text-align:left;';
            card.innerHTML = `<div class="font-cinzel" style="font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#fde047;">${item.icon} ${item.title}</div><p class="font-serif-romantic" style="font-style:italic;font-size:16px;color:#fffaf0;margin:2px 0 0;">${item.desc}</p>`;
            toastsList.appendChild(card);
          }

          const finished = step === TOASTS.length;
          playChime(finished);

          if (!finished) {
            if (btnToast) btnToast.textContent = COURSE_LABELS[step];
          } else {
            isCompleted = true;
            initWindowLanterns();
            spawnWindowFirework();
            spawnWindowFirework();
            setTimeout(spawnWindowFirework, 260);
            stageCard.classList.add('lit-complete');
            if (btnToast) btnToast.textContent = '¡Cena servida y brindis listo! 🥂🎄';
            setTimeout(() => {
              if (finaleSection) {
                finaleSection.classList.remove('hidden');
                finaleSection.style.display = 'flex';
                finaleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }, 600);
          }
        } else {
          spawnWindowFirework();
          playChime(true);
        }
      }

      function resetDinner() {
        step = 0;
        isCompleted = false;
        finTapCount = 0;
        stageCard.classList.remove('lit-complete');
        if (counterText) counterText.textContent = '0/5';
        if (btnToast) btnToast.textContent = COURSE_LABELS[0];
        if (penguinSpeech) penguinSpeech.innerHTML = '“¡Bienvenida, mi amor! Ya te estaba esperando. Pasa y siéntate conmigo para disfrutar nuestra primera cena de Nochebuena…”';
        courseDots.forEach((d) => d.classList.remove('lit'));
        if (toastsList) toastsList.innerHTML = '';
        if (toastsSection) { toastsSection.classList.add('hidden'); toastsSection.style.display = 'none'; }
        if (finaleSection) { finaleSection.classList.add('hidden'); finaleSection.style.display = 'none'; }
        if (secretGate) secretGate.classList.remove('hidden');
        if (secretDoorsBox) { secretDoorsBox.classList.add('hidden'); secretDoorsBox.style.display = 'none'; }
        if (secretCodeInput) secretCodeInput.value = '';
        syncSecretSlots();
        if (stageToast) stageToast.classList.remove('visible');
        if (statusFeedback) statusFeedback.classList.add('hidden');
      }

      // Descargar Carta de Navidad en PNG (usa la segunda imagen subida: img/puerta24-carta.jpg)
      if (btnDownloadLetter) {
        btnDownloadLetter.addEventListener('click', async () => {
          try {
            playChime(false);
            const cartaImg = await loadSafeCanvasImage('img/puerta24-carta.jpg', 'img/puerta24-carta.jpg');
            const post = document.createElement('canvas');
            if (cartaImg && cartaImg.naturalWidth > 0) {
              post.width = cartaImg.naturalWidth;
              post.height = cartaImg.naturalHeight;
              const pCtx = post.getContext('2d');
              if (pCtx) pCtx.drawImage(cartaImg, 0, 0);
            } else {
              post.width = 900;
              post.height = 1160;
              const pCtx = post.getContext('2d');
              if (pCtx) pCtx.drawImage(canvas, 0, 0, 900, 1160);
            }
            const exported = await exportDay18PostalCanvasToPng(post);
            const link = document.createElement('a');
            link.download = 'Carta_Primera_Nochebuena_PS.png';
            link.href = exported.url;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            if (exported.isObjectUrl) setTimeout(() => URL.revokeObjectURL(exported.url), 12000);
            if (statusFeedback) {
              statusFeedback.textContent = '¡Carta de Navidad descargada! 💌✨';
              statusFeedback.classList.remove('hidden');
            }
          } catch {
            if (statusFeedback) {
              statusFeedback.textContent = 'No se pudo descargar el PNG en este entorno.';
              statusFeedback.classList.remove('hidden');
            }
          }
        });
      }

      if (btnDownloadCard) {
        btnDownloadCard.addEventListener('click', async () => {
          try {
            playChime(false);
            const postalImg = await loadSafeCanvasImage('img/puerta24-postal.jpg', 'img/puerta24-postal.jpg');
            const post = document.createElement('canvas');
            if (postalImg && postalImg.naturalWidth > 0) {
              post.width = postalImg.naturalWidth;
              post.height = postalImg.naturalHeight;
              const pCtx = post.getContext('2d');
              if (pCtx) pCtx.drawImage(postalImg, 0, 0);
            } else {
              post.width = 900;
              post.height = 1140;
              const pCtx = post.getContext('2d');
              pCtx.fillStyle = '#180a08';
              pCtx.fillRect(0, 0, 900, 1140);
              pCtx.drawImage(canvas, 190, 160, 520, 520);
            }

            const exported = await exportDay18PostalCanvasToPng(post);
            const link = document.createElement('a');
            link.download = 'Postal_Nochebuena_Velas_PS.png';
            link.href = exported.url;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            if (exported.isObjectUrl) setTimeout(() => URL.revokeObjectURL(exported.url), 12000);
            if (statusFeedback) {
              statusFeedback.textContent = '¡Postal de Nochebuena descargada! 🖼️✨';
              statusFeedback.classList.remove('hidden');
            }
          } catch {
            if (statusFeedback) {
              statusFeedback.textContent = 'No se pudo descargar el PNG en este entorno.';
              statusFeedback.classList.remove('hidden');
            }
          }
        });
      }

      if (btnToast) btnToast.addEventListener('click', triggerToast);
      stageCard.addEventListener('click', triggerToast);
      if (btnReplay) btnReplay.addEventListener('click', resetDinner);
      if (resetBtn) resetBtn.addEventListener('click', resetDinner);

      stageCard._day24Render = function (nowMs) {
        const rect = stageCard.getBoundingClientRect();
        const w = safePos(rect.width, 340, 40);
        const h = safePos(rect.height, 357, 40);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        ctx.clearRect(0, 0, w, h);

        const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.5, h * 0.9);
        bg.addColorStop(0, '#4a2217');
        bg.addColorStop(0.55, '#26100d');
        bg.addColorStop(1, '#120705');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#166534';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.05);
        ctx.quadraticCurveTo(w * 0.5, h * 0.12, w, h * 0.05);
        ctx.stroke();
        const bCols = ['#fef08a', '#fb7185', '#4ade80'];
        for (let i = 1; i <= 9; i++) {
          const t = i / 10;
          const bx = w * t;
          const by = (1 - t) * (1 - t) * (h * 0.05) + 2 * (1 - t) * t * (h * 0.12) + t * t * (h * 0.05);
          ctx.fillStyle = bCols[i % 3];
          ctx.globalAlpha = 0.65 + 0.35 * Math.sin(nowMs * 0.005 + i);
          ctx.beginPath();
          ctx.arc(bx, by + 3, 3.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }

        const winX = w * 0.08, winY = h * 0.11, winW = w * 0.32, winH = h * 0.28;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(winX, winY, winW, winH, 10);
        ctx.fillStyle = '#0b142c';
        ctx.fill();
        ctx.clip();

        ctx.fillStyle = '#fef9c3';
        ctx.beginPath();
        ctx.arc(winX + winW * 0.72, winY + winH * 0.26, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0b142c';
        ctx.beginPath();
        ctx.arc(winX + winW * 0.66, winY + winH * 0.23, 10, 0, Math.PI * 2);
        ctx.fill();

        for (let i = 0; i < 16; i++) {
          const sx = winX + ((i * 37) % 90) / 90 * winW;
          const sy = winY + ((i * 53) % 90) / 90 * winH;
          ctx.fillStyle = 'rgba(255,255,255,0.8)';
          ctx.beginPath();
          ctx.arc(sx, sy, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }

        [0.18, 0.42, 0.82].forEach((px, idx) => {
          const tx = winX + winW * px;
          const ty = winY + winH;
          const th = idx === 1 ? 28 : 22;
          ctx.fillStyle = '#064e3b';
          ctx.beginPath();
          ctx.moveTo(tx, ty - th);
          ctx.lineTo(tx - 10, ty);
          ctx.lineTo(tx + 10, ty);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.moveTo(tx, ty - th);
          ctx.lineTo(tx - 5, ty - th * 0.5);
          ctx.lineTo(tx + 5, ty - th * 0.5);
          ctx.closePath();
          ctx.fill();
        });

        for (let i = 0; i < 14; i++) {
          const fx = winX + ((i * 29 + nowMs * 0.012) % 100) / 100 * winW;
          const fy = winY + ((i * 41 + nowMs * 0.025) % 100) / 100 * winH;
          ctx.fillStyle = 'rgba(255,255,255,0.72)';
          ctx.beginPath();
          ctx.arc(fx, fy, 1.2 + (i % 2) * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }

        if (isCompleted) {
          lanterns.forEach((ln) => {
            ln.y -= ln.speed;
            if (ln.y < -0.1) ln.y = 1.05;
            ctx.fillStyle = '#fde047';
            ctx.beginPath();
            ctx.roundRect(winX + ln.x * winW - 4, winY + ln.y * winH - 5, 8, 10, 2);
            ctx.fill();
          });
        }
        ctx.restore();

        ctx.strokeStyle = '#8c5332';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(winX, winY, winW, winH, 10);
        ctx.stroke();
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(winX + winW * 0.5, winY);
        ctx.lineTo(winX + winW * 0.5, winY + winH);
        ctx.moveTo(winX, winY + winH * 0.5);
        ctx.lineTo(winX + winW, winY + winH * 0.5);
        ctx.stroke();

        const fpX = w * 0.62, fpY = h * 0.14, fpW = w * 0.30, fpH = h * 0.29;
        ctx.fillStyle = '#5a2d18';
        ctx.beginPath();
        ctx.roundRect(fpX, fpY, fpW, fpH, 8);
        ctx.fill();
        ctx.fillStyle = '#7c3f21';
        ctx.beginPath();
        ctx.roundRect(fpX - 8, fpY - 4, fpW + 16, 10, 4);
        ctx.fill();
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(fpX + fpW * 0.5, fpY - 14, 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#e11d48';
        ctx.beginPath();
        ctx.arc(fpX + fpW * 0.5, fpY - 6, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1d4ed8';
        ctx.fillRect(fpX + 10, fpY + 4, 9, 16);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(fpX + 10, fpY + 14, 12, 6);
        ctx.fillStyle = '#15803d';
        ctx.fillRect(fpX + fpW - 22, fpY + 4, 9, 16);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(fpX + fpW - 22, fpY + 14, 12, 6);
        ctx.fillStyle = '#1a0b07';
        ctx.beginPath();
        ctx.roundRect(fpX + fpW * 0.16, fpY + fpH * 0.34, fpW * 0.68, fpH * 0.66, [14, 14, 0, 0]);
        ctx.fill();

        ctx.save();
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 6.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(fpX + fpW * 0.28, fpY + fpH * 0.9);
        ctx.lineTo(fpX + fpW * 0.72, fpY + fpH * 0.78);
        ctx.moveTo(fpX + fpW * 0.72, fpY + fpH * 0.9);
        ctx.lineTo(fpX + fpW * 0.28, fpY + fpH * 0.78);
        ctx.stroke();
        ctx.restore();

        const fireR = 16 + Math.sin(nowMs * 0.01) * 3;
        const fGrad = ctx.createRadialGradient(fpX + fpW * 0.5, fpY + fpH * 0.84, 3, fpX + fpW * 0.5, fpY + fpH * 0.84, fireR * 1.4);
        fGrad.addColorStop(0, '#fef08a');
        fGrad.addColorStop(0.5, '#f97316');
        fGrad.addColorStop(1, 'rgba(234,88,12,0)');
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.arc(fpX + fpW * 0.5, fpY + fpH * 0.84, fireR * 1.4, 0, Math.PI * 2);
        ctx.fill();

        const pScale = safePos(w / 345, 0.96, 0.56);
        const penY = h * 0.55;
        drawDinnerPenguin(ctx, w * 0.34, penY, pScale, true);
        drawDinnerPenguin(ctx, w * 0.66, penY, pScale, false);

        if (isCompleted) {
          const pulse = 1 + Math.sin(nowMs * 0.008) * 0.1;
          ctx.save();
          ctx.translate(w * 0.5, h * 0.44);
          ctx.scale(pulse, pulse);
          ctx.font = `${Math.round(w * 0.068)}px serif`;
          ctx.textAlign = 'center';
          ctx.fillText('✨🥂✨', 0, 0);
          ctx.restore();

          ctx.save();
          const bW = Math.min(w * 0.62, 220);
          const bH = 30;
          const bX = w * 0.5 - bW / 2;
          const bY = h * 0.31;
          ctx.fillStyle = 'rgba(42, 16, 12, 0.92)';
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(bX, bY, bW, bH, 15);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#fef08a';
          ctx.font = `italic 700 ${Math.round(w * 0.044)}px "Cormorant Garamond", Georgia, serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('¡Te pinguiamo! ❤️', w * 0.5, bY + bH / 2 + 1);
          ctx.restore();
        }

        ctx.fillStyle = '#4d1414';
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.61, w * 0.84, h * 0.24, 18);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'rgba(127, 29, 29, 0.72)';
        ctx.fillRect(w * 0.39, h * 0.61, w * 0.22, h * 0.24);

        ctx.fillStyle = '#fffaf0';
        ctx.fillRect(w * 0.5 - 4.5, h * 0.54, 9, 22);
        const cGlow = ctx.createRadialGradient(w * 0.5, h * 0.52, 2, w * 0.5, h * 0.52, 34);
        cGlow.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
        cGlow.addColorStop(0.5, 'rgba(245, 158, 11, 0.28)');
        cGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = cGlow;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.525, 3.8, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(w * 0.5, h * 0.625);
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.ellipse(-9, 1, 8, 3.5, -0.3, 0, Math.PI * 2);
        ctx.ellipse(9, 1, 8, 3.5, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e11d48';
        ctx.beginPath();
        ctx.arc(-2.5, 0, 2.4, 0, Math.PI * 2);
        ctx.arc(2.5, 0, 2.4, 0, Math.PI * 2);
        ctx.arc(0, 2.6, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        [w * 0.28, w * 0.72].forEach((px, idx) => {
          const napX = idx === 0 ? px - 36 : px + 26;
          ctx.fillStyle = '#f5ebe0';
          ctx.beginPath();
          ctx.roundRect(napX, h * 0.695, 10, 18, 2);
          ctx.fill();
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(px - 28, h * 0.695);
          ctx.lineTo(px - 28, h * 0.74);
          ctx.moveTo(px + 28, h * 0.695);
          ctx.lineTo(px + 28, h * 0.74);
          ctx.stroke();

          ctx.fillStyle = '#fffaf0';
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(px, h * 0.72, 24, 11, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          if (step >= 1) {
            ctx.fillStyle = '#16a34a';
            ctx.beginPath();
            ctx.ellipse(px, h * 0.72, 13, 6, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          if (step >= 2) {
            ctx.fillStyle = '#fef2f2';
            ctx.beginPath();
            ctx.ellipse(px, h * 0.71, 20, 8.5, 0, 0, Math.PI * 2);
            ctx.fill();
            [
              { dx: -9, dy: -2, col: '#fb7185' },
              { dx: 0, dy: -3, col: '#fda4af' },
              { dx: 8, dy: -1, col: '#fb7185' },
              { dx: -4, dy: 2, col: '#ef4444' },
              { dx: 5, dy: 2, col: '#e11d48' }
            ].forEach((bit) => {
              ctx.fillStyle = bit.col;
              ctx.beginPath();
              ctx.arc(px + bit.dx, h * 0.71 + bit.dy, 3.2, 0, Math.PI * 2);
              ctx.fill();
            });
            ctx.fillStyle = '#16a34a';
            [
              { dx: -6, dy: -3 },
              { dx: 3, dy: -1 },
              { dx: 9, dy: -2 },
              { dx: -1, dy: 3 }
            ].forEach((herb) => {
              ctx.beginPath();
              ctx.arc(px + herb.dx, h * 0.71 + herb.dy, 1.5, 0, Math.PI * 2);
              ctx.fill();
            });
            ctx.fillStyle = '#bef264';
            ctx.strokeStyle = '#4d7c0f';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(px + 18, h * 0.695, 5.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#f59e0b';
            ctx.strokeStyle = '#b45309';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.ellipse(px - 22, h * 0.735, 7, 3.5, -0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }

          if (step >= 3) {
            const gx = idx === 0 ? px + 40 : px - 40;
            const gy = h * 0.665;
            ctx.strokeStyle = 'rgba(254, 240, 138, 0.92)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(gx, gy + 6);
            ctx.lineTo(gx, gy + 18);
            ctx.moveTo(gx - 5, gy + 18);
            ctx.lineTo(gx + 5, gy + 18);
            ctx.stroke();
            ctx.fillStyle = '#fde047';
            ctx.beginPath();
            ctx.moveTo(gx - 6, gy - 6);
            ctx.lineTo(gx + 6, gy - 6);
            ctx.quadraticCurveTo(gx + 5, gy + 6, gx, gy + 6);
            ctx.quadraticCurveTo(gx - 5, gy + 6, gx - 6, gy - 6);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        });

        if (step >= 4) {
          ctx.fillStyle = '#fffaf0';
          ctx.strokeStyle = '#fde68a';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(w * 0.5 - 15, h * 0.72, 30, 15, 5);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#e11d48';
          ctx.beginPath();
          ctx.arc(w * 0.5, h * 0.715, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }

        if (Math.random() < (isCompleted ? 0.08 : 0.025)) {
          hearts.push({ x: w * (0.36 + Math.random() * 0.28), y: h * 0.54, vy: -(0.7 + Math.random() * 0.7), glyph: Math.random() > 0.35 ? '💛' : '❤️', alpha: 1 });
        }
        hearts = hearts.filter((fh) => fh.alpha > 0.03);
        hearts.forEach((fh) => {
          fh.y += fh.vy;
          fh.alpha *= 0.98;
          ctx.save();
          ctx.globalAlpha = fh.alpha;
          ctx.font = '15px serif';
          ctx.textAlign = 'center';
          ctx.fillText(fh.glyph, fh.x, fh.y);
          ctx.restore();
        });

        sparkles = sparkles.filter((sp) => sp.alpha > 0.04);
        sparkles.forEach((sp) => {
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.alpha *= 0.93;
          ctx.save();
          ctx.globalAlpha = sp.alpha;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        fireworks = fireworks.filter((fw) => fw.alpha > 0.04);
        fireworks.forEach((fw) => {
          fw.x += fw.vx;
          fw.y += fw.vy;
          fw.alpha *= 0.94;
          ctx.save();
          ctx.globalAlpha = fw.alpha;
          ctx.fillStyle = fw.color;
          ctx.beginPath();
          ctx.arc(fw.x, fw.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        if (isCompleted) {
          fireworkTimer++;
          if (fireworkTimer > 42) {
            fireworkTimer = 0;
            spawnWindowFirework();
          }
        }

        ctx.fillStyle = '#fde68a';
        ctx.font = `italic 700 ${Math.round(w * 0.044)}px "Cormorant Garamond", Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText(isCompleted ? '¡Feliz Primera Nochebuena! • P + S' : `Tiempos servidos: ${step}/5`, w * 0.5, h * 0.92);
      };
    }

    stopDay24Loops();
    if (bgCanvas && bgCtx) {
      bgCanvas.width = window.innerWidth;
      bgCanvas.height = window.innerHeight;
      const bgStars = Array.from({ length: 68 }, () => ({
        x: Math.random() * bgCanvas.width,
        y: Math.random() * bgCanvas.height,
        r: 0.7 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.012 + Math.random() * 0.02,
        gold: Math.random() > 0.45
      }));
      function animateBg() {
        bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
        for (const s of bgStars) {
          s.phase += s.speed;
          const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
          bgCtx.beginPath();
          bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          bgCtx.fillStyle = s.gold ? `rgba(253, 224, 71, ${a})` : `rgba(255, 250, 240, ${a})`;
          bgCtx.fill();
        }
        day24BgRaf = requestAnimationFrame(animateBg);
      }
      day24BgRaf = requestAnimationFrame(animateBg);
    }
    function loop(nowMs) {
      if (stageCard._day24Render) stageCard._day24Render(nowMs);
      day24SceneRaf = requestAnimationFrame(loop);
    }
    day24SceneRaf = requestAnimationFrame(loop);
  }

  let day25Initialized = false;
  let day25SceneRaf = null;
  let day25BgRaf = null;

  function stopDay25Loops() {
    if (day25SceneRaf) {
      cancelAnimationFrame(day25SceneRaf);
      day25SceneRaf = null;
    }
    if (day25BgRaf) {
      cancelAnimationFrame(day25BgRaf);
      day25BgRaf = null;
    }
  }

  function openDay25GiftsView() {
    const stageCard = document.getElementById('day25-stage-card');
    const canvas = document.getElementById('day25-tree-canvas');
    if (!stageCard || !canvas) return;
    const ctx = canvas.getContext('2d');
    const bgCanvas = document.getElementById('day25-bg-snow');
    const bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null;

    if (!day25Initialized) {
      day25Initialized = true;
      const GIFTS = [
        { icon: '🎬', title: 'Regalo 1 • Pijama y Pelis', desc: 'Un cupón de pijama y pelis (tú eliges la película y yo las palomitas).', boxColor: '#be123c', ribbon: '#fef08a', xNorm: 0.22, yNorm: 0.78 },
        { icon: '🤗', title: 'Regalo 2 • Abrazo Eterno', desc: 'Un abrazo recargable de por vida (sin fecha de vencimiento).', boxColor: '#15803d', ribbon: '#fde68a', xNorm: 0.36, yNorm: 0.80 },
        { icon: '☕', title: 'Regalo 3 • Tarde de Café', desc: 'Una tarde de chisme y café/chocolate caliente.', boxColor: '#1d4ed8', ribbon: '#fef08a', xNorm: 0.50, yNorm: 0.77 },
        { icon: '✨', title: 'Regalo 4 • Un “Sí” para el 2027', desc: 'Un “sí” automático para cualquier plan bonito en el 2027.', boxColor: '#b45309', ribbon: '#fffbeb', xNorm: 0.64, yNorm: 0.80 },
        { icon: '💌', title: 'Regalo 5 • Carta de Feliz Navidad', desc: '“Feliz Navidad, amorcito. Gracias por ser mi regalo más bonito de todo el año. Te pinguiamo muchísimo.” — Tu pinguibaby ❤️', boxColor: '#9f1239', ribbon: '#fde047', xNorm: 0.78, yNorm: 0.78 }
      ];

      const stageToast = document.getElementById('day25-stage-toast');
      const toastTitle = document.getElementById('day25-toast-title');
      const toastDesc = document.getElementById('day25-toast-desc');
      const giftDots = document.querySelectorAll('#day25-gift-track .gift-dot');
      const counterText = document.getElementById('day25-counter-text');
      const btnOpenGift = document.getElementById('day25-btn-open-gift');
      const btnSound = document.getElementById('day25-btn-sound');
      const giftsSection = document.getElementById('day25-gifts-section');
      const giftsList = document.getElementById('day25-gifts-list');
      const receiptSection = document.getElementById('day25-receipt-section');
      const btnDownloadReceipt = document.getElementById('day25-btn-download-receipt');
      const btnWhatsapp = document.getElementById('day25-btn-whatsapp');
      const btnReplay = document.getElementById('day25-btn-replay');
      const statusFeedback = document.getElementById('day25-status-feedback');
      const magicEnvelopeBox = document.getElementById('day25-magic-envelope-box');
      const hpLetterCard = document.getElementById('day25-hp-letter-card');
      const btnSealOpenHP = document.getElementById('day25-btn-seal-open-hp');
      const btnOpenHP = document.getElementById('day25-btn-open-hp');
      const btnCloseHP = document.getElementById('day25-btn-close-hp');
      const backBtn = document.getElementById('day25-fs-back-btn');
      const resetBtn = document.getElementById('day25-fs-reset-btn');

      if (backBtn) backBtn.addEventListener('click', closeModal);

      let openedCount = 0;
      let openedFlags = GIFTS.map(() => false);
      let isCompleted = false;
      let soundEnabled = true;
      let toastTimer = null;
      let sparkles = [];
      let hearts = [];

      function playChime(isFinal = false) {
        if (!soundEnabled) return;
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          const aCtx = new AudioCtx();
          const now = aCtx.currentTime;
          const freqs = isFinal ? [523.25, 659.25, 783.99, 1046.5, 1318.51] : [659.25, 880, 1174.66];
          freqs.forEach((f, idx) => {
            const osc = aCtx.createOscillator();
            const gain = aCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, now + idx * 0.08);
            gain.gain.setValueAtTime(0.001, now + idx * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.075, now + idx * 0.08 + 0.025);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.72);
            osc.connect(gain);
            gain.connect(aCtx.destination);
            osc.start(now + idx * 0.08);
            osc.stop(now + idx * 0.08 + 0.78);
          });
        } catch {}
      }

      if (btnSound) {
        btnSound.addEventListener('click', (e) => {
          e.stopPropagation();
          soundEnabled = !soundEnabled;
          btnSound.textContent = soundEnabled ? '🔔' : '🔕';
        });
      }

      function openMagicHP() {
        playChime(true);
        if (magicEnvelopeBox) magicEnvelopeBox.classList.add('hidden');
        if (hpLetterCard) {
          hpLetterCard.classList.remove('hidden');
          hpLetterCard.style.display = 'flex';
        }
      }

      function closeMagicHP() {
        if (hpLetterCard) {
          hpLetterCard.classList.add('hidden');
          hpLetterCard.style.display = 'none';
        }
        if (magicEnvelopeBox) magicEnvelopeBox.classList.remove('hidden');
      }

      if (btnOpenHP) btnOpenHP.addEventListener('click', openMagicHP);
      if (btnSealOpenHP) btnSealOpenHP.addEventListener('click', openMagicHP);
      if (btnCloseHP) btnCloseHP.addEventListener('click', closeMagicHP);

      const waMsg = '🎄🎁 ¡Ya abrí los 5 regalos bajo el árbol de la Puerta 25! (P + S)\n1. Cupón de pijama y pelis\n2. Abrazo recargable de por vida\n3. Tarde de chisme y café/chocolate\n4. Un “sí” automático en el 2027\n5. Carta de Feliz Navidad\n¡Te pinguiamo, tu pinguibaby! 💛✨';
      if (btnWhatsapp) {
        const encoded = encodeDay18WhatsappTextWithEmojis(waMsg);
        const phoneClean = String(WHATSAPP_PHONE || '').replace(/\D/g, '');
        const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        const base = isMobile ? 'https://api.whatsapp.com/send/' : 'https://web.whatsapp.com/send';
        btnWhatsapp.href = phoneClean
          ? `${base}?phone=${phoneClean}&text=${encoded}`
          : `${base}?text=${encoded}`;
      }

      function safePos(v, fallback = 1, minVal = 0.4) {
        if (typeof v !== 'number' || !Number.isFinite(v)) return Math.max(minVal, fallback);
        return v < minVal ? Math.max(minVal, fallback) : v;
      }

      function spawnSparkles(x, y, count = 24) {
        const colors = ['#fef08a', '#fde047', '#fb7185', '#4ade80', '#ffffff'];
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count;
          const spd = 1.2 + Math.random() * 2.6;
          sparkles.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 0.8, r: 2 + Math.random() * 2.2, color: colors[i % colors.length], alpha: 1 });
        }
      }

      function drawPenguin(c, x, y, scale, isBarca) {
        const s = safePos(scale, 0.72, 0.4);
        c.save();
        c.translate(x, y);
        c.scale(s, s);

        c.fillStyle = 'rgba(0,0,0,0.35)';
        c.beginPath();
        c.ellipse(0, 27, 15, 4, 0, 0, Math.PI * 2);
        c.fill();

        const bGrad = c.createRadialGradient(-4, -14, 3, 0, 4, 28);
        bGrad.addColorStop(0, '#334155');
        bGrad.addColorStop(0.65, '#1e293b');
        bGrad.addColorStop(1, '#0f172a');
        c.fillStyle = bGrad;
        c.beginPath();
        c.ellipse(0, 9, 15.5, 17, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#f8fafc';
        c.beginPath();
        c.ellipse(0, 11, 10.5, 12, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = bGrad;
        c.beginPath();
        c.arc(0, -16, 14, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#ffffff';
        c.beginPath();
        c.ellipse(-4.2, -16, 5.8, 7.2, -0.08, 0, Math.PI * 2);
        c.ellipse(4.2, -16, 5.8, 7.2, 0.08, 0, Math.PI * 2);
        c.fill();

        if (!isBarca) {
          c.save();
          c.translate(6.5, -28.5);
          c.rotate(0.24);
          c.fillStyle = '#15803d';
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(-7, -5.5, -8.5, -1);
          c.quadraticCurveTo(-7, 4, 0, 0);
          c.moveTo(0, 0);
          c.quadraticCurveTo(7, -5.5, 8.5, -1);
          c.quadraticCurveTo(7, 4, 0, 0);
          c.fill();
          c.fillStyle = '#4ade80';
          c.beginPath();
          c.arc(0, 0, 2, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }

        c.strokeStyle = '#0f172a';
        c.lineWidth = 1.9;
        c.lineCap = 'round';
        c.beginPath();
        c.arc(-4.6, -17, 2.4, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();
        c.beginPath();
        c.arc(4.6, -17, 2.4, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();

        c.fillStyle = 'rgba(251, 113, 133, 0.68)';
        c.beginPath();
        c.ellipse(-7.4, -13.5, 2.8, 1.8, 0, 0, Math.PI * 2);
        c.ellipse(7.4, -13.5, 2.8, 1.8, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#fb923c';
        c.beginPath();
        c.ellipse(0, -13, 3.8, 2.4, 0, 0, Math.PI * 2);
        c.fill();

        const pColor = isBarca ? '#1d4ed8' : '#15803d';
        const sColor = isBarca ? '#dc2626' : '#f8fafc';
        c.save();
        c.beginPath();
        c.roundRect(-14, -5, 28, 7, 3.5);
        c.clip();
        for (let bx = -16; bx < 16; bx += 5.5) {
          c.fillStyle = Math.floor((bx + 16) / 5.5) % 2 === 0 ? pColor : sColor;
          c.fillRect(bx, -5.5, 5.8, 8);
        }
        c.restore();

        c.restore();
      }

      function drawGiftBox(c, x, y, gift, isOpened, isNext, nowMs) {
        c.save();
        const pulse = isNext ? 1 + Math.sin(nowMs * 0.008) * 0.09 : 1;
        c.translate(x, y);
        c.scale(pulse, pulse);

        c.fillStyle = 'rgba(0, 0, 0, 0.35)';
        c.beginPath();
        c.ellipse(0, 18, 22, 6, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = gift.boxColor;
        c.strokeStyle = '#fde68a';
        c.lineWidth = isNext ? 2 : 1.2;
        c.beginPath();
        c.roundRect(-19, -8, 38, 26, 5);
        c.fill();
        c.stroke();

        c.fillStyle = gift.ribbon;
        c.fillRect(-4, -8, 8, 26);

        if (!isOpened) {
          c.fillStyle = gift.boxColor;
          c.beginPath();
          c.roundRect(-21, -16, 42, 10, 4);
          c.fill();
          c.stroke();
          c.fillStyle = gift.ribbon;
          c.fillRect(-4, -16, 8, 10);

          c.fillStyle = gift.ribbon;
          c.beginPath();
          c.ellipse(-7, -20, 7, 4, -0.35, 0, Math.PI * 2);
          c.ellipse(7, -20, 7, 4, 0.35, 0, Math.PI * 2);
          c.fill();
        } else {
          c.save();
          c.font = '20px serif';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillText(gift.icon, 0, -22 + Math.sin(nowMs * 0.006) * 3);
          c.restore();
        }

        c.restore();
      }

      function showToast(title, desc) {
        if (toastTitle) toastTitle.textContent = title;
        if (toastDesc) toastDesc.textContent = desc;
        if (stageToast) {
          stageToast.classList.remove('visible');
          void stageToast.offsetWidth;
          stageToast.classList.add('visible');
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => stageToast.classList.remove('visible'), 4400);
        }
      }

      function openGiftByIndex(idx) {
        if (idx < 0 || idx >= GIFTS.length || openedFlags[idx]) return;
        const rect = stageCard.getBoundingClientRect();
        const w = rect.width || 340;
        const h = rect.height || 360;

        const gift = GIFTS[idx];
        openedFlags[idx] = true;
        openedCount = openedFlags.filter(Boolean).length;
        if (counterText) counterText.textContent = `${openedCount}/5`;
        if (giftDots[openedCount - 1]) giftDots[openedCount - 1].classList.add('lit');

        spawnSparkles(w * gift.xNorm, h * gift.yNorm - 10, 30);
        for (let k = 0; k < 3; k++) {
          hearts.push({ x: w * gift.xNorm + (k - 1) * 14, y: h * gift.yNorm - 20 - k * 6, vy: -(1 + k * 0.25), glyph: k === 1 ? '❤️' : '💛', alpha: 1 });
        }
        showToast(gift.title, gift.desc);

        if (giftsSection) { giftsSection.classList.remove('hidden'); giftsSection.style.display = 'flex'; }
        if (giftsList) {
          const card = document.createElement('div');
          card.style.cssText = 'border-radius:16px;background:rgba(255,255,255,0.08);border:1px solid rgba(253,230,138,0.45);padding:12px 16px;text-align:left;';
          card.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;"><div class="font-cinzel" style="font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#fde047;">${gift.icon} ${gift.title}</div><span style="font-size:9px;padding:2px 8px;border-radius:999px;background:rgba(252,211,77,0.15);border:1px solid rgba(253,230,138,0.3);color:#fde68a;font-weight:600;">Abierto ✨</span></div><p class="font-serif-romantic" style="font-style:italic;font-size:16px;color:#fffaf0;margin:4px 0 0;">${gift.desc}</p><div style="font-size:9.5px;color:rgba(254,215,170,0.75);margin-top:6px;">De: Tu pinguibaby 🐧 • Para: Mi amorcito ❤️</div>`;
          giftsList.appendChild(card);
        }

        const finished = openedCount === GIFTS.length;
        playChime(finished);

        if (!finished) {
          if (btnOpenGift) btnOpenGift.textContent = `🎁 Abrir Regalo (${openedCount + 1}/5)`;
        } else {
          isCompleted = true;
          stageCard.classList.add('completed');
          if (btnOpenGift) btnOpenGift.textContent = '¡Todos los regalos abiertos! 🎄❤️';
          setTimeout(() => {
            if (receiptSection) {
              receiptSection.classList.remove('hidden');
              receiptSection.style.display = 'flex';
              receiptSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 550);
        }
      }

      function openNextGift() {
        const nextIdx = openedFlags.indexOf(false);
        if (nextIdx !== -1) openGiftByIndex(nextIdx);
        else {
          const rect = stageCard.getBoundingClientRect();
          spawnSparkles((rect.width || 340) * 0.5, (rect.height || 360) * 0.5, 22);
          playChime(true);
        }
      }

      function handleStageTap(e) {
        const rect = stageCard.getBoundingClientRect();
        const tx = e.clientX - rect.left;
        const ty = e.clientY - rect.top;
        const w = rect.width || 340;
        const h = rect.height || 360;

        let hitIdx = -1;
        GIFTS.forEach((gift, idx) => {
          const gx = w * gift.xNorm;
          const gy = h * gift.yNorm;
          if (Math.abs(tx - gx) <= 28 && Math.abs(ty - gy) <= 32 && !openedFlags[idx]) hitIdx = idx;
        });

        if (hitIdx !== -1) openGiftByIndex(hitIdx);
        else openNextGift();
      }

      function resetGifts() {
        openedCount = 0;
        openedFlags = GIFTS.map(() => false);
        isCompleted = false;
        stageCard.classList.remove('completed');
        if (counterText) counterText.textContent = '0/5';
        if (btnOpenGift) btnOpenGift.textContent = '🎁 Abrir Regalo (1/5)';
        giftDots.forEach((d) => d.classList.remove('lit'));
        if (giftsList) giftsList.innerHTML = '';
        if (giftsSection) { giftsSection.classList.add('hidden'); giftsSection.style.display = 'none'; }
        if (receiptSection) { receiptSection.classList.add('hidden'); receiptSection.style.display = 'none'; }
        closeMagicHP();
        if (stageToast) stageToast.classList.remove('visible');
        if (statusFeedback) statusFeedback.classList.add('hidden');
      }

      // Descargar Carta y Vales de Navidad en PNG (usa la primera imagen subida: img/puerta25-carta.jpg)
      if (btnDownloadReceipt) {
        btnDownloadReceipt.addEventListener('click', async () => {
          try {
            playChime(false);
            const cartaImg = await loadSafeCanvasImage('img/puerta25-carta.jpg', 'img/puerta25-carta.jpg');
            const post = document.createElement('canvas');
            if (cartaImg && cartaImg.naturalWidth > 0) {
              post.width = cartaImg.naturalWidth;
              post.height = cartaImg.naturalHeight;
              const pCtx = post.getContext('2d');
              if (pCtx) pCtx.drawImage(cartaImg, 0, 0);
            } else {
              post.width = 900;
              post.height = 1160;
              const pCtx = post.getContext('2d');
              if (pCtx) pCtx.drawImage(canvas, 0, 0, 900, 1160);
            }
            const exported = await exportDay18PostalCanvasToPng(post);
            const link = document.createElement('a');
            link.download = 'Carta_Navidad_Puerta25_PS.png';
            link.href = exported.url;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            if (exported.isObjectUrl) setTimeout(() => URL.revokeObjectURL(exported.url), 12000);
            if (statusFeedback) {
              statusFeedback.textContent = '¡Carta y Vales de Navidad descargados en PNG! 🖼️✨';
              statusFeedback.classList.remove('hidden');
            }
          } catch {
            if (statusFeedback) {
              statusFeedback.textContent = 'No se pudo descargar el PNG en este entorno.';
              statusFeedback.classList.remove('hidden');
            }
          }
        });
      }

      if (btnOpenGift) btnOpenGift.addEventListener('click', openNextGift);
      stageCard.addEventListener('click', handleStageTap);
      if (btnReplay) btnReplay.addEventListener('click', resetGifts);
      if (resetBtn) resetBtn.addEventListener('click', resetGifts);

      stageCard._day25Render = function (nowMs) {
        const rect = stageCard.getBoundingClientRect();
        const w = safePos(rect.width, 340, 40);
        const h = safePos(rect.height, 360, 40);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        ctx.clearRect(0, 0, w, h);

        const bg = ctx.createRadialGradient(w * 0.5, h * 0.35, 10, w * 0.5, h * 0.5, h * 0.9);
        bg.addColorStop(0, '#4a2216');
        bg.addColorStop(0.6, '#24110c');
        bg.addColorStop(1, '#120705');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#3b1c12';
        ctx.fillRect(0, h * 0.72, w, h * 0.28);

        ctx.fillStyle = '#7f1d1d';
        ctx.strokeStyle = 'rgba(254, 215, 140, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.80, w * 0.43, h * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const fpX = w * 0.63, fpY = h * 0.24, fpW = w * 0.30, fpH = h * 0.42;
        ctx.fillStyle = '#5c2f1a';
        ctx.beginPath();
        ctx.roundRect(fpX, fpY, fpW, fpH, 8);
        ctx.fill();
        ctx.fillStyle = '#7c3f21';
        ctx.beginPath();
        ctx.roundRect(fpX - 8, fpY - 4, fpW + 16, 10, 4);
        ctx.fill();

        ctx.fillStyle = '#1d4ed8';
        ctx.fillRect(fpX + 10, fpY + 4, 9, 16);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(fpX + 10, fpY + 14, 12, 6);
        ctx.fillStyle = '#15803d';
        ctx.fillRect(fpX + fpW - 22, fpY + 4, 9, 16);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(fpX + fpW - 22, fpY + 14, 12, 6);

        ctx.fillStyle = '#1a0b07';
        ctx.beginPath();
        ctx.roundRect(fpX + fpW * 0.16, fpY + fpH * 0.46, fpW * 0.68, fpH * 0.54, [14, 14, 0, 0]);
        ctx.fill();
        const fGrad = ctx.createRadialGradient(fpX + fpW * 0.5, fpY + fpH * 0.85, 3, fpX + fpW * 0.5, fpY + fpH * 0.85, 24);
        fGrad.addColorStop(0, '#fef08a');
        fGrad.addColorStop(0.55, '#f97316');
        fGrad.addColorStop(1, 'rgba(234,88,12,0)');
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.arc(fpX + fpW * 0.5, fpY + fpH * 0.85, 24 + Math.sin(nowMs * 0.01) * 2.5, 0, Math.PI * 2);
        ctx.fill();

        const tx = w * 0.30;
        const baseY = h * 0.72;
        ctx.fillStyle = '#5c341d';
        ctx.fillRect(tx - 10, baseY - 20, 20, 24);

        const layers = [
          { y: baseY - 20, halfW: 66, h: 66 },
          { y: baseY - 62, halfW: 52, h: 60 },
          { y: baseY - 102, halfW: 36, h: 52 }
        ];
        layers.forEach((l) => {
          ctx.fillStyle = '#14532d';
          ctx.beginPath();
          ctx.moveTo(tx, l.y - l.h);
          ctx.lineTo(tx - l.halfW, l.y);
          ctx.lineTo(tx + l.halfW, l.y);
          ctx.closePath();
          ctx.fill();
        });

        ctx.fillStyle = '#fef08a';
        ctx.font = '28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⭐', tx, baseY - 160);

        const orbCols = ['#fef08a', '#fb7185', '#fde047', '#4ade80'];
        [
          { dx: -26, dy: -40 }, { dx: 24, dy: -48 }, { dx: 0, dy: -55 },
          { dx: -18, dy: -84 }, { dx: 18, dy: -82 }, { dx: 0, dy: -116 }
        ].forEach((o, i) => {
          const pulse = 0.65 + 0.35 * Math.sin(nowMs * 0.006 + i);
          ctx.save();
          ctx.globalAlpha = pulse;
          ctx.fillStyle = orbCols[i % orbCols.length];
          ctx.beginPath();
          ctx.arc(tx + o.dx, baseY + o.dy, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        const pScale = safePos(w / 460, 0.72, 0.48);
        drawPenguin(ctx, w * 0.56, h * 0.65, pScale, true);
        drawPenguin(ctx, w * 0.68, h * 0.65, pScale, false);

        GIFTS.forEach((gift, idx) => {
          const isOpened = openedFlags[idx];
          const isNext = !isCompleted && !isOpened && idx === openedFlags.indexOf(false);
          drawGiftBox(ctx, w * gift.xNorm, h * gift.yNorm, gift, isOpened, isNext, nowMs);
        });

        sparkles = sparkles.filter((sp) => sp.alpha > 0.04);
        sparkles.forEach((sp) => {
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.alpha *= 0.93;
          ctx.save();
          ctx.globalAlpha = sp.alpha;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        hearts = hearts.filter((fh) => fh.alpha > 0.03);
        hearts.forEach((fh) => {
          fh.y += fh.vy;
          fh.alpha *= 0.98;
          ctx.save();
          ctx.globalAlpha = fh.alpha;
          ctx.font = '16px serif';
          ctx.textAlign = 'center';
          ctx.fillText(fh.glyph, fh.x, fh.y);
          ctx.restore();
        });

        ctx.fillStyle = '#fde68a';
        ctx.font = `italic 700 ${Math.round(w * 0.044)}px "Cormorant Garamond", Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText(isCompleted ? '¡Feliz Navidad, amorcito! 🎄❤️' : `Regalos abiertos: ${openedCount}/5`, w * 0.5, h * 0.94);
      };
    }

    stopDay25Loops();
    if (bgCanvas && bgCtx) {
      bgCanvas.width = window.innerWidth;
      bgCanvas.height = window.innerHeight;
      const bgSnow = Array.from({ length: 62 }, () => ({
        x: Math.random() * bgCanvas.width,
        y: Math.random() * bgCanvas.height,
        r: 0.9 + Math.random() * 1.8,
        vy: 0.35 + Math.random() * 0.72,
        drift: Math.random() * Math.PI * 2
      }));
      function animateBg() {
        bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
        for (const f of bgSnow) {
          f.y += f.vy;
          f.drift += 0.015;
          if (f.y > bgCanvas.height) { f.y = -4; f.x = Math.random() * bgCanvas.width; }
          bgCtx.fillStyle = 'rgba(255, 250, 240, 0.7)';
          bgCtx.beginPath();
          bgCtx.arc(f.x + Math.sin(f.drift) * 8, f.y, f.r, 0, Math.PI * 2);
          bgCtx.fill();
        }
        day25BgRaf = requestAnimationFrame(animateBg);
      }
      day25BgRaf = requestAnimationFrame(animateBg);
    }
    function loop(nowMs) {
      if (stageCard._day25Render) stageCard._day25Render(nowMs);
      day25SceneRaf = requestAnimationFrame(loop);
    }
    day25SceneRaf = requestAnimationFrame(loop);
  }

  init();
})();