const BASE = "https://raw.githubusercontent.com/hanako19042022-sketch/cyberpunk-vn-assets/main/";
const asset = (name) => BASE + encodeURIComponent(name);

const ASSETS = {
  // Backgrounds & Special Screens
  bg_alley: asset("Alley_background_horizontal.PNG"),
  bg_base: asset("Secret_base_horizontal.PNG"),
  bg_port: asset("Port_warehouse_background.JPG"),
  bg_helicopter: asset("Helicopter_background.JPG"),
  bg_rooftop: asset("Rooftop_background.JPG"),

  // Chapter 3 Backgrounds
  bg_restaurant: asset("Bg_restaurant .JPG"),
  bg_basement: asset("Bg_basement.JPG"),
  bg_office: asset("Bg_office.JPG"),

  // Chapter 4 Backgrounds
  bg_bunker_north: asset("bg_bunker_north.PNG"),
  bg_empty_lot: asset("bg_empty_lot.PNG"),
  bg_hyunjin_room: asset("bg_hyunjin_room.PNG"),

  // Chapter 5 Backgrounds
  bg_lab: asset("Bg_laboratory.JPG"),
  bg_cyberspace: asset("Bg_cyberspace.JPG"),
  bg_sea_sunset: asset("Bg_sea_sunset.JPG"),

  opening: asset("Opening_screen_horizontal.jpg"),
  opening_mobile: asset("Opening_screen.PNG"),
  chapter1: asset("Chapter’s_title_screen_horizontal.PNG"),
  chapter1_mobile: asset("Chapter’s_title_screen.PNG"),

  // Cutscenes (Горизонтальные для ПК и Вертикальные для телефона)
  cutscene1: asset("Cutscene_1_horizontal.PNG"),
  cutscene1_mobile: asset("Cutscene_1.jpg"),
  cutscene2: asset("Cutscene_2_horizontal.JPG"),
  cutscene2_mobile: asset("Cutscene_2.JPG"),
  cutscene3_1: asset("Cutscene_3_1_horizontal.PNG"),
  cutscene3_1_mobile: asset("Cutscene_3_1.JPG"),
  cutscene3_2: asset("Cutscene_3_2_horizontal.PNG"),
  cutscene3_2_mobile: asset("Cutscene_3_2.PNG"),
  cutscene4: asset("Cutscene_4_horizontal.PNG"),
  cutscene4_mobile: asset("Cutscene_4.PNG"),
  cutscene5: asset("Cutscene_5_horizontal.PNG"),
  cutscene5_mobile: asset("Cutscene_5.PNG"),

  // Chapter 5 Memory Slideshow
  memory_1: asset("Memory_1.PNG"),
  memory_2: asset("Memory_2.PNG"),
  memory_3: asset("Memory_3.PNG"),
  memory_4: asset("Memory_4.PNG"),
  memory_5: asset("Memory_5.PNG"),
  memory_6: asset("Memory_6.PNG"),

  // Chapter 5 Final Cutscenes
  ending_1: asset("Ending_1_horizontal.PNG"),
  ending_1_mobile: asset("Ending_1.JPG"),
  ending_2: asset("Ending_2_horizontal.PNG"),
  ending_2_mobile: asset("Ending_2.JPG"),
  ending_3: asset("Ending_3_horizontal.PNG"),
  ending_3_mobile: asset("Ending_3.PNG"),
  ending_4: asset("Ending_4_horizontal.PNG"),
  ending_4_mobile: asset("Ending_4.PNG"),

  guardians: asset("Guardians.PNG"),

  // Ghost Sprite
  ghost_normal: asset("Ghost.PNG"),

  // Jisung Sprites
  j_normal: asset("Jisung_normal.PNG"),
  j_crazy: asset("Jisung_crazy_smirk.PNG"),
  j_smirk: asset("Jisung_mischevious_smirk.PNG"),
  j_smile: asset("Jisung_smile.PNG"),
  j_soft: asset("Jisung_soft.PNG"),
  j_shy: asset("Jisung_shy.PNG"),
  j_super_shy: asset("Jisung_super_shy.PNG"),
  j_thinking: asset("Jisung_thinking.PNG"),
  j_shocked: asset("Jisung_shocked.PNG"),
  j_panic: asset("Jisung_panic.PNG"),
  j_sad: asset("Jisung_sad.PNG"),
  j_cry: asset("Jisung_cry.PNG"),

  // Minho Sprites
  m_normal: asset("Minho_normal.PNG"),
  m_angry: asset("Minho_angry.PNG"),
  m_irritated: asset("Minho_irritated.PNG"),
  m_disappointed: asset("Minho_disappointed.PNG"),
  m_smirk: asset("Minho_smirk.PNG"),
  m_friendly: asset("Minho_friendly.PNG"),
  m_shocked: asset("Minho_shocked.PNG"),
  m_surprised: asset("Minho_surprised.PNG"),
  m_thinking: asset("Minho_thinking.PNG"),
  m_shy: asset("Minho_shy.PNG"),
  m_shy2: asset("Minho_shy2.PNG"),
  m_upset: asset("Minho_upset .PNG"),

  // Hyunjin Sprites
  h_normal: asset("Hyunjin_calm.PNG"),
  h_calm: asset("Hyunjin_calm.PNG"),
  h_angry: asset("Hyunjin_angry.PNG"),
  h_concerned: asset("Hyunjin_concerned.PNG"),
  h_happy: asset("Hyunjin_happy.PNG"),
  h_sad: asset("Hyunjin_sad.PNG"),
  h_smile: asset("Hyunjin_smile.PNG"),
  h_smirk: asset("Hyunjin_smirk.PNG"),
  h_surprised: asset("Hyunjin_surprised.PNG"),
  h_thinking: asset("Hyunjin_thinking.PNG"),

  // Possessed Hyunjin Composite Parts
  hj_body: asset("Hyunjin_possesed_body.PNG"),
  hj_head: asset("Hyunjin_possesed_head.PNG"),

  // Mafia Sprites
  mafia_boss: asset("Mafia_boss.PNG"),
  mafia_boss_smirk: asset("Mafia_boss_smirk.PNG"),
  mafia_guard: asset("Mafia_guard.PNG")
};

function getResponsiveAsset(key) {
  const isMobile = window.innerWidth <= 820;
  if (isMobile && ASSETS[key + "_mobile"]) {
    return ASSETS[key + "_mobile"];
  }
  return ASSETS[key];
}

