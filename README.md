<p align="center"><img src="store/graphics/feature-1024x500.png" alt="Purrville: Kids Learning Games" width="100%"></p>

<h1 align="center">Purrville: Kids Learning Games</h1>

<p align="center">
  <b>Four spoken learning games in a cheerful kitty's town, for ages 5 to 7.</b><br>
  Free, ad-free and offline. Every instruction is read aloud, so pre-readers can play on their own.
</p>

<p align="center">
  <img alt="Android" src="https://img.shields.io/badge/Android-Capacitor%209-3DDC84?logo=android&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-build-646CFF?logo=vite&logoColor=white">
  <img alt="No ads" src="https://img.shields.io/badge/ads-none-1D5A60">
  <img alt="Languages" src="https://img.shields.io/badge/languages-EN%20%7C%20TR-0B0E13">
</p>

<p align="center">
  <a href="https://burakgms023.github.io/purrville-privacy/">Privacy policy</a> ·
  <a href="mailto:burakgms023@gmail.com">Contact</a>
</p>

<table>
  <tr>
    <td align="center"><img src="store/graphics/en/1-home.png" alt="Home" width="150"><br><sub><b>Home</b></sub></td>
    <td align="center"><img src="store/graphics/en/2-memory.png" alt="Memory cards" width="150"><br><sub><b>Memory</b></sub></td>
    <td align="center"><img src="store/graphics/en/3-pizza.png" alt="Pizza kitchen" width="150"><br><sub><b>Pizza</b></sub></td>
    <td align="center"><img src="store/graphics/en/4-paint.png" alt="Color wizard" width="150"><br><sub><b>Colors</b></sub></td>
    <td align="center"><img src="store/graphics/en/5-simon.png" alt="Light chase" width="150"><br><sub><b>Sequence</b></sub></td>
    <td align="center"><img src="store/graphics/en/6-collection.png" alt="Collection" width="150"><br><sub><b>Collection</b></sub></td>
  </tr>
</table>

## The games

| Game | What the child does |
|---|---|
| **Memory Cards** | Looks at the pictures, then finds the matching pairs once the cards close. |
| **Pizza Kitchen** | Listens to the order and adds sauce, cheese and toppings, then bakes it. |
| **Color Wizard** | Mixes red, yellow, blue and white to match the color on the card. |
| **Light Chase** | Watches pictures light up and taps them back in the same order. |

60 levels per game (240 in total), daily missions, a daily treasure chest, and stars that unlock outfits for the kitty and new card designs. No timers and no losing in the first levels. Settings sit behind a parental check.

## Under the hood

- **Rules without the DOM.** `src/logic.js` holds the pure game rules (level sizes, pizza orders, color mixes, sequences) and `test/logic.test.js` checks them with `npm test`.
- **A recorded voice, not robot TTS.** Every sentence in `src/phrases.js` is recorded once in Turkish and English by `tools/voice.mjs` (Gemini TTS) and shipped as MP3s in `public/voice/`. Device text-to-speech is only the fallback.
- **Painted art.** Scenes, the kitty's outfits, card pictures and backs, pizza layers and boards are gouache-style images made in Google Flow and cut into WebPs by `tools/slice-art.py`; only the small UI icons are SVG.
- **Store-ready.** Language follows the phone, daily reminders through local notifications, and store screenshots rendered by `tools/store-shots.mjs`.

## Project layout

```
src/
  main.js        screens, games, rewards
  logic.js       pure game rules (tested)
  art.js         painted picture lists and the layered pizza
  phrases.js     every spoken sentence, TR + EN
  voice.js       plays recorded clips, falls back to device TTS
  i18n.js        UI text, TR + EN
  notify.js      daily reminders
tools/           voice recording, art slicing and store screenshot scripts
store/           store listings and graphics
privacy/         privacy policy page
test/            logic tests
```

## Run it

```bash
npm install
npm run dev        # plays in any browser
npm test           # game rule tests
npm run android    # build, sync and open Android Studio
```

## Privacy

No account, no ads, no purchases, no personal data. Progress stays on the device. Read the full [privacy policy](https://burakgms023.github.io/purrville-privacy/).

## Author

Made by Burak Gümüş · [github.com/burakgms023](https://github.com/burakgms023)
