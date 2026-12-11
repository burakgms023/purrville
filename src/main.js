import '@fontsource/nunito/600.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
import './style.css';
import { speak, voiceOn } from './voice.js';
import { t, lang } from './i18n.js';
import { toppingLine } from './phrases.js';
const tr = t;
import { PICTURES, CARD_BACKS, BOARDS, COSTUMES, catSVG, emblemSVG, emblemURL, pictureSVG, pizzaSVG, toppingIcon, sauceIcon, cheeseIcon } from './art.js';
import { scheduleReminders, notifOn } from './notify.js';
import { PAINTS, mixColor, sameRecipe, colorName, paintLevel, PAINT_RUSH, closeness } from './logic.js';
import { simonLevel, SIMON_ENDLESS, extendSeq, simonStars, dailyMissions, trackMission, MISSION_REWARD, DAILY_COUNT, CHEST_REWARD, shuffle } from './logic.js';
import { GENTLE, gentleStars, COSTUME_COST } from './logic.js';
import { LEVELS, BACKS, memoryLevel, rushBoard, makeDeck, memoryStars, pizzaLevel, endlessOrder, SAUCES, TOPPINGS, makeOrder, samePizza, pizzaStars, unlocked } from './logic.js';
import { sfx, sound } from './audio.js';
import { isFull, paidLevel, syncPurchase, buyFull, restore, price } from './store.js';

const app = document.getElementById('app');
const SAUCE_TR = { tomato: t('Domates sos'), cream: t('Krema sos'), pesto: t('Pesto sos') };
const TOP_TR = { pepperoni: t('Sucuk'), mushroom: t('Mantar'), olive: t('Zeytin'), pepper: t('Biber'), corn: t('Mısır'), tomatoSlice: t('Domates') };
const GAMES = {
  memory: { title: t('Hafıza Kartları'), desc: t('Resimleri ezberle, çiftleri bul'), tint: '#f1e6ff', mode: t('Zamana Karşı'), modeDesc: t('Saatle yarış!') },
  pizza: { title: t('Pizza Atölyesi'), desc: t('Siparişe göre pizzayı hazırla'), tint: '#fff0e0', mode: t('Sonsuz Servis'), modeDesc: t('3 canın var, siparişler hızlanıyor') },
  simon: { title: t('Sırayla Hatırla'), desc: t('Resimlere sırayla dokun'), tint: '#e3fafc', mode: t('Sonsuz Sıra'), modeDesc: t('Hata yapana kadar sırayı uzat') },
  paint: { title: t('Renk Sihirbazı'), desc: t('Boyaları karıştır, rengi bul'), tint: '#fff4e6', mode: t('Renk Yarışı'), modeDesc: t('60 saniyede en çok rengi tuttur') },
};
const PAINT_HEX = { r: '#e8364f', y: '#ffd43b', b: '#1c7ed6', w: '#ffffff' };
const PAINT_TR = { r: t('Kırmızı'), y: t('Sarı'), b: t('Mavi'), w: t('Beyaz') };
const dropSVG = c => `<svg viewBox="0 0 20 26" aria-hidden="true"><path d="M10 1C10 1 2 11 2 16.5a8 8 0 0 0 16 0C18 11 10 1 10 1z" fill="${c}" stroke="#3b1f5c33" stroke-width="1.2"/><ellipse cx="7" cy="16" rx="2" ry="3" fill="#fff" opacity=".45"/></svg>`;
const potSVG = c => `<svg viewBox="0 0 48 48" aria-hidden="true">
  <path d="M10 16h28l-2.5 24a4 4 0 0 1-4 3.6H16.5a4 4 0 0 1-4-3.6z" fill="${c}" stroke="#3b1f5c26" stroke-width="1.5"/>
  <path d="M14 16v6a3 3 0 0 0 6 0v-2a3 3 0 0 0 6 0v4a3 3 0 0 0 6 0v-8z" fill="${c}"/>
  <rect x="7" y="11" width="34" height="7" rx="3.5" fill="#fff" stroke="#3b1f5c33" stroke-width="1.5"/>
  <path d="M15 27v9" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/></svg>`;
const PAD_COLORS = ['#ff6b9d', '#4dabf7', '#ffd43b', '#51cf66', '#b197fc', '#ff922b', '#22b8cf', '#f783ac', '#94d82d'];
const gameArt = id => id === 'memory' ? pictureSVG('cat')
  : id === 'simon' ? `<svg viewBox="0 0 100 100">${PAD_COLORS.slice(0, 4).map((c, i) => `<rect x="${i % 2 ? 53 : 7}" y="${i > 1 ? 53 : 7}" width="40" height="40" rx="11" fill="${c}"${i === 1 ? ' stroke="#fff" stroke-width="5"' : ' opacity=".85"'}/>`).join('')}</svg>`
  : id === 'paint' ? `<svg viewBox="0 0 100 100"><path d="M50 10C24 10 8 28 8 50c0 22 16 40 38 40 8 0 10-6 6-11s-2-12 6-12h12c14 0 22-8 22-20C92 26 74 10 50 10z" fill="#ffe8cc" stroke="#e8a04a" stroke-width="3"/>
      <circle cx="30" cy="40" r="8" fill="${PAINT_HEX.r}"/><circle cx="48" cy="28" r="8" fill="${PAINT_HEX.y}"/><circle cx="68" cy="36" r="8" fill="${PAINT_HEX.b}"/><circle cx="28" cy="62" r="8" fill="#51cf66"/></svg>`
  : pizzaSVG({ sauce: 'tomato', cheese: true, toppings: ['pepperoni', 'olive'] }, true);