// ==========================================
// 🏆 БАЗА АЧИВОК И ГАЛЕРЕИ КАТСЦЕН (LOCALSTORAGE)
// ==========================================
const ACHIEVEMENTS_DB = [
  { id: "ch1_done", icon: "🌧️", title: "Протокол взлома", desc: "Завершить Главу I и заключить вынужденный альянс." },
  { id: "port_smile", icon: "📸", title: "Улыбочку, зверушка!", desc: "Поймать Минхо в объектив под прицелом Синдиката." },
  { id: "heli_escape", icon: "🚁", title: "Такси на триста метров", desc: "Сбежать из горящего порта на вертолёте Хёнджина." },
  { id: "ch2_done", icon: "⚡", title: "Без наркоза", desc: "Завершить Главу II и разорвать поводок Синдиката." },
  { id: "vent_drop", icon: "🕳️", title: "С неба на голову", desc: "Эффектно свалиться на Минхо прямо из вентиляции в подвале Мафии." },
  { id: "bomb_defuse", icon: "⏱️", title: "Четыре секунды до пепла", desc: "Обезвредить бомбу в кабинете Главы Мафии." },
  { id: "ch3_done", icon: "👻", title: "Двое против Призрака", desc: "Завершить Главу III и выжить в руинах империи." },
  { id: "empty_lot", icon: "🏚️", title: "Стерто с лица земли", desc: "Вернуться на место берлоги и обнаружить пустырь без единого следа." },
  { id: "puppet_master", icon: "🎭", title: "Нити марионетки", desc: "Столкнуться лицом к лицу с Призраком в гараже Хёнджина." },
  { id: "ch4_done", icon: "🧠", title: "Вглубь чужой памяти", desc: "Завершить Главу IV и решиться на погружение в биочип Джисона." },
  { id: "cold_tracker", icon: "🛞", title: "Следопыт в пепле", desc: "Вычислить операцию зачистки по следам тяжёлой техники на пустыре.", secret: true },
  { id: "ghost_whisper", icon: "🕯️", title: "Сквозь чужие нити", desc: "Раскрыть закрытый выбор резонанса перед лицом одержимого Хёнджина.", secret: true },
  { id: "cold_executioner", icon: "❄️", title: "Ледяной палач", desc: "Накопить 45%+ Контроля, не дрогнув ни перед врагом, ни перед хакером.", secret: true },
  { id: "true_resonance", icon: "💠", title: "Полный резонанс", desc: "Раскрыть закрытый выбор доверия в кабинете Главы Мафии.", secret: true },
  { id: "end_true", icon: "🌅", title: "Закат у моря", desc: "Открыть Истинную концовку: принять прошлое и обрести свободу." },
  { id: "end_gameover", icon: "🌑", title: "Слияние с тенью", desc: "Открыть Провальную концовку: уступить сознание Джисона Призраку.", secret: true },
  { id: "end_tragic", icon: "🕊️", title: "Пустая оболочка", desc: "Открыть Трагичную концовку: спасти Минхо ценой всей памяти.", secret: true },
  { id: "end_secret", icon: "👑", title: "Короли пепла", desc: "Открыть Секретную концовку: подчинить Призрака и захватить город.", secret: true }
];

const GALLERY_DB = [
  { id: "cutscene1", title: "Глава I // У кирпичной стены" },
  { id: "cutscene2", title: "Глава II // Вспышка в порту" },
  { id: "cutscene3_1", title: "Глава III // Приземление из вентиляции" },
  { id: "cutscene3_2", title: "Глава III // Минута тишины в подвале" },
  { id: "cutscene4", title: "Глава IV // Искажённый снимок" },
  { id: "cutscene5", title: "Глава IV // Тень над диваном" },
  { id: "ending_1", title: "Финал I // Закат у моря (True Ending)" },
  { id: "ending_2", title: "Финал II // Слияние с тенью (Bad Ending)" },
  { id: "ending_3", title: "Финал III // Пустая оболочка (Tragic Ending)" },
  { id: "ending_4", title: "Финал IV // Короли пепла (Secret Ending)" }
];

const STORAGE_KEY = "ghost_in_the_code_meta_v1";
let metaProgress = {
  achievements: [],
  unlockedCG: [],
  savedSync: 15,
  savedCtrl: 15
};

function loadMetaProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      metaProgress = {
        achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
        unlockedCG: Array.isArray(parsed.unlockedCG) ? parsed.unlockedCG : [],
        savedSync: typeof parsed.savedSync === "number" ? parsed.savedSync : 15,
        savedCtrl: typeof parsed.savedCtrl === "number" ? parsed.savedCtrl : 15
      };
    }
  } catch (e) {}
}

function saveMetaProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(metaProgress));
  } catch (e) {}
}

loadMetaProgress();

let toastQueue = [];
let toastShowing = false;

function unlockAchievement(id) {
  if (!id || metaProgress.achievements.includes(id)) return;
  const ach = ACHIEVEMENTS_DB.find(a => a.id === id);
  if (!ach) return;

  metaProgress.achievements.push(id);
  saveMetaProgress();
  toastQueue.push(ach);
  processToastQueue();
}

function processToastQueue() {
  if (toastShowing || toastQueue.length === 0) return;
  toastShowing = true;
  const ach = toastQueue.shift();

  const toast = document.getElementById("achievement-toast");
  if (toast) {
    document.getElementById("toast-icon").textContent = ach.icon;
    document.getElementById("toast-title").textContent = ach.title;
    document.getElementById("toast-desc").textContent = ach.desc;
    playSfx("achievement");
    toast.classList.add("active");

    setTimeout(() => {
      toast.classList.remove("active");
      setTimeout(() => {
        toastShowing = false;
        processToastQueue();
      }, 450);
    }, 3400);
  } else {
    toastShowing = false;
  }
}

function unlockCG(cgId) {
  if (!cgId || metaProgress.unlockedCG.includes(cgId)) return;
  if (!GALLERY_DB.some(g => g.id === cgId)) return;
  metaProgress.unlockedCG.push(cgId);
  saveMetaProgress();
}

function openAchievementsModal() {
  playSfx("ui_open");
  const modal = document.getElementById("achievements-modal");
  const list = document.getElementById("achievements-list");
  const counter = document.getElementById("ach-counter");

  counter.textContent = `${metaProgress.achievements.length}/${ACHIEVEMENTS_DB.length}`;
  list.innerHTML = ACHIEVEMENTS_DB.map(a => {
    const unlocked = metaProgress.achievements.includes(a.id);
    const title = unlocked ? a.title : (a.secret ? "??? СЕКРЕТНОЕ ДОСТИЖЕНИЕ" : a.title);
    const desc = unlocked ? a.desc : (a.secret ? "Условие скрыто до разблокировки." : a.desc);
    return `
      <div class="ach-card ${unlocked ? "" : "locked"}">
        <div class="ach-icon">${unlocked ? a.icon : "🔒"}</div>
        <div>
          <div class="ach-title">${title}</div>
          <div class="ach-desc">${desc}</div>
        </div>
      </div>
    `;
  }).join("");

  modal.classList.add("active");
}

function closeAchievementsModal() {
  playSfx("ui_close");
  document.getElementById("achievements-modal").classList.remove("active");
}

