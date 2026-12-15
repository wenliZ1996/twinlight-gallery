// Twinlight Gallery: spot every touch of the forger's brush.
// Click either painting, or drive the brass reticle with the keyboard.

import { LEVELS } from './scenes.js';
import {
  isMuted, toggleMuted, soundFound, soundWrong, soundHint,
  soundBlink, soundWin, soundLose, soundTick,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const canvases = [$('canvas-left'), $('canvas-right')];
const contexts = canvases.map((c) => c.getContext('2d'));
const frames = [$('frame-left'), $('frame-right')];

const state = {
  level: 0,
  found: new Set(),
  score: 0,
  scoreAtStart: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsLeft: 3,
  blinksLeft: 3,
  timeLeft: LEVELS[0].seconds,
  running: true,
  paused: false,
  finished: false,
  done: new Set(),
  hint: null,          // { index, until }
  blinkUntil: 0,
  wrongMarks: [],      // { x, y, side, until }
  particles: [],       // { x, y, side, vx, vy, born, color }
  reticle: { x: 280, y: 210, side: 0, visible: false },
  lastTickSecond: -1,
  shotMode: false,
};

const level = () => LEVELS[state.level];
const remaining = () => level().differences.length - state.found.size;
const now = () => performance.now();

/* ------------------------------ HUD ------------------------------ */

function buildTabs() {
  const nav = $('level-tabs');
  nav.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = lv.title;
    btn.className = [i === state.level ? 'active' : '', state.done.has(i) ? 'done' : ''].join(' ');
    btn.addEventListener('click', () => startLevel(i, state.score));
    nav.appendChild(btn);
  });
}

function setStatus(text, kind = '') {
  const el = $('status');
  el.textContent = text;
  el.className = kind;
}

function refreshHud(pop = false) {
  $('score').textContent = state.score.toLocaleString('en-GB');
  $('streak').textContent = `×${state.streak}`;
  $('remaining-count').textContent = remaining();
  $('hint-count').textContent = `${state.hintsLeft} left`;
  $('blink-count').textContent = `${state.blinksLeft} left`;
  $('hint-btn').disabled = state.hintsLeft <= 0 || state.finished;
  $('blink-btn').disabled = state.blinksLeft <= 0 || state.finished;
  const dots = $('progress-dots');
  dots.innerHTML = '';
  level().differences.forEach((_, i) => {
    const dot = document.createElement('i');
    if (state.found.has(i)) dot.className = 'found';
    dots.appendChild(dot);
  });
  const list = $('found-list');
  list.innerHTML = '';
  if (state.found.size === 0) {
    list.innerHTML = '<span class="found-empty">Found differences will be catalogued here.</span>';
  } else {
    [...state.found].sort((a, b) => a - b).forEach((i) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = level().differences[i].label;
      list.appendChild(chip);
    });
  }
  if (pop) {
    const box = $('remaining');
    box.classList.remove('pop');
    void box.offsetWidth;
    box.classList.add('pop');
  }
  refreshClock();
}

function refreshClock() {
  const s = Math.max(0, Math.ceil(state.timeLeft));
  const el = $('clock');
  el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  el.classList.toggle('low', s <= 30 && !state.finished);
}

/* --------------------------- level flow --------------------------- */

function startLevel(index, carryScore) {
  state.level = index;
  state.found = new Set();
  state.score = carryScore;
  state.scoreAtStart = carryScore;
  state.streak = 0;
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.blinksLeft = 3;
  state.timeLeft = level().seconds;
  state.running = true;
  state.paused = false;
  state.finished = false;
  state.hint = null;
  state.blinkUntil = 0;
  state.wrongMarks = [];
  state.particles = [];
  state.reticle = { x: 280, y: 210, side: 0, visible: false };
  $('overlay').hidden = true;
  $('pause-btn').innerHTML = 'Pause <kbd>P</kbd>';
  buildTabs();
  refreshHud();
  setStatus(`${level().title}: ${level().differences.length} forgeries hide in the copy.`);
}

function starsFor() {
  const slips = state.mistakes + (3 - state.hintsLeft);
  if (slips <= 1 && state.timeLeft > 45) return 3;
  if (slips <= 5) return 2;
  return 1;
}