const STAR_D = 'M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8l-6.3 3.6 1.5-7.1L1.8 9.4 9 8.6z';
const CI = {
  back: '<svg viewBox="0 0 24 24"><path d="M10.5 4.5L3 12l7.5 7.5V15H20a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-9.5z" fill="#ffd23f" %W%/></svg>',
  help: '<svg viewBox="0 0 24 24"><path d="M12 2.5c-3.4 0-6 2.2-6 5.3h3.6c0-1.2 1-2 2.4-2s2.4.8 2.4 1.9c0 1-.6 1.5-1.8 2.2-1.6.9-2.4 2-2.4 3.8v.8h3.4v-.5c0-1 .4-1.5 1.6-2.2 1.6-.9 2.8-2.1 2.8-4.3 0-3-2.6-5-6-5z" fill="#ffd23f" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><circle cx="11.8" cy="19.2" r="2.3" fill="#ffd23f" stroke="#fff" stroke-width="1.4"/></svg>',
  speaker: '<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4.5v15L7 15H3z" fill="#845ef7" %W%/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" stroke="#ff8fb5" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
  eraser: '<svg viewBox="0 0 24 24"><path d="M14.5 3.5l6 6-9 9H6l-3-3z" fill="#ff8fb5" %W%/><path d="M9 9l6 6" stroke="#fff" stroke-width="1.6"/><path d="M11.5 18.5H21" stroke="#c4b5d9" stroke-width="2" stroke-linecap="round"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.5-4.5 3-6 .3 2 1 3 2 3.5C11 9 10.5 5 12 2z" fill="#ff922b" %W%/><path d="M12 13c1.5 1.5 3 2.5 3 4.5a3 3 0 0 1-6 0c0-1.5 1-2.5 3-4.5z" fill="#ffd43b"/></svg>',
  undo: '<svg viewBox="0 0 24 24"><path d="M9 4L3.5 9.5 9 15v-3.5h5a3.5 3.5 0 0 1 0 7h-2v3h2a6.5 6.5 0 0 0 0-13H9z" fill="#ffd23f" %W%/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M5.5 8h13l-1.2 12a2 2 0 0 1-2 1.8H8.7a2 2 0 0 1-2-1.8z" fill="#38d9c5" %W%/><rect x="3.5" y="4.5" width="17" height="3.5" rx="1.5" fill="#22b8cf" %W%/><path d="M10 11.5v6M14 11.5v6" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#51cf66" %W%/><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M3 11L12 3l9 8v9.5a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="#ff8fb5" %W%/><path d="M9.5 21.5v-5h5v5" fill="#ffd23f"/></svg>',
  replay: '<svg viewBox="0 0 24 24"><path d="M12 3.5a8.5 8.5 0 1 1-8.2 10.6l3-.8A5.4 5.4 0 1 0 12 6.6V9.5L7 5l5-4.5z" fill="#845ef7" %W%/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M6 3.5l13 8.5-13 8.5z" fill="#ffd23f" %W%/></svg>',
};
for (const k in CI) CI[k] = CI[k].replaceAll('%W%', 'stroke="#fff" stroke-width="1.4" stroke-linejoin="round"');
const ICON = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  soundOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11"/></svg>',
  soundOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
  lockBadge: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#3b1f5ccc"/><path d="M8.5 11V9a3.5 3.5 0 0 1 7 0v2" stroke="#fff" stroke-width="2" fill="none"/><rect x="7" y="10.5" width="10" height="8" rx="2" fill="#ffd23f" stroke="#fff" stroke-width="1.3"/><circle cx="12" cy="14.5" r="1.3" fill="#3b1f5c"/></svg>',
  starBig: '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.8 5.8 6.3.8-4.6 4.4 1.2 6.3L12 16.8l-5.7 3 1.2-6.3-4.6-4.4 6.3-.8z" fill="#ffd23f" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path d="M8.6 9.8l2-.3" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".8"/></svg>',
  cup: '<svg viewBox="0 0 24 24"><path d="M6 4h12v5a6 6 0 0 1-12 0z" fill="#ffd23f" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M6 6H3.5v1.5A3.5 3.5 0 0 0 7 11M18 6h2.5v1.5A3.5 3.5 0 0 1 17 11" stroke="#ff8fb5" stroke-width="1.8" fill="none"/><rect x="10.5" y="14.5" width="3" height="3.5" fill="#ffc933"/><rect x="7" y="18" width="10" height="3.5" rx="1.2" fill="#38d9c5" stroke="#fff" stroke-width="1.3"/><path d="M12 6.2l.9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="#fff"/></svg>',
  hand: '<svg viewBox="0 0 24 24"><path d="M9 11V4.5a1.6 1.6 0 0 1 3.2 0V10l.2-1.3a1.6 1.6 0 0 1 3.1.4V11a1.6 1.6 0 0 1 3 .6V16a6 6 0 0 1-6 6h-.8a6 6 0 0 1-4.6-2.2L3.6 16a1.6 1.6 0 0 1 2.4-2l3 2.4z" fill="#ffd8a8" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0z"/></svg>',
  star: `<svg class="ico-star" viewBox="0 0 24 24"><path d="${STAR_D}"/></svg>`,
  trophy: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3zm0 4H6v1a2 2 0 0 0 1 1.7zm10 0v2.7A2 2 0 0 0 18 8V7z"/></svg>',
  // settings: colorful sliders (friendlier for kids than a cog)
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16" stroke="#fff" stroke-width="2.2" opacity=".9"/><circle cx="9" cy="6" r="2.8" fill="#ffd23f" stroke="#fff" stroke-width="1.4"/><circle cx="15.5" cy="12" r="2.8" fill="#ff8fb5" stroke="#fff" stroke-width="1.4"/><circle cx="7" cy="18" r="2.8" fill="#38d9c5" stroke="#fff" stroke-width="1.4"/></svg>',
  // collection: a fanned hand of cards with a star on the front one
  cards: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="10" height="14" rx="2.2" fill="#38d9c5" stroke="#fff" stroke-width="1.3" transform="rotate(-16 8 12)"/><rect x="11" y="5" width="10" height="14" rx="2.2" fill="#ff8fb5" stroke="#fff" stroke-width="1.3" transform="rotate(16 16 12)"/><rect x="7" y="4" width="10" height="15" rx="2.2" fill="#ffd23f" stroke="#fff" stroke-width="1.3"/><path d="M12 7.6l1.1 2.3 2.5.3-1.8 1.7.5 2.5-2.3-1.3-2.3 1.3.5-2.5-1.8-1.7 2.5-.3z" fill="#fff"/></svg>',
  chest: '<svg viewBox="0 0 48 48"><path d="M6 20h36v20a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" fill="#c97b3a"/><path d="M6 20a8 8 0 0 1 8-8h20a8 8 0 0 1 8 8v4H6z" fill="#e8964e"/><path d="M6 24h36v4H6z" fill="#ffc933"/><rect x="20" y="22" width="8" height="10" rx="2" fill="#ffd43b" stroke="#c98a00" stroke-width="1.5"/><path d="M14 12v31M34 12v31" stroke="#a65e24" stroke-width="2.5"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a6 6 0 0 0-6 6v4l-2 3v1h16v-1l-2-3V8a6 6 0 0 0-6-6zm0 20a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22z"/></svg>',
  gift: '<svg viewBox="0 0 24 24"><rect x="3" y="9" width="18" height="12" rx="2" fill="#ff6b9d"/><rect x="2" y="7" width="20" height="5" rx="1.5" fill="#ff8fb5"/><rect x="10.5" y="7" width="3" height="14" fill="#ffd43b"/><path d="M12 7C9 2 5 4 7 7M12 7c3-5 7-3 5 0" stroke="#ffd43b" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>',
};
// HUD: a value box with a round colored badge on top, so kids read the icon rather than the label
const G = {
  flag: '<path d="M6 21V4M6 4h11l-2.5 4L17 12H6" stroke="#fff" stroke-width="2.4" fill="#fff" stroke-linejoin="round" stroke-linecap="round"/>',
  clock: '<circle cx="12" cy="12" r="8" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M12 7.5V12l3 2" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
  hand: '<path d="M9 11V4.5a1.6 1.6 0 0 1 3.2 0V10l.2-1.3a1.6 1.6 0 0 1 3.1.4V11a1.6 1.6 0 0 1 3 .6V16a6 6 0 0 1-6 6h-.8a6 6 0 0 1-4.6-2.2L3.6 16a1.6 1.6 0 0 1 2.4-2l3 2.4z" fill="#fff"/>',
  cards: '<rect x="3" y="6" width="10" height="14" rx="2" fill="#fff" opacity=".75" transform="rotate(-12 8 13)"/><rect x="10" y="4" width="10" height="14" rx="2" fill="#fff"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  ticket: '<path d="M4 5h16v4a3 3 0 0 0 0 6v4H4v-4a3 3 0 0 0 0-6z" fill="#fff"/><path d="M8 10h8M8 14h5" stroke="var(--c)" stroke-width="2" stroke-linecap="round"/>',
  steps: '<rect x="3" y="14" width="5" height="6" rx="1.5" fill="#fff"/><rect x="9.5" y="9" width="5" height="11" rx="1.5" fill="#fff"/><rect x="16" y="4" width="5" height="16" rx="1.5" fill="#fff"/>',
  heart: '<path d="M12 20s-7.5-4.8-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.2 12 20 12 20z" fill="#fff"/>',
  cup: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5A3.5 3.5 0 0 1 16.5 11" stroke="#fff" stroke-width="2" fill="#fff" stroke-linejoin="round"/><rect x="10.5" y="14" width="3" height="4" fill="#fff"/><rect x="7" y="18" width="10" height="3" rx="1.2" fill="#fff"/>',
  star: `<path d="${'M12 2.5l2.8 5.8 6.3.8-4.6 4.4 1.2 6.3L12 16.8l-5.7 3 1.2-6.3-4.6-4.4 6.3-.8z'}" fill="#fff"/>`,
  drop: '<path d="M12 2.5S5 11 5 15.5a7 7 0 0 0 14 0C19 11 12 2.5 12 2.5z" fill="#fff"/>',
};
const stat = (g, c, label, id = '', val = '') =>
  `<div class="stat panel"><span class="si" style="--c:${c}"><svg viewBox="0 0 24 24">${G[g]}</svg></span><b${id ? ` id="${id}"` : ''}>${val}</b><small>${label}</small></div>`;
const starRow = (n, big) => `<div class="stars${big ? ' big' : ''}">${[0, 1, 2].map(i =>
  `<svg viewBox="0 0 24 24"><path class="${i < n ? 'star-on' : 'star-off'}" d="${STAR_D}"/></svg>`).join('')}</div>`;

