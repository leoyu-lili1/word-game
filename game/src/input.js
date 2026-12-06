// Keyboard and pointer input. One-shot presses (start, cast, pause, undo) are queued as
// bit flags and taken once by the loop, so a press between two frames is never lost and
// never counted twice. Letter keys and clicks are queued as pick/type actions instead.
export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_CAST = 4;
export const ACTION_UNDO = 8;

const CONFIRM = new Set(['Space']);
// Enter both confirms on the title / end screens and casts a word while playing;
// main.js decides by screen, so one key does the obvious thing everywhere.
const PAUSE = new Set(['KeyP', 'Escape']);

export function createInput(canvas) {
  let actions = 0;
  const queue = []; // {pick:{x,y}} | {type:'a'} — in the order they happened

  function logicalPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 1280,
      y: ((event.clientY - rect.top) / rect.height) * 720,
    };
  }

  window.addEventListener('keydown', (event) => {
    if (CONFIRM.has(event.code)) {
      if (!event.repeat) actions |= ACTION_CONFIRM;
      event.preventDefault();
    } else if (PAUSE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_PAUSE;
      event.preventDefault();
    } else if (event.code === 'Backspace') {
      if (!event.repeat) actions |= ACTION_UNDO;
      event.preventDefault();
    } else if (event.code === 'Enter') {
      if (!event.repeat) actions |= ACTION_CONFIRM | ACTION_CAST;
      event.preventDefault();
    } else if (/^Key[A-Z]$/.test(event.code)) {
      if (!event.repeat) queue.push({ type: event.code.slice(3).toLowerCase() });
      event.preventDefault();
    }
  });
  window.addEventListener('blur', () => {
    actions = 0;
    queue.length = 0;
  });
  canvas.addEventListener('pointerdown', (event) => {
    const p = logicalPoint(event);
    queue.push({ pick: p });
  });

  return {
    /** The one-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** The queued pick/type actions since the last call, in order. */
    takeQueue() {
      return queue.splice(0, queue.length);
    },
  };
}
