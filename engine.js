const BASE = "https://raw.githubusercontent.com/hanako19042022-sketch/cyberpunk-vn-assets/main/";
const asset = (name) => BASE + encodeURIComponent(name);

const ASSETS = {
  // Backgrounds & Special Screens (Горизонтальные 16:9!)
  bg_alley: asset("Alley_background_horizontal.PNG"),
  bg_base: asset("Secret_base_horizontal.PNG"),
  bg_port: asset("Abandoned_port.PNG"),
  bg_helicopter: asset("Helicopter.PNG"),
  bg_restaurant: asset("Restaurant.PNG"),
  bg_mafia_basement: asset("Mafia_basement.PNG"),
  bg_mafia_office: asset("Mafia_boss_office.PNG"),
  bg_sea: asset("Sea_ending.PNG"),

  opening: asset("Opening_screen_horizontal.jpg"),
  chapter1: asset("Chapter’s_title_screen_horizontal.PNG"),
  cutscene1: asset("Cutscene_1_horizontal.PNG"),
  cutscene2: asset("Cutscene_2_horizontal.JPG"),
  cutscene_photo: asset("Cutscene_photo.PNG"),
  cutscene_ghost: asset("Cutscene_ghost.PNG"),
  cutscene_lab: asset("Cutscene_lab.PNG"),
  guardians: asset("Guardians.PNG"),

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
  m_upset: asset("Minho_upset .PNG")
};

// ==========================================
// 🎵 BGM TRACKS (Твои саундтреки с GitHub)
// ==========================================
const BGM_TRACKS = {
  theme1: asset("Ghost — main theme.mp3"),
  theme2: asset("Ghost — main theme 2.mp3")
};

// Preload core images
Object.values(ASSETS).forEach(src => { const img = new Image(); img.src = src; });

// ==========================================
// 🖼️ LOBBY & SPLASH BACKGROUNDS (16:9)
// ==========================================
function setupLobbyBackgrounds() {
  const opBg = document.getElementById("opening-bg");
  const opScreen = document.getElementById("opening-screen");
  if (opBg) {
    opBg.style.backgroundImage = `url('${ASSETS.opening}')`;
  } else if (opScreen) {
    opScreen.style.backgroundImage = `url('${ASSETS.opening}')`;
  }

  const chBg = document.getElementById("chapter-bg");
  const chScreen = document.getElementById("chapter-screen");
  if (chBg) chBg.style.backgroundImage = `url('${ASSETS.chapter1}')`;
  else if (chScreen) chScreen.style.backgroundImage = `url('${ASSETS.chapter1}')`;

  const guardImg = document.getElementById("guardians-img");
  if (guardImg) guardImg.src = ASSETS.guardians;
}
setupLobbyBackgrounds();

// ==========================================
// 📐 ПК + МОБИЛЬНЫЙ АДАПТИВ ПЕРСОНАЖЕЙ
// ==========================================
function getDefaultCalib() {
  const isDesktop = window.innerWidth > 820;
  return isDesktop
    ? { jH: 85, jY: 0, jX: 8, mH: 85, mY: 0, mX: 10 }
    : { jH: 60, jY: -120, jX: -25, mH: 60, mY: -120, mX: -11 };
}

let calib = getDefaultCalib();
let currentSpeakerSide = "narrator";

function applyCalib() {
  const slotL = document.getElementById("slot-left");
  const slotR = document.getElementById("slot-right");
  if (!slotL || !slotR) return;

  slotL.style.height = `${calib.jH}vh`;
  slotL.style.left = `${calib.jX}vw`;

  slotR.style.height = `${calib.mH}vh`;
  slotR.style.right = `${calib.mX}vw`;

  const scaleL = currentSpeakerSide === "left" ? 1.05 : 0.97;
  const scaleR = currentSpeakerSide === "right" ? 1.05 : 0.97;
  const liftL = currentSpeakerSide === "left" ? calib.jY - 8 : calib.jY;
  const liftR = currentSpeakerSide === "right" ? calib.mY - 8 : calib.mY;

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

  document.getElementById("lbl-j").textContent = `${calib.jH}vh / ${calib.jY}px / ${calib.jX}vw`;
  document.getElementById("lbl-m").textContent = `${calib.mH}vh / ${calib.mY}px / ${calib.mX}vw`;
  applyCalib();
}

