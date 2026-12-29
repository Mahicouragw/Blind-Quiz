// Applies ONLY Migration 026 (web push for the website: bq_push_tokens, bq_push_register, bq_push_unregister,
// bq_notifications.pushed_at, the bq_notifications_push trigger and pg_net) through the Supabase Management
// API query endpoint:
//   POST https://api.supabase.com/v1/projects/{ref}/database/query
//
// Why not `supabase db push`: the remote migration history does not match this repository, so the CLI would
// try to (re)apply older migrations. Migrations 001-025 are already applied and are never touched here.
//
// Usage:
//   node scripts/apply-migration-026.mjs --check   static guards only (no network, no token)
//   node scripts/apply-migration-026.mjs --apply   guards, preflight, apply if needed, verify
//
// Env for --apply: SUPABASE_ACCESS_TOKEN (never printed), PROJECT_REF (default zchircgdkyjnowqcdwvf).
import { appendFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';

const mode = process.argv[2];
if (!['--check', '--apply'].includes(mode)) { console.error('Usage: apply-migration-026.mjs --check | --apply'); process.exit(2); }
const summary = [];
const note = line => { console.log(process.env.GITHUB_ACTIONS ? `::notice title=Migration 026::${line.replace(/^- /, '')}` : line); summary.push(line); };
const writeSummary = () => { if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join('\n') + '\n'); };
const refuse = msg => { console.error(`::error::${msg}`); summary.push(`**REFUSED:** ${msg}`); writeSummary(); process.exit(1); };

// ---- Guard: the SQL is exactly the additive Migration 026 web push schema, and nothing destructive. ----
const sql = await readFile(new URL('../supabase/migrations/202612290026_web_push.sql', import.meta.url), 'utf8');
const need = [
  'create table if not exists public.bq_push_tokens',
  'add column if not exists pushed_at timestamptz',
  'create or replace function public.bq_push_register',
  'create or replace function public.bq_push_unregister',
  'create or replace function public.bq_push_notify',
  'create trigger bq_notifications_push after insert on public.bq_notifications',
];
for (const part of need) if (!sql.includes(part)) refuse(`Migration 026 is missing: ${part}`);
const bare = sql.replace(/--[^\n]*/g, '');
if (/\b(drop\s+table|truncate)\b/i.test(bare)) refuse('Migration 026 must not drop or truncate anything.');
if (/\bdelete\s+from\s+(?!public\.bq_push_tokens\b)/i.test(bare)) refuse('Migration 026 may only delete expired or removed rows from bq_push_tokens.');
if (/\b(insert\s+into\s+public\.bq_(questions|profiles|sessions|admins))\b/i.test(bare)) refuse('Migration 026 must not touch existing data tables.');
if (/alter\s+table\s+public\.bq_notifications\s+(?!add\s+column\s+if\s+not\s+exists\s+pushed_at)/i.test(bare)) refuse('Migration 026 may only add the pushed_at column to bq_notifications.');
note('- Guards passed: additive web push schema only (table, column, three functions, trigger, pg_net).');
if (mode === '--check') { writeSummary(); process.exit(0); }

// ---- Management API helpers. ------------------------------------------------------------------
const token = process.env.SUPABASE_ACCESS_TOKEN;
const ref = process.env.PROJECT_REF || 'zchircgdkyjnowqcdwvf';
if (!token) refuse('SUPABASE_ACCESS_TOKEN is not available to this workflow.');
if (!/^[a-z0-9]{20}$/.test(ref)) refuse('PROJECT_REF is not a valid Supabase project ref.');
async function query(text, label) {
  const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'blind-quiz-migration-026' },
    body: JSON.stringify({ query: text }),
  });
  const body = await res.text();
  if (!res.ok) refuse(`${label} failed with HTTP ${res.status}: ${body.slice(0, 300)}`);
  try { return JSON.parse(body); } catch { return body; }
}
const state = async label => (await query(`select
  (select to_regclass('public.bq_push_tokens') is not null) as table_ok,
  (select exists(select 1 from information_schema.columns where table_schema='public' and table_name='bq_notifications' and column_name='pushed_at')) as col_ok,
  (select count(*) from pg_proc where proname in ('bq_push_register','bq_push_unregister','bq_push_notify'))::int as fns,
  (select count(*) from pg_trigger where tgname='bq_notifications_push' and not tgisinternal)::int as trigger_ok,
  (select installed_version is not null from pg_available_extensions where name='pg_net') as pg_net`, label))[0];
const done = s => s.table_ok === true && s.col_ok === true && s.fns === 3 && s.trigger_ok === 1;

// ---- Preflight: skip when Migration 026 is already applied with the full schema. ----------------
const before = await state('Preflight');
note(`- Before: table=${before.table_ok}, pushed_at=${before.col_ok}, functions=${before.fns}, trigger=${before.trigger_ok}, pg_net=${before.pg_net}.`);
if (done(before)) {
  note('- Migration 026 is already applied; nothing to do.');
} else {
  await query(sql, 'Apply Migration 026');
  const after = await state('Verify');
  note(`- After: table=${after.table_ok}, pushed_at=${after.col_ok}, functions=${after.fns}, trigger=${after.trigger_ok}, pg_net=${after.pg_net}.`);
  if (!done(after)) refuse('Migration 026 did not verify after apply.');
  note('- Migration 026 applied and verified.');
}
writeSummary();
