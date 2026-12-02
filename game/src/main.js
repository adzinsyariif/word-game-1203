// Word Surgeon boot: wires the rules engine (game.js) to the screen (ui.js),
// the keyboard (input.js) and the one-second clock. Also honours the screenshot
// scenes (?shot=start|play|end&seed=N) used to render the entry's screenshots.

import { Game } from "./game.js";
import { attachKeyboard } from "./input.js";
import {
  buildKeyboard, renderEnd, renderFeedback, renderHistory, renderHud,
  renderTiles, shakeTiles, showScreen,
} from "./ui.js";
import { stageShot } from "./shots.js";

const els = {
  score: document.getElementById("score"),
  streak: document.getElementById("streak"),
  time: document.getElementById("time"),
  saved: document.getElementById("saved"),
  tiles: document.getElementById("tiles"),
  prompt: document.getElementById("prompt"),
  feedback: document.getElementById("feedback"),
  history: document.getElementById("history"),
  patientNo: document.getElementById("patient-no"),
  levelBadge: document.getElementById("level-badge"),
  progressBar: document.getElementById("progress-bar"),
  progressText: document.getElementById("progress-text"),
  keyboard: document.getElementById("keyboard"),
};
const screens = {
  start: document.getElementById("screen-start"),
  play: document.getElementById("screen-play"),
  end: document.getElementById("screen-end"),
  pause: document.getElementById("screen-pause"),
};
const endEls = {
  title: document.getElementById("end-title"),
  subtitle: document.getElementById("end-subtitle"),
  score: document.getElementById("end-score"),
  saved: document.getElementById("end-saved"),
  streak: document.getElementById("end-streak"),
  rank: document.getElementById("end-rank"),
  words: document.getElementById("end-words"),
};

const params = new URLSearchParams(location.search);
const shot = params.get("shot");
const seed = Number(params.get("seed") ?? 1) || 1;

let game = new Game(seed);
let timer = null;
let paused = false;
let playing = false;

function paint(flashFixed = false) {
  renderHud(els, game);
  renderTiles(els.tiles, game, flashFixed);
  renderFeedback(els.feedback, game.lastFeedback);
  renderHistory(els.history, game.savedWords);
  els.patientNo.textContent = `Patient #${game.patientNo}`;
  els.levelBadge.textContent = `Level ${game.level}`;
  if (game.current) {
    const n = game.current.sick.length;
    els.prompt.innerHTML = n === 1
      ? "Replace the <span class=\"sick-demo\">sick letter</span> — type a letter!"
      : "Two sick letters! Type <strong>two</strong> replacement letters!";
  }
}

function stopClock() {
  if (timer !== null) { clearInterval(timer); timer = null; }
}

function startClock() {
  stopClock();
  timer = setInterval(() => {
    if (paused || !playing) return;
    game.tick();
    paint();
    if (game.over) finish();
  }, 1000);
}

function finish() {
  playing = false;
  stopClock();
  renderEnd(endEls, game);
  showScreen(screens, "end");
  paint();
}

function startGame() {
  game = new Game(seed + Math.floor(Math.random() * 100000));
  game.nextPatient();
  paused = false;
  playing = true;
  showScreen(screens, "play");
  paint();
  startClock();
}

function onLetter(ch) {
  if (!playing || paused || game.over) return;
  const before = game.savedWords.length;
  game.typeLetter(ch);
  const solved = game.savedWords.length > before;
  paint(solved);
  if (game.lastFeedback?.kind === "bad") shakeTiles(els.tiles);
  if (game.over) finish();
}

buildKeyboard(els.keyboard, onLetter);
attachKeyboard({
  onLetter,
  onEscape: () => {
    if (!playing) return;
    paused = !paused;
    screens.pause.classList.toggle("hidden", !paused);
  },
  onEnter: () => {
    if (!playing) startGame();
  },
});

document.getElementById("btn-start").addEventListener("click", startGame);
document.getElementById("btn-again").addEventListener("click", startGame);
document.getElementById("btn-pause").addEventListener("click", () => {
  if (!playing) return;
  paused = true;
  screens.pause.classList.remove("hidden");
});
document.getElementById("btn-resume").addEventListener("click", () => {
  paused = false;
  screens.pause.classList.add("hidden");
});
document.getElementById("btn-how").addEventListener("click", () => {
  paused = true;
  showScreen(screens, "start");
  playing = false;
  stopClock();
});
document.getElementById("btn-hint").addEventListener("click", () => {
  if (!playing || paused || game.over) return;
  const letter = game.hint();
  if (letter) {
    const key = els.keyboard.querySelector(`[data-letter="${letter}"]`);
    if (key) {
      key.classList.add("hint-key");
      setTimeout(() => key.classList.remove("hint-key"), 1600);
    }
  }
  paint();
  if (game.over) finish();
});

if (shot) {
  const staged = stageShot(shot, seed);
  game = staged.game;
  if (staged.screen === "play") {
    playing = true;
    showScreen(screens, "play");
    paint();
    if (game.lastFeedback?.kind === "bad") shakeTiles(els.tiles);
  } else if (staged.screen === "end") {
    renderEnd(endEls, game);
    showScreen(screens, "end");
    paint();
  } else {
    showScreen(screens, "start");
    paint();
  }
} else {
  showScreen(screens, "start");
  paint();
}