function openGalleryModal() {
  playSfx("ui_open");
  const modal = document.getElementById("gallery-modal");
  const list = document.getElementById("gallery-list");
  const counter = document.getElementById("cg-counter");

  counter.textContent = `${metaProgress.unlockedCG.length}/${GALLERY_DB.length}`;
  list.innerHTML = GALLERY_DB.map(cg => {
    const unlocked = metaProgress.unlockedCG.includes(cg.id);
    if (unlocked) {
      const imgUrl = getResponsiveAsset(cg.id);
      return `
        <div class="cg-card" onclick="openCgLightbox('${imgUrl}')">
          <img src="${imgUrl}" alt="${cg.title}" />
          <div class="cg-caption">${cg.title}</div>
        </div>
      `;
    }
    return `
      <div class="cg-card locked">
        <div>🔒 ENCRYPTED</div>
        <div style="font-size:10px; margin-top:4px; opacity:0.75;">${cg.title}</div>
      </div>
    `;
  }).join("");

  modal.classList.add("active");
}

function closeGalleryModal() {
  playSfx("ui_close");
  document.getElementById("gallery-modal").classList.remove("active");
}

function openCgLightbox(url) {
  playSfx("confirm");
  const lb = document.getElementById("cg-lightbox");
  document.getElementById("cg-lightbox-img").src = url;
  lb.classList.add("active");
}

// ==========================================
// 🎵 BGM TRACKS
// ==========================================
const BGM_TRACKS = {
  theme1: asset("Ghost — main theme.mp3"),
  theme2: asset("Ghost — main theme 2.mp3")
};

const preloadedUrls = new Set();
function preloadImage(url) {
  return new Promise((resolve) => {
    if (!url) { resolve(); return; }
    if (preloadedUrls.has(url)) { resolve(); return; }
    const img = new Image();
    img.onload = () => { preloadedUrls.add(url); resolve(); };
    img.onerror = () => resolve();
    img.src = url;
  });
}

preloadImage(getResponsiveAsset("opening"));

function setupLobbyBackgrounds() {
  const opBg = document.getElementById("opening-bg");
  if (opBg) opBg.style.backgroundImage = `url('${getResponsiveAsset("opening")}')`;

  const chBg = document.getElementById("chapter-bg");
  if (chBg) chBg.style.backgroundImage = `url('${getResponsiveAsset("chapter1")}')`;

  const guardImg = document.getElementById("guardians-img");
  if (guardImg) guardImg.src = ASSETS.guardians;
}
setupLobbyBackgrounds();

function toggleChaptersModal(show) {
  playSfx(show ? "ui_open" : "ui_close");
  const modal = document.getElementById("chapters-modal");
  if (!modal) return;
  if (show) modal.classList.add("active");
  else modal.classList.remove("active");
}

// ==========================================
// 📐 НЕЗАВИСИМАЯ КАЛИБРОВКА
// ==========================================
function getDefaultCalib() {
  const isDesktop = window.innerWidth > 820;
  return isDesktop
    ? { jH: 85, jY: 0, jX: 8, mH: 85, mY: 0, mX: 10, hH: 88, hY: 0, hX: 8 }
    : { jH: 58, jY: -115, jX: -27, mH: 58, mY: -115, mX: -16, hH: 68, hY: -74, hX: -21 };
}

let calib = getDefaultCalib();
let currentSpeakerSide = "narrator";
let currentLeftKey = "";
let currentRightKey = "";

function syncCalibInputsUI() {
  if (!document.getElementById("j-h")) return;
  document.getElementById("j-h").value = calib.jH;
  document.getElementById("j-y").value = calib.jY;
  document.getElementById("j-x").value = calib.jX;

  document.getElementById("m-h").value = calib.mH;
  document.getElementById("m-y").value = calib.mY;
  document.getElementById("m-x").value = calib.mX;

  document.getElementById("h-h").value = calib.hH;
  document.getElementById("h-y").value = calib.hY;
  document.getElementById("h-x").value = calib.hX;

  document.getElementById("lbl-j").textContent = `${calib.jH}vh / ${calib.jY}px / ${calib.jX}vw`;
  document.getElementById("lbl-m").textContent = `${calib.mH}vh / ${calib.mY}px / ${calib.mX}vw`;
  document.getElementById("lbl-h").textContent = `${calib.hH}vh / ${calib.hY}px / ${calib.hX}vw`;
}

function applyCalib() {
  const slotL = document.getElementById("slot-left");
  const slotR = document.getElementById("slot-right");
  if (!slotL || !slotR) return;

  const isHyunjinRight = currentRightKey && (currentRightKey.startsWith("h_") || currentRightKey.startsWith("hj_possessed"));
  const isMafiaLeft = currentLeftKey && currentLeftKey.startsWith("mafia_");

  const grpMinho = document.getElementById("calib-group-minho");
  const grpHyunjin = document.getElementById("calib-group-hyunjin");
  if (grpMinho && grpHyunjin) {
    grpMinho.style.display = isHyunjinRight ? "none" : "flex";
    grpHyunjin.style.display = isHyunjinRight ? "flex" : "none";
  }

  const rH = isHyunjinRight ? calib.hH : calib.mH;
  const rY = isHyunjinRight ? calib.hY : calib.mY;
  const rX = isHyunjinRight ? calib.hX : calib.mX;
  const mafiaOffsetX = isMafiaLeft ? (window.innerWidth > 820 ? 5 : 14) : 0;

  slotL.style.height = `${calib.jH}vh`;
  slotL.style.left = `${calib.jX + mafiaOffsetX}vw`;

  slotR.style.height = `${rH}vh`;
  slotR.style.right = `${rX}vw`;

  const scaleL = currentSpeakerSide === "left" ? 1.04 : 0.97;
  const scaleR = currentSpeakerSide === "right" ? 1.04 : 0.97;
  const liftL = currentSpeakerSide === "left" ? calib.jY - 6 : calib.jY;
  const liftR = currentSpeakerSide === "right" ? rY - 6 : rY;

  slotL.style.transform = `translateY(${liftL}px) scale(${scaleL})`;
  slotR.style.transform = `translateY(${liftR}px) scale(${scaleR})`;
}

function updateCalib() {
  calib.jH = parseInt(document.getElementById("j-h").value);
  calib.jY = parseInt(document.getElementById("j-y").value);
  calib.jX = parseInt(document.getElementById("j-x").value);

  calib.mH = parseInt(document.getElementById("m-h").value);
  calib.mY = parseInt(document.getElementById("m-y").value);
  calib.mX = parseInt(document.getElementById("m-x").value);

  calib.hH = parseInt(document.getElementById("h-h").value);
  calib.hY = parseInt(document.getElementById("h-y").value);
  calib.hX = parseInt(document.getElementById("h-x").value);

  syncCalibInputsUI();
  applyCalib();
}

function resetCalib() {
  calib = getDefaultCalib();
  syncCalibInputsUI();
  applyCalib();
}

window.addEventListener("resize", () => {
  calib = getDefaultCalib();
  syncCalibInputsUI();
  applyCalib();
  setupLobbyBackgrounds();
  resizeCanvas();
  resizeLobbyCanvas();
});