// ---------- saved progress ----------
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const stars = game => load(`stars:${game}`, []);
const starSum = game => stars(game).reduce((a, b) => a + (b || 0), 0);
const totalStars = () => starSum('memory') + starSum('pizza') + starSum('simon') + starSum('paint') + load('bonus', 0);

// ---------- daily missions ----------
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function dailyState() {
  const st = load('daily', null);
  return st?.day === today() ? st : { day: today(), progress: [], claimed: [] };
}
// records a game event; returns the missions it just completed
function track(type, value = 1) {
  const st = dailyState();
  const done = trackMission(st, dailyMissions(st.day), type, value);
  save('daily', st);
  return done;
}
const chestReady = (st, ms) => !st.chest && ms.every((m, i) => st.claimed[i]);
const claimable = () => {
  const st = dailyState(), ms = dailyMissions(st.day);
  return ms.filter((m, i) => (st.progress[i] || 0) >= m.goal && !st.claimed[i]).length + (chestReady(st, ms) ? 1 : 0);
};
const record = game => load(`rec:${game}`, 0);
function applyBack() {
  const b = CARD_BACKS[load('back', 0)] || CARD_BACKS[0];
  document.body.style.setProperty('--back-bg', b.css);
  document.body.style.setProperty('--back-mark', b.mark);
  document.body.style.setProperty('--back-emblem', emblemURL(b));
  const bd = BOARDS[load('board', 0)] || BOARDS[0];
  document.body.style.setProperty('--board-bg', bd.bg);
}

// ---------- navigation: a screen stack mirrored in history so Android back steps back ----------
const stack = [];
let cleanup = () => {};
function render(fn) {
  cleanup(); cleanup = () => {};
  document.body.dataset.scene = 'town';
  document.querySelectorAll('.overlay').forEach(o => o.remove());
  fn();
}
function go(fn, replace = false) {
  if (replace) stack[stack.length - 1] = fn;
  else { stack.push(fn); history.pushState({}, ''); }
  render(fn);
}
addEventListener('popstate', () => { stack.pop(); if (!stack.length) stack.push(home); render(stack.at(-1)); });

const backBtn = () => `<button class="icon-btn" data-back aria-label="${t('Geri')}">${CI.back}</button>`;
const wireBack = () => app.querySelector('[data-back]')?.addEventListener('click', () => { sfx.tap(); history.back(); });
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const tap = (el, fn) => el.addEventListener('click', () => { sfx.tap(); fn(); });

// ---------------- home ----------------
function home() {
  const total = totalStars();
  app.innerHTML = `
    <div class="top home-top">
      <div class="pill num">${ICON.star}${total}</div>
      <div class="side">
        <button class="side-btn" id="col" aria-label="${t('Koleksiyon')}">${ICON.cards}</button>
        <button class="side-btn" id="set" aria-label="${t('Ayarlar')}">${ICON.gear}</button>
      </div></div>
    <div class="hero"><h1 class="logo">PURR<br><span>VILLE</span></h1><div class="mascot">${catSVG(load('outfit', 0))}</div></div>
    <div class="home-list">
    <button class="daily-strip panel" id="daily">
      <div class="gift">${ICON.gift}${claimable() ? `<i class="dot">${claimable()}</i>` : ''}</div>
      <div class="grow"><div class="t h">${t('Günlük Görevler')}</div>
        <div class="d">${claimable() ? t('Ödülün hazır, almayı unutma!') : t('{a} / {b} tamamlandı', { a: dailyDone(), b: DAILY_COUNT })}</div></div>
      <div class="arrow">›</div>
    </button>
    ${Object.entries(GAMES).map(([id, g]) => `
      <button class="game-card panel" data-game="${id}" style="--strip:${g.tint}">
        <div class="thumb">${gameArt(id)}</div>
        <div><div class="t h">${g.title}</div><div class="d">${g.desc}</div>
          <div class="best num">${ICON.star}${starSum(id)} / ${LEVELS * 3}</div></div>
        <div class="arrow">›</div>
      </button>`).join('')}
    </div>`;
  // the cat answers every tap: a meow and a different little trick each time
  let trick = 0;
  const cat = app.querySelector('.mascot');
  cat.onanimationend = e => e.target === cat && e.animationName !== 'bob' && cat.classList.remove('boing', 'spin', 'wiggle');
  cat.onclick = () => {
    sfx.meow();
    const kind = ['boing', 'spin', 'wiggle'][trick++ % 3];
    cat.classList.remove('boing', 'spin', 'wiggle'); void cat.offsetWidth; cat.classList.add(kind);
    const h = document.createElement('i'); h.className = 'love'; h.textContent = ['♥', '★', '♪'][trick % 3];
    h.style.left = `${30 + Math.random() * 40}%`; cat.append(h); setTimeout(() => h.remove(), 1000);
  };
  tap(app.querySelector('#set'), () => go(settings));
  app.querySelectorAll('[data-game]').forEach(b => tap(b, () => go(() => hub(b.dataset.game))));
  tap(app.querySelector('#col'), () => go(collection));
  tap(app.querySelector('#daily'), () => go(daily));
}
// ---------------- settings ----------------
function settings() {
  const row = (id, title, desc, on) => `<div class="set-row">
      <div class="grow"><div class="mt">${title}</div><div class="d">${desc}</div></div>
      <button class="switch${on ? ' on' : ''}" id="${id}" role="switch" aria-checked="${on}" aria-label="${title}"><i></i></button></div>`;
  app.innerHTML = `
    <div class="top">${backBtn()}<div></div></div>
    <h2 class="screen-title h">${t('Ayarlar')}</h2>
    <div class="settings panel">
      ${row('sw-sound', t('Ses efektleri'), t('Dokunma, eşleşme ve oyun sesleri'), sound.on)}
      ${row('sw-voice', t('Sesli anlatım'), t('Renkleri, siparişleri ve görevleri sesli okur'), voiceOn())}
      ${row('sw-notif', t('Hatırlatıcılar'), t('Günlük görevler için akşam bildirimi'), notifOn())}
      <div class="set-row">
        <div class="grow"><div class="mt">${t('Dil')}</div></div>
        <div class="lang-seg">${[['tr', 'Türkçe'], ['en', 'English']].map(([k, n]) => `<button class="seg-btn${lang() === k ? ' on' : ''}" data-lang="${k}">${n}</button>`).join('')}</div></div>
      <div class="set-row">
        <div class="grow"><div class="mt">${t('Tüm bölümler')}</div><div class="d">${isFull() ? t('Açık, teşekkürler!') : t('Daha önce satın aldıysanız geri yükleyin')}</div></div>
        ${isFull() ? '' : `<button class="btn" id="restore">${t('Geri yükle')}</button>`}</div>
      <div class="set-row">
        <div class="grow"><div class="mt">${t('İlerlemeyi sıfırla')}</div><div class="d">${t('Yıldızlar, rekorlar, görevler ve seçimler silinir')}</div></div>
        <button class="btn danger" id="reset">${t('Sıfırla')}</button></div>
    </div>
    <p class="tagline small">Purrville · ${t('sürüm')} 1.0</p>`;
  wireBack();
  app.querySelector('#sw-sound').onclick = () => { sound.toggle(); sfx.tap(); go(settings, true); };
  app.querySelector('#sw-voice').onclick = () => { localStorage.setItem('voice', String(!voiceOn())); sfx.tap(); speak(t('Sesli anlatım açık')); go(settings, true); };
  app.querySelector('#sw-notif').onclick = () => parentGate(() => { localStorage.setItem('notif', String(!notifOn())); scheduleReminders(!!dailyState().chest, true); go(settings, true); });
  app.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { localStorage.setItem('lang', b.dataset.lang); location.reload(); });
  const rs = app.querySelector('#restore');
  if (rs) rs.onclick = async () => { rs.disabled = true; rs.textContent = '…'; const ok = await restore(); ok ? go(settings, true) : (rs.textContent = t('Bulunamadı')); };
  const reset = app.querySelector('#reset');
  reset.onclick = () => parentGate(() => {
    const keep = { sound: localStorage.getItem('sound'), notif: localStorage.getItem('notif'), voice: localStorage.getItem('voice'), full: localStorage.getItem('full'), lang: localStorage.getItem('lang') };
    localStorage.clear();
    Object.entries(keep).forEach(([k, v]) => v !== null && localStorage.setItem(k, v));
    applyBack(); sfx.wrong();
    reset.textContent = t('Sıfırlandı'); reset.disabled = true;
  });
}

