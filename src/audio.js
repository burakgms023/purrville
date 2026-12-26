// Tiny synthesized sounds: no audio files to ship
let ctx;
export const sound = {
  on: localStorage.getItem('sound') !== '0',
  toggle() { this.on = !this.on; localStorage.setItem('sound', this.on ? '1' : '0'); },
};

function tone(freq, dur = 0.12, type = 'sine', vol = 0.15, delay = 0, slideTo) {
  if (!sound.on) return;
  ctx ??= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state !== 'running') ctx.resume(); // iPhone pauses it when the player leaves and comes back
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t); o.stop(t + dur);
}

export const sfx = {
  tap: () => tone(660, 0.06, 'triangle', 0.08),
  flip: () => tone(520, 0.08, 'triangle', 0.1),
  tick: () => tone(880, 0.07, 'square', 0.05),
  match: () => { tone(660, 0.1); tone(990, 0.16, 'sine', 0.15, 0.09); },
  // soft two-note "uh-oh": gentle for kids, no harsh buzz
  wrong: () => { tone(494, 0.16, 'triangle', 0.13, 0, 466); tone(392, 0.26, 'triangle', 0.13, 0.15, 349); },
  bake: () => tone(180, 0.5, 'triangle', 0.08),
  drop: () => tone(900, 0.12, 'sine', 0.12, 0, 420),
  // one pentatonic note per simon pad so each pad sounds different
  note: i => tone([523, 587, 659, 784, 880, 1047, 1175, 1319, 1568][i % 9], 0.32, 'triangle', 0.16),
  meow: () => { tone(560, 0.12, 'triangle', 0.12, 0, 860); tone(860, 0.32, 'triangle', 0.12, 0.11, 470); },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.2, 'sine', 0.14, i * 0.12)),
};