// ==========================================
// 🎭 COMPOSITE POSSESSED HYUNJIN (360° HEAD SPIN)
// ==========================================
function setCompositeHyunjin(side, mode) {
  const slot = document.getElementById(side === "left" ? "slot-left" : "slot-right");
  const mainImg = document.getElementById(side === "left" ? "img-left" : "img-right");
  const ghostImg = document.getElementById(side === "left" ? "img-left-fade" : "img-right-fade");

  mainImg.style.opacity = "0";
  if (ghostImg) ghostImg.style.opacity = "0";
  if (side === "left") lastLeftSrc = "";
  else lastRightSrc = "";

  let comp = slot.querySelector(".composite-char");
  if (!comp) {
    comp = document.createElement("div");
    comp.className = "composite-char";
    comp.innerHTML = `
      <img class="hj-body-glitch" src="${ASSETS.hj_body}" alt="">
      <img class="hj-head-spin" src="${ASSETS.hj_head}" alt="">
    `;
    slot.appendChild(comp);
  }
  comp.classList.remove("critical", "collapse");
  if (mode === "critical") comp.classList.add("critical");
  if (mode === "collapse") comp.classList.add("collapse");
  slot.style.opacity = "1";
}

function clearComposite(side) {
  const slot = document.getElementById(side === "left" ? "slot-left" : "slot-right");
  if (!slot) return;
  const comp = slot.querySelector(".composite-char");
  if (comp) comp.remove();
}

let lastLeftSrc = "";
let lastRightSrc = "";

function setSpriteSmooth(side, newSrc, isGhostEntity = false) {
  clearComposite(side);
  const slot = document.getElementById(side === "left" ? "slot-left" : "slot-right");
  const mainImg = document.getElementById(side === "left" ? "img-left" : "img-right");
  const ghostImg = document.getElementById(side === "left" ? "img-left-fade" : "img-right-fade");
  const prevSrc = side === "left" ? lastLeftSrc : lastRightSrc;

  if (slot) slot.classList.toggle("ghost-entity", Boolean(isGhostEntity));

  if (prevSrc === newSrc) return;
  if (side === "left") lastLeftSrc = newSrc;
  else lastRightSrc = newSrc;

  if (prevSrc && ghostImg) {
    ghostImg.src = prevSrc;
    ghostImg.style.transition = "none";
    ghostImg.style.opacity = "1";
    mainImg.style.opacity = "0";
    mainImg.src = newSrc;

    requestAnimationFrame(() => {
      ghostImg.style.transition = "opacity 0.3s ease";
      mainImg.style.transition = "opacity 0.3s ease";
      ghostImg.style.opacity = "0";
      mainImg.style.opacity = "1";
    });
  } else {
    mainImg.src = newSrc;
    mainImg.style.opacity = "1";
  }
}

// ==========================================
// 🎮 GLOBAL GAME STATE & 2 ШКАЛЫ (SYNC + CTRL)
// ==========================================
window.CHAPTERS = window.CHAPTERS || {};
let activeChapNum = 1;
let idx = 0;
let sync = 15;
let ctrl = 15;
let currentBgKey = "";
let isTransitioning = false;
let typing = false;
let typeTimer = null;
let currentFullText = "";
let logHistory = [];

function startNewRun() {
  sync = 15;
  ctrl = 15;
  metaProgress.savedSync = 15;
  metaProgress.savedCtrl = 15;
  saveMetaProgress();
  updateStatsUI();
  launchChapter(1, true);
}

function launchChapter(num, resetStats = false) {
  ensureAudioStarted();
  playSfx("confirm");
  const chap = window.CHAPTERS[num];
  if (!chap) {
    alert(`Файл chapter${num}.js ещё не подключён!`);
    return;
  }

  if (resetStats || num === 1) {
    sync = 15;
    ctrl = 15;
  } else {
    sync = metaProgress.savedSync || 15;
    ctrl = metaProgress.savedCtrl || 15;
  }
  updateStatsUI();

  activeChapNum = num;
  currentBgKey = "";
  document.getElementById("splash-num").textContent = chap.eyebrow;
  document.getElementById("splash-title").textContent = chap.title;
  document.getElementById("splash-desc").textContent = chap.desc;

  const chBg = document.getElementById("chapter-bg");
  if (chap.splashBg && getResponsiveAsset(chap.splashBg)) {
    const splashUrl = getResponsiveAsset(chap.splashBg);
    preloadImage(splashUrl);
    chBg.style.backgroundImage = `url('${splashUrl}')`;
  } else if (chBg) {
    chBg.style.backgroundImage = `url('${getResponsiveAsset("chapter1")}')`;
  }

  if (chap.script[0] && chap.script[0].bg && ASSETS[chap.script[0].bg]) {
    currentBgKey = chap.script[0].bg;
    preloadImage(ASSETS[chap.script[0].bg]);
    document.getElementById("bg-layer").style.backgroundImage = `url('${ASSETS[chap.script[0].bg]}')`;
  }

  const lobbyBtn = document.getElementById("lobby-audio-btn");
  if (lobbyBtn) lobbyBtn.style.display = "none";

  playBgm(num % 2 === 1 ? "theme1" : "theme2");

  const op = document.getElementById("opening-screen");
  const ch = document.getElementById("chapter-screen");
  op.style.opacity = "0";
  setTimeout(() => {
    op.style.display = "none";
    ch.style.display = "flex";
    requestAnimationFrame(() => { ch.style.opacity = "1"; });
  }, 450);
}

function beginActiveChapter() {
  ensureAudioStarted();
  playSfx("confirm");
  const ch = document.getElementById("chapter-screen");
  ch.style.opacity = "0";
  setTimeout(() => {
    ch.style.display = "none";
    document.getElementById("top-hud").style.display = "flex";
    const appEl = document.getElementById("app");
    if (appEl) appEl.classList.toggle("chapter-dark", Boolean(window.CHAPTERS[activeChapNum]?.darkMode));
    document.getElementById("dialogue-wrap").style.display = "block";
    logHistory = [];
    resetCalib();
    updateStatsUI();
    renderStep(0, true);
  }, 450);
}

function returnToMenu() {
  playSfx("ui_close");
  clearInterval(typeTimer);
  clearComposite("left");
  clearComposite("right");
  document.getElementById("ending-screen").classList.remove("active");
  document.getElementById("choices-overlay").classList.remove("active");
  document.getElementById("cutscene-layer").classList.remove("active");
  document.getElementById("guardians-layer").classList.remove("active");
  document.getElementById("top-hud").style.display = "none";
  document.getElementById("dialogue-wrap").style.display = "none";
  const appEl = document.getElementById("app");
  if (appEl) appEl.classList.remove("chapter-dark");

  const lobbyBtn = document.getElementById("lobby-audio-btn");
  if (lobbyBtn) lobbyBtn.style.display = "inline-block";

  playBgm("theme1");
  const op = document.getElementById("opening-screen");
  op.style.display = "flex";
  requestAnimationFrame(() => { op.style.opacity = "1"; });
}