function finishLevel(won) {
  state.finished = true;
  state.running = false;
  const overlay = $('overlay');
  const next = $('overlay-next');
  if (won) {
    const bonus = Math.ceil(state.timeLeft) * 5;
    state.score += bonus;
    state.done.add(state.level);
    soundWin();
    const stars = starsFor();
    $('overlay-kicker').textContent = level().title;
    $('overlay-title').textContent = 'Every forgery found';
    $('overlay-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    const allDone = state.done.size === LEVELS.length;
    $('overlay-text').textContent =
      `The copy is catalogued and the original hangs true again. ` +
      `Time bonus +${bonus}, ${state.mistakes} wrong click${state.mistakes === 1 ? '' : 's'}, ` +
      `best streak ×${state.bestStreak}.` +
      (allDone ? ' All three paintings are restored — the gallery is yours, curator.' : '');
    next.textContent = state.level < LEVELS.length - 1 ? 'Next painting' : 'Back to the harbour';
    next.onclick = () => startLevel((state.level + 1) % LEVELS.length, state.score);
    setStatus('Painting restored. Beautifully spotted.', 'good');
  } else {
    soundLose();
    $('overlay-kicker').textContent = level().title;
    $('overlay-title').textContent = 'The gallery lights dim';
    $('overlay-stars').textContent = '☆☆☆';
    $('overlay-text').textContent =
      `Time ran out with ${remaining()} forg${remaining() === 1 ? 'ery' : 'eries'} still hidden. ` +
      'The forger slips into the night — this time.';
    next.textContent = 'Try this painting again';
    next.onclick = () => startLevel(state.level, state.scoreAtStart);
    setStatus('Out of time.', 'bad');
  }
  $('overlay-replay').onclick = () => startLevel(state.level, state.scoreAtStart);
  buildTabs();
  refreshHud();
  overlay.hidden = false;
}

function togglePause() {
  if (state.finished) return;
  state.paused = !state.paused;
  $('pause-btn').innerHTML = state.paused ? 'Resume <kbd>P</kbd>' : 'Pause <kbd>P</kbd>';
  if (state.paused) {
    $('overlay-kicker').textContent = 'Intermission';
    $('overlay-title').textContent = 'Paused';
    $('overlay-stars').textContent = '❦';
    $('overlay-text').textContent = 'The paintings are covered while you rest your eyes. The clock is stopped.';
    const next = $('overlay-next');
    next.textContent = 'Resume';
    next.onclick = togglePause;
    $('overlay-replay').onclick = () => startLevel(state.level, state.scoreAtStart);
    $('overlay').hidden = false;
  } else {
    $('overlay').hidden = true;
  }
}

/* ---------------------------- marking ----------------------------- */

function burst(x, y, side) {
  const colors = ['#35c4b5', '#ffd166', '#f4ead8', '#ef6461'];
  for (let i = 0; i < 22; i++) {
    const a = (Math.PI * 2 * i) / 22 + Math.random() * 0.3;
    const speed = 34 + Math.random() * 66;
    state.particles.push({
      x, y, side,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed - 26,
      born: now(),
      color: colors[i % colors.length],
    });
  }
}

function mark(x, y, side) {
  if (!state.running || state.paused || state.finished) return;
  const diffs = level().differences;
  let hit = -1;
  let best = Infinity;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < best) { best = dist; hit = i; }
  });

  if (hit >= 0) {
    state.found.add(hit);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    if (state.hint && state.hint.index === hit) state.hint = null;
    burst(diffs[hit].x, diffs[hit].y, 0);
    burst(diffs[hit].x, diffs[hit].y, 1);
    soundFound(state.streak);
    const label = diffs[hit].label;
    setStatus(
      remaining() === 0
        ? `Found: ${label}. That was the last one!`
        : `Found: ${label}. +${gained} — ${remaining()} still hidden.`,
      'good',
    );
    refreshHud(true);
    if (remaining() === 0) finishLevel(true);
  } else {
    state.mistakes += 1;
    state.streak = 0;
    state.score = Math.max(state.scoreAtStart, state.score - 25);
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarks.push({ x, y, side, until: now() + 750 });
    frames[side].classList.remove('shake');
    void frames[side].offsetWidth;
    frames[side].classList.add('shake');
    soundWrong();
    setStatus('Nothing was touched there. −5 seconds, −25 points.', 'bad');
    refreshHud();
    if (state.timeLeft <= 0) finishLevel(false);
  }
}