function resetCalib() {
  calib = getDefaultCalib();
  if (document.getElementById("j-h")) {
    document.getElementById("j-h").value = calib.jH;
    document.getElementById("j-y").value = calib.jY;
    document.getElementById("j-x").value = calib.jX;
    document.getElementById("m-h").value = calib.mH;
    document.getElementById("m-y").value = calib.mY;
    document.getElementById("m-x").value = calib.mX;
    updateCalib();
  } else {
    applyCalib();
  }
}

window.addEventListener("resize", () => {
  calib = getDefaultCalib();
  applyCalib();
  resizeCanvas();
  resizeLobbyCanvas();
});

// Smooth sprite crossfade helper
let lastLeftSrc = "";
let lastRightSrc = "";

function setSpriteSmooth(side, newSrc) {
  const mainImg = document.getElementById(side === "left" ? "img-left" : "img-right");
  const ghostImg = document.getElementById(side === "left" ? "img-left-fade" : "img-right-fade");
  const prevSrc = side === "left" ? lastLeftSrc : lastRightSrc;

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
      ghostImg.style.transition = "opacity 0.36s ease";
      mainImg.style.transition = "opacity 0.36s ease";
      ghostImg.style.opacity = "0";
      mainImg.style.opacity = "1";
    });
  } else {
    mainImg.src = newSrc;
    mainImg.style.opacity = "1";
  }
}

// Global State
window.CHAPTERS = window.CHAPTERS || {};
let activeChapNum = 1;
let idx = 0;
let sync = 25;
let typing = false;
let typeTimer = null;
let currentFullText = "";
let logHistory = [];

function launchChapter(num) {
  ensureAudioStarted();
  playSfx("confirm");
  const chap = window.CHAPTERS[num];
  if (!chap) {
    alert(`Файл chapter${num}.js ещё не подключён! Добавь его в папку игры.`);
    return;
  }
  activeChapNum = num;
  document.getElementById("splash-num").textContent = chap.eyebrow;
  document.getElementById("splash-title").textContent = chap.title;
  document.getElementById("splash-desc").textContent = chap.desc;

  if (chap.splashBg && ASSETS[chap.splashBg]) {
    const chBg = document.getElementById("chapter-bg");
    if (chBg) chBg.style.backgroundImage = `url('${ASSETS[chap.splashBg]}')`;
    else document.getElementById("chapter-screen").style.backgroundImage = `url('${ASSETS[chap.splashBg]}')`;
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
  }, 550);
}

function beginActiveChapter() {
  ensureAudioStarted();
  playSfx("confirm");
  const ch = document.getElementById("chapter-screen");
  ch.style.opacity = "0";
  setTimeout(() => {
    ch.style.display = "none";
    document.getElementById("top-hud").style.display = "flex";
    document.getElementById("dialogue-wrap").style.display = "block";
    logHistory = [];
    resetCalib();
    renderStep(0);
  }, 550);
}

function returnToMenu() {
  playSfx("ui_close");
  clearInterval(typeTimer);
  document.getElementById("ending-screen").classList.remove("active");
  document.getElementById("choices-overlay").classList.remove("active");
  document.getElementById("cutscene-layer").classList.remove("active");
  document.getElementById("guardians-layer").classList.remove("active");
  document.getElementById("top-hud").style.display = "none";
  document.getElementById("dialogue-wrap").style.display = "none";

  const lobbyBtn = document.getElementById("lobby-audio-btn");
  if (lobbyBtn) lobbyBtn.style.display = "inline-block";

  playBgm("theme1");
  const op = document.getElementById("opening-screen");
  op.style.display = "flex";
  requestAnimationFrame(() => { op.style.opacity = "1"; });
}

