// ==================== TRANSLATIONS ====================
const i18n = {
  en: {
    rotatePrompt: "Rotate your phone for a better experience",
    continueAnyway: "Continue anyway",
    knockBtn: "Knock",
    blowBtn: "Blow",
    findKeyFirst: "Find the key first!",
    keyFoundBadge: "Key found! Open the chest!",
    emptySpot: "Nothing here...",
    foundKeyToast: "You found the golden key! 🔑",
    giftUnlockedTitle: "You unlocked the treasure! 🎁",
    tapEnvelope: "Tap the envelope to read your letter",
    settingsTitle: "Settings",
    lightingLabel: "Lighting",
    lightDay: "Day",
    lightEvening: "Sunset",
    lightCandle: "Candle",
    musicLabel: "Birthday Music",
    instrumentLabel: "Music Instrument",
    instMusicBox: "Music Box",
    instPiano: "Piano",
    instFlute: "Flute",
    instViolin: "Violin",
    langLabel: "Language",
    fridgeNoteText: "From S: Happy Birthday, Ken!",
    letterHeading: "Happy 22nd Birthday, Ken!",
    letterText: `Happy birthday, Ken, my dear friend!

I wish you a long, healthy, and truly wonderful new year filled with endless joy and peace. Even though I’ve been completely swamped with my studies lately, I could never forget to celebrate your birthday—you mean far too much to me for that.

I just want you to know how genuinely happy I am for every single moment I get to spend talking with you. Simply knowing that you are happy brings me so much warmth and joy. You are honestly one of the most amazing, thoughtful, and considerate people I have ever met—in fact, you are the kindest and smartest person I know in my whole life. Your heart, your mind, and the way you care about others are so rare and special. Please never pay attention to what negative people say or let anyone dim your light, because you deserve nothing less than pure happiness, respect, and love.

I wish you a peaceful, fulfilling life surrounded by true friends, loving people, and a beautiful family just as wonderful as you are. I truly hope we stay friends for a very, very long time. As you know, I’ve been buried in schoolwork and exams lately, studying almost nonstop while chasing my dream of finishing high school, getting into medical school, and eventually studying in Germany. I hold onto the hope that one day, we’ll finally get to meet in person and celebrate properly!

I also hope you become the richest man in the world, achieve every single dream you’ve ever had, and find a partner who is not only kinder than anyone else, but even more beautiful than a fashion model!

This is the best I could make for you right now—happy 22nd birthday, Ken! I hope you enjoy the cake, the little surprise, and have the most fantastic, unforgettable day ever. You deserve the whole world!`
  },
  ru: {
    rotatePrompt: "Поверните телефон для лучшего просмотра",
    continueAnyway: "Продолжить так",
    knockBtn: "Постучать",
    blowBtn: "Задуть",
    findKeyFirst: "Сначала найди ключ!",
    keyFoundBadge: "Ключ найден! Открой сундук!",
    emptySpot: "Здесь пусто...",
    foundKeyToast: "Ты нашёл золотой ключ! 🔑",
    giftUnlockedTitle: "Ты открыл сокровище! 🎁",
    tapEnvelope: "Нажми на конверт, чтобы прочитать письмо",
    settingsTitle: "Настройки",
    lightingLabel: "Освещение",
    lightDay: "День",
    lightEvening: "Закат",
    lightCandle: "Свечи",
    musicLabel: "Музыка",
    instrumentLabel: "Инструмент",
    instMusicBox: "Шкатулка",
    instPiano: "Пианино",
    instFlute: "Флейта",
    instViolin: "Скрипка",
    langLabel: "Язык",
    fridgeNoteText: "От S: С днём рождения, Кен!",
    letterHeading: "С 22-летием, Кен!",
    letterText: `С днём рождения, Кен, мой дорогой друг!

Я желаю тебе долгой, здоровой и по-настоящему прекрасной новой главы жизни, полной бесконечной радости и спокойствия. Даже несмотря на то, что сейчас я полностью завалена учёбой, я ни за что не забыла бы поздравить тебя с днём рождения — ты слишком много для меня значишь.

Я просто хочу, чтобы ты знал, как искренне я радуюсь каждому моменту, который мы проводим в общении. Мне становится тепло и радостно на душе просто от того, что ты счастлив. Честно говоря, ты один из самых удивительных, чутких и внимательных людей, которых я когда-либо встречала — на самом деле, ты самый добрый и самый умный человек в моей жизни. Твоё сердце, твой ум и то, как ты заботишься о других, невероятно редки и особенны. Пожалуйста, никогда не обращай внимания на чужие злые слова и не позволяй никому гасить твой свет, ведь ты заслуживаешь только чистого счастья, уважения и любви.

Я желаю тебе мирной, наполненной жизни в окружении настоящих друзей, любящих людей и прекрасной семьи — такой же чудесной, как и ты сам. Я очень надеюсь, что мы останемся друзьями на очень-очень долгое время. Как ты знаешь, сейчас я с головой ушла в учёбу и экзамены, занимаюсь почти без перерыва, чтобы осуществить свою мечту: окончить школу, поступить в медицинский и в итоге учиться в Германии. Я храню надежду, что однажды мы наконец-то встретимся вживую и как следует отпразднуем!

Ещё я желаю тебе стать самым богатым человеком в мире, исполнить абсолютно все свои мечты и найти спутницу, которая будет не только добрее всех на свете, но и красивее любой фотомодели!

Это лучшее, что я смогла сделать для тебя сейчас — с 22-летием, Кен! Надеюсь, тебе понравится тортик и этот маленький сюрприз, и у тебя будет самый фантастический, незабываемый день. Ты заслуживаешь весь мир!`
  }
};