function useHint() {
  if (!state.running || state.paused || state.finished || state.hintsLeft <= 0) return;
  const hidden = level().differences.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!hidden.length) return;
  const index = hidden[Math.floor(Math.random() * hidden.length)];
  state.hintsLeft -= 1;
  state.score = Math.max(state.scoreAtStart, state.score - 50);
  state.hint = { index, until: now() + 2600 };
  soundHint();
  setStatus('A conservator\'s lamp circles one hidden spot. −50 points.');
  refreshHud();
}

function useBlink() {
  if (!state.running || state.paused || state.finished || state.blinksLeft <= 0) return;
  state.blinksLeft -= 1;
  state.score = Math.max(state.scoreAtStart, state.score - 40);
  state.blinkUntil = now() + 1900;
  soundBlink();
  setStatus('Blink compare: the original flickers into the copy. Watch what jumps. −40 points.');
  refreshHud();
}

/* ---------------------------- rendering ---------------------------- */

function drawMarker(ctx, d, t) {
  const pulse = 1 + Math.sin(t * 3.2) * 0.045;
  const r = Math.min(d.r, 40) * pulse;
  ctx.strokeStyle = 'rgba(20,60,55,0.85)';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#35c4b5';
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 1.6;
  ctx.setLineDash([5, 6]);
  ctx.beginPath(); ctx.arc(d.x, d.y, r + 5, t * 0.7, t * 0.7 + Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  // tick badge at the top of the ring
  ctx.fillStyle = '#35c4b5';
  ctx.beginPath(); ctx.arc(d.x, d.y - r, 9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#0d3b36';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(d.x - 4, d.y - r);
  ctx.lineTo(d.x - 1, d.y - r + 3.4);
  ctx.lineTo(d.x + 4.4, d.y - r - 3.6);
  ctx.stroke();
}

function drawSide(side, t) {
  const ctx = contexts[side];
  let variant = side;
  if (side === 0 && now() < state.blinkUntil) {
    variant = Math.floor(now() / 300) % 2 === 0 ? 1 : 0;
  }
  level().paint(ctx, variant, state.shotMode ? 2.4 : t);

  if (state.paused) {
    ctx.fillStyle = 'rgba(24,17,38,0.88)';
    ctx.fillRect(0, 0, 560, 420);
    ctx.fillStyle = '#f0c66d';
    ctx.font = 'italic 30px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('covered for intermission', 280, 216);
    return;
  }

  level().differences.forEach((d, i) => {
    if (state.found.has(i)) drawMarker(ctx, d, t);
  });

  if (state.hint && now() < state.hint.until) {
    const d = level().differences[state.hint.index];
    const phase = (now() % 900) / 900;
    ctx.strokeStyle = `rgba(255,209,102,${(1 - phase).toFixed(3)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 18 + phase * 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([4, 5]);
    ctx.beginPath(); ctx.arc(d.x, d.y, Math.min(d.r, 40), 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }

  state.wrongMarks = state.wrongMarks.filter((m) => now() < m.until);
  for (const m of state.wrongMarks) {
    if (m.side !== side) continue;
    const fade = Math.min(1, (m.until - now()) / 400);
    ctx.strokeStyle = `rgba(239,100,97,${fade.toFixed(3)})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 13, m.y - 13); ctx.lineTo(m.x + 13, m.y + 13);
    ctx.moveTo(m.x + 13, m.y - 13); ctx.lineTo(m.x - 13, m.y + 13);
    ctx.stroke();
  }

  state.particles = state.particles.filter((p) => now() - p.born < 850);
  for (const p of state.particles) {
    if (p.side !== side) continue;
    const age = (now() - p.born) / 1000;
    const x = p.x + p.vx * age;
    const y = p.y + p.vy * age + 130 * age * age;
    ctx.globalAlpha = Math.max(0, 1 - age / 0.85);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  const r = state.reticle;
  if (r.visible && r.side === side && !state.finished) {
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(r.x, r.y, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(r.x - 26, r.y); ctx.lineTo(r.x - 9, r.y);
    ctx.moveTo(r.x + 9, r.y); ctx.lineTo(r.x + 26, r.y);
    ctx.moveTo(r.x, r.y - 26); ctx.lineTo(r.x, r.y - 9);
    ctx.moveTo(r.x, r.y + 9); ctx.lineTo(r.x, r.y + 26);
    ctx.stroke();
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2); ctx.fill();
  }
}

let lastFrame = now();
function frame() {
  const t = now() / 1000;
  const dt = Math.min(0.1, (now() - lastFrame) / 1000);
  lastFrame = now();
  if (state.running && !state.paused && !state.finished && !state.shotMode) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) soundTick();
      refreshClock();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      refreshClock();
      finishLevel(false);
    }
  }
  drawSide(0, t);
  drawSide(1, t);
  requestAnimationFrame(frame);
}

