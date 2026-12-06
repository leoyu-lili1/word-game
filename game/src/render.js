// Drawing only: paints the world on a canvas. The playfield is a fixed 1280x720 logical
// area; the renderer scales it to the window, so the game looks the same at any size.
import { COLS, COL_WIDTH, COL_X0, FIELD, LIVES, PALETTE, TARGET_SCORE, TILE, FONT } from './config.js';

export const SCREEN_TITLE = 0;
export const SCREEN_PLAY = 1;
export const SCREEN_PAUSED = 2;
export const SCREEN_OVER = 3;
export const SCREEN_WIN = 4;

const W = FIELD.width;
const H = FIELD.height;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, s, x, y, size, color, align = 'left', weight = 700) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}

function hearts(ctx, x, y, lives) {
  for (let i = 0; i < LIVES; i += 1) {
    ctx.font = '26px ' + FONT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = i < lives ? '#ff5d73' : '#3a4266';
    ctx.fillText('♥', x + i * 32, y);
  }
}

function drawHeader(ctx, state) {
  ctx.fillStyle = PALETTE.header;
  ctx.fillRect(0, 0, W, FIELD.headerH);
  ctx.fillStyle = PALETTE.panelEdge;
  ctx.fillRect(0, FIELD.headerH - 2, W, 2);
  text(ctx, 'WORD AVALANCHE', 24, 24, 26, PALETTE.text);
  text(ctx, 'spell words · stop the pile', 24, 48, 13, PALETTE.muted, 'left', 500);

  // Score and target with a progress bar.
  const pct = Math.min(1, state.score / TARGET_SCORE);
  text(ctx, `SCORE  ${state.score}`, 470, 26, 24, PALETTE.text);
  text(ctx, `target ${TARGET_SCORE}`, 470, 48, 12, PALETTE.muted, 'left', 500);
  ctx.fillStyle = '#10142a';
  rr(ctx, 640, 18, 220, 14, 7);
  ctx.fill();
  ctx.fillStyle = PALETTE.good;
  if (pct > 0) { rr(ctx, 640, 18, Math.max(14, 220 * pct), 14, 7); ctx.fill(); }
  ctx.fillStyle = '#10142a';
  rr(ctx, 640, 40, 220, 10, 5);
  ctx.fill();
  ctx.fillStyle = PALETTE.combo;
  const comboPct = Math.min(1, state.chain / 8);
  if (comboPct > 0) { rr(ctx, 640, 40, Math.max(10, 220 * comboPct), 10, 5); ctx.fill(); }
  text(ctx, state.chain > 1 ? `COMBO ×${state.chain}` : 'combo', 872, 45, 12, state.chain > 1 ? PALETTE.combo : PALETTE.muted, 'left', 600);

  text(ctx, `LEVEL ${state.level}`, 1000, 26, 20, PALETTE.accent);
  hearts(ctx, 1120, 26, state.lives);
  text(ctx, 'lives', 1120, 50, 11, PALETTE.muted, 'center', 500);
}

function drawField(ctx, state, now) {
  // Column guides and floor.
  for (let c = 0; c < COLS; c += 1) {
    const x = COL_X0 + c * COL_WIDTH;
    ctx.fillStyle = c % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(255,255,255,0.012)';
    ctx.fillRect(x, FIELD.headerH, COL_WIDTH, FIELD.floorY - FIELD.headerH);
  }
  // Floor.
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(0, FIELD.floorY, W, H - FIELD.floorY - 52);
  ctx.fillStyle = PALETTE.panelEdge;
  ctx.fillRect(0, FIELD.floorY, W, 3);
}