let currentLang = "en";
let keyFound = false;
let chestUnlocked = false;
let candlesBlown = false;
let musicOn = false;
let musicTimer = null;
let currentInstrument = "piano";

// Randomly hide the golden key each load
const keySpots = ["freezer", "fridge", "shelf", "drawer-left", "drawer-right", "cabinet"];
const keyLocation = keySpots[Math.floor(Math.random() * keySpots.length)];

// ==================== WEB AUDIO API HELPERS ====================
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playDoorKnock() {
  const ctx = getAudioCtx();
  [0, 0.2, 0.42].forEach(offset => {
    const now = ctx.currentTime + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.08);
    gain.gain.setValueAtTime(0.45, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  });
}

function playBlowWhoosh() {
  const ctx = getAudioCtx();
  const bufferSize = Math.floor(ctx.sampleRate * 0.55);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1100, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.5);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.52);
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start();
}

function playSparkle() {
  const ctx = getAudioCtx();
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    const now = ctx.currentTime + i * 0.07;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  });
}

// Happy Birthday melody (frequency in Hz, duration in seconds)
const hbMelody = [
  [261.63, 0.32], [261.63, 0.18], [293.66, 0.5], [261.63, 0.5], [349.23, 0.5], [329.63, 0.9],
  [261.63, 0.32], [261.63, 0.18], [293.66, 0.5], [261.63, 0.5], [392.0, 0.5], [349.23, 0.9],
  [261.63, 0.32], [261.63, 0.18], [523.25, 0.5], [440.0, 0.5], [349.23, 0.5], [329.63, 0.5], [293.66, 0.85],
  [466.16, 0.32], [466.16, 0.18], [440.0, 0.5], [349.23, 0.5], [392.0, 0.5], [349.23, 1.0]
];