function preloadUpcomingSteps(chap, currentIndex) {
  for (let offset = 1; offset <= 4; offset++) {
    const s = chap.script[currentIndex + offset];
    if (!s) break;
    if (s.bg && ASSETS[s.bg]) preloadImage(ASSETS[s.bg]);
    if (s.left && ASSETS[s.left]) preloadImage(ASSETS[s.left]);
    if (s.right && ASSETS[s.right]) preloadImage(ASSETS[s.right]);
    if (typeof s.cutscene === "string" && getResponsiveAsset(s.cutscene)) {
      preloadImage(getResponsiveAsset(s.cutscene));
    }
  }
}

// ==========================================
// 🎬 РЕНДЕР ШАГА С ПЛАВНЫМ ЗАТЕМНЕНИЕМ СЦЕНЫ
// ==========================================
async function renderStep(stepIndex, instant = false) {
  const chap = window.CHAPTERS[activeChapNum];
  if (!chap) return;
  const step = chap.script[stepIndex];
  if (!step) return;

  if (typeof step.branchCheck === "function") {
    const targetId = step.branchCheck(sync, ctrl);
    const targetIdx = chap.script.findIndex(s => s.id === targetId);
    renderStep(targetIdx !== -1 ? targetIdx : stepIndex + 1, instant);
    return;
  }

  if (!instant && step.bg && step.bg !== currentBgKey && ASSETS[step.bg]) {
    if (isTransitioning) return;
    isTransitioning = true;
    const curtain = document.getElementById("scene-curtain");
    curtain.classList.add("active");

    await Promise.all([
      preloadImage(ASSETS[step.bg]),
      new Promise(r => setTimeout(r, 360))
    ]);

    currentBgKey = step.bg;
    document.getElementById("bg-layer").style.backgroundImage = `url('${ASSETS[step.bg]}')`;
    applyStepContent(chap, stepIndex, step);

    requestAnimationFrame(() => {
      curtain.classList.remove("active");
      setTimeout(() => { isTransitioning = false; }, 320);
    });
    return;
  }

  if (step.bg && ASSETS[step.bg]) {
    currentBgKey = step.bg;
    document.getElementById("bg-layer").style.backgroundImage = `url('${ASSETS[step.bg]}')`;
  }
  applyStepContent(chap, stepIndex, step);
}

function applyStepContent(chap, stepIndex, step) {
  idx = stepIndex;
  preloadUpcomingSteps(chap, idx);

  if (step.achievement) unlockAchievement(step.achievement);
  if (typeof step.cutscene === "string") unlockCG(step.cutscene);

  if (step.end) {
    metaProgress.savedSync = sync;
    metaProgress.savedCtrl = ctrl;
    saveMetaProgress();
    showEnding(step);
    return;
  }

  if (step.choice) {
    showChoices(step);
    return;
  }

  if (step.bgm) {
    playBgm(step.bgm);
  } else if (idx === Math.floor(chap.script.length / 2)) {
    playBgm(currentBgmKey === "theme1" ? "theme2" : "theme1");
  }

  if (step.loc) document.getElementById("hud-location").textContent = step.loc;
  if (step.tag) document.getElementById("speaker-tag").textContent = step.tag;

  const cutLayer = document.getElementById("cutscene-layer");
  if (step.cutscene) {
    const cKey = typeof step.cutscene === "string" ? step.cutscene : "cutscene1";
    const cUrl = getResponsiveAsset(cKey);
    if (cUrl) document.getElementById("cutscene-img").src = cUrl;
    cutLayer.classList.add("active");
    cutLayer.classList.toggle("cutscene-glitch", Boolean(step.cutsceneGlitch));
  } else if (step.cutscene === false) {
    cutLayer.classList.remove("active", "cutscene-glitch");
  }

  const guardLayer = document.getElementById("guardians-layer");
  if (step.guardians === true) guardLayer.classList.add("active");
  else if (step.guardians === false) guardLayer.classList.remove("active");

  const slotL = document.getElementById("slot-left");
  const slotR = document.getElementById("slot-right");

  if (step.left === null) {
    clearComposite("left");
    slotL.classList.remove("ghost-entity");
    currentLeftKey = "";
    slotL.style.opacity = "0";
  } else if (step.left && step.left.startsWith("hj_possessed")) {
    currentLeftKey = step.left;
    const mode = step.left.split(":")[1] || "normal";
    setCompositeHyunjin("left", mode);
  } else if (step.left && ASSETS[step.left]) {
    currentLeftKey = step.left;
    setSpriteSmooth("left", ASSETS[step.left], step.left === "ghost_normal");
    slotL.style.opacity = "1";
  }

  if (step.right === null) {
    clearComposite("right");
    slotR.classList.remove("ghost-entity");
    currentRightKey = "";
    slotR.style.opacity = "0";
  } else if (step.right && step.right.startsWith("hj_possessed")) {
    currentRightKey = step.right;
    const mode = step.right.split(":")[1] || "normal";
    setCompositeHyunjin("right", mode);
  } else if (step.right && ASSETS[step.right]) {
    currentRightKey = step.right;
    setSpriteSmooth("right", ASSETS[step.right], step.right === "ghost_normal");
    slotR.style.opacity = "1";
  }

  currentSpeakerSide = step.active || "narrator";
  slotL.classList.remove("speaking", "inactive");
  slotR.classList.remove("speaking", "inactive");
  if (currentSpeakerSide === "left") {
    slotL.classList.add("speaking");
    slotR.classList.add("inactive");
  } else if (currentSpeakerSide === "right") {
    slotR.classList.add("speaking");
    slotL.classList.add("inactive");
  }
  applyCalib();

  const dBox = document.getElementById("dialogue-box");
  dBox.className = "speaker-" + (step.speaker || "narrator");
  document.getElementById("speaker-name").textContent = step.name || "РАССКАЗЧИК";
  document.getElementById("progress-text").textContent =
    `${String(idx + 1).padStart(2, "0")} / ${chap.script.length - 1}`;

  if (step.sfx) {
    if (["impact", "flash", "gunshot", "alarm", "explosion", "slash"].includes(step.sfx)) triggerShake();
    if (["impact", "flash", "gunshot", "explosion"].includes(step.sfx)) triggerFlash();
    playSfx(step.sfx);
  }

  const cleanText = (step.text || "").replace(/<[^>]*>/g, "");
  logHistory.push({ name: step.name || "РАССКАЗЧИК", text: cleanText });
  updateLogUI();
  typeText(step.text || "", step.speaker || "narrator");
}

