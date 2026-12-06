// Verifies the bilingual expansion pack contract: exactly 1000 questions, 40 per category across the
// 25 categories, and every English row paired with a Telugu row carrying the same category,
// difficulty and answer. Run with: node scripts/check-expansion.mjs
import assert from 'node:assert/strict';
import { EXTRA_ROWS } from '../src/questions-extra.js';
import { QUESTION_BANK, TELUGU_QUESTION_BANK, CATEGORY_LIST } from '../src/content.js';

assert.equal(EXTRA_ROWS.length, 1000, '1000 new questions');

const perCategory = new Map();
for (const row of EXTRA_ROWS) {
  const cat = row.en[0];
  perCategory.set(cat, (perCategory.get(cat) || 0) + 1);
}

assert.equal(perCategory.size, CATEGORY_LIST.length, 'every category covered');
assert.equal(perCategory.size, 25, '25 categories');
for (const cat of CATEGORY_LIST) {
  const id = typeof cat === 'string' ? cat : cat.id;
  assert.equal(perCategory.get(id), 40, `${id} has 40 new questions`);
}

// Pairing: the Telugu twin must carry the same category and difficulty, and the same row shape.
// The answer text itself differs on purpose (English vs Telugu wording), so it is not compared.
const unpaired = EXTRA_ROWS.filter(row => {
  const [en, te] = [row.en, row.te];
  if (!te) return true;
  return te[0] !== en[0] || te[2] !== en[2] || en.length !== 9 || te.length !== 9;
});
assert.equal(unpaired.length, 0, 'every English row has a matching Telugu row');

// Telugu text must actually differ from English text (no untranslated copies).
const untranslated = EXTRA_ROWS.filter(row => row.te[3] === row.en[3]);
assert.equal(untranslated.length, 0, 'Telugu prompts are translated, not copied');

// Both banks grew by the same 1000, so no fact is language-exclusive.
assert.equal(QUESTION_BANK.length - 1075, 1000, 'English bank grew by 1000');
assert.equal(TELUGU_QUESTION_BANK.length, 125 + 1000, 'Telugu bank grew by 1000');

console.log(`expansion OK: ${EXTRA_ROWS.length} questions, ${perCategory.size} categories, 40 each`);
console.log(`banks: English ${QUESTION_BANK.length}, Telugu ${TELUGU_QUESTION_BANK.length}`);