/* ------------------------------ input ------------------------------ */

canvases.forEach((canvas, side) => {
  canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 560;
    const y = ((event.clientY - rect.top) / rect.height) * 420;
    state.reticle = { x, y, side, visible: false };
    mark(x, y, side);
  });
});

$('hint-btn').addEventListener('click', useHint);
$('blink-btn').addEventListener('click', useBlink);
$('pause-btn').addEventListener('click', togglePause);
$('restart-btn').addEventListener('click', () => startLevel(state.level, state.scoreAtStart));
$('sound-btn').addEventListener('click', () => {
  $('sound-btn').innerHTML = `${toggleMuted() ? 'Sound off' : 'Sound on'} <kbd>M</kbd>`;
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const r = state.reticle;
  const step = event.shiftKey ? 4 : 15;
  const moves = {
    arrowleft: [-step, 0], a: [-step, 0],
    arrowright: [step, 0], d: [step, 0],
    arrowup: [0, -step], w: [0, -step],
    arrowdown: [0, step], s: [0, step],
  };
  if (moves[key]) {
    event.preventDefault();
    r.visible = true;
    r.x = Math.min(552, Math.max(8, r.x + moves[key][0]));
    r.y = Math.min(412, Math.max(8, r.y + moves[key][1]));
  } else if (key === 'tab') {
    event.preventDefault();
    r.visible = true;
    r.side = 1 - r.side;
    setStatus(r.side === 0 ? 'Reticle on the original.' : 'Reticle on the forger\'s copy.');
  } else if (key === 'enter' || key === ' ') {
    event.preventDefault();
    if (r.visible) mark(r.x, r.y, r.side);
  } else if (key === 'h') useHint();
  else if (key === 'b') useBlink();
  else if (key === 'p') togglePause();
  else if (key === 'r') startLevel(state.level, state.scoreAtStart);
  else if (key === 'm') $('sound-btn').click();
  else if (['1', '2', '3'].includes(key)) startLevel(Number(key) - 1, state.score);
});

/* ------------------------- screenshot poses ------------------------- */
// ?shot=cover|glasshouse|village|win poses a real mid-game moment so the
// gallery screenshots are honest renders of the game itself.

function pose(shot) {
  state.shotMode = true;
  const presets = {
    cover: { level: 0, found: [0, 3, 6, 8], score: 1240, time: 134, streak: 4, hints: 3, blinks: 2 },
    glasshouse: { level: 1, found: [0, 4, 9], score: 2680, time: 121, streak: 3, hints: 2, blinks: 3, hint: 2 },
    village: { level: 2, found: [1, 4, 5, 7, 8], score: 4120, time: 96, streak: 5, hints: 3, blinks: 1 },
    win: { level: 2, found: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], score: 5275, time: 74, streak: 10, hints: 2, blinks: 2, won: true },
  };
  const p = presets[shot];
  if (!p) { state.shotMode = false; return; }
  startLevel(p.level, 0);
  state.shotMode = true;
  state.found = new Set(p.found);
  state.score = p.score;
  state.timeLeft = p.time;
  state.streak = p.streak;
  state.bestStreak = p.streak;
  state.hintsLeft = p.hints;
  state.blinksLeft = p.blinks;
  if (p.hint !== undefined) state.hint = { index: p.hint, until: now() + 60000 };
  if (p.won) {
    state.done = new Set([0, 1]);
    finishLevel(true);
    state.score = p.score;
  } else {
    const last = level().differences[p.found[p.found.length - 1]];
    setStatus(`Found: ${last.label}. ${remaining()} still hidden.`, 'good');
  }
  refreshHud();
}

const shot = new URLSearchParams(location.search).get('shot');
startLevel(0, 0);
if (shot) pose(shot);
requestAnimationFrame(frame);
