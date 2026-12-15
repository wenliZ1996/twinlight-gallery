// Tiny WebAudio chimes, synthesised on the spot: no sound files,
// no network, and silence until the player's first interaction.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const start = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(0, start);
  amp.gain.linearRampToValueAtTime(gain, start + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

export function isMuted() {
  return muted;
}

export function toggleMuted() {
  muted = !muted;
  return muted;
}

export function soundFound(streak) {
  const base = 660 + Math.min(streak, 8) * 55;
  tone(base, 0, 0.28, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.34, 'sine', 0.14);
}

export function soundWrong() {
  tone(196, 0, 0.22, 'triangle', 0.16);
  tone(147, 0.09, 0.3, 'triangle', 0.14);
}

export function soundHint() {
  tone(880, 0, 0.2, 'sine', 0.1);
  tone(1174, 0.1, 0.26, 'sine', 0.1);
}

export function soundBlink() {
  tone(523, 0, 0.12, 'square', 0.05);
  tone(784, 0.12, 0.12, 'square', 0.05);
  tone(523, 0.24, 0.12, 'square', 0.05);
}

export function soundWin() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42, 'sine', 0.16));
}

export function soundLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.4, 'triangle', 0.15));
}

export function soundTick() {
  tone(1046, 0, 0.07, 'sine', 0.06);
}
