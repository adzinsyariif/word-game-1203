// Rendering for Word Surgeon: tiles, on-screen keyboard, HUD, screens, feedback.
// Reads Game state and paints it; holds no rules of its own.

const KEY_ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

export function buildKeyboard(container, onKey) {
  container.innerHTML = "";
  for (const row of KEY_ROWS) {
    const rowEl = document.createElement("div");
    rowEl.className = "key-row";
    for (const ch of row) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "key";
      btn.dataset.letter = ch;
      btn.textContent = ch;
      btn.addEventListener("click", () => onKey(ch));
      rowEl.appendChild(btn);
    }
    container.appendChild(rowEl);
  }
}

export function renderTiles(container, game, flashFixed) {
  container.innerHTML = "";
  if (!game.current) return;
  const { word, sick, typed } = game.current;
  [...word].forEach((ch, i) => {
    const tile = document.createElement("div");
    tile.className = "tile";
    const slot = sick.indexOf(i);
    if (slot >= 0) {
      if (typed[slot]) {
        tile.classList.add(flashFixed ? "fixed" : "typed");
        tile.textContent = typed[slot];
      } else {
        tile.classList.add("sick");
        tile.textContent = ch;
      }
    } else {
      tile.textContent = ch;
    }
    container.appendChild(tile);
  });
}

export function shakeTiles(container) {
  container.querySelectorAll(".tile.sick").forEach((tile) => {
    tile.classList.remove("shake");
    void tile.offsetWidth;
    tile.classList.add("shake");
  });
}

export function renderHud(els, game) {
  els.score.textContent = String(game.score);
  els.streak.textContent = game.streak >= 3 ? `🔥 ×${game.multiplier} (${game.streak})` : `×${game.multiplier} (${game.streak})`;
  els.time.textContent = String(game.timeLeft);
  els.time.classList.toggle("danger", game.timeLeft <= 10);
  els.saved.textContent = `${game.savedWords.length}/12`;
  if (els.progressBar) {
    const pct = Math.min(100, (game.savedWords.length / 12) * 100);
    els.progressBar.style.width = `${pct}%`;
    els.progressText.textContent = `${game.savedWords.length} / 12 saved`;
  }
}

export function renderFeedback(el, feedback) {
  el.className = "feedback";
  if (!feedback) { el.textContent = ""; return; }
  el.classList.add(feedback.kind);
  el.textContent = feedback.text;
}

export function renderHistory(el, words) {
  el.innerHTML = "";
  for (const word of words) {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = `✔ ${word}`;
    el.appendChild(chip);
  }
}

export function showScreen(screens, name) {
  for (const [key, el] of Object.entries(screens)) {
    el.classList.toggle("hidden", key !== name);
  }
}

export function renderEnd(els, game) {
  els.title.textContent = game.won ? "🎉 Patient saved!" : "💔 Flatline…";
  els.subtitle.textContent = game.won
    ? `You saved ${game.savedWords.length} words with ${game.timeLeft}s to spare. The clinic cheers!`
    : `Time ran out with ${game.savedWords.length} of 12 words saved. Scrub in and try again!`;
  els.score.textContent = String(game.score);
  els.saved.textContent = String(game.savedWords.length);
  els.streak.textContent = String(game.bestStreak);
  els.rank.textContent = game.rankTitle();
  els.words.innerHTML = "";
  for (const word of game.savedWords) {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = word;
    els.words.appendChild(chip);
  }
}
