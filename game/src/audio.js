// BUG REPORT — sound: three synthesized blips, no audio files.
// The context is created lazily on the first click so browsers stay happy.

let ctx = null;

/** Create (or resume) the shared AudioContext after a user gesture. */
export function ensureAudio() {
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
  } catch {
    ctx = null;
  }
}

function blip(freq, durMs, type, gainValue) {
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(gainValue, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durMs / 1000);
  } catch {
    // Silence is better than a crash: the game plays fine without sound.
  }
}

/** A soft click for hotspot presses. */
export function playClick() {
  blip(660, 70, 'sine', 0.08);
}

/** A two-note pickup chime for story beats. */
export function playChime() {
  blip(523, 110, 'triangle', 0.1);
  setTimeout(() => blip(784, 160, 'triangle', 0.1), 110);
}

/** A low happy arpeggio for the win. */
export function playWin() {
  [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => blip(f, 180, 'triangle', 0.1), i * 120));
}
