// Deterministic screenshot scenes behind ?shot=start|play|end&seed=N.
// Each scene drives the real Game rules (no fake state): start shows the how-to-play
// screen, play auto-solves several patients then leaves one mid-surgery with the last
// feedback on screen, end plays until the win screen. Same seed → same frame.

import { Game } from "./game.js";

/** Solve the current patient by typing the letters of its first known cure. */
function solveCurrent(game) {
  const cure = game.current.cures[0];
  for (const pos of game.current.sick) {
    game.typeLetter(cure[pos]);
  }
}

export function stageShot(name, seed) {
  const game = new Game(seed);
  if (name === "play") {
    game.nextPatient();
    // Save four patients so the history chips, streak and score are visibly alive,
    // then burn a few seconds so the clock reads mid-round.
    for (let i = 0; i < 4 && !game.over; i += 1) solveCurrent(game);
    for (let i = 0; i < 17; i += 1) game.tick();
    // Leave a wrong guess in the feedback line so the screenshot shows readable
    // feedback, not just success: type a letter that cannot cure, if one exists.
    const sickPos = game.current.sick[0];
    const bad = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").find(
      (ch) => ch !== game.current.word[sickPos]
        && !game.current.cures.some((cure) => cure[sickPos] === ch),
    );
    if (bad && game.current.sick.length === 1) game.typeLetter(bad);
    return { game, screen: "play" };
  }
  if (name === "end") {
    game.nextPatient();
    for (let i = 0; i < 40 && !game.over; i += 1) {
      solveCurrent(game);
      game.tick();
      game.tick();
    }
    return { game, screen: "end" };
  }
  return { game, screen: "start" };
}
