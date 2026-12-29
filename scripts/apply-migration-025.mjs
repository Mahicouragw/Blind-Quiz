// Applies ONLY Migration 025 (the 500 new questions in src/questions-025a.js and src/questions-025b.js,
// bq-en-1417..bq-en-1916, 20 in each of the 25 categories) to the production database through the
// Supabase Management API query endpoint:
//   POST https://api.supabase.com/v1/projects/{ref}/database/query
//
// Why not `supabase db push`: the remote migration history does not match this repository, so
// the CLI would try to (re)apply older migrations. Those are already applied and must never be
// recreated, rerun, or pushed. This script refuses to send anything except 500 additive question
// inserts: insert into public.bq_questions(...) values (...) on conflict (id) do nothing.
//
// Usage:
//   node scripts/apply-migration-025.mjs --check   static guards only (no network, no token)
//   node scripts/apply-migration-025.mjs --apply   guards, preflight, apply if needed, verify
//
// Env for --apply: SUPABASE_ACCESS_TOKEN (never printed), PROJECT_REF (default zchircgdkyjnowqcdwvf).
import { createHash } from 'node:crypto';
import { appendFileSync } from 'node:fs';
import { QUESTION_BANK } from '../src/content.js';

const FIRST_ID = 'bq-en-1417';
const LAST_ID = 'bq-en-1916';
const EXPECTED_ROWS = 500;
const PER_CATEGORY = 20;
const CHUNK = 100;
const PREV_FIRST = 'bq-en-1167';
const PREV_LAST = 'bq-en-1416';
const PREV_ROWS = 250;

const mode = process.argv[2];
if (!['--check', '--apply'].includes(mode)) { console.error('Usage: apply-migration-025.mjs --check | --apply'); process.exit(2); }
const summary = [];
const note = line => { console.log(process.env.GITHUB_ACTIONS ? `::notice title=Migration 025::${line.replace(/^- /, '')}` : line); summary.push(line); };
const writeSummary = () => { if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join('\n') + '\n'); };
const refuse = msg => { console.error(`::error::${msg}`); summary.push(`**REFUSED:** ${msg}`); writeSummary(); process.exit(1); };

// ---- Guard: the rows are exactly the 500 Migration 025 questions, and every statement is additive. ----
const local = QUESTION_BANK.filter(q => q.id >= FIRST_ID && q.id <= LAST_ID).sort((a, b) => a.id < b.id ? -1 : 1);
if (local.length !== EXPECTED_ROWS) refuse(`Expected ${EXPECTED_ROWS} Migration 025 questions in src/content.js, found ${local.length}.`);
const want = Array.from({ length: EXPECTED_ROWS }, (_, i) => `bq-en-${1417 + i}`);
if (local.map(q => q.id).join() !== want.join()) refuse(`Migration 025 IDs must be exactly ${FIRST_ID}..${LAST_ID} with no gaps.`);
const per = {};
for (const q of local) per[q.category] = (per[q.category] || 0) + 1;
if (Object.keys(per).length !== 25 || Object.values(per).some(n => n !== PER_CATEGORY)) refuse(`Expected ${PER_CATEGORY} Migration 025 questions in each of the 25 categories.`);
const q = s => "'" + String(s).replace(/'/g, "''") + "'";
const inserts = local.map(r => `insert into public.bq_questions(id,category,subcategory,difficulty,mode,question,answers,correct_answer,explanation,xp_reward,coin_reward,tags,language,active,source_note) values (${q(r.id)},${q(r.category)},${q(r.subcategory)},${q(r.difficulty)},'classic',${q(r.question)},${q(JSON.stringify(r.answers))}::jsonb,${q(r.correctAnswer)},${q(r.explanation)},${r.xp},${r.coins},array[${q(r.subcategory.toLowerCase())}],'en',true,${q(r.sourceNote)}) on conflict (id) do nothing`);
const stripped = inserts.join(';\n').replace(/'(?:[^']|'')*'/g, "''");
if (/\b(create|alter|drop|truncate|delete|grant|revoke|update)\b/i.test(stripped.replace(/on conflict \(id\) do nothing/gi, ''))) refuse('A Migration 025 statement is not a plain additive insert.');
if (!inserts.every(s => / on conflict \(id\) do nothing$/.test(s))) refuse('Every Migration 025 insert must end with on conflict (id) do nothing.');
const fingerprint = createHash('md5').update(local.map(r => `${r.id}|${r.correctAnswer}`).join('\n')).digest('hex');
note(`- Guards passed: ${EXPECTED_ROWS} additive inserts (${FIRST_ID}..${LAST_ID}; fingerprint ${fingerprint}).`);
if (mode === '--check') { writeSummary(); process.exit(0); }

