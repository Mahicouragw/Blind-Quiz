// Bilingual expansion pack (English + Telugu).
//
// Every question in this pack is authored once and emitted twice: one English row and one Telugu
// row, so a question that exists in English always exists in Telugu with the same fact, the same
// difficulty and the same category. Category specs live in ./questions-extra/ and only carry the
// fact (subject + answer index) plus the templates, which keeps 1000+ items reviewable by hand.
//
// Distractors are taken from the same category's answer pool, so every wrong option is a real
// member of the same set (a real capital, a real element, a real SI unit) instead of a random word.
import { SPECS } from './questions-extra/index.js';

const fill = (template, subject, answer) =>
  template.replaceAll('{s}', subject).replaceAll('{a}', answer);

// 14 easy, 14 medium, 12 hard per category; a spec can override with an explicit 4th item field.
const difficultyFor = (index, item) =>
  item[3] || (index < 14 ? 'easy' : index < 28 ? 'medium' : 'hard');

// An item names its answer either by pool index or by the English answer text. Text is safer for
// large pools (years, elements, SI units) where a hand-written index drifts from the pool order.
function answerIndexOf(answers, key, cat, index) {
  if (typeof key === 'number') return key;
  const found = answers.findIndex(pair => pair[0] === key);
  if (found === -1) throw new Error(`${cat}: item ${index} answer "${key}" is not in the answer pool`);
  return found;
}

// Deterministic distractor pick: same pool, same order on every run, never the correct answer.
function distractorIndexes(poolSize, correct, seed) {
  const rest = [];
  for (let i = 0; i < poolSize; i += 1) if (i !== correct) rest.push(i);
  rest.sort((a, b) => ((a + 1) * 37 + seed * 17) % poolSize - ((b + 1) * 37 + seed * 17) % poolSize);
  return rest.slice(0, 3);
}

function buildCategory(spec) {
  const { cat, sub, q, a, answers, items } = spec;
  if (!Array.isArray(answers) || answers.length < 4) {
    throw new Error(`${cat}: needs at least four answers to build distractors`);
  }
  const seen = new Set();
  return items.map((item, index) => {
    const [enSubject, teSubject, answerKey] = item;
    const answerIndex = answerIndexOf(answers, answerKey, cat, index);
    const answer = answers[answerIndex];
    if (!answer) throw new Error(`${cat}: item ${index} has no answer at index ${answerIndex}`);
    const enQuestion = fill(q.en, enSubject);
    const teQuestion = fill(q.te, teSubject);
    if (seen.has(enQuestion)) throw new Error(`${cat}: duplicate prompt "${enQuestion}"`);
    seen.add(enQuestion);
    const distractors = distractorIndexes(answers.length, answerIndex, index);
    const difficulty = difficultyFor(index, item);
    return {
      en: [cat, sub[0], difficulty, enQuestion, answer[0], ...distractors.map(i => answers[i][0]), fill(a.en, enSubject, answer[0])],
      te: [cat, sub[1], difficulty, teQuestion, answer[1], ...distractors.map(i => answers[i][1]), fill(a.te, teSubject, answer[1])],
    };
  });
}

export const EXTRA_ROWS = SPECS.flatMap(buildCategory);
export const EXTRA_QUESTION_COUNT = EXTRA_ROWS.length;
export const EXTRA_CATEGORY_COUNT = new Set(EXTRA_ROWS.map(r => r.en[0])).size;