function renderStep(stepIndex) {
  const chap = window.CHAPTERS[activeChapNum];
  if (!chap) return;
  idx = stepIndex;
  const step = chap.script[idx];
  if (!step) return;

  if (step.end) {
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

  if (step.bg && ASSETS[step.bg]) {
    document.getElementById("bg-layer").style.backgroundImage = `url('${ASSETS[step.bg]}')`;
  }
  if (step.loc) document.getElementById("hud-location").textContent = step.loc;
  if (step.tag) document.getElementById("speaker-tag").textContent = step.tag;

  const cutLayer = document.getElementById("cutscene-layer");
  if (step.cutscene) {
    const cKey = typeof step.cutscene === "string" ? step.cutscene : "cutscene1";
    if (ASSETS[cKey]) document.getElementById("cutscene-img").src = ASSETS[cKey];
    cutLayer.classList.add("active");
  } else if (step.cutscene === false) {
    cutLayer.classList.remove("active");
  }

  const guardLayer = document.getElementById("guardians-layer");
  if (step.guardians === true) guardLayer.classList.add("active");
  else if (step.guardians === false) guardLayer.classList.remove("active");

  const slotL = document.getElementById("slot-left");
  const slotR = document.getElementById("slot-right");

  if (step.left === null) {
    slotL.style.opacity = "0";
  } else if (step.left && ASSETS[step.left]) {
    setSpriteSmooth("left", ASSETS[step.left]);
    slotL.style.opacity = "1";
  }

  if (step.right === null) {
    slotR.style.opacity = "0";
  } else if (step.right && ASSETS[step.right]) {
    setSpriteSmooth("right", ASSETS[step.right]);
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
    if (["impact", "flash", "gunshot", "alarm"].includes(step.sfx)) triggerShake();
    if (step.sfx === "impact" || step.sfx === "flash" || step.sfx === "gunshot") triggerFlash();
    playSfx(step.sfx);
  }

  logHistory.push({ name: step.name, text: step.text.replace(/<[^>]*>/g, "") });
  updateLogUI();
  typeText(step.text, step.speaker || "narrator");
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
    if (tickCount % 3 === 0) {
      playTypeTick(speakerType);
    }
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
  const chap = window.CHAPTERS[activeChapNum];
  if (!chap) return;
  const step = chap.script[idx];
  if (!step) return;

  if (typing) {
    clearInterval(typeTimer);
    document.getElementById("dialogue-text").innerHTML = currentFullText;
    typing = false;
    playSfx("skip");
    return;
  }

  playSfx("next");
  if (typeof step.jumpTo === "number") renderStep(step.jumpTo);
  else renderStep(idx + 1);
}

// =========================================================================
// ⌨️ УПРАВЛЕНИЕ С КЛАВИАТУРЫ (Стрелки → / ↓, Space, Enter и цифры 1 / 2)
// =========================================================================
document.addEventListener("keydown", (e) => {
  // Игнорируем нажатия, если открыт экран меню или заставки главы
  const opVisible = document.getElementById("opening-screen").style.display !== "none";
  const chVisible = document.getElementById("chapter-screen").style.display !== "none";
  const endVisible = document.getElementById("ending-screen").classList.contains("active");

  if (chVisible && (e.code === "Space" || e.code === "Enter" || e.code === "ArrowRight")) {
    e.preventDefault();
    beginActiveChapter();
    return;
  }

  if (opVisible || chVisible || endVisible) return;

  // Если открыто окно выбора — поддерживаем выбор цифрами 1 / 2 / 3
  const choicesOverlay = document.getElementById("choices-overlay");
  if (choicesOverlay && choicesOverlay.classList.contains("active")) {
    const btns = choicesOverlay.querySelectorAll(".choice-btn");
    if (e.key === "1" && btns[0]) { e.preventDefault(); btns[0].click(); }
    if (e.key === "2" && btns[1]) { e.preventDefault(); btns[1].click(); }
    if (e.key === "3" && btns[2]) { e.preventDefault(); btns[2].click(); }
    return;
  }

  // Закрытие модальных окон по Escape
  if (e.code === "Escape") {
    document.getElementById("calib-panel").classList.remove("active");
    document.getElementById("log-panel").classList.remove("active");
    return;
  }

  // Листание диалогов по →, ↓, Пробелу или Enter
  const dialogueWrap = document.getElementById("dialogue-wrap");
  if (dialogueWrap && dialogueWrap.style.display !== "none") {
    if (e.code === "ArrowRight" || e.code === "ArrowDown" || e.code === "Space" || e.code === "Enter") {
      // Не срабатываем повторно, если фокус на кнопке HUD
      if (document.activeElement && document.activeElement.tagName === "BUTTON") {
        document.activeElement.blur();
      }
      e.preventDefault();
      nextLine();
    }
  }
});

function showChoices(step) {
  playSfx("choice_open");
  const overlay = document.getElementById("choices-overlay");
  const list = document.getElementById("choices-list");
  document.getElementById("choice-prompt").textContent = step.prompt;
  list.innerHTML = "";

  step.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.innerHTML = `<span>${opt.label}</span><span class="choice-tag">${opt.tag}</span>`;
    btn.onmouseenter = () => playSfx("hover");
    btn.onclick = () => {
      sync = Math.max(0, Math.min(100, sync + (opt.syncDelta || 0)));
      updateSyncUI();
      overlay.classList.remove("active");
      playSfx("select");
      logHistory.push({ name: "ВЫБОР", text: opt.label });
      updateLogUI();
      renderStep(opt.next);
    };
    list.appendChild(btn);
  });

  overlay.classList.add("active");
}