function typeText(htmlText, speakerType = "narrator") {
  clearInterval(typeTimer);
  const el = document.getElementById("dialogue-text");
  currentFullText = htmlText;
  typing = true;
  const plain = htmlText.replace(/<[^>]*>/g, "");
  let i = 0;
  let tickCount = 0;
  el.textContent = "";

  typeTimer = setInterval(() => {
    i += 2;
    tickCount++;
    if (tickCount % 3 === 0) playTypeTick(speakerType);
    if (i >= plain.length) {
      clearInterval(typeTimer);
      el.innerHTML = currentFullText;
      typing = false;
    } else {
      el.textContent = plain.slice(0, i);
    }
  }, 16);
}

function nextLine() {
  if (isTransitioning) return;
  const chap = window.CHAPTERS[activeChapNum];
  if (!chap) return;
  const step = chap.script[idx];
  if (!step) return;

  if (step.choice) {
    showChoices(step);
    return;
  }

  if (typing) {
    clearInterval(typeTimer);
    document.getElementById("dialogue-text").innerHTML = currentFullText;
    typing = false;
    playSfx("skip");
    return;
  }

  playSfx("next");
  if (typeof step.jumpTo === "number") {
    renderStep(step.jumpTo);
  } else if (typeof step.jumpTo === "string") {
    const targetIdx = chap.script.findIndex(s => s.id === step.jumpTo);
    renderStep(targetIdx !== -1 ? targetIdx : idx + 1);
  } else {
    renderStep(idx + 1);
  }
}

document.addEventListener("keydown", (e) => {
  const opVisible = document.getElementById("opening-screen").style.display !== "none";
  const chVisible = document.getElementById("chapter-screen").style.display !== "none";
  const endVisible = document.getElementById("ending-screen").classList.contains("active");

  if (chVisible && (e.code === "Space" || e.code === "Enter" || e.code === "ArrowRight")) {
    e.preventDefault();
    beginActiveChapter();
    return;
  }

  if (opVisible || chVisible || endVisible) return;

  const choicesOverlay = document.getElementById("choices-overlay");
  if (choicesOverlay && choicesOverlay.classList.contains("active")) {
    const btns = choicesOverlay.querySelectorAll(".choice-btn:not(.locked)");
    if (e.key === "1" && btns[0]) { e.preventDefault(); btns[0].click(); }
    if (e.key === "2" && btns[1]) { e.preventDefault(); btns[1].click(); }
    if (e.key === "3" && btns[2]) { e.preventDefault(); btns[2].click(); }
    return;
  }

  if (e.code === "Escape") {
    document.getElementById("calib-panel").classList.remove("active");
    document.getElementById("log-panel").classList.remove("active");
    return;
  }

  const dialogueWrap = document.getElementById("dialogue-wrap");
  if (dialogueWrap && dialogueWrap.style.display !== "none") {
    if (e.code === "ArrowRight" || e.code === "ArrowDown" || e.code === "Space" || e.code === "Enter") {
      if (document.activeElement && document.activeElement.tagName === "BUTTON") {
        document.activeElement.blur();
      }
      e.preventDefault();
      nextLine();
    }
  }
});

// ==========================================
// 🎯 ВЫБОРЫ С ПРОВЕРКАМИ И ВСПЛЫВАЮЩИМИ ДЕЛЬТАМИ
// ==========================================
function showStatDelta(badgeId, delta) {
  const el = document.getElementById(badgeId);
  if (!el || !delta) return;
  el.className = "stat-delta-badge";
  void el.offsetWidth;
  el.textContent = delta > 0 ? `+${delta}%` : `${delta}%`;
  el.classList.add(delta > 0 ? "show-plus" : "show-minus");
}

function showChoices(step) {
  playSfx("choice_open");
  const overlay = document.getElementById("choices-overlay");
  const list = document.getElementById("choices-list");
  const chap = window.CHAPTERS[activeChapNum];
  if (!overlay || !list) return;

  const dWrap = document.getElementById("dialogue-wrap");
  if (dWrap) dWrap.style.display = "none";

  document.getElementById("choice-prompt").textContent = step.prompt || "ВЫБЕРИТЕ ДЕЙСТВИЕ";
  list.innerHTML = "";

  (step.options || []).forEach(opt => {
    const needSync = opt.reqSync || 0;
    const needCtrl = opt.reqCtrl || 0;
    const isLocked = (sync < needSync) || (ctrl < needCtrl);
    const isSpecial = (needSync > 0 || needCtrl > 0);

    const btn = document.createElement("button");
    btn.className = "choice-btn" + (isLocked ? " locked" : (isSpecial ? " special-unlocked" : ""));

    let tagText = opt.tag || "";
    if (isLocked) {
      const reqParts = [];
      if (needSync > 0) reqParts.push(`СИНХРОНИЗАЦИЯ ≥ ${needSync}%`);
      if (needCtrl > 0) reqParts.push(`КОНТРОЛЬ ≥ ${needCtrl}%`);
      tagText = `🔒 ${reqParts.join(" + ")}`;
    } else if (isSpecial) {
      tagText = `✨ ${opt.tag || "РЕЗОНАНС ОТКРЫТ"}`;
    }

    btn.innerHTML = `<span>${opt.label}</span><span class="choice-tag">${tagText}</span>`;

    if (isLocked) {
      btn.onclick = () => playSfx("locked");
    } else {
      btn.onmouseenter = () => playSfx("hover");
      btn.onclick = () => {
        const dSync = opt.syncDelta || 0;
        const dCtrl = opt.ctrlDelta || 0;

        sync = Math.max(0, Math.min(100, sync + dSync));
        ctrl = Math.max(0, Math.min(100, ctrl + dCtrl));

        if (ctrl >= 45) unlockAchievement("cold_executioner");
        if (opt.achievement) unlockAchievement(opt.achievement);

        updateStatsUI();
        overlay.classList.remove("active");
        if (dWrap) dWrap.style.display = "block";

        showStatDelta("sync-delta", dSync);
        showStatDelta("ctrl-delta", dCtrl);

        playSfx("select");
        logHistory.push({ name: "ВЫБОР", text: opt.label });
        updateLogUI();

        if (typeof opt.next === "string" && chap) {
          const targetIdx = chap.script.findIndex(s => s.id === opt.next);
          renderStep(targetIdx !== -1 ? targetIdx : idx + 1);
        } else {
          renderStep(opt.next);
        }
      };
    }
    list.appendChild(btn);
  });

  overlay.classList.add("active");
}

function updateStatsUI() {
  const sFill = document.getElementById("sync-fill");
  const sVal = document.getElementById("sync-val");
  const cFill = document.getElementById("ctrl-fill");
  const cVal = document.getElementById("ctrl-val");
  if (sFill) sFill.style.width = sync + "%";
  if (sVal) sVal.textContent = sync + "%";
  if (cFill) cFill.style.width = ctrl + "%";
  if (cVal) cVal.textContent = ctrl + "%";
}

