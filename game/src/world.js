// Word Avalanche: the game's rules and state, with no drawing and no browser in it.
// Letters rain into seven columns and stack up. The player picks tiles in order to spell
// a real word and casts it: the tiles vanish, points land, and the pile shrinks. A word that
// starts with the last letter of the previous word is a CHAIN and scores double; a golden
// tile in the word multiplies it by 1.5; a star tile stands for any letter. If a column's
// pile crosses the danger line, a life is lost and that column is cleared. Reach the target
// score to win; lose all three lives and the avalanche wins.
import {
  COLS, TILE, COL_X0, COL_WIDTH, FALL, FIELD, GOLD_CHANCE, LIVES, LETTER_BAG,
  LETTER_VALUE, MAX_WORD, MIN_WORD, OVERFLOW_GRACE, SPAWN, TARGET_SCORE,
  WILD_CHANCE, WORDS_PER_LEVEL, MAX_LEVEL,
} from './config.js';
import { isWord, resolveWord, WORDS_LONGEST } from './words.js';

export const EVENT_NONE = 0;
export const EVENT_WORD = 1;    // a word was cast
export const EVENT_BAD = 2;      // a non-word was cast
export const EVENT_OVERFLOW = 4; // a column crossed the danger line
export const EVENT_WIN = 8;
export const EVENT_LOSE = 16;

let nextTileId = 1;

function tileX(col) {
  return COL_X0 + col * COL_WIDTH + (COL_WIDTH - TILE) / 2;
}

/** The y a tile settles at when it is the `index`-th settled tile of its column (0 = bottom). */
function settledY(index) {
  return FIELD.floorY - TILE - index * TILE;
}