const dailyDone = () => { const st = dailyState(); return dailyMissions(st.day).filter((m, i) => (st.progress[i] || 0) >= m.goal).length; };

// ---------------- how to play (wordless demo + voice) ----------------
const HOWTO = {
  memory: t('Resimlere iyi bak. Kartlar kapanınca aynı iki resmi bul!'),
  pizza: t('Fişteki pizzayı yap: sos, peynir ve malzemeler. Sonra fırına ver!'),
  simon: t('Yanan resimleri izle. Sonra aynı sırayla dokun!'),
  paint: t('Boya tüplerine dokun. Kâsede istenen rengi yap!'),
};
function howTo(game) {
  save(`tut:${game}`, true);
  const o = document.createElement('div');
  o.className = 'overlay';
  o.innerHTML = `<div class="result panel howto">
      <div class="demo demo-${game}"><div class="thumb big" style="background:${GAMES[game].tint}">${gameArt(game)}</div><span class="hand">${ICON.hand}</span></div>
      <p class="h">${HOWTO[game]}</p>
      <div class="actions"><button class="btn" id="again" aria-label="${t('Tekrar dinle')}">${CI.speaker}</button><button class="btn primary" id="ok">${ICON.play}${t('Başla')}</button></div>
    </div>`;
  document.body.append(o);
  speak(HOWTO[game]);
  o.querySelector('#again').onclick = () => speak(HOWTO[game]);
  o.querySelector('#ok').onclick = () => { sfx.tap(); speak(''); o.remove(); };
}

