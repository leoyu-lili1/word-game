// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules
// forward from a fresh world for a fixed number of steps, steered by a simple autopilot
// (find the longest word on the board, spell it, repeat), so the frame is what a real
// game looks like and the same seed always gives the same frame.
import { STEP } from './config.js';
import { findWordOnBoard } from './world.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN } from './render.js';

const START_SECONDS = 5;
const PLAY_SECONDS = 26;
const END_LIMIT_SECONDS = 420;

/** Spell one found word: pick its tiles in order, then cast. */
function castFound(world, found) {
  for (const id of found.tileIds) {
    const tile = world.state.tiles.find((t) => t.id === id);
    if (tile) world.selectTile(tile);
  }
  world.castWord();
}

function autopilotStep(world) {
  const found = findWordOnBoard(world.state.tiles);
  if (found) castFound(world, found);
}

/**
 * Set `world` to the named scene (start, play or end; any other name is start) and return
 * the screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  world.reset();
  if (name !== 'play' && name !== 'end') {
    for (let index = 0; index < START_SECONDS / STEP; index += 1) world.step(STEP, null);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'play') {
    const steps = PLAY_SECONDS / STEP;
    for (let index = 0; index < steps; index += 1) {
      world.step(STEP, null);
      if (index % 36 === 0) autopilotStep(world);
      if (world.state.won || world.state.over) break;
    }
    const over = world.state.over;
    return { screen: over ? SCREEN_OVER : SCREEN_PLAY, best: world.state.score };
  }
  // end: play well until the game is won (or lost), so the frame shows a real ending.
  for (let index = 0; index < END_LIMIT_SECONDS / STEP; index += 1) {
    world.step(STEP, null);
    if (index % 12 === 0) autopilotStep(world);
    if (world.state.won || world.state.over) break;
  }
  if (world.state.won) return { screen: SCREEN_WIN, best: world.state.score };
  return { screen: SCREEN_OVER, best: world.state.score };
}