export function createWorld(random) {
  const tiles = [];
  const state = {
    tiles,
    score: 0,
    best: 0,
    lives: LIVES,
    level: 1,
    wordsCast: 0,
    wordsFound: 0,
    bestChain: 0,
    chain: 0,          // consecutive valid words without a miss
    lastWord: '',      // last accepted word, for the chain-link twist
    elapsed: 0,
    spawnTimer: 1.2,
    graceTimer: 0,
    selection: [],     // tile ids, in the order picked
    spell: '',         // letters of the selection (wild = '*')
    feedback: '',      // one-line message shown under the spell bar
    feedbackKind: '',  // 'good' | 'bad' | 'info'
    feedbackTimer: 0,
    popups: [],        // floating "+48" score notes {x, y, text, timer, kind}
    over: false,
    won: false,
    overflowCol: -1,
  };

  function columnStack(col) {
    let count = 0;
    for (const t of tiles) if (t.col === col && t.settled) count += 1;
    return count;
  }

  function spawnTile() {
    // Favour emptier columns so the pile stays playable.
    let col = (random() * COLS) | 0;
    let tries = 0;
    while (tries < 3) {
      const other = (random() * COLS) | 0;
      if (columnStack(other) < columnStack(col)) col = other;
      tries += 1;
    }
    const roll = random();
    const gold = roll < GOLD_CHANCE;
    const wild = !gold && roll < GOLD_CHANCE + WILD_CHANCE;
    const letter = wild ? '*' : LETTER_BAG[(random() * LETTER_BAG.length) | 0];
    tiles.push({
      id: nextTileId,
      col,
      x: tileX(col),
      y: FIELD.headerH - TILE,
      letter,
      gold,
      wild,
      settled: false,
      selected: false,
      flash: 0,
    });
    nextTileId += 1;
  }

  function restackColumn(col) {
    const settled = tiles
      .filter((t) => t.col === col && t.settled)
      .sort((a, b) => b.y - a.y);
    settled.forEach((t, i) => { t.y = settledY(i); });
  }

  function addPopup(x, y, text, kind) {
    state.popups.push({ x, y, text, kind, timer: 1.4 });
    if (state.popups.length > 8) state.popups.shift();
  }

  function say(text, kind) {
    state.feedback = text;
    state.feedbackKind = kind;
    state.feedbackTimer = 2.2;
  }

  function clearSelection() {
    for (const t of tiles) t.selected = false;
    state.selection = [];
    state.spell = '';
  }

  function deselectTile(tile) {
    tile.selected = false;
    state.selection = state.selection.filter((id) => id !== tile.id);
    state.spell = state.selection.map((id) => tiles.find((t) => t.id === id).letter).join('');
  }

  /** Pick a tile into the spell, in click order. Returns false when the spell is full. */
  function selectTile(tile) {
    if (tile.selected) { deselectTile(tile); return true; }
    if (state.selection.length >= MAX_WORD) return false;
    tile.selected = true;
    state.selection.push(tile.id);
    state.spell += tile.letter;
    return true;
  }

  /** Type a letter: take the lowest unselected tile carrying it (a star counts for any letter). */
  function typeLetter(letter) {
    const up = letter.toUpperCase();
    let best = null;
    for (const t of tiles) {
      if (t.selected) continue;
      if (t.letter === up || (t.wild && letter !== '*')) {
        if (best === null || t.y > best.y) best = t;
      }
    }
    if (best === null) return false;
    return selectTile(best);
  }

  /** Score a word: letter values x length, x1.5 per gold tile, x2 on a chain link, combo bonus. */
  function scoreWord(word, picked, chained) {
    let base = 0;
    let golds = 0;
    for (const t of picked) {
      base += t.wild ? 0 : (LETTER_VALUE[t.letter] ?? 1);
      if (t.gold) golds += 1;
    }
    let points = base * word.length;
    for (let i = 0; i < golds; i += 1) points = Math.round(points * 1.5);
    if (chained) points *= 2;
    const comboBonus = 1 + Math.min(state.chain, 8) * 0.1;
    points = Math.round(points * comboBonus);
    return { points, golds, comboBonus };
  }

  function castWord() {
    const spell = state.spell;
    if (spell.length < MIN_WORD) {
      say(spell.length === 0 ? 'Pick letters to spell a word!' : 'Too short — words need 3 letters.', 'bad');
      return EVENT_BAD;
    }
    const word = resolveWord(spell);
    if (word === null) {
      state.chain = 0;
      say(`"${spell.replace(/\*/g, '★')}" is not a word — combo lost!`, 'bad');
      clearSelection();
      return EVENT_BAD;
    }
    const picked = state.selection.map((id) => tiles.find((t) => t.id === id));
    const chained = state.lastWord !== '' && word[0] === state.lastWord[state.lastWord.length - 1];
    const { points, golds } = scoreWord(word, picked, chained);
    const cx = picked.reduce((s, t) => s + t.x + TILE / 2, 0) / picked.length;
    const cy = picked.reduce((s, t) => s + t.y + TILE / 2, 0) / picked.length;
    state.score += points;
    state.wordsFound += 1;
    state.wordsCast += 1;
    state.chain += 1;
    state.bestChain = Math.max(state.bestChain, state.chain);
    state.lastWord = word;
    const bits = [];
    if (chained) bits.push('CHAIN ×2');
    if (golds > 0) bits.push(golds > 1 ? `GOLD ×${golds}` : 'GOLD!');
    if (state.chain >= 3) bits.push(`${state.chain} in a row!`);
    addPopup(cx, cy, `+${points}`, 'good');
    say(`"${word.toUpperCase()}"  +${points}${bits.length ? '  ·  ' + bits.join('  ·  ') : ''}`, 'good');
    const cols = new Set(picked.map((t) => t.col));
    for (const t of picked) {
      const i = tiles.indexOf(t);
      if (i >= 0) tiles.splice(i, 1);
    }
    for (const col of cols) restackColumn(col);
    clearSelection();
    if (state.wordsCast % WORDS_PER_LEVEL === 0 && state.level < MAX_LEVEL) {
      state.level += 1;
      say(`Level ${state.level} — the letters fall faster!`, 'info');
    }
    if (state.score >= TARGET_SCORE) {
      state.won = true;
      return EVENT_WORD | EVENT_WIN;
    }
    return EVENT_WORD;
  }

  function overflow(col) {
    state.lives -= 1;
    state.overflowCol = col;
    state.graceTimer = OVERFLOW_GRACE;
    for (let i = tiles.length - 1; i >= 0; i -= 1) {
      if (tiles[i].col === col) tiles.splice(i, 1);
    }
    clearSelection();
    state.chain = 0;
    if (state.lives <= 0) {
      state.over = true;
      say('The avalanche buried you!', 'bad');
      return EVENT_OVERFLOW | EVENT_LOSE;
    }
    say(`Column ${col + 1} overflowed! A life is lost — that column cleared.`, 'bad');
    return EVENT_OVERFLOW;
  }

  function reset() {
    tiles.length = 0;
    state.score = 0;
    state.lives = LIVES;
    state.level = 1;
    state.wordsCast = 0;
    state.wordsFound = 0;
    state.bestChain = 0;
    state.chain = 0;
    state.lastWord = '';
    state.elapsed = 0;
    state.spawnTimer = 1.0;
    state.graceTimer = 0;
    state.selection = [];
    state.spell = '';
    state.feedback = '';
    state.feedbackKind = '';
    state.feedbackTimer = 0;
    state.popups = [];
    state.over = false;
    state.won = false;
    state.overflowCol = -1;
  }

  /**
   * Advance one fixed step. `action` is { pick: tile|null, type: letter|'',
   * backspace: bool, cast: bool } — at most one of them set per step.
   * Returns event flags (EVENT_WORD, EVENT_BAD, EVENT_OVERFLOW, EVENT_WIN, EVENT_LOSE).
   */
  function step(dt, action) {
    if (state.over || state.won) return EVENT_NONE;
    state.elapsed += dt;
    let events = EVENT_NONE;

    if (action) {
      if (action.pick) selectTile(action.pick);
      else if (action.type) typeLetter(action.type);
      else if (action.backspace) {
        const last = state.selection[state.selection.length - 1];
        if (last !== undefined) deselectTile(tiles.find((t) => t.id === last));
      } else if (action.cast) events |= castWord();
    }
    if (state.won) return events | EVENT_WIN;

    // Spawn.
    state.spawnTimer -= dt;
    if (state.graceTimer > 0) state.graceTimer -= dt;
    else if (state.spawnTimer <= 0) {
      const interval = Math.max(SPAWN.minInterval, SPAWN.firstInterval - (state.level - 1) * SPAWN.perLevel);
      state.spawnTimer = interval * (0.85 + random() * 0.3);
      spawnTile();
    }

    // Fall.
    const speed = Math.min(FALL.max, FALL.base + (state.level - 1) * FALL.perLevel);
    for (const t of tiles) {
      if (t.settled) continue;
      const landY = settledY(columnStack(t.col));
      t.y += speed * dt;
      if (t.y >= landY) {
        t.y = landY;
        t.settled = true;
      }
    }

    // Overflow: any settled tile above the danger line.
    for (const t of tiles) {
      if (t.settled && t.y < FIELD.dangerY) {
        events |= overflow(t.col);
        break;
      }
    }

    if (state.feedbackTimer > 0) state.feedbackTimer -= dt;
    for (const p of state.popups) p.timer -= dt;
    state.popups = state.popups.filter((p) => p.timer > 0);
    return events;
  }

  return {
    state,
    reset,
    step,
    selectTile,
    typeLetter,
    castWord,
    clearSelection,
    tileAt(x, y) {
      let best = null;
      for (const t of tiles) {
        if (x >= t.x && x < t.x + TILE && y >= t.y && y < t.y + TILE) {
          if (best === null || t.y > best.y) best = t;
        }
      }
      return best;
    },
  };
}

/**
 * Find a word the current tiles can spell: try the dictionary longest-first against the
 * letters on the board (stars count as any letter). Returns { word, tileIds } using the
 * lowest tiles first, or null when no word is on the board.
 * Used by the screenshot autopilot — and it is also the shape of a good human move.
 */
export function findWordOnBoard(tiles) {
  // Lowest tiles first: clearing low tiles keeps the pile short.
  const pool = [...tiles].sort((a, b) => b.y - a.y);
  for (const word of WORDS_LONGEST) {
    const used = new Set();
    const tileIds = [];
    let ok = true;
    for (const ch of word) {
      const up = ch.toUpperCase();
      let pick = pool.find((t) => !used.has(t.id) && t.letter === up);
      if (!pick) pick = pool.find((t) => !used.has(t.id) && t.wild);
      if (!pick) { ok = false; break; }
      used.add(pick.id);
      tileIds.push(pick.id);
    }
    if (ok) return { word, tileIds };
  }
  return null;
}
