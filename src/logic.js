// Pure game rules, no DOM: tested in test/logic.test.js

export const LEVELS = 60;

export function shuffle(arr, rnd = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------- memory ----------

// adventure level n (1..60): more cards and less memorize time as n grows
export function memoryLevel(n) {
  const pairs = n <= 4 ? 3 : n <= 10 ? 4 : n <= 18 ? 6 : n <= 30 ? 8 : n <= 44 ? 10 : 12;
  return { pairs, cols: pairs === 3 ? 3 : 4, preview: Math.max(2, 6 - Math.floor(n / 12)) };
}

// time attack board b (0-based): boards grow, preview stays short
export function rushBoard(b) {
  const pairs = [3, 4, 6, 8, 10, 12][Math.min(b, 5)]; // even card counts that fill 3- or 4-wide grids
  return { pairs, cols: pairs === 3 ? 3 : 4, preview: 2, bonus: 6 + pairs * 2 };
}

// pick `pairs` distinct pictures and return a shuffled deck where each appears twice
export function makeDeck(pictures, pairs, rnd = Math.random) {
  const chosen = shuffle(pictures, rnd).slice(0, pairs);
  return shuffle([...chosen, ...chosen], rnd);
}

// stars from wasted moves: perfect play needs `pairs` moves
export function memoryStars(moves, pairs) {
  const extra = moves - pairs;
  if (extra <= Math.ceil(pairs * 0.5)) return 3;
  if (extra <= pairs * 1.5) return 2;
  return 1;
}

// ---------- pizza ----------

export const SAUCES = ['tomato', 'cream', 'pesto'];
export const TOPPINGS = ['pepperoni', 'mushroom', 'olive', 'pepper', 'corn', 'tomatoSlice'];

// adventure level n (1..60): more toppings, then a timer, then the order hides
export function pizzaLevel(n) {
  return {
    orders: 3 + Math.floor(n / 12),
    toppings: n <= 8 ? [1, 1] : n <= 20 ? [1, 2] : n <= 36 ? [2, 3] : [2, 4],
    cheese: n >= 4,               // false: every order has cheese
    time: n <= 10 ? 0 : Math.max(20, 50 - Math.floor(n / 2)),
    peek: n >= 30 ? Math.max(2, 6 - Math.floor((n - 30) / 8)) : 0,
  };
}

// endless service: order i (0-based) gets harder and faster
export function endlessOrder(i) {
  const lv = pizzaLevel(Math.min(LEVELS, 4 + i * 4));
  return { ...lv, time: Math.max(10, 30 - i), peek: i >= 10 ? 4 : 0 };
}

export function makeOrder(cfg, rnd = Math.random) {
  const [min, max] = cfg.toppings;
  const n = min + Math.floor(rnd() * (max - min + 1));
  return {
    sauce: SAUCES[Math.floor(rnd() * SAUCES.length)],
    cheese: cfg.cheese ? rnd() < 0.7 : true,
    toppings: shuffle(TOPPINGS, rnd).slice(0, n).sort(),
  };
}

export function samePizza(order, pizza) {
  return order.sauce === pizza.sauce &&
    order.cheese === pizza.cheese &&
    order.toppings.length === pizza.toppings.length &&
    order.toppings.every(t => pizza.toppings.includes(t));
}

// 0 stars = level failed (next level stays locked)
export function pizzaStars(correct, total) {
  const r = correct / total;
  return r === 1 ? 3 : r >= 0.8 ? 2 : r >= 0.6 ? 1 : 0;
}

// ---------- progress ----------

// level n is playable when n === 1 or level n-1 has at least one star
export const unlocked = (stars, n) => n === 1 || (stars[n - 2] || 0) > 0;

// card backs unlocked by total stars across both adventures (max 720: 4 games x 60 levels x 3)
export const BACKS = [0, 10, 25, 45, 70, 100, 140, 185, 235, 290, 350, 420];
export const COSTUME_COST = [0, 15, 15, 50, 50, 100, 100];
// the first GENTLE levels of every game have no timer and cannot be failed (5-year-olds)
export const GENTLE = 10;
export const gentleStars = (n, st) => n <= GENTLE ? Math.max(1, st) : st;

// ---------- simon (Sırayla Hatırla) ----------

// adventure level n: more pads, longer target sequence, faster playback
export function simonLevel(n) {
  return {
    pads: n <= 14 ? 4 : n <= 34 ? 6 : 9,
    length: 3 + Math.floor(n / 6),          // sequence length that completes the level (3..13)
    speed: Math.max(330, 760 - n * 7),      // ms per lit pad
  };
}
export const SIMON_ENDLESS = { pads: 6, length: Infinity, speed: 520 };

export const extendSeq = (seq, pads, rnd = Math.random) => [...seq, Math.floor(rnd() * pads)];

// mistakes allowed per level: 3rd mistake fails it
export const simonStars = mistakes => Math.max(0, 3 - mistakes);

// ---------- daily missions ----------

// a small seeded generator so every device gets the same missions on the same day
export function seeded(str) {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

// count: add 1 per event; best: keep the best single-run value.
// Each mission type has a few goal sizes; the day picks one.
export const MISSION_TYPES = [
  { type: 'level:memory', kind: 'count', goals: [1, 2, 3], tpl: 'Hafıza Kartları’nda {g} bölüm bitir' },
  { type: 'level:pizza', kind: 'count', goals: [1, 2, 3], tpl: 'Pizza Atölyesi’nde {g} bölüm bitir' },
  { type: 'level:simon', kind: 'count', goals: [1, 2, 3], tpl: 'Sırayla Hatırla’da {g} bölüm bitir' },
  { type: 'level:any', kind: 'count', goals: [3, 4, 6], tpl: 'Toplam {g} bölüm bitir' },
  { type: 'three', kind: 'count', goals: [1, 2, 3], tpl: '{g} bölümden 3 yıldız al' },
  { type: 'run:pizza', kind: 'best', goals: [3, 5, 7], tpl: 'Sonsuz Servis’te {g} doğru pizza yap' },
  { type: 'run:memory', kind: 'best', goals: [1, 2, 3], tpl: 'Zamana Karşı’da {g} masa temizle' },
  { type: 'run:simon', kind: 'best', goals: [4, 6, 8], tpl: 'Sonsuz Sıra’da {g} adıma ulaş' },
  { type: 'pairs', kind: 'count', goals: [12, 20, 30], tpl: '{g} kart çifti bul' },
  { type: 'pizzas', kind: 'count', goals: [5, 8, 12], tpl: '{g} doğru pizza yap' },
  { type: 'rounds', kind: 'count', goals: [8, 12, 20], tpl: 'Sırayla Hatırla’da {g} tur tamamla' },
];
// one Renk Sihirbazı mission every day, rotating so two days in a row never match
export const PAINT_TYPES = [
  { type: 'level:paint', kind: 'count', goals: [1, 2, 3], tpl: 'Renk Sihirbazı’nda {g} bölüm bitir' },
  { type: 'colors', kind: 'count', goals: [5, 8, 12], tpl: 'Renk Sihirbazı’nda {g} renk tuttur' },
  { type: 'pastel', kind: 'count', goals: [2, 3, 5], tpl: 'Beyaz boyayla {g} açık renk yap' },
  { type: 'run:paint', kind: 'best', goals: [3, 4, 6], tpl: 'Renk Yarışı’nda {g} renk tuttur' },
];
export const MISSION_REWARD = 5;
export const DAILY_COUNT = 5;
export const CHEST_REWARD = 15;

const dayNumber = day => { const [y, m, d] = day.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5); };

// 4 general missions a day: a sliding window over a fixed mixed order. Consecutive windows of 4 out of 11
// never overlap, so tomorrow's set always differs from today's; goal sizes vary per day on top.
const GENERAL_ORDER = shuffle(MISSION_TYPES, seeded('tombik'));
const generalTypes = dn => [0, 1, 2, 3].map(k => GENERAL_ORDER[(dn * 4 + k) % GENERAL_ORDER.length]);

export function dailyMissions(day) {
  const dn = dayNumber(day), rnd = seeded(`goals${day}`);
  const types = [PAINT_TYPES[dn % PAINT_TYPES.length], ...generalTypes(dn)];
  return types.map(t => {
    const goal = t.goals[Math.floor(rnd() * t.goals.length)];
    return { id: t.type, type: t.type, kind: t.kind, goal, tpl: t.tpl, text: t.tpl.replace('{g}', goal) };
  });
}

// applies one event to today's progress; returns the missions it just completed
export function trackMission(state, missions, type, value = 1) {
  const done = [];
  missions.forEach((m, i) => {
    if (m.type !== type) return;
    const before = state.progress[i] || 0;
    const after = Math.min(m.goal, m.kind === 'best' ? Math.max(before, value) : before + value);
    state.progress[i] = after;
    if (before < m.goal && after >= m.goal) done.push(m);
  });
  return done;
}

// ---------- paint mixing (Renk Sihirbazı) ----------

export const PAINTS = ['r', 'y', 'b', 'w']; // red, yellow, blue, white

// RYB cube corners (Gossett & Chen) so paint mixes like real paint: yellow + blue = green, not grey
const RYB = { '000': [1, 1, 1], '100': [1, 0, 0], '010': [1, 1, 0], '110': [1, .5, 0], '001': [.163, .373, .6], '101': [.5, 0, .5], '011': [0, .66, .2], '111': [.2, .094, 0] };
function ryb2rgb(r, y, b) {
  const lerp = (a, c, t) => a + (c - a) * t;
  return [0, 1, 2].map(k => {
    const c = (i, j, l) => RYB[`${i}${j}${l}`][k];
    const x0 = lerp(lerp(c(0, 0, 0), c(1, 0, 0), r), lerp(c(0, 1, 0), c(1, 1, 0), r), y);
    const x1 = lerp(lerp(c(0, 0, 1), c(1, 0, 1), r), lerp(c(0, 1, 1), c(1, 1, 1), r), y);
    return lerp(x0, x1, b);
  });
}

// counts like { r: 2, y: 1 } -> '#rrggbb'; an empty bowl is null
export function mixColor(counts) {
  const { r = 0, y = 0, b = 0, w = 0 } = counts;
  const pig = Math.max(r, y, b), total = r + y + b + w;
  if (!total) return null;
  let rgb = pig ? ryb2rgb(r / pig, y / pig, b / pig) : [1, 1, 1];
  const white = w / total * 0.85;              // white tints toward pastel but never fully white
  rgb = rgb.map(v => v + (1 - v) * white);
  return '#' + rgb.map(v => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')).join('');
}

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const reduce = c => {
  const vals = PAINTS.map(p => c[p] || 0);
  const g = vals.reduce((a, v) => gcd(a, v), 0) || 1;
  return vals.map(v => v / g).join(',');
};
// same paint proportions: 2 red + 2 yellow equals 1 red + 1 yellow
export const sameRecipe = (a, b) => reduce(a) === reduce(b);

const T1 = [{ r: 1, y: 1 }, { y: 1, b: 1 }, { r: 1, b: 1 }];
const T2 = [{ r: 2, y: 1 }, { r: 1, y: 2 }, { y: 2, b: 1 }, { y: 1, b: 2 }, { r: 2, b: 1 }, { r: 1, b: 2 }];
const T3 = [{ r: 1, w: 1 }, { b: 1, w: 1 }, { y: 1, b: 1, w: 1 }, { r: 1, b: 1, w: 1 }, { r: 1, y: 1, w: 1 }, { r: 1, w: 2 }, { b: 1, w: 2 }];
const BROWN = { r: 1, y: 1, b: 1 };

export const COLOR_NAMES = {
  '1,1,0,0': 'Turuncu', '0,1,1,0': 'Yeşil', '1,0,1,0': 'Mor', '2,1,0,0': 'Kızıl turuncu', '1,2,0,0': 'Altın sarısı',
  '0,2,1,0': 'Fıstık yeşili', '0,1,2,0': 'Deniz yeşili', '2,0,1,0': 'Erik moru', '1,0,2,0': 'Gece moru',
  '1,0,0,1': 'Pembe', '0,0,1,1': 'Bebek mavisi', '0,1,1,1': 'Nane yeşili', '1,0,1,1': 'Lila', '1,1,0,1': 'Şeftali',
  '1,0,0,2': 'Açık pembe', '0,0,1,2': 'Buz mavisi', '1,1,1,0': 'Kahverengi', '2,1,1,0': 'Kiremit', '1,2,1,0': 'Zeytin yeşili',
  '2,2,1,0': 'Karamel', '0,2,1,1': 'Çimen yeşili', '2,0,1,1': 'Gül kurusu',
};
export const colorName = c => COLOR_NAMES[reduce(c)] || 'Gizemli renk';

// hint 'full' shows the exact drops, 'colors' only which paints are needed (kids always know where to start)
export function paintLevel(n) {
  const pool = n <= 10 ? T1 : n <= 26 ? [...T1, ...T2] : [...T1, ...T2, ...T3, BROWN];
  return { pool, targets: 3 + Math.floor(n / 20), hint: n <= 24 ? 'full' : 'colors', maxDrops: 8 };
}
export const PAINT_RUSH = { pool: [...T1, ...T2], hint: 'colors', maxDrops: 8, time: 60 };

// 0..1, how close the bowl is to the target color (1 = same color)
export function closeness(target, counts) {
  const a = mixColor(target), b = mixColor(counts);
  if (!a || !b) return 0;
  const rgb = h => h.match(/\w\w/g).map(x => parseInt(x, 16));
  const [p, q] = [rgb(a), rgb(b)];
  const d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) / 441.7;
  return Math.max(0, 1 - d * 1.6);
}
