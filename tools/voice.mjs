// Records every spoken sentence with Gemini TTS (Google AI Studio) and writes public/voice/<lang>/<id>.mp3.
//   node tools/voice.mjs --sample   -> one test sentence in several female voices, to pick one by ear
//   node tools/voice.mjs            -> records all missing clips with VOICE (default below)
// Needs GEMINI_API_KEY in the environment or in a .env file (never commit it).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import { phrases, clipId } from '../src/phrases.js';

const env = fs.existsSync('.env') ? Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter(l => l.includes('=')).map(l => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()])) : {};
const KEY = process.env.GEMINI_API_KEY || env.GEMINI_API_KEY;
if (!KEY) { console.error('GEMINI_API_KEY missing (.env or environment)'); process.exit(1); }
const MODEL = process.env.TTS_MODEL || env.TTS_MODEL || 'gemini-3.8-flash-tts';
// Nika (AI Studio voice library, 'Warm and approachable') was chosen by ear for both Turkish and English
const VOICE = process.env.VOICE || env.VOICE || 'Nika';
// a natural storyteller, not a robot: warm, smiling, unhurried
const STYLE = {
  tr: 'warm, smiling and natural, like a kind preschool teacher talking to a small child; clear Turkish pronunciation, relaxed pace',
  en: 'warm, smiling and natural, like a kind preschool teacher talking to a small child; clear, relaxed pace',
};

async function tts(text, lng, voice) {
  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'x-goog-api-key': KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text, speech_metadata: { style: STYLE[lng] } }] }],
        generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { voice } } },
      }),
    });
    if (res.status === 429) {
      const msg = (await res.json()).error?.message || '';
      if (/per day/i.test(msg)) { console.error('Daily free quota used up. ' + (msg.match(/retry in [^.]+/i)?.[0] || '')); process.exit(2); }
      await new Promise(r => setTimeout(r, 15000 * (attempt + 1))); continue;
    }
    if (res.status >= 500) { await new Promise(r => setTimeout(r, 15000 * (attempt + 1))); continue; }
    const json = await res.json();
    const data = json.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!data) throw new Error(`${res.status} ${JSON.stringify(json).slice(0, 300)}`);
    return Buffer.from(data, 'base64');
  }
  throw new Error('rate limited too many times');
}

const toMp3 = (wav, out) => {
  const tmp = `${out}.wav`;
  fs.writeFileSync(tmp, wav);
  // trim leading silence, normalise loudness, small mono mp3
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', tmp, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-16:TP=-1.5', '-ac', '1', '-ar', '24000', '-b:a', '48k', out]);
  fs.rmSync(tmp);
};

if (process.argv.includes('--sample')) {
  const dir = 'voice-samples';
  fs.mkdirSync(dir, { recursive: true });
  const lines = { tr: 'Harika! Şimdi turuncu yap! Kırmızı ve sarıyı karıştır.', en: 'Great job! Now make orange! Mix red and yellow.' };
  for (const v of ['Sulafat', 'Achernar', 'Leda', 'Vindemiatrix', 'Aoede', 'Autonoe']) {
    for (const lng of ['tr', 'en']) {
      toMp3(await tts(lines[lng], lng, v), path.join(dir, `${v}-${lng}.mp3`));
      console.log('sample', v, lng);
    }
  }
  console.log(`Listen in ${path.resolve(dir)} and set VOICE=<name> in .env`);
  process.exit(0);
}

// The free tier allows only ~10 TTS requests a day, so sentences are read in batches separated by long
// pauses, and the audio is cut back into one clip per sentence at those pauses.
const BATCH = +(process.env.BATCH || env.BATCH || 22);

function detect(wavPath) {
  const r = require_spawn(wavPath);
  const starts = [...r.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]);
  const ends = [...r.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1]);
  return { starts, ends };
}
function require_spawn(wavPath) {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-i', wavPath, '-af', 'silencedetect=noise=-38dB:d=0.55', '-f', 'null', '-'], { encoding: 'utf8' });
  return r.stderr;
}

const cut = (wavPath, from, to, out) => execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', wavPath, '-ss', String(from), ...(to ? ['-to', String(to)] : []),
  '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5',
  '-ac', '1', '-ar', '24000', '-b:a', '48k', out]);

async function batch(items, lng) {
  const text = items.map(i => i.text).join(' <long pause> ');
  const wav = Buffer.from(await tts(text, lng, VOICE));
  const tmp = path.join('public', 'voice', `_batch_${lng}.wav`);
  fs.writeFileSync(tmp, wav);
  const { starts, ends } = detect(tmp);
  // the longest gaps are the sentence breaks
  const gaps = starts.map((s, i) => ({ s, e: ends[i] ?? s, d: (ends[i] ?? s) - s })).filter(g => g.e > g.s)
    .sort((a, b) => b.d - a.d).slice(0, items.length - 1).sort((a, b) => a.s - b.s);
  if (gaps.length !== items.length - 1) { fs.rmSync(tmp); return false; }
  const bounds = [0, ...gaps.map(g => (g.s + g.e) / 2), null];
  items.forEach((it, i) => cut(tmp, bounds[i], bounds[i + 1], it.out));
  fs.rmSync(tmp);
  return true;
}

async function record(group, lng) {
  if (group.length === 1) { toMp3(await tts(group[0].text, lng, VOICE), group[0].out); console.log(`${lng} ${group[0].text}`); return; }
  if (await batch(group, lng)) { console.log(`${lng} +${group.length} (batch)`); return; }
  // pauses not found cleanly: try two smaller batches
  const h = group.length >> 1;
  await record(group.slice(0, h), lng); await record(group.slice(h), lng);
}
function writeManifest() {
  const m = [];
  for (const lng of ['tr', 'en']) for (const t of phrases(lng)) {
    const k = `${lng}/${clipId(t)}`; if (fs.existsSync(path.join('public', 'voice', `${k}.mp3`))) m.push(k);
  }
  fs.writeFileSync(path.join('public', 'voice', 'manifest.json'), JSON.stringify(m));
  return m.length;
}
process.on('exit', writeManifest);

const manifest = [];
for (const lng of ['tr', 'en']) {
  const dir = path.join('public', 'voice', lng);
  fs.mkdirSync(dir, { recursive: true });
  const list = phrases(lng).map(text => ({ text, out: path.join(dir, `${clipId(text)}.mp3`), key: `${lng}/${clipId(text)}` }));
  const todo = list.filter(i => !fs.existsSync(i.out));
  for (let i = 0; i < todo.length; i += BATCH) {
    const group = todo.slice(i, i + BATCH);
    await record(group, lng);
  }
  list.forEach(i => fs.existsSync(i.out) && manifest.push(i.key));
}
fs.writeFileSync(path.join('public', 'voice', 'manifest.json'), JSON.stringify(manifest));
console.log(`done: ${manifest.length} clips`);
