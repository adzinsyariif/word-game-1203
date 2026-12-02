// Word Surgeon rules engine: patients, sick letters, scoring, streaks, timer.
// Pure state + transitions — the UI (ui.js) only renders what this produces.

import { COMMON_WORDS, WORD_SET, mutationsAt, swapScore } from "./words.js";

const COMMON_SET = new Set(COMMON_WORDS);

export const ROUND_SECONDS = 90;
export const WIN_TARGET = 12;
export const WRONG_PENALTY_SECONDS = 3;
export const HINT_COST_SECONDS = 5;

export function makeRng(seed) {
  let state = (seed >>> 0) || 1;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export class Game {
  constructor(seed = 1) {
    this.rng = makeRng(seed);
    this.reset();
  }

  reset() {
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.savedWords = [];
    this.timeLeft = ROUND_SECONDS;
    this.patientNo = 0;
    this.current = null; // { word, sick: [positions], typed: [] }
    this.over = false;
    this.won = false;
    this.lastFeedback = null; // { kind: 'good'|'bad'|'info', text }
  }

  get level() {
    return this.savedWords.length >= 8 ? 3 : this.savedWords.length >= 4 ? 2 : 1;
  }

  get multiplier() {
    return 1 + Math.floor(this.streak / 3);
  }

  /** Deal the next patient: a word plus sick positions that have at least one cure. */
  nextPatient() {
    this.patientNo += 1;
    const wantTwo = this.level >= 2 && this.rng() < 0.45;
    for (let tries = 0; tries < 400; tries += 1) {
      const word = COMMON_WORDS[Math.floor(this.rng() * COMMON_WORDS.length)];
      if (this.savedWords.includes(word)) continue;
      const positions = [];
      const first = Math.floor(this.rng() * word.length);
      positions.push(first);
      if (wantTwo) {
        let second = Math.floor(this.rng() * word.length);
        if (second === first) second = (second + 1) % word.length;
        positions.push(second);
        positions.sort((a, b) => a - b);
      }
      const cures = mutationsAt(word, positions)
        .sort((a, b) => Number(COMMON_SET.has(b)) - Number(COMMON_SET.has(a)));
      if (cures.length > 0) {
        this.current = { word, sick: positions, typed: [], cures };
        this.lastFeedback = null;
        return this.current;
      }
    }
    // Fallback that always has cures in the clinic list.
    this.current = { word: "CAT", sick: [1], typed: [], cures: mutationsAt("CAT", [1]) };
    return this.current;
  }

  /** The word as it would read with the letters typed so far applied to sick slots. */
  previewWord() {
    if (!this.current) return "";
    const letters = [...this.current.word];
    this.current.sick.forEach((pos, i) => {
      if (this.current.typed[i]) letters[pos] = this.current.typed[i];
    });
    return letters.join("");
  }

  /**
   * Type one letter into the next sick slot. Returns a feedback object.
   * When every sick slot is filled the swap is judged immediately.
   */
  typeLetter(letter) {
    if (this.over || !this.current) return null;
    const ch = String(letter).toUpperCase();
    if (!/^[A-Z]$/.test(ch)) return null;
    const slot = this.current.typed.length;
    if (slot >= this.current.sick.length) return null;
    const pos = this.current.sick[slot];
    if (ch === this.current.word[pos]) {
      this.lastFeedback = { kind: "info", text: `${ch} is already there — pick a different letter!` };
      return this.lastFeedback;
    }
    this.current.typed.push(ch);
    if (this.current.typed.length < this.current.sick.length) {
      this.lastFeedback = { kind: "info", text: `One more sick letter to fix…` };
      return this.lastFeedback;
    }
    const candidate = this.previewWord();
    if (WORD_SET.has(candidate)) {
      const base = swapScore(this.current.word, candidate, this.current.sick);
      const points = base * this.multiplier;
      this.score += points;
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      this.savedWords.push(candidate);
      this.lastFeedback = {
        kind: "good",
        text: `✔ ${this.current.word} → ${candidate}  +${points} pts${this.multiplier > 1 ? ` (×${this.multiplier} streak!)` : ""}`,
      };
      if (this.savedWords.length >= WIN_TARGET) {
        this.over = true;
        this.won = true;
      } else {
        const keep = this.lastFeedback;
        this.nextPatient();
        this.lastFeedback = keep;
      }
    } else {
      this.streak = 0;
      this.timeLeft = Math.max(0, this.timeLeft - WRONG_PENALTY_SECONDS);
      this.lastFeedback = {
        kind: "bad",
        text: `✘ ${candidate} is not in the clinic word list (−${WRONG_PENALTY_SECONDS}s). Try again!`,
      };
      this.current.typed = [];
      if (this.timeLeft <= 0) { this.over = true; this.won = false; }
    }
    return this.lastFeedback;
  }

  /** Reveal one correct letter for the first unfilled sick slot, at a time cost. */
  hint() {
    if (this.over || !this.current) return null;
    const slot = this.current.typed.length;
    if (slot >= this.current.sick.length) return null;
    const cure = this.current.cures[0];
    const pos = this.current.sick[slot];
    this.timeLeft = Math.max(0, this.timeLeft - HINT_COST_SECONDS);
    this.lastFeedback = { kind: "info", text: `💡 Hint: slot ${slot + 1} could be “${cure[pos]}” (e.g. ${cure}) −${HINT_COST_SECONDS}s` };
    if (this.timeLeft <= 0) { this.over = true; this.won = false; }
    return cure[pos];
  }

  /** Advance the clock by one second. */
  tick() {
    if (this.over) return;
    this.timeLeft -= 1;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.over = true;
      this.won = this.savedWords.length >= WIN_TARGET;
    }
  }

  rankTitle() {
    if (this.won && this.score >= 900) return "Chief Surgeon";
    if (this.won) return "Surgeon";
    if (this.savedWords.length >= 8) return "Resident";
    if (this.savedWords.length >= 4) return "Nurse";
    return "Intern";
  }
}
