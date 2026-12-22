// Painted art: one transparent webp per picture in public/art/, cut from the Google Flow sheets by tools/slice-art.py.
export const PICTURES = ['apple', 'strawberry', 'watermelon', 'cherry', 'orange', 'carrot', 'sun', 'star', 'fish', 'balloon', 'cat', 'butterfly', 'dog', 'bunny', 'frog', 'owl', 'car', 'rocket', 'iceCream', 'flower', 'dino', 'ball', 'plane'];
export const artImg = name => `<img src="art/${name}.webp" alt="" draggable="false">`;

// absolute, because a url() inside a CSS variable would resolve against the stylesheet's folder
export const artURL = name => `url(${new URL(`art/${name}.webp`, document.baseURI)})`;

// card back designs, unlocked by stars (see BACKS in logic.js): design i is public/art/back-i.webp
export const CARD_BACKS = [{ name: 'Üzüm' }, { name: 'Roket' }, { name: 'Dondurma' }, { name: 'Dinozor' }, { name: 'Lavanta' }, { name: 'Futbol' }, { name: 'Kalp' }, { name: 'Araba' }, { name: 'Kelebek' }, { name: 'Robot' }, { name: 'Tekboynuz' }, { name: 'Gökkuşağı' }];
// pizza boards, unlocked the same way: board i is public/art/board-i.webp
export const BOARDS = [{ name: 'Ahşap' }, { name: 'Mermer' }, { name: 'Saha' }, { name: 'Çiçekli' }, { name: 'Uzay' }, { name: 'Kalpli' }];

// --- Pizza --------------------------------------------------------------

// drawn width of each topping on the 100-unit pizza
const TOPPING_SIZE = { pepperoni: 16, mushroom: 15, olive: 12, pepper: 16, corn: 14, tomatoSlice: 16 };

// fixed scatter so the same order always looks the same
function spots(type) {
  const seed = Object.keys(TOPPING_SIZE).indexOf(type);
  return Array.from({ length: 6 }, (_, i) => {
    const a = i * 2.4 + seed * 1.05;
    const r = 12 + ((i * 7 + seed * 5) % 4) * 6;
    return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r, (i * 53 + seed * 30) % 360];
  });
}

// `fresh` names the layer just added ('sauce', 'cheese' or a topping) so only it plays its entry animation
export function pizzaSVG({ sauce, cheese, toppings }, baked = false, fresh = '') {
  const layer = (name, size, cls = '') => `<image href="art/${name}.webp" x="${50 - size / 2}" y="${50 - size / 2}" width="${size}" height="${size}"${cls && ` class="${cls}"`}/>`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    ${layer(baked ? 'dough-baked' : 'dough', 100)}
    ${sauce ? layer(`sauce-${sauce}`, sauce === 'tomato' ? 90 : 80, fresh === 'sauce' ? 'spread' : '') : ''}
    ${cheese ? layer(baked ? 'cheese-baked' : 'cheese-raw', 76, fresh === 'cheese' ? 'melt' : '') : ''}
    ${toppings.map(t => spots(t).map(([x, y, r], i) => { const w = TOPPING_SIZE[t]; return `<g${fresh === t ? ` class="drop" style="animation-delay:${i * 45}ms"` : ''}><image href="art/${t}.webp" x="${-w / 2}" y="${-w / 2}" width="${w}" height="${w}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})"/></g>`; }).join('')).join('')}
  </svg>`;
}

// Kitty's outfits (collection): outfit i is public/art/cat-i.webp
export const COSTUMES = [{ name: 'Sade' }, { name: 'Astronot' }, { name: 'Prenses' }, { name: 'Kral' }, { name: 'Çiçek tacı' }, { name: 'Prens' }, { name: 'Peri' }];
export const catImg = (outfit = 0) => artImg(`cat-${COSTUMES[outfit] ? outfit : 0}`);
