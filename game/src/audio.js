// Tiny WebAudio bleeps: no sound files, everything is synthesized. The context is
// created lazily on the first user gesture, so the page never needs autoplay permission.
export function createAudio() {
  let ctx = null;
  function ensure() {
    if (ctx === null) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch {
        ctx = undefined;
      }
    }
    if (ctx && ctx.state === 'suspended') void ctx.resume();
    return ctx || null;
  }

  function tone(freq, start, dur, type = 'sine', gain = 0.12) {
    const ac = ensure();
    if (!ac) return;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, ac.currentTime + start);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + start + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(ac.currentTime + start);
    osc.stop(ac.currentTime + start + dur + 0.02);
  }

  return {
    unlock() { ensure(); },
    pick() { tone(660, 0, 0.07, 'triangle', 0.08); },
    bad() { tone(140, 0, 0.18, 'sawtooth', 0.1); tone(110, 0.05, 0.2, 'sawtooth', 0.08); },
    word() { tone(523, 0, 0.09, 'triangle', 0.12); tone(659, 0.08, 0.09, 'triangle', 0.12); tone(784, 0.16, 0.16, 'triangle', 0.12); },
    chain() { tone(784, 0, 0.09, 'triangle', 0.12); tone(988, 0.08, 0.09, 'triangle', 0.12); tone(1175, 0.16, 0.2, 'triangle', 0.12); },
    level() { tone(440, 0, 0.1, 'square', 0.07); tone(587, 0.1, 0.14, 'square', 0.07); },
    overflow() { tone(220, 0, 0.25, 'sawtooth', 0.12); tone(165, 0.15, 0.3, 'sawtooth', 0.1); },
    win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.12, 0.22, 'triangle', 0.12)); },
    lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.16, 0.24, 'triangle', 0.1)); },
  };
}
