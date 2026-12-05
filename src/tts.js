// Spoken narration (text to speech) for blind and low-vision players. It uses the speech engine that
// is already part of the phone or browser, so nothing has to be installed and no network is used.
//
// Design rules that keep the game usable with or without a screen reader:
//  • When narration speaks a message, the game does not also write it to the aria-live region, so
//    TalkBack and the game voice never read the same sentence twice.
//  • When narration is switched off (or no voice exists in Automatic mode) the caller falls back to
//    the live region, so TalkBack still reads everything.
//  • Long messages are split into short sentences because some Android engines cut off long text.
import { getLanguage, speechLocale } from './i18n.js';

const prefs = { mode: 'auto', rate: 1, pitch: 1, volume: 1 };
const hooks = { start: null, end: null };
let voices = [];
let current = null;
let lastSpoken = '';
let queue = [];
let speaking = false;

export function speechSupported() {
  return typeof window !== 'undefined' && !!window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function';
}

function refreshVoices() {
  if (!speechSupported()) return [];
  try { voices = window.speechSynthesis.getVoices() || []; } catch { voices = []; }
  return voices;
}
if (speechSupported()) {
  refreshVoices();
  try { window.speechSynthesis.addEventListener('voiceschanged', refreshVoices); } catch { window.speechSynthesis.onvoiceschanged = refreshVoices; }
}

/** The voice that best matches a locale such as te-IN, or null when the device has none. */
export function voiceFor(locale) {
  const list = voices.length ? voices : refreshVoices();
  if (!list.length) return null;
  const want = String(locale || '').toLowerCase().replace('_', '-');
  const base = want.split('-')[0];
  const exact = list.find(v => String(v.lang || '').toLowerCase().replace('_', '-') === want);
  if (exact) return exact;
  const regional = list.find(v => String(v.lang || '').toLowerCase().replace('_', '-').startsWith(`${base}-`));
  if (regional) return regional;
  return list.find(v => String(v.lang || '').toLowerCase().replace('_', '-') === base) || null;
}

export function hasVoiceFor(locale = speechLocale()) { return !!voiceFor(locale); }

/** The voice names on this device, for the Settings note. */
export function voiceList() {
  return (voices.length ? voices : refreshVoices()).map(v => ({ name: v.name, lang: v.lang }));
}

export function configureSpeech(next = {}) {
  Object.assign(prefs, next);
  if (prefs.mode === 'off') stopSpeaking();
}
export function speechPrefs() { return { ...prefs }; }

/** True when the game itself will speak, i.e. the player should not rely on live regions alone. */
export function narrationOn() {
  if (!speechSupported() || prefs.mode === 'off') return false;
  if (prefs.mode === 'always') return true;
  return true; // Automatic speaks too; it only changes the fallback when a language voice is missing
}

/** Chrome and Android only allow speech after a user gesture, so call this from the first tap/key. */
export function unlockSpeech() {
  if (!speechSupported()) return;
  try { window.speechSynthesis.resume(); } catch { /* not started yet */ }
}

function splitText(text) {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= 180) return [clean];
  const parts = clean.match(/[^.!?]+[.!?]*/g) || [clean];
  const out = [];
  let buf = '';
  for (const part of parts) {
    const piece = part.trim();
    if (!piece) continue;
    if ((buf + ' ' + piece).trim().length > 180 && buf) { out.push(buf.trim()); buf = piece; }
    else buf = `${buf} ${piece}`.trim();
  }
  if (buf) out.push(buf.trim());
  return out.length ? out : [clean];
}

function defaultVoice() {
  const list = voices.length ? voices : refreshVoices();
  return list.find(v => v.default) || list[0] || null;
}

function speakChunks(list, locale, utteranceLang, voice, opts) {
  queue = list.slice();
  speaking = true;
  const next = () => {
    const text = queue.shift();
    if (!text) { speaking = false; current = null; hooks.end?.(); return; }
    const u = new window.SpeechSynthesisUtterance(text);
    u.lang = utteranceLang;
    if (voice) u.voice = voice;
    u.rate = opts.rate;
    u.pitch = prefs.pitch;
    u.volume = prefs.volume;
    u.onstart = () => { current = u; hooks.start?.(); };
    u.onerror = () => { current = null; queue = []; speaking = false; hooks.end?.(); };
    u.onend = () => { if (queue.length) next(); else { speaking = false; current = null; hooks.end?.(); } };
    try { window.speechSynthesis.speak(u); } catch { speaking = false; queue = []; hooks.end?.(); }
  };
  next();
}

/**
 * Speaks a message in the selected language.
 * @param {string} text message in the selected language
 * @param {{lang?:string, fallbackText?:string, urgent?:boolean, rate?:number}} options
 *   fallbackText is read with an English voice when the device has no voice for the language and
 *   narration is in Automatic mode, so a blind player still hears the message.
 * @returns {boolean} true when the game spoke it (the caller must then skip the live region).
 */
export function speak(text, { lang = null, fallbackText = '', urgent = false, rate = null } = {}) {
  if (!text || !speechSupported() || prefs.mode === 'off') return false;
  const locale = lang || speechLocale();
  let voice = voiceFor(locale);
  let spoken = text;
  if (!voice && prefs.mode === 'auto') {
    const english = voiceFor('en-IN');
    if (english && fallbackText) { voice = english; spoken = fallbackText; }
    else if (english) { voice = english; }
    else voice = defaultVoice();
  } else if (!voice) {
    voice = defaultVoice();
  }
  const utteranceLang = voice?.lang || locale;
  lastSpoken = spoken;
  try { window.speechSynthesis.cancel(); } catch { /* nothing queued */ }
  const speed = Math.max(0.5, Math.min(2, Number(rate ?? prefs.rate) || 1));
  speakChunks(splitText(spoken), locale, utteranceLang, voice, { rate: speed, urgent });
  return true;
}

/** Speaks again with the last message (used by the Repeat question button when the game voice is on). */
export function repeatLast() {
  if (!lastSpoken) return false;
  return speak(lastSpoken);
}

export function stopSpeaking() {
  queue = [];
  speaking = false;
  current = null;
  if (!speechSupported()) return;
  try { window.speechSynthesis.cancel(); } catch { /* nothing to cancel */ }
  hooks.end?.();
}

export function isSpeaking() { return speaking; }

/** start/end hooks let the caller duck the background music while the game speaks. */
export function onSpeech({ start = null, end = null } = {}) {
  hooks.start = start;
  hooks.end = end;
}

/** Text used by the Settings voice test, in the selected language. */
export function testPhrase() { return getLanguage() === 'te' ? 'te' : 'en'; }
