// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720, headerH: 64, floorY: 660, dangerY: 132 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const COLS = 7;
export const TILE = 76;
export const COL_WIDTH = 168;
export const COL_X0 = 52;

export const LIVES = 3;
export const TARGET_SCORE = 400;
export const MIN_WORD = 3;
export const MAX_WORD = 8;

/** Spawn timing: a new tile drops every interval seconds; each level it gets faster. */
export const SPAWN = { firstInterval: 1.15, minInterval: 0.5, perLevel: 0.09 };
/** Falling speed in px/s, growing with the level. */
export const FALL = { base: 95, perLevel: 16, max: 260 };
/** Every N accepted words the level rises (falling and spawning speed up). */
export const WORDS_PER_LEVEL = 4;
export const MAX_LEVEL = 8;

/** Seconds with no spawns after a column overflows (breathing room). */
export const OVERFLOW_GRACE = 2.0;
/** A column is dangerous when a settled tile's top crosses the danger line. */
export const DANGER_LINE = FIELD.dangerY;

/** Letter values (Scrabble-like) used to score a word. */
export const LETTER_VALUE = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

/** Weighted letter bag for spawning (English frequency, roughly). */
export const LETTER_BAG =
  'EEEEEEEEEEEE' + 'AAAAAAAAA' + 'IIIIIIIII' + 'OOOOOOOO' + 'NNNNNN' + 'RRRRRR' + 'TTTTTT' +
  'LLLL' + 'SSSS' + 'UUUU' + 'DDDD' + 'GGG' + 'BB' + 'CC' + 'MM' + 'PP' + 'FF' + 'HH' +
  'VV' + 'WW' + 'YY' + 'K' + 'J' + 'X' + 'Q' + 'Z';

/** Chance a spawned tile is golden (worth x1.5 in a word) or a wild star (any letter). */
export const GOLD_CHANCE = 0.05;
export const WILD_CHANCE = 0.02;

export const PALETTE = {
  backdrop: '#141a2e',
  skyTop: '#1b2340',
  skyBottom: '#141a2e',
  header: '#1e2745',
  panel: '#232c4d',
  panelEdge: '#39457a',
  text: '#f2f4fa',
  muted: '#9aa5c7',
  gold: '#f2c94c',
  goldDark: '#b8860b',
  wild: '#b388ff',
  tile: '#2e3a66',
  tileEdge: '#4a5a94',
  tileSel: '#37c978',
  tileSelEdge: '#7dedb0',
  danger: '#e5534b',
  dangerSoft: '#7a2e2a',
  accent: '#4fc3f7',
  good: '#37c978',
  bad: '#e5534b',
  combo: '#ff9f43',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'word-avalanche.best';