function playMusicNote(freq, dur) {
  const ctx = getAudioCtx();
  const now = ctx.currentTime;

  if (currentInstrument === "musicbox") {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc1.type = "sine";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur * 1.15);
    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.035, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.7);
    osc1.connect(gain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ctx.destination);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + dur * 1.2);
    osc2.stop(now + dur * 1.2);
  } else if (currentInstrument === "piano") {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc1.type = "triangle";
    osc2.type = "sine";
    osc3.type = "sine";
    osc1.frequency.setValueAtTime(freq * 1.006, now);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.035);
    osc2.frequency.setValueAtTime(freq * 2, now);
    osc3.frequency.setValueAtTime(freq * 3, now);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(650, now + dur * 0.95);
    const g2 = ctx.createGain();
    const g3 = ctx.createGain();
    g2.gain.setValueAtTime(0.32, now);
    g3.gain.setValueAtTime(0.12, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur * 1.1);
    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    osc3.connect(g3);
    g3.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    osc1.stop(now + dur * 1.15);
    osc2.stop(now + dur * 1.15);
    osc3.stop(now + dur * 1.15);
  } else if (currentInstrument === "flute") {
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const gain = ctx.createGain();
    osc.type = "sine";
    sub.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    sub.frequency.setValueAtTime(freq, now);
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(5.2, now);
    lfoGain.gain.setValueAtTime(3.2, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    lfoGain.connect(sub.frequency);
    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.2, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + Math.min(0.11, dur * 0.35));
    gain.gain.linearRampToValueAtTime(0.09, now + dur * 0.8);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur * 1.05);
    osc.connect(gain);
    sub.connect(subGain);
    subGain.connect(gain);
    gain.connect(ctx.destination);
    const breathSize = Math.floor(ctx.sampleRate * Math.min(0.18, dur * 0.6));
    const breathBuf = ctx.createBuffer(1, breathSize, ctx.sampleRate);
    const breathData = breathBuf.getChannelData(0);
    for (let i = 0; i < breathSize; i++) breathData[i] = Math.random() * 2 - 1;
    const breath = ctx.createBufferSource();
    breath.buffer = breathBuf;
    const breathFilter = ctx.createBiquadFilter();
    breathFilter.type = "bandpass";
    breathFilter.frequency.setValueAtTime(freq * 2.2, now);
    breathFilter.Q.setValueAtTime(2.5, now);
    const breathGain = ctx.createGain();
    breathGain.gain.setValueAtTime(0.001, now);
    breathGain.gain.linearRampToValueAtTime(0.028, now + 0.03);
    breathGain.gain.exponentialRampToValueAtTime(0.001, now + Math.min(0.18, dur * 0.6));
    breath.connect(breathFilter);
    breathFilter.connect(breathGain);
    breathGain.connect(ctx.destination);
    osc.start(now);
    sub.start(now);
    lfo.start(now);
    breath.start(now);
    osc.stop(now + dur * 1.08);
    sub.stop(now + dur * 1.08);
    lfo.stop(now + dur * 1.08);
  } else if (currentInstrument === "violin") {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc1.type = "sawtooth";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 1.003, now);
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(5.6, now);
    lfoGain.gain.setValueAtTime(4.0, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);
    lfoGain.connect(osc2.frequency);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1450, now);
    filter.Q.setValueAtTime(1.8, now);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.45, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.095, now + Math.min(0.14, dur * 0.4));
    gain.gain.setValueAtTime(0.085, now + dur * 0.78);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur * 1.08);
    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc1.start(now);
    osc2.start(now);
    lfo.start(now);
    osc1.stop(now + dur * 1.12);
    osc2.stop(now + dur * 1.12);
    lfo.stop(now + dur * 1.12);
  }
}

function startMusic() {
  if (musicTimer) return;
  let idx = 0;
  const playNote = () => {
    if (!musicOn) return;
    const [freq, dur] = hbMelody[idx];
    playMusicNote(freq, dur);
    idx = (idx + 1) % hbMelody.length;
    musicTimer = setTimeout(playNote, dur * 1000);
  };
  playNote();
}

function stopMusic() {
  musicOn = false;
  clearTimeout(musicTimer);
  musicTimer = null;
}

// ==================== TOAST HELPER ====================
let toastTimeout = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2400);
}