function updateSyncUI() {
  document.getElementById("sync-fill").style.width = sync + "%";
  document.getElementById("sync-val").textContent = sync + "%";
}

function showEnding(step) {
  playSfx("confirm");
  document.getElementById("dialogue-wrap").style.display = "none";
  const endScreen = document.getElementById("ending-screen");
  const outcome = step.getOutcome ? step.getOutcome(sync) : {
    stamp: `ГЛАВА ${activeChapNum} ЗАВЕРШЕНА`,
    title: "ПРОДОЛЖЕНИЕ СЛЕДУЕТ",
    desc: "Глава пройдена.",
    nextHint: ""
  };

  document.getElementById("ending-stamp").textContent = outcome.stamp;
  document.getElementById("ending-title").textContent = outcome.title;
  document.getElementById("ending-desc").textContent = outcome.desc;
  document.getElementById("final-sync").textContent = sync + "%";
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
  launchChapter(activeChapNum + 1);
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
// 🌧️ RAIN CANVAS (Сцена) + ✨ LOBBY PARTICLES CANVAS (Неоновые искры в лобби)
// =========================================================================
const canvas = document.getElementById("fx-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
let drops = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  drops = Array.from({ length: 95 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    len: 12 + Math.random() * 18,
    speed: 9 + Math.random() * 10,
    alpha: 0.12 + Math.random() * 0.24
  }));
}
resizeCanvas();

function drawRain() {
  if (ctx && canvas) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 1;
    for (const d of drops) {
      ctx.strokeStyle = `rgba(140, 225, 255, ${d.alpha})`;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 2, d.y + d.len);
      ctx.stroke();
      d.y += d.speed;
      d.x -= 1.2;
      if (d.y > canvas.height) { d.y = -20; d.x = Math.random() * canvas.width; }
    }
  }
  requestAnimationFrame(drawRain);
}
drawRain();

// Lobby Neon Sparks
const lobbyCanvas = document.getElementById("lobby-canvas");
const lCtx = lobbyCanvas ? lobbyCanvas.getContext("2d") : null;
let sparks = [];

function resizeLobbyCanvas() {
  if (!lobbyCanvas) return;
  lobbyCanvas.width = window.innerWidth;
  lobbyCanvas.height = window.innerHeight;
  sparks = Array.from({ length: 65 }, () => ({
    x: Math.random() * lobbyCanvas.width,
    y: Math.random() * lobbyCanvas.height,
    r: 1 + Math.random() * 2.2,
    vy: -0.4 - Math.random() * 1.1,
    vx: (Math.random() - 0.5) * 0.5,
    color: Math.random() > 0.35 ? "0, 243, 255" : "255, 42, 109",
    alpha: 0.25 + Math.random() * 0.55
  }));
}
resizeLobbyCanvas();

function drawLobbySparks() {
  if (lCtx && lobbyCanvas) {
    lCtx.clearRect(0, 0, lobbyCanvas.width, lobbyCanvas.height);
    for (const s of sparks) {
      lCtx.beginPath();
      lCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      lCtx.fillStyle = `rgba(${s.color}, ${s.alpha})`;
      lCtx.shadowBlur = 10;
      lCtx.shadowColor = `rgba(${s.color}, 0.9)`;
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
// 🎧 ADVANCED AUDIO ENGINE: Auto-Start in Lobby + Smooth Crossfade + SFX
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
  if (!isAuto) {
    userMutedExplicitly = !nextState;
  }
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
  const steps = 30;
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

  } else if (type === "impact" || type === "flash") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(28, now + 0.38);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.42);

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
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.5);

  } else if (type === "scan") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.linearRampToValueAtTime(1400, now + 0.15);
    osc.frequency.linearRampToValueAtTime(950, now + 0.3);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.34);

  } else if (type === "heartbeat") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(65, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.15);
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.18);

    const osc2 = audioCtx.createOscillator();
    const gain2 = audioCtx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(58, now + 0.22);
    osc2.frequency.exponentialRampToValueAtTime(28, now + 0.38);
    gain2.gain.setValueAtTime(0.22, now + 0.22);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc2.connect(gain2); gain2.connect(audioCtx.destination);
    osc2.start(now + 0.22); osc2.stop(now + 0.42);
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