// Every sentence the game reads aloud, per language. tools/voice.mjs records each one;
// voice.js plays the recording and falls back to the phone's own voice for anything missing.
import { tl } from './i18n.js';
import { COLOR_NAMES, MISSION_TYPES, PAINT_TYPES } from './logic.js';

const STATIC = [
  'Resimlere iyi bak. Kartlar kapanınca aynı iki resmi bul!',
  'Fişteki pizzayı yap: sos, peynir ve malzemeler. Sonra fırına ver!',
  'Yanan resimleri izle. Sonra aynı sırayla dokun!',
  'Boya tüplerine dokun. Kâsede istenen rengi yap!',
  'Hafıza Kartları', 'Pizza Atölyesi', 'Sırayla Hatırla', 'Renk Sihirbazı',
  'Sıra sende!', 'Harika!', 'Olmadı!', 'Tekrar izle', 'Resimleri ezberle!', 'Olmadı, fişe tekrar bak',
  'Biraz farklı, tekrar dene', 'Sesli anlatım açık',
  'Tebrikler!', 'Usta şef!', 'Bölüm geçildi!', 'Süper hafıza!', 'Güzel boyadın!', 'Usta ressam!',
  'Süre bitti!', 'Servis bitti!', 'Sıra bitti!', 'Tekrar dene!',
  'Domates soslu, peynirli bir pizza lütfen!', 'Domates soslu bir pizza lütfen, peynir olmasın!', 'Kremalı, peynirli bir pizza lütfen!', 'Kremalı bir pizza lütfen, peynir olmasın!', 'Pesto soslu, peynirli bir pizza lütfen!', 'Pesto soslu bir pizza lütfen, peynir olmasın!',
];

// toppings are read as one flowing list ("sucuk, zeytin ve mantar.") from three clip shapes per topping
const TOP_WORDS = {
  tr: { pepperoni: 'sucuk', mushroom: 'mantar', olive: 'zeytin', pepper: 'biber', corn: 'mısır', tomatoSlice: 'domates' },
  en: { pepperoni: 'pepperoni', mushroom: 'mushrooms', olive: 'olives', pepper: 'peppers', corn: 'corn', tomatoSlice: 'tomatoes' },
};
// every topping is its own whole sentence, so no clip is a half-sentence glued to another
const SAY = { tr: w => `${w[0].toLocaleUpperCase('tr')}${w.slice(1)} ${/[eiöü][^aeıioöuü]*$/.test(w) ? 'de' : 'da'} olsun!`, en: w => `${w[0].toUpperCase()}${w.slice(1)} too!` };
export const toppingLine = (lng, list) => list.map(x => SAY[lng](TOP_WORDS[lng][x]));

export function phrases(lng) {
  const out = STATIC.map(s => tl(lng, s));
  out.push(tl(lng, 'İzle...').replace('...', ''));
  for (const c of [...Object.values(COLOR_NAMES), 'Gizemli renk']) out.push(tl(lng, '{c} yap!', { c: tl(lng, c) }));
  for (const m of [...MISSION_TYPES, ...PAINT_TYPES]) for (const g of m.goals) out.push(tl(lng, m.tpl, { g }));
  for (const w of Object.values(TOP_WORDS[lng])) out.push(SAY[lng](w));
  return [...new Set(out)];
}

// short stable file id for a sentence
export const clipId = text => {
  let h = 0x811c9dc5;
  for (const ch of text) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36);
};
