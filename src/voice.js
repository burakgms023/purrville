// Reads game texts aloud so children who cannot read yet can play. Plays the recorded voice clips
// (public/voice, made by tools/voice.mjs); a sentence without a clip falls back to the phone's TTS.
import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { lang } from './i18n.js';
import { clipId } from './phrases.js';

export const voiceOn = () => localStorage.getItem('voice') !== 'false';

let clips = new Set();
fetch('voice/manifest.json').then(r => r.json()).then(list => { clips = new Set(list); }).catch(() => {});

const player = new Audio();
let queue = [];

function fallback(text, done) {
  const lng = lang() === 'tr' ? 'tr-TR' : 'en-US';
  if (Capacitor.isNativePlatform()) {
    TextToSpeech.speak({ text, lang: lng, rate: 0.95, pitch: 1.1 }).then(done, done);
  } else if (window.speechSynthesis) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lng; u.rate = 0.95; u.pitch = 1.1; u.onend = done; u.onerror = done;
    // only ever a woman's voice like Nika: Windows ships just a male Turkish voice (Tolga), so with no
    // female voice for this language the sentence stays silent rather than switch to a man.
    const vs = speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith(lng));
    u.voice = vs.find(v => /female|emel|seda|filiz|zira|aria|jenny|samantha|google/i.test(v.name) && !/\bmale\b/i.test(v.name)) || null;
    if (!u.voice) { done(); return; }
    speechSynthesis.speak(u);
  } else done();
}

function next() {
  const text = queue.shift();
  if (!text) return;
  const key = `${lang()}/${clipId(text)}`;
  if (clips.has(key)) {
    player.src = `voice/${key}.mp3`;
    player.onended = next;
    player.play().catch(() => fallback(text, next));
  } else fallback(text, next);
}

// text: a sentence, or a list of sentences read one after another
export function speak(text) {
  const list = (Array.isArray(text) ? text : [text]).filter(Boolean);
  // a short line almost done ("Harika!") is not cut off by the next one ("İzle"): the new line waits for it
  if (!player.paused && !player.ended && player.duration - player.currentTime < 1.6) { queue = list; return; }
  player.pause(); player.onended = null;
  window.speechSynthesis?.cancel();
  if (Capacitor.isNativePlatform()) TextToSpeech.stop().catch(() => {});
  queue = list;
  if (voiceOn()) next();
}