// ==================== LANGUAGE SWITCH ====================
function applyLanguage(lang) {
  currentLang = lang;
  const dict = i18n[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("letter-body").textContent = dict.letterText;
  document.getElementById("lang-en").className = lang === "en" ? "px-3 py-1 bg-[#e6a85c] text-[#4a2a12]" : "px-3 py-1 bg-[#fff7ea] text-[#5c3a21]";
  document.getElementById("lang-ru").className = lang === "ru" ? "px-3 py-1 bg-[#e6a85c] text-[#4a2a12]" : "px-3 py-1 bg-[#fff7ea] text-[#5c3a21]";
}

// ==================== ORIENTATION CHECK ====================
const rotateOverlay = document.getElementById("rotate-overlay");
function checkOrientation() {
  if (window.innerWidth > window.innerHeight) {
    rotateOverlay.style.opacity = "0";
    rotateOverlay.style.pointerEvents = "none";
  } else {
    rotateOverlay.style.opacity = "1";
    rotateOverlay.style.pointerEvents = "auto";
  }
}
window.addEventListener("resize", checkOrientation);
document.getElementById("continue-anyway-btn").addEventListener("click", () => {
  rotateOverlay.style.opacity = "0";
  rotateOverlay.style.pointerEvents = "none";
});
checkOrientation();

// ==================== DOOR KNOCK & OPEN ====================
const doorEl = document.getElementById("wooden-door");
const doorScene = document.getElementById("door-scene");
document.getElementById("knock-btn").addEventListener("click", () => {
  playDoorKnock();
  doorEl.classList.add("knocking");
  setTimeout(() => {
    doorEl.classList.remove("knocking");
    doorEl.classList.add("swing-open");
  }, 650);
  setTimeout(() => {
    doorScene.classList.add("opened");
    if (!musicOn) {
      musicOn = true;
      const mBtn = document.getElementById("music-toggle");
      mBtn.textContent = "ON";
      mBtn.className = "px-3 py-1 rounded-full text-xs font-bold border-2 border-[#7c4b22] bg-[#e6a85c] text-[#4a2a12] transition";
      startMusic();
    }
  }, 1850);
});

// ==================== CONFETTI CANVAS ====================
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let confettiPieces = [];
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti() {
  const colors = ["#f7b7c2", "#bce0f5", "#bfd1a8", "#d9c2f5", "#ffe07a", "#f7a072", "#ff6b6b"];
  confettiPieces = Array.from({ length: 140 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 160,
    y: canvas.height * 0.55,
    vx: (Math.random() - 0.5) * 14,
    vy: -Math.random() * 14 - 5,
    size: Math.random() * 8 + 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 12
  }));
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let active = false;
  confettiPieces.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.28;
    p.rot += p.vrot;
    if (p.y < canvas.height + 30) active = true;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rot * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  });
  if (active) requestAnimationFrame(animateConfetti);
}

// ==================== BLOW CANDLES ====================
document.getElementById("blow-btn").addEventListener("click", () => {
  if (candlesBlown) {
    launchConfetti();
    playSparkle();
    return;
  }
  candlesBlown = true;
  document.body.classList.add("candles-blowing");
  playBlowWhoosh();

  setTimeout(() => {
    document.getElementById("flame-1").classList.add("extinguished");
    document.getElementById("flame-2").classList.add("extinguished");
    document.getElementById("smoke-1").classList.add("rise");
    document.getElementById("smoke-2").classList.add("rise");
  }, 280);

  setTimeout(() => {
    launchConfetti();
    playSparkle();
  }, 650);

  setTimeout(() => {
    document.body.classList.remove("candles-blowing");
  }, 2400);
});

// ==================== KEY HUNT ====================
document.querySelectorAll(".search-spot").forEach(spot => {
  spot.addEventListener("click", () => {
    const name = spot.getAttribute("data-spot");
    const isOpen = spot.classList.contains("opened-spot");

    if (isOpen) {
      spot.classList.remove("opened-spot");
      const keyEl = spot.querySelector(".spot-key");
      if (keyEl) keyEl.classList.remove("revealed");
      return;
    }

    spot.classList.add("opened-spot");

    if (keyFound) {
      showToast(i18n[currentLang].keyFoundBadge);
      return;
    }

    if (name === keyLocation) {
      const keyEl = spot.querySelector(".spot-key");
      if (keyEl) keyEl.classList.add("revealed");
      keyFound = true;
      playSparkle();
      showToast(i18n[currentLang].foundKeyToast);
      const badge = document.getElementById("key-badge");
      badge.classList.remove("hidden");
      badge.classList.add("flex");
    } else {
      showToast(i18n[currentLang].emptySpot);
    }
  });
});