function showEnding(step) {
  playSfx("confirm");
  document.getElementById("dialogue-wrap").style.display = "none";
  const endScreen = document.getElementById("ending-screen");
  const card = endScreen.querySelector(".dossier-card");
  if (card) {
    card.className = "dossier-card" + (step.endingType ? ` ending-${step.endingType}` : "");
  }

  const outcome = step.getOutcome ? step.getOutcome(sync, ctrl) : {
    stamp: `ГЛАВА ${activeChapNum} ЗАВЕРШЕНА`,
    title: "ПРОДОЛЖЕНИЕ СЛЕДУЕТ",
    desc: "Глава пройдена.",
    nextHint: ""
  };

  document.getElementById("ending-stamp").textContent = outcome.stamp;
  document.getElementById("ending-title").textContent = outcome.title;
  document.getElementById("ending-desc").textContent = outcome.desc;
  document.getElementById("final-sync").textContent = sync + "%";
  document.getElementById("final-ctrl").textContent = ctrl + "%";
  document.getElementById("ending-next-hint").textContent = outcome.nextHint || "";

  const nextBtn = document.getElementById("btn-next-chapter");
  if (window.CHAPTERS[activeChapNum + 1]) {
    nextBtn.style.display = "inline-block";
    nextBtn.textContent = `ГЛАВА ${activeChapNum + 1} →`;
  } else {
    nextBtn.style.display = "none";
  }

  endScreen.classList.add("active");
}

function proceedNextChapter() {
  document.getElementById("ending-screen").classList.remove("active");
  launchChapter(activeChapNum + 1, false);
}

function togglePanel(id) {
  playSfx("ui_open");
  ["calib-panel", "log-panel"].forEach(p => {
    const el = document.getElementById(p);
    if (p === id) el.classList.toggle("active");
    else el.classList.remove("active");
  });
}

function updateLogUI() {
  const box = document.getElementById("log-content");
  box.innerHTML = logHistory.map(item => `
    <div class="log-entry">
      <div class="log-speaker">${item.name}</div>
      <div>${item.text}</div>
    </div>
  `).join("");
  box.scrollTop = box.scrollHeight;
}

function triggerShake() {
  const app = document.getElementById("app");
  app.classList.remove("shake");
  void app.offsetWidth;
  app.classList.add("shake");
}

function triggerFlash() {
  const fl = document.getElementById("flash-overlay");
  fl.style.opacity = "0.78";
  setTimeout(() => { fl.style.opacity = "0"; }, 120);
}

// =========================================================================
// 🌧️ RAIN CANVAS + LOBBY PARTICLES
// =========================================================================
const canvas = document.getElementById("fx-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
let drops = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = window.innerWidth <= 820 ? 32 : 75;
  drops = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    len: 12 + Math.random() * 16,
    speed: 9 + Math.random() * 9
  }));
}
resizeCanvas();

function drawRain() {
  const dialogueVisible = document.getElementById("dialogue-wrap")?.style.display !== "none";
  if (ctx && canvas && dialogueVisible) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(140, 225, 255, 0.22)";
    ctx.beginPath();
    for (const d of drops) {
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 2, d.y + d.len);
      d.y += d.speed;
      d.x -= 1.2;
      if (d.y > canvas.height) { d.y = -20; d.x = Math.random() * canvas.width; }
    }
    ctx.stroke();
  }
  requestAnimationFrame(drawRain);
}
drawRain();

const lobbyCanvas = document.getElementById("lobby-canvas");
const lCtx = lobbyCanvas ? lobbyCanvas.getContext("2d") : null;
let sparks = [];

function resizeLobbyCanvas() {
  if (!lobbyCanvas) return;
  lobbyCanvas.width = window.innerWidth;
  lobbyCanvas.height = window.innerHeight;
  const count = window.innerWidth <= 820 ? 22 : 50;
  sparks = Array.from({ length: count }, () => ({
    x: Math.random() * lobbyCanvas.width,
    y: Math.random() * lobbyCanvas.height,
    r: 1.2 + Math.random() * 2,
    vy: -0.4 - Math.random() * 0.9,
    vx: (Math.random() - 0.5) * 0.4,
    isCyan: Math.random() > 0.35
  }));
}
resizeLobbyCanvas();

function drawLobbySparks() {
  const opVisible = document.getElementById("opening-screen")?.style.display !== "none";
  if (lCtx && lobbyCanvas && opVisible) {
    lCtx.clearRect(0, 0, lobbyCanvas.width, lobbyCanvas.height);
    for (const s of sparks) {
      lCtx.beginPath();
      lCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      lCtx.fillStyle = s.isCyan ? "rgba(0, 243, 255, 0.55)" : "rgba(255, 42, 109, 0.55)";
      lCtx.fill();

      s.y += s.vy;
      s.x += s.vx;
      if (s.y < -10) {
        s.y = lobbyCanvas.height + 10;
        s.x = Math.random() * lobbyCanvas.width;
      }
    }
  }
  requestAnimationFrame(drawLobbySparks);
}
drawLobbySparks();

// =========================================================================
// 🎧 AUDIO ENGINE + SFX
// =========================================================================
let audioCtx = null;
let audioOn = false;
let userMutedExplicitly = false;
let rainNode = null;
let rainGain = null;

const BGM_MAX_VOL = 0.36;
let activeBgmAudio = null;
let currentBgmKey = null;

function initAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
}

function updateAudioButtonsUI() {
  const btns = [
    document.getElementById("btn-audio"),
    document.getElementById("lobby-audio-btn")
  ];
  btns.forEach(btn => {
    if (!btn) return;
    if (audioOn) {
      btn.textContent = "🔊 ЗВУК";
      btn.classList.add("active");
    } else {
      btn.textContent = "🔇 ЗВУК";
      btn.classList.remove("active");
    }
  });
}

function ensureAudioStarted() {
  if (!audioOn && !userMutedExplicitly) {
    toggleAudio(true, true);
  }
}

function toggleAudio(forceOn = null, isAuto = false) {
  initAudio();
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();

  const nextState = forceOn !== null ? forceOn : !audioOn;
  if (!isAuto) userMutedExplicitly = !nextState;
  audioOn = nextState;
  updateAudioButtonsUI();

  if (audioOn) {
    startRainAmbience();
    if (!currentBgmKey) {
      playBgm("theme1");
    } else if (activeBgmAudio && activeBgmAudio.paused) {
      activeBgmAudio.play().catch(() => {});
      fadeAudioVolume(activeBgmAudio, activeBgmAudio.volume, BGM_MAX_VOL, 1200);
    }
  } else {
    stopRainAmbience();
    if (activeBgmAudio) {
      const target = activeBgmAudio;
      fadeAudioVolume(target, target.volume, 0, 500, () => target.pause());
    }
  }
}

