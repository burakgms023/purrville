// Turns the raw 1080x1920 game captures in store/graphics/<lang>/raw/ into framed store screenshots
// (eyebrow + headline + phone frame) in store/graphics/<lang>/.
//   node tools/store-shots.mjs <node_modules with puppeteer-core and @fontsource/inter>
// Inter stands in for SF Pro (the App Store look the user picked), which may not be used off Apple platforms.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const mods = path.resolve(process.argv[2] || 'node_modules');
const puppeteer = createRequire(path.join(mods, 'x.js'))('puppeteer-core');
const root = path.resolve('store/graphics');
const font = w => pathToFileURL(path.join(mods, '@fontsource/inter/files', `inter-${w}-normal.woff2`)).href;

const SHOTS = {
  en: [
    ['1-home', '4 games · 1 town', 'Learning games<br>kids love.'],
    ['2-memory', 'Memory Cards', 'Find the<br>matching pairs.'],
    ['3-pizza', 'Pizza Kitchen', 'Read the order,<br>bake the pizza.', 'dark'],
    ['4-paint', 'Color Wizard', 'Mix paints,<br>discover colors.'],
    ['5-simon', 'Light Chase', 'Watch, remember,<br>tap in order.'],
    ['6-collection', 'Collect stars', 'Dress up<br>your kitty.'],
  ],
  tr: [
    ['1-home', '4 oyun · 1 kasaba', 'Çocukların sevdiği<br>eğitici oyunlar.'],
    ['2-memory', 'Hafıza Kartları', 'Aynı resimleri<br>bul, eşleştir.'],
    ['3-pizza', 'Pizza Atölyesi', 'Siparişi oku,<br>pizzayı pişir.', 'dark'],
    ['4-paint', 'Renk Sihirbazı', 'Boyaları karıştır,<br>renkleri keşfet.'],
    ['5-simon', 'Sırayla Hatırla', 'İzle, hatırla,<br>sırayla dokun.'],
    ['6-collection', 'Yıldız topla', 'Kediyi<br>giydir.'],
  ],
};

const page = (lang, img, eyebrow, title, dark) => `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><style>
@font-face{font-family:F;font-weight:800;src:url(${font('latin-ext-800')});unicode-range:U+0100-02AF}
@font-face{font-family:F;font-weight:800;src:url(${font('latin-800')})}
@font-face{font-family:F;font-weight:600;src:url(${font('latin-ext-600')});unicode-range:U+0100-02AF}
@font-face{font-family:F;font-weight:600;src:url(${font('latin-600')})}
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:F,sans-serif;
  background:${dark
    ? '#17474d'
    : '#bfe3dd'}}
.text{position:absolute;left:0;right:0;text-align:center;${dark ? 'bottom:170px' : 'top:150px'}}
.eyebrow{font-weight:600;font-size:34px;letter-spacing:.08em;text-transform:uppercase;color:${dark ? '#efb73e' : '#b8401f'};margin-bottom:22px}
h1{font-weight:800;font-size:96px;line-height:1.06;color:${dark ? '#fffdf7' : '#17343a'};letter-spacing:-.025em}
.phone{position:absolute;left:50%;width:720px;transform:translateX(-50%);${dark ? 'top:-150px' : 'top:560px'};
  padding:20px;border-radius:104px;background:#12282c;
  box-shadow:0 0 0 4px #2f5258,0 50px 90px rgba(23,52,58,${dark ? '.6' : '.28'})}
.screen{border-radius:86px;overflow:hidden;position:relative;background:var(--top)}
.bar{height:62px;display:flex;align-items:center;justify-content:space-between;padding:0 58px;font:600 28px F;color:var(--ink)}
.cam{position:absolute;top:18px;left:50%;width:30px;height:30px;margin-left:-15px;border-radius:50%;background:#0d0912}
.icons{display:flex;gap:10px;align-items:center}
.icons i{display:block;background:var(--ink);border-radius:3px}
.screen img{display:block;width:100%}
</style></head><body>
<div class="text"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1></div>
<div class="phone"><div class="screen"><div class="cam"></div>
  <div class="bar"><span>9:41</span><span class="icons"><i style="width:8px;height:14px"></i><i style="width:8px;height:20px"></i><i style="width:8px;height:26px"></i><i style="width:40px;height:22px;border-radius:6px;margin-left:8px"></i></span></div>
  <img src="${img}"></div></div>
<script>
// status bar takes the colour of the game screen's top edge, with dark or light icons to match
const im=document.querySelector('img');
im.decode().then(()=>{const c=document.createElement('canvas');c.width=c.height=1;const x=c.getContext('2d');
  x.drawImage(im,540,4,1,1,0,0,1,1);const [r,g,b]=x.getImageData(0,0,1,1).data;
  document.body.style.setProperty('--top','rgb('+r+','+g+','+b+')');
  document.body.style.setProperty('--ink',(r*299+g*587+b*114)/1000>150?'#17343a':'#ffffff');
  document.title='ready';});
</script></body></html>`;

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args: ['--allow-file-access-from-files', '--mute-audio'],
});
const tab = await browser.newPage();
await tab.setViewport({ width: 1080, height: 1920 });
for (const [lang, list] of Object.entries(SHOTS)) {
  for (const [name, eyebrow, title, dark] of list) {
    const raw = path.join(root, lang, 'raw', `${name}.png`);
    if (!fs.existsSync(raw)) throw new Error(`missing ${raw}`);
    const html = path.join(root, lang, 'raw', `${name}.html`);
    fs.writeFileSync(html, page(lang, pathToFileURL(raw).href, eyebrow, title, dark));
    await tab.goto(pathToFileURL(html).href);
    await tab.waitForFunction(() => document.title === 'ready' && document.fonts.status === 'loaded');
    await tab.screenshot({ path: path.join(root, lang, `${name}.png`) });
    fs.rmSync(html);
    console.log(lang, name);
  }
}

// feature graphic: painted town, the game's logo font and the kitten
const url = p => pathToFileURL(path.resolve(p)).href;
await tab.setViewport({ width: 1024, height: 500 });
const feature = path.join(root, 'feature.html');
fs.writeFileSync(feature, `<style>@font-face{font-family:G;src:url(${url('node_modules/@fontsource/grandstander/files/grandstander-latin-800-normal.woff2')})}
*{margin:0}body{width:1024px;height:500px;overflow:hidden;position:relative;background:url(${url('store/art/town-wide.webp')}) center 70%/cover}
h1{position:absolute;left:318px;top:84px;font:800 94px/1 G;color:#17343a}img{position:absolute;left:36px;bottom:-24px;width:300px}</style>
<h1>Purrville</h1><img src="${url('store/art/cat.webp')}">`);
await tab.goto(pathToFileURL(feature).href);
await tab.evaluate(() => document.fonts.ready);
await tab.screenshot({ path: path.join(root, 'feature-1024x500.png') });
fs.rmSync(feature);
await browser.close();