// ==================== TREASURE CHEST ====================
const chest = document.getElementById("treasure-chest");
const warningSign = document.getElementById("warning-sign");
chest.addEventListener("click", () => {
  if (chestUnlocked) {
    document.getElementById("gift-modal").classList.add("open");
    return;
  }
  if (!keyFound) {
    chest.classList.remove("shake");
    warningSign.classList.remove("show");
    void chest.offsetWidth;
    chest.classList.add("shake");
    warningSign.classList.add("show");
    setTimeout(() => warningSign.classList.remove("show"), 2000);
  } else {
    chestUnlocked = true;
    chest.classList.add("unlocked");
    playSparkle();
    launchConfetti();
    setTimeout(() => {
      document.getElementById("gift-modal").classList.add("open");
    }, 700);
  }
});

// ==================== ENVELOPE & LETTER ====================
document.getElementById("open-envelope-btn").addEventListener("click", function () {
  this.classList.add("opening");
  playSparkle();
  setTimeout(() => {
    document.getElementById("gift-modal").classList.remove("open");
    document.getElementById("letter-modal").classList.add("open");
  }, 650);
});

document.getElementById("close-letter-btn").addEventListener("click", () => {
  document.getElementById("letter-modal").classList.remove("open");
});

// ==================== FRIDGE STICKY NOTE ====================
const stickyNoteModal = document.getElementById("sticky-note-modal");
document.getElementById("fridge-note-btn").addEventListener("click", (e) => {
  e.stopPropagation();
  stickyNoteModal.classList.add("open");
});
document.getElementById("close-note-btn").addEventListener("click", () => {
  stickyNoteModal.classList.remove("open");
});
stickyNoteModal.addEventListener("click", (e) => {
  if (e.target === stickyNoteModal) stickyNoteModal.classList.remove("open");
});

// ==================== SETTINGS PANEL ====================
const settingsPanel = document.getElementById("settings-panel");
document.getElementById("settings-toggle").addEventListener("click", (e) => {
  e.stopPropagation();
  settingsPanel.classList.toggle("open");
});

document.querySelectorAll(".light-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const mode = btn.getAttribute("data-light");
    document.body.classList.remove("mode-day", "mode-evening", "mode-candle");
    document.body.classList.add("mode-" + mode);
    document.querySelectorAll(".light-btn").forEach(b => {
      b.className = "light-btn px-2 py-1.5 rounded-lg border-2 border-transparent bg-[#efe0cb] font-semibold";
    });
    btn.className = "light-btn px-2 py-1.5 rounded-lg border-2 border-[#c99e74] bg-[#f7d8a8] font-semibold";
  });
});

const musicBtn = document.getElementById("music-toggle");
musicBtn.addEventListener("click", () => {
  musicOn = !musicOn;
  musicBtn.textContent = musicOn ? "ON" : "OFF";
  musicBtn.className = musicOn
    ? "px-3 py-1 rounded-full text-xs font-bold border-2 border-[#7c4b22] bg-[#e6a85c] text-[#4a2a12] transition"
    : "px-3 py-1 rounded-full text-xs font-bold border-2 border-[#9e6e40] bg-[#efe0cb] transition";
  if (musicOn) startMusic();
  else stopMusic();
});

document.getElementById("lang-en").addEventListener("click", () => applyLanguage("en"));
document.getElementById("lang-ru").addEventListener("click", () => applyLanguage("ru"));

document.querySelectorAll(".inst-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentInstrument = btn.getAttribute("data-inst");
    document.querySelectorAll(".inst-btn").forEach(b => {
      b.className = "inst-btn px-2 py-1.5 rounded-lg border-2 border-transparent bg-[#efe0cb] font-semibold";
    });
    btn.className = "inst-btn px-2 py-1.5 rounded-lg border-2 border-[#c99e74] bg-[#f7d8a8] font-semibold";
  });
});

// Initialize default language text
applyLanguage("en");