function fadeAudioVolume(audioEl, fromVol, toVol, durationMs, onDone) {
  if (!audioEl) return;
  const steps = 25;
  const stepTime = durationMs / steps;
  const delta = (toVol - fromVol) / steps;
  let currentStep = 0;
  audioEl.volume = Math.max(0, Math.min(1, fromVol));

  const timer = setInterval(() => {
    currentStep++;
    const nextVol = fromVol + delta * currentStep;
    audioEl.volume = Math.max(0, Math.min(1, nextVol));

    if (currentStep >= steps) {
      clearInterval(timer);
      audioEl.volume = Math.max(0, Math.min(1, toVol));
      if (onDone) onDone();
    }
  }, stepTime);
}

function playBgm(trackKey) {
  const src = BGM_TRACKS[trackKey];
  if (!src) return;

  if (currentBgmKey === trackKey && activeBgmAudio && !activeBgmAudio.paused) return;
  currentBgmKey = trackKey;
  if (!audioOn) return;

  if (activeBgmAudio) {
    const oldAudio = activeBgmAudio;
    fadeAudioVolume(oldAudio, oldAudio.volume, 0, 1800, () => {
      oldAudio.pause();
      oldAudio.src = "";
    });
  }

  const nextAudio = new Audio(src);
  nextAudio.crossOrigin = "anonymous";
  nextAudio.loop = true;
  nextAudio.volume = 0;

  nextAudio.addEventListener("ended", () => {
    const altKey = trackKey === "theme1" ? "theme2" : "theme1";
    playBgm(altKey);
  });

  activeBgmAudio = nextAudio;
  nextAudio.play().then(() => {
    fadeAudioVolume(nextAudio, 0, BGM_MAX_VOL, 2000);
  }).catch(() => {
    audioOn = false;
    updateAudioButtonsUI();
  });
}

function startRainAmbience() {
  if (!audioCtx || rainNode) return;
  const bufferSize = 2 * audioCtx.sampleRate;
  const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  let lastOut = 0.0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    output[i] = (lastOut + (0.04 * white)) / 1.04;
    lastOut = output[i];
    output[i] *= 1.8;
  }

  rainNode = audioCtx.createBufferSource();
  rainNode.buffer = noiseBuffer;
  rainNode.loop = true;

  const bandpass = audioCtx.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.frequency.value = 650;
  bandpass.Q.value = 0.6;

  rainGain = audioCtx.createGain();
  rainGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  rainGain.gain.linearRampToValueAtTime(0.032, audioCtx.currentTime + 1.5);

  rainNode.connect(bandpass);
  bandpass.connect(rainGain);
  rainGain.connect(audioCtx.destination);
  rainNode.start();
}

function stopRainAmbience() {
  if (rainNode) {
    try { rainNode.stop(); } catch (e) {}
    rainNode = null;
  }
}

function playTypeTick(speaker) {
  if (!audioOn || !audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  let baseFreq = 540;
  if (speaker === "jisung") baseFreq = 680 + Math.random() * 60;
  else if (speaker === "minho") baseFreq = 390 + Math.random() * 35;
  else if (speaker === "hyunjin") baseFreq = 510 + Math.random() * 45;
  else if (speaker === "ghost") baseFreq = 240 + Math.random() * 90;
  else baseFreq = 480 + Math.random() * 30;

  osc.type = "sine";
  osc.frequency.setValueAtTime(baseFreq, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.7, now + 0.025);

  gain.gain.setValueAtTime(0.018, now);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.028);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.03);
}

function playNoiseBurst(duration, filterFreq, filterType, volume) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const bufSize = Math.floor(audioCtx.sampleRate * duration);
  const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufSize, 1.8);
  }
  const src = audioCtx.createBufferSource();
  src.buffer = buf;

  const filter = audioCtx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(filterFreq, now);

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  src.start(now);
}

function playSfx(type) {
  if (!audioOn || !audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  if (type === "next") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.045);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.06);

  } else if (type === "skip") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(750, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.04);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.05);

  } else if (type === "hover") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(980, now);
    gain.gain.setValueAtTime(0.025, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.03);

  } else if (type === "locked") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.setValueAtTime(120, now + 0.08);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.17);

  } else if (type === "achievement") {
    const o2 = audioCtx.createOscillator();
    osc.type = "triangle";
    o2.type = "sine";
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.setValueAtTime(880, now + 0.09);
    o2.frequency.setValueAtTime(1174.66, now + 0.18);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.connect(gain); o2.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now); o2.start(now + 0.18);
    osc.stop(now + 0.46); o2.stop(now + 0.46);

  } else if (type === "select" || type === "confirm") {
    const osc2 = audioCtx.createOscillator();
    osc.type = "triangle";
    osc2.type = "sine";
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(783.99, now + 0.07);
    osc2.frequency.setValueAtTime(1046.5, now + 0.07);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(gain); osc2.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now); osc2.start(now + 0.07);
    osc.stop(now + 0.29); osc2.stop(now + 0.29);

  } else if (type === "choice_open") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.18);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.21);

  } else if (type === "ui_open" || type === "ui_close") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(type === "ui_open" ? 440 : 660, now);
    osc.frequency.exponentialRampToValueAtTime(type === "ui_open" ? 660 : 440, now + 0.08);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.1);

  } else if (type === "gunshot") {
    playNoiseBurst(0.28, 1800, "bandpass", 0.42);
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.16);
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.19);

  } else if (type === "impact" || type === "flash" || type === "explosion") {
    playNoiseBurst(0.35, 420, "lowpass", 0.36);
    osc.type = "triangle";
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(26, now + 0.42);
    gain.gain.setValueAtTime(0.38, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.46);

  } else if (type === "slash") {
    playNoiseBurst(0.16, 2600, "highpass", 0.25);
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.14);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.16);

  } else if (type === "beep") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(1320, now);
    osc.frequency.setValueAtTime(1320, now + 0.14);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.setValueAtTime(0.001, now + 0.08);
    gain.gain.setValueAtTime(0.14, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.25);

  } else if (type === "snip") {
    playNoiseBurst(0.07, 4500, "highpass", 0.32);
    osc.type = "square";
    osc.frequency.setValueAtTime(1800, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.06);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.08);

  } else if (type === "heartbeat") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(72, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.12);
    osc.frequency.setValueAtTime(68, now + 0.22);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.36);
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    gain.gain.setValueAtTime(0.26, now + 0.22);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.4);

  } else if (type === "glitch") {
    osc.type = "square";
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.setValueAtTime(210, now + 0.05);
    osc.frequency.setValueAtTime(920, now + 0.11);
    osc.frequency.setValueAtTime(310, now + 0.16);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.24);

  } else if (type === "alarm") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(460, now);
    osc.frequency.linearRampToValueAtTime(220, now + 0.45);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.5);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("mouseenter", () => playSfx("hover"));
  });

  ensureAudioStarted();

  const unlockOnFirstGesture = () => {
    ensureAudioStarted();
    window.removeEventListener("pointerdown", unlockOnFirstGesture);
    window.removeEventListener("keydown", unlockOnFirstGesture);
  };
  window.addEventListener("pointerdown", unlockOnFirstGesture);
  window.addEventListener("keydown", unlockOnFirstGesture);
}); 