// ---- Management API helpers. ------------------------------------------------------------------
const token = process.env.SUPABASE_ACCESS_TOKEN;
const ref = process.env.PROJECT_REF || 'zchircgdkyjnowqcdwvf';
if (!token) refuse('SUPABASE_ACCESS_TOKEN is not available to this workflow.');
if (!/^[a-z0-9]{20}$/.test(ref)) refuse('PROJECT_REF is not a valid Supabase project ref.');
async function query(text, label) {
  const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'blind-quiz-migration-025' },
    body: JSON.stringify({ query: text }),
  });
  const body = await res.text();
  if (!res.ok) refuse(`${label} failed with HTTP ${res.status}: ${body.slice(0, 300)}`);
  try { return JSON.parse(body); } catch { return body; }
}
const stats = async label => (await query(`select
  (select count(*) from public.bq_questions)::int as total,
  (select count(*) from public.bq_questions where id between '${PREV_FIRST}' and '${PREV_LAST}')::int as prev016,
  (select count(*) from public.bq_questions where id between '${FIRST_ID}' and '${LAST_ID}')::int as m025,
  (select count(*) from public.bq_questions where id between '${FIRST_ID}' and '${LAST_ID}' and active)::int as m025_active,
  (select count(distinct category) from public.bq_questions where id between '${FIRST_ID}' and '${LAST_ID}')::int as m025_categories,
  (select coalesce(md5(string_agg(id||'|'||correct_answer, E'\\n' order by id)),'') from public.bq_questions where id between '${FIRST_ID}' and '${LAST_ID}') as m025_fingerprint`, label))[0];

// ---- Preflight: Migration 016 must already be applied; 025 must be absent or already identical. -
const before = await stats('Preflight');
note(`- Before: total=${before.total}, Migration 016 rows=${before.prev016}, Migration 025 rows=${before.m025}.`);
if (before.prev016 !== PREV_ROWS) refuse(`Expected ${PREV_ROWS} Migration 016 rows remotely, found ${before.prev016}. Migration 016 is not re-run by this workflow.`);
if (before.m025 === EXPECTED_ROWS && before.m025_fingerprint === fingerprint) {
  note('- Migration 025 is already applied with identical content. Nothing to do.');
} else if (before.m025 !== 0) {
  refuse(`Found ${before.m025} rows in the Migration 025 ID range that do not match this migration. Refusing to apply over them.`);
} else {
  for (let i = 0; i < inserts.length; i += CHUNK) {
    const part = inserts.slice(i, i + CHUNK);
    await query(`begin;\n${part.join(';\n')};\ncommit;`, `Apply Migration 025 rows ${i + 1}-${i + part.length}`);
    note(`- Applied rows ${i + 1}-${i + part.length} of ${inserts.length}.`);
  }
}

// ---- Verify. ---------------------------------------------------------------------------------
const after = await stats('Verification');
const perCategory = await query(`select category, count(*)::int as n from public.bq_questions where id between '${FIRST_ID}' and '${LAST_ID}' group by category order by category`, 'Per-category verification');
note(`- After: total=${after.total}, Migration 025 rows=${after.m025} (${after.m025_active} active) in ${after.m025_categories} categories.`);
note(`- Per category: ${perCategory.map(r => `${r.category}=${r.n}`).join(', ')}`);
const problems = [];
if (after.m025 !== EXPECTED_ROWS) problems.push(`expected ${EXPECTED_ROWS} Migration 025 rows`);
if (after.m025_active !== EXPECTED_ROWS) problems.push('all Migration 025 rows must be active');
if (after.m025_categories !== 25 || perCategory.some(r => r.n !== PER_CATEGORY)) problems.push(`expected ${PER_CATEGORY} rows in each of the 25 categories`);
if (after.m025_fingerprint !== fingerprint) problems.push('remote content fingerprint does not match the repository');
if (after.prev016 !== PREV_ROWS) problems.push('Migration 016 row count changed');
if (after.total !== before.total + (before.m025 === 0 ? EXPECTED_ROWS : 0)) problems.push('total row count did not change by exactly the Migration 025 rows');
if (problems.length) refuse(`Verification failed: ${problems.join('; ')}.`);
note(`- VERIFIED: ${EXPECTED_ROWS} Migration 025 rows present and matching (fingerprint ${after.m025_fingerprint}).`);
writeSummary();