// grown-ups only: a sum a 5-year-old cannot do, typed on a keypad
function parentGate(onOk) {
  const a = 4 + Math.floor(Math.random() * 6), b = 5 + Math.floor(Math.random() * 5), ans = String(a + b);
  let typed = '';
  const o = document.createElement('div');
  o.className = 'overlay';
  o.innerHTML = `<div class="result panel gate">
      <h2 class="h">${t('Ebeveyn onayı')}</h2><p class="d">${t('Devam etmek için işlemi çözün')}</p>
      <div class="q h num">${a} + ${b} = <span id="ans">?</span></div>
      <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button class="btn num" data-n="${n}">${n}</button>`).join('')}</div>
      <button class="btn" id="cancel">${t('Vazgeç')}</button></div>`;
  document.body.append(o);
  o.querySelector('#cancel').onclick = () => o.remove();
  o.querySelector('.keypad').onclick = e => {
    const k = e.target.closest('[data-n]');
    if (!k) return;
    sfx.tap(); typed += k.dataset.n;
    o.querySelector('#ans').textContent = typed;
    if (typed.length < ans.length) return;
    if (typed === ans) { o.remove(); onOk(); return; }
    typed = ''; sfx.wrong();
    const q = o.querySelector('.q'); q.classList.remove('shake'); void q.offsetWidth; q.classList.add('shake');
    setTimeout(() => { if (!typed) o.querySelector('#ans').textContent = '?'; }, 500);
  };
}

// one-time unlock of every level; the purchase itself sits behind the parent gate
function paywall(onDone) {
  const o = document.createElement('div');
  o.className = 'overlay';
  o.innerHTML = `<div class="result panel paywall">
      <div class="pw-ico">${ICON.chest}</div>
      <h2 class="h">${t('Tüm bölümleri aç')}</h2>
      <p class="d">${t('Her oyunda 50 yeni bölüm, toplam 200 bölüm. Tek seferlik ödeme: reklam yok, abonelik yok.')}</p>
      <p class="d err" hidden></p>
      <div class="actions"><button class="btn" id="cancel">${t('Vazgeç')}</button><button class="btn primary" id="buy">${t('Tümünü Aç')} <span class="num" id="price"></span></button></div>
    </div>`;
  document.body.append(o);
  price().then(p => { const e = o.querySelector('#price'); if (e) e.textContent = p; });
  tap(o.querySelector('#cancel'), () => o.remove());
  tap(o.querySelector('#buy'), () => parentGate(async () => {
    const err = o.querySelector('.err');
    try {
      if (await buyFull()) { o.remove(); sfx.win(); onDone(); return; }
      err.textContent = t('Ödeme bekleniyor. Onaylanınca bölümler açılır.');
    } catch { err.textContent = t('Satın alma tamamlanamadı.'); }
    err.hidden = false;
  }));
}

// ---------------- daily missions screen ----------------
const mText = m => t(m.tpl, { g: m.goal });
const missionGame = t => /memory|pairs/.test(t) ? 'memory' : /pizza/.test(t) ? 'pizza' : /simon|rounds/.test(t) ? 'simon' : /paint|colors|pastel/.test(t) ? 'paint' : null;
function daily() {
  const st = dailyState(), ms = dailyMissions(st.day);
  const now = new Date(), midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const hours = Math.ceil((midnight - now) / 3600000);
  const got = ms.filter((m, i) => st.claimed[i]).length, ready = chestReady(st, ms);
  app.innerHTML = `
    <div class="top">${backBtn()}<div class="pill num">${ICON.star}${totalStars()}</div></div>
    <h2 class="screen-title h">${t('Günlük Görevler')}</h2>
    <p class="tagline">${t('Her gün {n} yeni görev · yenilenmesine {h} saat var', { n: DAILY_COUNT, h: hours })}</p>
    <div class="missions">
      <div class="chest panel${st.chest ? ' opened' : ready ? ' ready' : ''}">
        <div class="chest-ico">${ICON.chest}</div>
        <div class="grow"><div class="mt">${t('Günün Sandığı')}</div>
          <div class="progress"><i style="width:${got / DAILY_COUNT * 100}%"></i></div>
          <div class="d num">${st.chest ? t('Açıldı, yarın yine gel!') : t('Tüm ödülleri al: {a} / {b}', { a: got, b: DAILY_COUNT })}</div></div>
        ${st.chest ? `<div class="claimed">${t('Alındı')}</div>`
          : `<button class="btn ${ready ? 'primary claim' : 'reward'}" id="chest" ${ready ? '' : 'disabled'}>${ICON.star}+${CHEST_REWARD}</button>`}
      </div>
      ${ms.map((m, i) => {
        const p = st.progress[i] || 0, done = p >= m.goal, claimed = st.claimed[i];
        const mg = missionGame(m.type);
        return `<div class="mission panel${claimed ? ' got' : ''}" data-say="${mText(m)}">
          <div class="m-ico" ${mg ? `style="background:${GAMES[mg].tint}"` : ''}>${mg ? gameArt(mg) : ICON.starBig}<b class="num">×${m.goal}</b></div>
          <div class="grow"><div class="mt">${mText(m)}</div>
            <div class="progress"><i style="width:${p / m.goal * 100}%"></i></div>
            <div class="d num">${p} / ${m.goal}</div></div>
          ${claimed ? `<div class="claimed">${t('Alındı')}</div>`
            : `<button class="btn ${done ? 'primary claim' : 'reward'}" data-i="${i}" ${done ? '' : 'disabled'}>${ICON.star}+${MISSION_REWARD}</button>`}
        </div>`;
      }).join('')}
    </div>`;
  wireBack();
  app.querySelectorAll('[data-say]').forEach(r => r.addEventListener('click', e => { if (!e.target.closest('button')) speak(r.dataset.say); }));
  const claim = (mark, reward) => { const s2 = dailyState(); if (!mark(s2)) return; save('daily', s2); save('bonus', load('bonus', 0) + reward); sfx.win(); scheduleReminders(!!s2.chest); go(daily, true); };
  app.querySelectorAll('.mission .claim').forEach(b => b.addEventListener('click', () =>
    claim(s2 => !s2.claimed[b.dataset.i] && (s2.claimed[b.dataset.i] = true), MISSION_REWARD)));
  app.querySelector('#chest')?.addEventListener('click', () =>
    claim(s2 => !s2.chest && chestReady(s2, ms) && (s2.chest = true), CHEST_REWARD));
}

// ---------------- game hub: adventure or special mode ----------------
function hub(game) {
  const g = GAMES[game];
  const done = stars(game).filter(s => s > 0).length;
  app.innerHTML = `
    <div class="top">${backBtn()}<button class="icon-btn help" id="help" aria-label="${t('Nasıl oynanır')}">${CI.help}</button></div>
    <div class="hub-head"><div class="thumb big" style="background:${g.tint}">${gameArt(game)}</div>
      <h2 class="screen-title h">${g.title}</h2></div>
    <button class="game-card panel" id="adv" style="--strip:#e6fcf5">
      <div class="thumb">${ICON.starBig}</div>
      <div class="grow"><div class="t h">${t('Macera')}</div><div class="d">${t('{n} bölüm, gittikçe zorlaşıyor', { n: LEVELS })}</div>
        <div class="progress"><i style="width:${done / LEVELS * 100}%"></i></div>
        <div class="d num">${t('{a} / {b} bölüm', { a: done, b: LEVELS })}</div></div>
      <div class="arrow">›</div>
    </button>
    <button class="game-card panel" id="mode" style="--strip:#fff4cc">
      <div class="thumb">${ICON.cup}</div>
      <div class="grow"><div class="t h">${g.mode}</div><div class="d">${g.modeDesc}</div>
        <div class="best num">${t('Rekor: {n}', { n: record(game) })}</div></div>
      <div class="arrow">›</div>
    </button>`;
  wireBack();
  app.querySelector('#help').onclick = () => { sfx.tap(); howTo(game); };
  if (!load(`tut:${game}`, false)) howTo(game); else speak(g.title);
  tap(app.querySelector('#adv'), () => go(() => levelMap(game)));
  tap(app.querySelector('#mode'), () => go(() => play(game, { special: true })));
}

// ---------------- level map ----------------
function levelMap(game) {
  const s = stars(game);
  const nextN = Array.from({ length: LEVELS }, (_, i) => i + 1).find(n => !s[n - 1]);
  app.innerHTML = `
    <div class="top">${backBtn()}<div class="pill num">${ICON.star}${starSum(game)} / ${LEVELS * 3}</div></div>
    <h2 class="screen-title h">${t('Macera')}</h2>
    <div class="map">${Array.from({ length: LEVELS }, (_, i) => {
      const n = i + 1, open = unlocked(s, n), paid = paidLevel(n);
      return `<button class="lvl${open && !paid ? '' : ' locked'}${paid ? ' paid' : ''}${n === nextN ? ' next' : ''}" data-n="${n}" ${open || paid ? '' : 'disabled'} aria-label="${t('Bölüm {n}', { n })}">
        ${open && !paid ? `<b class="h num">${n}</b>${starRow(s[i] || 0)}` : ICON.lockBadge}</button>`;
    }).join('')}</div>`;
  wireBack();
  app.querySelectorAll('.lvl:not(.locked)').forEach(b => tap(b, () => go(() => play(game, { level: +b.dataset.n }))));
  app.querySelectorAll('.lvl.paid').forEach(b => tap(b, () => paywall(() => go(() => levelMap(game), true))));
  app.querySelector('.lvl.next')?.scrollIntoView({ block: 'center' });
}

const play = (game, mode) => ({ memory, pizza, simon, paint })[game](mode);

// ---------------- collection ----------------
function collection() {
  const total = totalStars();
  const section = (title, desc, items, key, swatch, cost = BACKS) => {
    const sel = load(key, 0);
    return `<div class="col-head"><div class="label">${title}</div><div class="col-desc">${desc}</div></div>
      <div class="backs">${items.map((b, i) => {
        const open = total >= cost[i];
        return `<button class="back-item panel${i === sel ? ' on' : ''}" data-key="${key}" data-i="${i}" ${open ? '' : 'disabled'}>
          ${swatch(b, open)}
          <div class="h">${t(b.name)}</div><div class="d num">${open ? (i === sel ? t('Seçili') : t('Seç')) : `${ICON.star}${cost[i]}`}</div></button>`;
      }).join('')}</div>`;
  };
  app.innerHTML = `
    <div class="top">${backBtn()}<div class="pill num">${ICON.star}${total}</div></div>
    <h2 class="screen-title h">${t('Koleksiyon')}</h2>
    <p class="tagline">${t('Bölümlerden yıldız topla, oyunlarını süsle')}</p>
    <div class="col-scroll">
      ${section(t('Kedinin kıyafetleri'), t('Ana sayfadaki kedi bunu giyer'), COSTUMES, 'outfit',
        (c, open) => `<div class="swatch round cat-sw">${open ? catSVG(COSTUMES.indexOf(c)) : ICON.lockBadge}</div>`, COSTUME_COST)}
      ${section(t('Kart arkaları'), t('Hafıza oyununda kartların arkası böyle görünür'), CARD_BACKS, 'back',
        (b, open) => `<div class="swatch" style="background:${b.css}">${open ? emblemSVG(b) : ICON.lockBadge}</div>`)}
      ${section(t('Pizza tahtaları'), t('Pizza Atölyesi’nde pizzan bu tahtada hazırlanır'), BOARDS, 'board',
        (b, open) => `<div class="swatch round board-sw" style="background:${b.bg} center / 100% 100%">${open ? `<div class="mini-pizza">${pizzaSVG({ sauce: 'tomato', cheese: true, toppings: ['pepperoni', 'olive'] }, true)}</div>` : ICON.lockBadge}</div>`)}
    </div>`;
  wireBack();
  app.querySelectorAll('.back-item:not([disabled])').forEach(b => tap(b, () => {
    save(b.dataset.key, +b.dataset.i); applyBack();
    const y = app.querySelector('.col-scroll').scrollTop;
    go(collection, true);
    app.querySelector('.col-scroll').scrollTop = y;
  }));
}

// ---------------- shared overlays ----------------
if (import.meta.env.DEV) window.__result = (...a) => result(...a); // shortcut: dev-only hook for layout screenshots
function result({ title, stars: st, rows, record: rec, onAgain, onNext, missions = [] }) {
  st || rec?.score ? sfx.win() : sfx.wrong();
  const o = document.createElement('div');
  o.className = 'overlay';
  o.innerHTML = `<div class="result panel">
      <h2 class="h">${title}</h2>
      ${rec ? `<div class="big-score h num">${rec.score}</div>${rec.isNew ? `<div class="new-rec">${t('Yeni rekor!')}</div>` : ''}` : starRow(st, true)}
      <div class="info panel">${rows.map(([k, v]) => `<div class="info-row"><span>${k}</span><b class="num">${v}</b></div>`).join('')}</div>
      ${missions.map(m => `<div class="mission-done">${ICON.gift}<span>${t('Görev tamamlandı: {m}', { m: mText(m) })}</span></div>`).join('')}
      <div class="actions${onNext ? ' three' : ''}">
        ${onNext ? `<button class="btn sq" id="menu" aria-label="${t('Menü')}">${CI.home}</button><button class="btn sq" id="again" aria-label="${t('Tekrar')}">${CI.replay}</button>`
          : `<button class="btn" id="menu">${CI.home}${t('Menü')}</button><button class="btn primary" id="again">${CI.replay}${t('Tekrar')}</button>`}
        ${onNext ? `<button class="btn primary" id="next">${t('Sonraki')}${CI.next}</button>` : ''}</div>
    </div>`;
  document.body.append(o);
  speak(title);
  tap(o.querySelector('#menu'), () => history.back());
  tap(o.querySelector('#again'), onAgain);
  onNext && tap(o.querySelector('#next'), onNext);
}

// adventure result: saves the best stars and unlocks the next level when passed
function levelResult(game, n, st, rows, title) {
  st = gentleStars(n, st);
  const s = stars(game);
  if (st > (s[n - 1] || 0)) { s[n - 1] = st; save(`stars:${game}`, s); }
  const missions = st ? [...track(`level:${game}`), ...track('level:any'), ...(st === 3 ? track('three') : [])] : [];
  result({ missions,
    title: st ? title : t('Tekrar dene!'), stars: st, rows: [[t('Bölüm'), n], ...rows],
    onAgain: () => go(() => play(game, { level: n }), true),
    onNext: st && n < LEVELS ? () => { const nx = () => go(() => play(game, { level: n + 1 }), true); paidLevel(n + 1) ? paywall(nx) : nx(); } : null,
  });
}

function recordResult(game, score, rows, title) {
  const isNew = score > record(game);
  if (isNew) save(`rec:${game}`, score);
  result({ title, rows, record: { score, isNew }, missions: track(`run:${game}`, score), onAgain: () => go(() => play(game, { special: true }), true) });
}

// a countdown in the status line above the board, so it never covers a card the child must memorize
function countdown(el, label, secs, done) {
  let n = secs, t;
  const tick = () => {
    if (n === 0) { el.textContent = ''; done(); return; }
    el.textContent = `${label} ${n--}`;
    sfx.tick();
    t = setTimeout(tick, 1000);
  };
  tick();
  return () => { clearTimeout(t); el.textContent = ''; };
}

// ---------------- memory ----------------
function memory({ level, special }) {
  let board = 0, totalPairs = 0, secs = special ? 45 : 0, timer, stopCount = () => {}, dead = false;
  const cfg0 = special ? rushBoard(0) : memoryLevel(level);

  app.innerHTML = `
    <div class="hud">${backBtn()}
      ${stat(special ? 'cards' : 'flag', '#845ef7', special ? t('Masa') : t('Bölüm'), 'lv', special ? 1 : level)}
      ${stat('clock', '#13b5a9', special ? t('Kalan') : t('Süre'), 'tm', fmt(secs))}
      ${stat(special ? 'check' : 'hand', '#ff7a45', special ? t('Çift') : t('Hamle'), 'mv', 0)}
    </div>
    <div class="simon-status h watch" id="say"></div>
    <div class="board-wrap"><div class="board"></div></div>`;
  wireBack();
  const $ = s => app.querySelector(s);
  const boardEl = $('.board');
  let cfg = cfg0;
  const fit = () => {
    const wrap = $('.board-wrap');
    if (!wrap) return;
    const rows = cfg.pairs * 2 / cfg.cols, gap = 8;
    const size = Math.floor(Math.min((wrap.clientWidth - gap * (cfg.cols - 1)) / cfg.cols, (wrap.clientHeight - gap * (rows - 1)) / rows, 130));
    boardEl.style.cssText = `--cols:${cfg.cols};--size:${size}px;--gap:${gap}px`;
  };
  addEventListener('resize', fit);
  cleanup = () => { dead = true; stopCount(); clearInterval(timer); removeEventListener('resize', fit); };

  let deck, first, lock, found, moves;
  const startTimer = () => {
    clearInterval(timer);
    timer = setInterval(() => {
      secs += special ? -1 : 1;
      $('#tm').textContent = fmt(secs);
      if (special && secs <= 5 && secs > 0) sfx.tick();
      if (special && secs <= 0) {
        clearInterval(timer); lock = true; dead = true; // stop pending flip-backs from unlocking the board
        recordResult('memory', board, [[t('Temizlenen masa'), board], [t('Bulunan çift'), totalPairs]], t('Süre bitti!'));
      }
    }, 1000);
  };

  const deal = () => {
    cfg = special ? rushBoard(board) : cfg0;
    deck = makeDeck(Object.keys(PICTURES), cfg.pairs);
    first = null; lock = true; found = 0; moves = 0;
    boardEl.innerHTML = deck.map((p, i) => `
      <button class="card open" data-i="${i}" aria-label="${t('Kart')}">
        <div class="inner"><div class="face back"></div><div class="face front">${pictureSVG(p)}</div></div>
      </button>`).join('');
    fit();
    speak(t('Resimleri ezberle!'));
    stopCount = countdown($('#say'), t('Ezberle!'), cfg.preview, () => {
      boardEl.querySelectorAll('.card').forEach(c => c.classList.remove('open'));
      sfx.flip(); lock = false; startTimer();
    });
  };

  boardEl.onclick = e => {
    const c = e.target.closest('.card');
    if (!c || lock || c.classList.contains('open') || c.classList.contains('matched')) return;
    c.classList.add('open'); sfx.flip();
    if (!first) { first = c; return; }
    moves++;
    if (!special) $('#mv').textContent = moves;
    const a = first; first = null;
    if (deck[a.dataset.i] !== deck[c.dataset.i]) {
      lock = true;
      [a, c].forEach(x => x.classList.add('wrong'));
      sfx.wrong();
      setTimeout(() => { [a, c].forEach(x => x.classList.remove('open', 'wrong')); if (!dead) lock = false; }, 850);
      return;
    }
    [a, c].forEach(x => { x.classList.remove('open'); x.classList.add('matched'); });
    found++; totalPairs++; track('pairs');
    if (special) $('#mv').textContent = totalPairs;
    sfx.match();
    if (found < cfg.pairs) return;
    clearInterval(timer); lock = true;
    if (special) {
      board++; secs += cfg.bonus;
      $('#lv').textContent = board + 1; $('#tm').textContent = fmt(secs);
      setTimeout(() => !dead && deal(), 700);
    } else {
      setTimeout(() => !dead && levelResult('memory', level, memoryStars(moves, cfg.pairs), [[t('Hamle'), moves], [t('Süre'), fmt(secs)]], t('Tebrikler!')), 500);
    }
  };
  deal();
}

// ---------------- pizza ----------------
const OPENER = { tomato: [t('Domates soslu, peynirli bir pizza lütfen!'), t('Domates soslu bir pizza lütfen, peynir olmasın!')], cream: [t('Kremalı, peynirli bir pizza lütfen!'), t('Kremalı bir pizza lütfen, peynir olmasın!')], pesto: [t('Pesto soslu, peynirli bir pizza lütfen!'), t('Pesto soslu bir pizza lütfen, peynir olmasın!')] };
const orderText = o => [t(OPENER[o.sauce][o.cheese ? 0 : 1]), ...toppingLine(lang(), [...new Set(o.toppings)])];

function pizza({ level, special }) {
  document.body.dataset.scene = 'kitchen';
  const lv = special ? null : pizzaLevel(level);
  let idx = 0, correct = 0, lives = 3, cfg, order, pz, left, timer, peekT, busy, dead = false;

  app.innerHTML = `
    <div class="hud">${backBtn()}
      ${stat('ticket', '#ff7a45', special ? t('Servis') : t('Sipariş'), 'oi')}
      ${stat(special ? 'heart' : 'check', special ? '#ff5a7a' : '#2fb35b', special ? t('Can') : t('Doğru'), 'ok')}
      ${stat('clock', '#13b5a9', t('Süre'), 'tm', '—')}
    </div>
    <div class="ticket panel"><div class="body"></div><div class="timebar"><i></i></div></div>
    <div class="table"><div class="pizza-big"></div></div>
    <div class="tray panel">
      <span class="rl">${t('Sos ve peynir')}</span><div class="row">${SAUCES.map(s => `<button class="chip" data-sauce="${s}" aria-label="${SAUCE_TR[s]}">${sauceIcon(s)}</button>`).join('')}
        <button class="chip" data-cheese aria-label="${t('Peynir')}">${cheeseIcon()}</button></div>
      <span class="rl">${t('Malzeme')}</span><div class="row">${TOPPINGS.map(t => `<button class="chip" data-top="${t}" aria-label="${TOP_TR[t]}">${toppingIcon(t)}</button>`).join('')}</div>
    </div>
    <div class="actions-row"><button class="btn" id="clr">${CI.eraser}${t('Temizle')}</button><button class="btn primary" id="bake">${CI.flame}${t('Fırına ver')}</button></div>`;
  wireBack();
  const $ = s => app.querySelector(s);
  const hearts = () => $('#ok').innerHTML = special
    ? `<span class="hearts">${[0, 1, 2].map(i => `<i class="${i < lives ? 'on' : ''}">${ICON.heart}</i>`).join('')}</span>` : correct;

  const ticket = hidden => $('.ticket .body').innerHTML = `
    ${hidden ? '<div class="hidden-order">?</div>' : `<div class="mini">${pizzaSVG(order, true)}</div>`}
    <div><div class="tag">${t('Sipariş')}</div><ul>${hidden ? `<li class="h" style="font-size:19px">${t('Siparişi hatırla!')}</li>` : `
      <li>${sauceIcon(order.sauce)}${SAUCE_TR[order.sauce]}</li>
      ${order.cheese ? `<li>${cheeseIcon()}${t('Peynir')}</li>` : `<li style="color:var(--muted)">${t('Peynirsiz')}</li>`}
      ${order.toppings.map(t => `<li>${toppingIcon(t)}${TOP_TR[t]}</li>`).join('')}`}</ul></div>`;

  const draw = (fresh = '') => {
    $('.pizza-big').innerHTML = pizzaSVG(pz, false, fresh);
    app.querySelectorAll('[data-sauce]').forEach(b => b.classList.toggle('on', b.dataset.sauce === pz.sauce));
    $('[data-cheese]').classList.toggle('on', pz.cheese);
    app.querySelectorAll('[data-top]').forEach(b => b.classList.toggle('on', pz.toppings.includes(b.dataset.top)));
  };

  const next = () => {
    if (special ? lives === 0 : idx === lv.orders) {
      return special
        ? recordResult('pizza', correct, [[t('Doğru pizza'), correct], [t('Toplam sipariş'), idx]], t('Servis bitti!'))
        : levelResult('pizza', level, pizzaStars(correct, lv.orders), [[t('Doğru sipariş'), `${correct}/${lv.orders}`]], correct === lv.orders ? t('Usta şef!') : t('Bölüm geçildi!'));
    }
    cfg = special ? endlessOrder(idx) : lv;
    order = makeOrder(cfg);
    pz = { sauce: null, cheese: false, toppings: [] };
    busy = false;
    idx++;
    $('#oi').textContent = special ? idx : `${idx}/${lv.orders}`;
    hearts(); ticket(false); draw(); speak(orderText(order));
    enter($('.ticket'), 'slide-in'); enter($('.pizza-big'), 'roll-in');
    if (cfg.peek) peekT = setTimeout(() => ticket(true), cfg.peek * 1000);
    $('#tm').textContent = cfg.time || '—';
    $('.timebar').hidden = !cfg.time;
    if (cfg.time) {
      left = cfg.time;
      setBar(1, false);
      requestAnimationFrame(() => requestAnimationFrame(() => setBar((left - 1) / cfg.time, true)));
      timer = setInterval(() => {
        $('#tm').textContent = --left;
        setBar(Math.max(0, left - 1) / cfg.time, true);
        if (left <= 5) sfx.tick();
        if (left === 0) serve();
      }, 1000);
    }
  };

  // replay a one-shot CSS animation on an element
  const enter = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const setBar = (f, animate) => {
    const i = $('.timebar i');
    i.style.transition = animate ? 'width 1s linear, background .3s' : 'none';
    i.style.width = `${f * 100}%`;
    i.classList.toggle('low', f <= 0.3);
  };

  const serve = () => {
    if (busy) return;
    busy = true; clearInterval(timer); clearTimeout(peekT);
    const ok = samePizza(order, pz);
    if (ok) { correct++; track('pizzas'); } else if (special) lives--;
    sfx.bake();
    enter($('.pizza-big'), 'bake');
    setTimeout(() => !dead && ($('.pizza-big').innerHTML = pizzaSVG(pz, true)), 380);
    setTimeout(() => {
      if (dead) return;
      ticket(false); hearts();
      ok ? sfx.match() : sfx.wrong(); speak(ok ? t('Harika!') : t('Olmadı, fişe tekrar bak'));
      $('.table').insertAdjacentHTML('beforeend', `<div class="verdict h ${ok ? 'ok' : 'bad'}">${ok ? t('Harika!') : t('Olmadı')}</div>
        <div class="steam"><i></i><i></i><i></i></div>`);
    }, 760);
    setTimeout(() => { if (dead) return; $('.verdict')?.remove(); $('.steam')?.remove(); next(); }, 1750);
  };

  $('.tray').onclick = e => {
    const b = e.target.closest('.chip');
    if (!b || busy) return;
    sfx.tap();
    let fresh = '';
    if (b.dataset.sauce) { pz.sauce = pz.sauce === b.dataset.sauce ? null : b.dataset.sauce; fresh = pz.sauce && 'sauce'; }
    else if ('cheese' in b.dataset) { pz.cheese = !pz.cheese; fresh = pz.cheese && 'cheese'; }
    else {
      const t = b.dataset.top, has = pz.toppings.includes(t);
      pz.toppings = has ? pz.toppings.filter(x => x !== t) : [...pz.toppings, t];
      fresh = has ? '' : t;
    }
    draw(fresh);
  };
  $('#clr').onclick = () => { if (busy) return; sfx.tap(); pz = { sauce: null, cheese: false, toppings: [] }; draw(); };
  $('#bake').onclick = serve;
  cleanup = () => { dead = busy = true; clearInterval(timer); clearTimeout(peekT); };
  next();
}

// ---------------- simon (Sırayla Hatırla) ----------------
function simon({ level, special }) {
  const cfg = special ? SIMON_ENDLESS : simonLevel(level);
  const pics = shuffle(Object.keys(PICTURES)).slice(0, cfg.pads);
  const cols = cfg.pads === 4 ? 2 : 3;
  let seq = [], idx = 0, mistakes = 0, lock = true, dead = false;
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(() => !dead && fn(), ms));
  cleanup = () => { dead = true; timers.forEach(clearTimeout); };

  app.innerHTML = `
    <div class="hud">${backBtn()}
      ${stat(special ? 'star' : 'flag', '#845ef7', special ? t('Mod') : t('Bölüm'), '', special ? '∞' : level)}
      ${stat('steps', '#22b8cf', t('Adım'), 'st')}
      ${stat(special ? 'cup' : 'heart', special ? '#f2b70c' : '#ff5a7a', special ? t('Rekor') : t('Can'), 'lf')}
    </div>
    <div class="simon-status h" id="say"></div>
    <div class="board-wrap simon-wrap"><div class="pads" style="--cols:${cols};--ratio:${cols / (cfg.pads / cols)}">${pics.map((p, i) => `
      <button class="pad" data-i="${i}" style="--c:${PAD_COLORS[i]}" aria-label="${t('Kutu {n}', { n: i + 1 })}">${pictureSVG(p)}</button>`).join('')}</div></div>`;
  wireBack();
  const $ = s => app.querySelector(s);
  const pads = [...app.querySelectorAll('.pad')];
  const hud = () => {
    $('#st').textContent = special ? seq.length : `${seq.length}/${cfg.length}`;
    $('#lf').innerHTML = special ? record('simon')
      : `<span class="hearts">${[0, 1, 2].map(i => `<i class="${i < 3 - mistakes ? 'on' : ''}">${ICON.heart}</i>`).join('')}</span>`;
  };
  const say = (t0, cls = '') => { const e = $('#say'); e.textContent = tr(t0); e.className = `simon-status h ${cls}`; speak(tr(t0).replace('...', '')); };
  const flash = (i, ms) => {
    pads[i].classList.add('lit'); sfx.note(i);
    later(() => pads[i].classList.remove('lit'), ms);
  };

  const playSeq = () => {
    lock = true; idx = 0; hud(); say('İzle...', 'watch');
    seq.forEach((p, k) => later(() => flash(p, cfg.speed * 0.7), 700 + k * cfg.speed));
    later(() => { lock = false; say('Sıra sende!', 'go'); }, 700 + seq.length * cfg.speed);
  };
  const nextRound = () => { seq = extendSeq(seq, cfg.pads); playSeq(); };

  app.querySelector('.pads').onclick = e => {
    const b = e.target.closest('.pad');
    if (!b || lock) return;
    const i = +b.dataset.i;
    flash(i, 220);
    if (i === seq[idx]) {
      if (++idx < seq.length) return;
      lock = true; track('rounds');
      if (seq.length >= cfg.length) {
        say('Harika!', 'go');
        return later(() => levelResult('simon', level, simonStars(mistakes), [[t('Hata'), mistakes], [t('Sıra uzunluğu'), seq.length]], t('Süper hafıza!')), 600);
      }
      say('Harika!', 'go');
      return later(nextRound, 750);
    }
    lock = true; mistakes++;
    sfx.wrong();
    b.classList.add('shake'); later(() => b.classList.remove('shake'), 450);
    hud();
    if (special) {
      say('Olmadı!', 'bad');
      return later(() => recordResult('simon', seq.length - 1, [[t('Ulaşılan adım'), seq.length - 1]], t('Sıra bitti!')), 900);
    }
    if (mistakes >= 3 && level > GENTLE) {
      say('Olmadı!', 'bad');
      return later(() => levelResult('simon', level, 0, [[t('Hata'), mistakes]], ''), 900);
    }
    say('Tekrar izle', 'bad');
    later(playSeq, 1000);
  };

  nextRound();
}

// ---------------- paint (Renk Sihirbazı) ----------------
function paint({ level, special }) {
  const cfg = special ? PAINT_RUSH : paintLevel(level);
  let target, last, counts = {}, done = 0, mistakes = 0, busy = false, dead = false, left = cfg.time, timer;
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(() => !dead && fn(), ms));
  cleanup = () => { dead = true; timers.forEach(clearTimeout); clearInterval(timer); };

  app.innerHTML = `
    <div class="hud">${backBtn()}
      ${stat(special ? 'star' : 'flag', '#845ef7', special ? t('Mod') : t('Bölüm'), '', special ? '∞' : level)}
      ${stat('drop', '#ff7a45', t('Renk'), 'pc')}
      ${stat(special ? 'clock' : 'heart', special ? '#13b5a9' : '#ff5a7a', special ? t('Süre') : t('Can'), 'pl')}
    </div>
    <div class="target panel"></div>
    <div class="bowl-area">
      <div class="bowl">
        <svg viewBox="0 0 220 150" aria-hidden="true">
          <ellipse cx="110" cy="142" rx="70" ry="7" fill="#3b1f5c33"/>
          <path d="M14 52h192c0 50-40 88-96 88S14 102 14 52z" fill="#fff"/>
          <path d="M14 52h192c0 50-40 88-96 88S14 102 14 52z" fill="none" stroke="#3b1f5c1f" stroke-width="3"/>
          <ellipse cx="110" cy="52" rx="96" ry="24" fill="#f1e8f8" stroke="#e2d3ef" stroke-width="3"/>
          <ellipse id="liquid" cx="110" cy="56" rx="84" ry="18" fill="transparent"/>
          <ellipse cx="80" cy="50" rx="18" ry="4" fill="#fff" opacity=".35"/>
          <path d="M40 70q4 30 30 46" stroke="#f1e8f8" stroke-width="7" fill="none" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="drops" id="drops"></div>
      <div class="near"><div class="near-bar"><i id="nearbar"></i></div><b id="neartext" class="h"></b></div>
    </div>
    <div class="tubes panel">${PAINTS.map(p => `<button class="tube" data-p="${p}" aria-label="${PAINT_TR[p]}">${potSVG(PAINT_HEX[p])}<small>${PAINT_TR[p]}</small></button>`).join('')}</div>
    <div class="actions-row three"><button class="btn sq" id="undo" aria-label="${t('Geri al')}">${CI.undo}</button><button class="btn sq" id="empty" aria-label="${t('Boşalt')}">${CI.trash}</button><button class="btn primary" id="check">${CI.check}${t('Kontrol et')}</button></div>`;
  wireBack();
  const $ = s => app.querySelector(s);
  let history = [];
  const hud = () => {
    $('#pc').textContent = special ? done : `${done}/${cfg.targets}`;
    $('#pl').innerHTML = special ? left
      : `<span class="hearts">${[0, 1, 2].map(i => `<i class="${i < 3 - mistakes ? 'on' : ''}">${ICON.heart}</i>`).join('')}</span>`;
  };
  const total = () => Object.values(counts).reduce((a, v) => a + v, 0);
  const drawBowl = () => {
    $('#liquid').style.fill = mixColor(counts) || 'transparent';
    $('#drops').innerHTML = PAINTS.filter(p => counts[p]).map(p => `<span class="dcount">${dropSVG(PAINT_HEX[p])}<b class="num">${counts[p]}</b></span>`).join('')
      || `<span class="empty-hint">${t('Tüplere dokunup boya ekle')}</span>`;
    // live "how close" meter so kids can feel their way to the right mix
    const exact = total() > 0 && sameRecipe(target, counts);
    const c = exact ? 1 : Math.min(0.96, closeness(target, counts));
    $('#nearbar').style.width = `${Math.round(c * 100)}%`;
    $('#nearbar').className = exact ? 'full' : c >= 0.8 ? 'warm' : '';
    $('#neartext').textContent = !total() ? '' : exact ? t('Tam oldu!') : c >= 0.8 ? t('Çok yakın!') : c >= 0.5 ? t('Yaklaştın') : t('Uzak');
  };
  const showTarget = () => {
    $('.target').innerHTML = `
      <div class="swatch-big" style="background:${mixColor(target)}"></div>
      <div class="grow"><div class="tag">${t('Bu rengi yap')}</div><div class="tname h">${t(colorName(target))}</div>
        <div class="recipe">${PAINTS.filter(p => target[p]).map(p => cfg.hint === 'full'
          ? Array.from({ length: target[p] }, () => dropSVG(PAINT_HEX[p])).join('')
          : `${dropSVG(PAINT_HEX[p])}<b class="q">?</b>`).join('<i>+</i>')}</div></div>`;
  };
  const newTarget = () => {
    do target = cfg.pool[Math.floor(Math.random() * cfg.pool.length)]; while (cfg.pool.length > 1 && target === last);
    last = target; counts = {}; history = []; busy = false;
    showTarget(); drawBowl(); hud(); speak(t('{c} yap!', { c: t(colorName(target)) }));
    const tg = $('.target'); tg.classList.remove('slide-in'); void tg.offsetWidth; tg.classList.add('slide-in');
  };
  const verdict = (ok, text) => {
    $('.bowl-area').insertAdjacentHTML('beforeend', `<div class="verdict h ${ok ? 'ok' : 'bad'}">${text}</div>`);
    later(() => $('.bowl-area .verdict')?.remove(), 900);
  };
  const finish = () => {
    clearInterval(timer);
    special
      ? recordResult('paint', done, [[t('Tutturulan renk'), done]], t('Süre bitti!'))
      : levelResult('paint', level, simonStars(mistakes), [[t('Hata'), mistakes]], mistakes ? t('Güzel boyadın!') : t('Usta ressam!'));
  };

  $('.tubes').onclick = e => {
    const b = e.target.closest('.tube');
    if (!b || busy || total() >= cfg.maxDrops) return;
    const p = b.dataset.p;
    history.push(counts);
    counts = { ...counts, [p]: (counts[p] || 0) + 1 };
    sfx.drop();
    const d = document.createElement('div');
    d.className = 'falling'; d.innerHTML = dropSVG(PAINT_HEX[p]);
    $('.bowl-area').append(d);
    later(() => { d.remove(); drawBowl(); const bw = $('.bowl'); bw.classList.remove('splash'); void bw.offsetWidth; bw.classList.add('splash'); }, 330);
  };
  $('#empty').onclick = () => { if (busy) return; sfx.tap(); history = []; counts = {}; drawBowl(); };
  $('#undo').onclick = () => { if (busy || !history.length) return; sfx.tap(); counts = history.pop(); drawBowl(); };
  $('#check').onclick = () => {
    if (busy || !total()) return;
    busy = true;
    if (sameRecipe(target, counts)) {
      done++; speak(t('Harika!')); track('colors'); if (target.w) track('pastel'); sfx.match(); verdict(true, t('Harika!')); hud();
      if (!special && done >= cfg.targets) return later(finish, 900);
      return later(newTarget, 950);
    }
    sfx.wrong(); verdict(false, t('Biraz farklı!')); speak(t('Biraz farklı, tekrar dene'));
    if (!special) {
      mistakes++; hud();
      if (mistakes >= 3 && level > GENTLE) return later(finish, 900);
    }
    later(() => { busy = false; }, 900); // keep the mix so the child can fix it with Geri al
  };

  if (special) timer = setInterval(() => { left--; hud(); if (left <= 5 && left > 0) sfx.tick(); if (left <= 0) { busy = true; finish(); } }, 1000);
  newTarget();
}

document.documentElement.lang = lang();
document.body.dataset.scene = 'town';
applyBack();
scheduleReminders(!!dailyState().chest);
syncPurchase();
history.replaceState({}, '');
stack.push(home);
home();