/** The danger line, drawn over the tiles so it is never hidden behind them. */
function drawDangerLine(ctx, now) {
  const pulse = 0.55 + 0.35 * Math.sin(now / 280);
  ctx.strokeStyle = `rgba(229,83,75,${pulse.toFixed(2)})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([14, 10]);
  ctx.beginPath();
  ctx.moveTo(24, FIELD.dangerY);
  ctx.lineTo(W - 24, FIELD.dangerY);
  ctx.stroke();
  ctx.setLineDash([]);
  text(ctx, '⚠  DANGER LINE — a pile crossing it costs a life', 24, FIELD.dangerY - 14, 14, PALETTE.danger, 'left', 600);
}

function drawTiles(ctx, state) {
  const order = new Map(state.selection.map((id, i) => [id, i + 1]));
  for (const t of state.tiles) {
    const lift = t.selected ? -8 : 0;
    const x = t.x;
    const y = t.y + lift;
    // Shadow.
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    rr(ctx, x + 3, y + 5, TILE, TILE, 14);
    ctx.fill();
    // Face.
    if (t.gold) {
      const g = ctx.createLinearGradient(x, y, x, y + TILE);
      g.addColorStop(0, '#ffe27a');
      g.addColorStop(1, '#d9a521');
      ctx.fillStyle = g;
    } else if (t.wild) {
      const g = ctx.createLinearGradient(x, y, x, y + TILE);
      g.addColorStop(0, '#c9a6ff');
      g.addColorStop(1, '#7c4dff');
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = PALETTE.tile;
    }
    rr(ctx, x, y, TILE, TILE, 14);
    ctx.fill();
    ctx.lineWidth = t.selected ? 4 : 2;
    ctx.strokeStyle = t.selected ? PALETTE.tileSel : PALETTE.tileEdge;
    ctx.stroke();
    // Letter.
    const letter = t.wild ? '★' : t.letter;
    text(ctx, letter, x + TILE / 2, y + TILE / 2 + 1, 40, t.gold || t.wild ? '#231a05' : PALETTE.text, 'center', 800);
    if (t.gold) text(ctx, '×1.5', x + TILE / 2, y + TILE - 12, 11, '#5c4303', 'center', 700);
    if (t.wild) text(ctx, 'any letter', x + TILE / 2, y + TILE - 12, 10, '#2d1b69', 'center', 700);
    // Selection order badge.
    const n = order.get(t.id);
    if (n !== undefined) {
      ctx.fillStyle = PALETTE.tileSel;
      ctx.beginPath();
      ctx.arc(x + TILE - 12, y + 12, 13, 0, Math.PI * 2);
      ctx.fill();
      text(ctx, String(n), x + TILE - 12, y + 13, 14, '#062b16', 'center', 800);
    }
  }
}

function drawPopups(ctx, state) {
  for (const p of state.popups) {
    const alpha = Math.min(1, p.timer / 0.7);
    ctx.globalAlpha = alpha;
    text(ctx, p.text, p.x, p.y - (1.4 - p.timer) * 46, 30, p.kind === 'good' ? PALETTE.good : PALETTE.bad, 'center', 800);
    ctx.globalAlpha = 1;
  }
}

function drawSpellBar(ctx, state) {
  const y0 = FIELD.floorY + 8;
  ctx.fillStyle = '#10142a';
  ctx.fillRect(0, y0, W, H - y0);
  const spell = state.spell.replace(/\*/g, '★');
  const label = spell.length > 0 ? spell : '— pick letters —';
  text(ctx, 'SPELL:', 24, y0 + 22, 15, PALETTE.muted, 'left', 600);
  text(ctx, label, 96, y0 + 22, 30, spell.length > 0 ? PALETTE.text : PALETTE.muted, 'left', 800);
  if (state.lastWord) {
    text(ctx, `last word: ${state.lastWord.toUpperCase()}  →  next word starting with “${state.lastWord[state.lastWord.length - 1].toUpperCase()}” scores ×2`, W - 24, y0 + 22, 14, PALETTE.accent, 'right', 600);
  }
  if (state.feedbackTimer > 0 && state.feedback) {
    const color = state.feedbackKind === 'good' ? PALETTE.good : state.feedbackKind === 'bad' ? PALETTE.bad : PALETTE.accent;
    text(ctx, state.feedback, W / 2, y0 + 44, 15, color, 'center', 600);
  } else {
    text(ctx, 'Click tiles or type letters · BACKSPACE undoes · ENTER casts the word · P pauses', W / 2, y0 + 44, 13, PALETTE.muted, 'center', 500);
  }
}

function panel(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(10,13,28,0.82)';
  rr(ctx, x, y, w, h, 18);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.stroke();
}

function drawTitle(ctx, state, best) {
  panel(ctx, 190, 96, 900, 528);
  text(ctx, 'WORD AVALANCHE', 640, 152, 56, PALETTE.text, 'center', 800);
  text(ctx, 'Letters rain down. Spell words — or get buried.', 640, 196, 20, PALETTE.accent, 'center', 600);
  // How to play.
  const lines = [
    ['HOW TO PLAY', PALETTE.gold, 17],
    ['Click tiles (or type letters) to spell a real word, then press ENTER.', PALETTE.text, 17],
    ['The word vanishes and scores. Longer words score much more.', PALETTE.muted, 15],
    ['CHAIN: start your word with the last letter of the last word → ×2 points.', PALETTE.text, 17],
    ['GOLD tiles multiply a word ×1.5.  ★ STAR tiles stand for any letter.', PALETTE.text, 17],
    ['If any pile crosses the red DANGER LINE you lose a life. 3 lives.', PALETTE.text, 17],
    [`Reach ${TARGET_SCORE} points to win. Every 4 words the rain falls faster.`, PALETTE.text, 17],
    ['Controls: mouse / type letters · BACKSPACE undo · ENTER cast · P pause', PALETTE.muted, 15],
  ];
  let y = 236;
  for (const [s, color, size] of lines) {
    text(ctx, s, 640, y, size, color, 'center', s === lines[0][0] ? 800 : 600);
    y += s === lines[0][0] ? 34 : 30;
  }
  if (best > 0) text(ctx, `Best score: ${best}`, 640, 512, 18, PALETTE.gold, 'center', 700);
  const blink = Math.sin(performance.now() / 300) > -0.2;
  if (blink) text(ctx, '▶  PRESS SPACE OR CLICK TO PLAY', 640, 566, 24, PALETTE.good, 'center', 800);
}

function drawStats(ctx, state, title, titleColor, sub) {
  panel(ctx, 340, 150, 600, 420);
  text(ctx, title, 640, 210, 44, titleColor, 'center', 800);
  text(ctx, sub, 640, 256, 18, PALETTE.muted, 'center', 600);
  const rows = [
    ['Score', String(state.score)],
    ['Words spelled', String(state.wordsFound)],
    ['Best combo', state.bestChain > 1 ? `${state.bestChain} in a row` : '—'],
    ['Level reached', String(state.level)],
    ['Time played', `${Math.floor(state.elapsed / 60)}:${String(Math.floor(state.elapsed % 60)).padStart(2, '0')}`],
  ];
  let y = 306;
  for (const [k, v] of rows) {
    text(ctx, k, 440, y, 18, PALETTE.muted, 'left', 600);
    text(ctx, v, 840, y, 18, PALETTE.text, 'right', 700);
    y += 38;
  }
  const blink = Math.sin(performance.now() / 300) > -0.2;
  if (blink) text(ctx, 'PRESS SPACE TO PLAY AGAIN', 640, 516, 20, PALETTE.good, 'center', 800);
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');

  function fit() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
    canvas.width = Math.round(W * scale * dpr);
    canvas.height = Math.round(H * scale * dpr);
    canvas.style.width = `${Math.round(W * scale)}px`;
    canvas.style.height = `${Math.round(H * scale)}px`;
    return { scale: scale * dpr, dpr };
  }

  function draw(state, screen, best) {
    const { scale } = fit();
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    // Sky.
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, PALETTE.skyTop);
    g.addColorStop(1, PALETTE.skyBottom);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    const now = performance.now();
    // Draw order: field, tiles, danger line, popups, spell bar, then the header
    // on top (falling tiles slide under it instead of over the score), then the
    // screen's own panel. Popups only while playing, so they never ghost through
    // the victory / game-over panel.
    drawField(ctx, state, now);
    drawTiles(ctx, state);
    drawDangerLine(ctx, now);
    if (screen === SCREEN_PLAY) drawPopups(ctx, state);
    drawSpellBar(ctx, state);
    drawHeader(ctx, state);
    if (screen === SCREEN_TITLE) {
      drawTitle(ctx, state, best);
      return;
    }
    if (screen === SCREEN_PAUSED) {
      ctx.fillStyle = 'rgba(8,10,22,0.72)';
      ctx.fillRect(0, 0, W, H);
      text(ctx, 'PAUSED', 640, 330, 52, PALETTE.text, 'center', 800);
      text(ctx, 'Press P or SPACE to keep playing', 640, 384, 18, PALETTE.muted, 'center', 600);
    } else if (screen === SCREEN_OVER) {
      ctx.fillStyle = 'rgba(8,10,22,0.66)';
      ctx.fillRect(0, 0, W, H);
      drawStats(ctx, state, 'BURIED!', PALETTE.bad, 'The avalanche won this time.');
    } else if (screen === SCREEN_WIN) {
      ctx.fillStyle = 'rgba(8,10,22,0.55)';
      ctx.fillRect(0, 0, W, H);
      drawStats(ctx, state, 'YOU WIN!', PALETTE.gold, `You beat the avalanche with ${state.score} points.`);
    }
  }

  return { draw };
}
