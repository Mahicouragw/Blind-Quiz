// Telugu + English parity: both interface dictionaries carry the same keys and placeholders, the Telugu
// question pack mirrors the English categories, and the speech locale follows the chosen language.
// Run with `node --no-warnings tests/i18n.mjs`.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { setLanguage, getLanguage, t, speechLocale, languageLabel, categoryName, modeName } from '../src/i18n.js';
import { QUESTION_BANK, TELUGU_QUESTION_BANK, questionBankFor, categoryListFor, CATEGORY_LIST } from '../src/content.js';

const TELUGU = /[\u0C00-\u0C7F]/;
const src = await readFile(new URL('../src/i18n.js', import.meta.url), 'utf8');
const block = src.slice(src.indexOf('const STRINGS'), src.indexOf('const CATEGORY_NAMES_TE'));
const enPart = block.slice(block.indexOf('en:'), block.indexOf('te:'));
const tePart = block.slice(block.indexOf('te:'));
const keysOf = part => [...part.matchAll(/^\s*'([^']+)':/gm)].map(m => m[1]);
const valuesOf = part => new Map([...part.matchAll(/^\s*'([^']+)':\s*'((?:[^'\\]|\\.)*)'/gm)].map(m => [m[1], m[2]]));
const varsOf = text => [...text.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join(',');

const enKeys = keysOf(enPart);
const teKeys = keysOf(tePart);
assert(enKeys.length > 80, `English dictionary has ${enKeys.length} keys`);
assert.deepEqual(teKeys.filter(k => !enKeys.includes(k)), [], 'no Telugu-only interface keys');
assert.deepEqual(enKeys.filter(k => !teKeys.includes(k)), [], 'every interface string is translated into Telugu');

const enVals = valuesOf(enPart);
const teVals = valuesOf(tePart);
for (const [key, value] of enVals) {
  assert.equal(varsOf(teVals.get(key) ?? ''), varsOf(value), `placeholders match for ${key}`);
}

const teText = [...teVals.values()];
const scripted = teText.filter(v => TELUGU.test(v)).length;
assert(scripted / teText.length >= 0.95, `Telugu script coverage ${scripted}/${teText.length}`);

setLanguage('te');
assert.equal(getLanguage(), 'te');
assert.equal(speechLocale(), 'te-IN', 'Telugu speech uses the Telugu locale');
assert(TELUGU.test(languageLabel()), 'the language name is Telugu');
assert(TELUGU.test(t('game.questionOf', { n: 2, total: 8 })), 'question position is spoken in Telugu');
assert(t('game.questionOf', { n: 2, total: 8 }).includes('2'), 'question position keeps its number');
assert(TELUGU.test(categoryName('animals', 'Animals')), 'category names are Telugu');
assert(TELUGU.test(modeName('classic', 'Classic Quiz')), 'mode names are Telugu');

setLanguage('en');
assert.equal(speechLocale(), 'en-IN');
assert.equal(categoryName('animals', 'Animals'), 'Animals');
assert.equal(modeName('classic', 'Classic Quiz'), 'Classic Quiz');

assert(TELUGU_QUESTION_BANK.length > 0, 'the Telugu pack is not empty');
assert.equal(questionBankFor('te'), TELUGU_QUESTION_BANK);
assert.equal(questionBankFor('en'), QUESTION_BANK);
assert.equal(categoryListFor('te').length, CATEGORY_LIST.length, 'every category is playable in Telugu');
assert.equal(new Set(TELUGU_QUESTION_BANK.map(q => q.id)).size, TELUGU_QUESTION_BANK.length, 'Telugu ids are unique');
const NOTATION = /^[A-Za-z0-9 .,%+\-/]{1,24}$/;
let teluguChoices = 0, latinWordChoices = 0;
// A choice counts as a word when it holds a run of Latin letters, so years, sums, team sizes and
// braille characters (pure notation) do not skew the Telugu-word ratio.
const WORDLIKE = /[A-Za-z]{2,}/;
for (const q of TELUGU_QUESTION_BANK) {
  assert.equal(q.language, 'te', `${q.id} is marked Telugu`);
  assert(TELUGU.test(q.question), `${q.id} asks its question in Telugu`);
  assert(TELUGU.test(q.explanation), `${q.id} explains the answer in Telugu`);
  assert.equal(q.answers.length, 4, `${q.id} has four choices`);
  assert.equal(new Set(q.answers).size, 4, `${q.id} choices are distinct`);
  assert(q.answers.every(a => typeof a === 'string' && a.trim().length > 0), `${q.id} choices are not blank`);
  assert(q.answers.includes(q.correctAnswer), `${q.id} correct answer is one of the choices`);
  // Chemical formulas, acronyms and units stay in Latin script on purpose; everything else is Telugu.
  assert(q.answers.every(a => TELUGU.test(a) || NOTATION.test(a)), `${q.id} choices are Telugu or plain notation`);
  assert(q.answers.some(a => TELUGU.test(a)) || q.answers.every(a => NOTATION.test(a)), `${q.id} choices are written for Telugu players`);
  assert(CATEGORY_LIST.some(c => c.id === q.category), `${q.id} uses a known category`);
  for (const a of q.answers) {
    if (TELUGU.test(a)) teluguChoices++;
    // Numeral categories (years, team sizes, sums) and braille characters carry no language at all,
    // so they are excluded from the ratio: it measures leaked English words, not notation.
    else if (WORDLIKE.test(a)) latinWordChoices++;
  }
}
// Among choices that are actually words, the overwhelming majority are Telugu; the remainder are
// acronyms and chemical formulas that stay in Latin script on purpose.
assert(teluguChoices / (teluguChoices + latinWordChoices) >= 0.85, `Telugu choices ${teluguChoices}/${teluguChoices + latinWordChoices}`);
for (const q of QUESTION_BANK.slice(0, 80)) assert(!TELUGU.test(q.question), `${q.id} stays English`);

// Regression: the round summary, level-up line, reward, streak and answer labels used to be hardcoded
// English, so a Telugu player read — and the game voice spoke — English in the middle of a Telugu round.
const mainSrc = await readFile(new URL('../src/main.js', import.meta.url), 'utf8');
for (const legacy of [
  'Level up this round: you are now Level',
  'Round complete. ${state.score} correct out of',
  'Streak: ${n} in a row.',
  'You already earned the reward for this question',
  'You earned ${saved.xp} XP and',
]) {
  assert(!mainSrc.includes(legacy), `game flow has no hardcoded English: ${legacy}`);
}
assert(mainSrc.includes('fallbackText:fallback'), 'announcements hand the English fallback to the voice');
for (const key of ['results.roundComplete', 'results.level', 'game.earnedXp', 'game.alreadyEarned', 'game.lockedCorrect', 'game.lockedCorrectYours', 'game.lockedWrong', 'game.streak', 'game.streakReset']) {
  assert(enVals.has(key), `${key} exists in English`);
  assert(teVals.has(key), `${key} exists in Telugu`);
  assert(mainSrc.includes(`'${key}'`), `${key} is used by the game`);
}

console.log(`i18n: ${enKeys.length} strings in both languages, ${TELUGU_QUESTION_BANK.length} Telugu questions across ${categoryListFor('te').length} categories`);
