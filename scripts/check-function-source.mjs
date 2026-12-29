// Pre-flight integrity guard for the blind-quiz-api Edge Function source.
//
// The production incident was a concatenated/duplicated deployment:
//   Uncaught SyntaxError: Identifier 'createClient' has already been declared
//   at index.ts:680:10
// while the repository source is a single ~87-line module. This script fails
// loudly if the file ever stops being exactly one self-consistent module, so a
// broken bundle can never be uploaded again.
//
// It is deliberately dependency-free (no TypeScript install needed).

import { readFile } from 'node:fs/promises';

const TARGET = new URL('../supabase/functions/blind-quiz-api/index.ts', import.meta.url);
const MAX_LINES = 230; // the reviewed module is ~207 lines (Migration 026 added web push); duplication shows up immediately

const problems = [];
const assert = (ok, message) => { if (!ok) problems.push(message); };

const source = await readFile(TARGET, 'utf8');
const lines = source.split('\n');

// --- 1. Size / duplication ---------------------------------------------------
assert(lines.length <= MAX_LINES, `index.ts is ${lines.length} lines, expected at most ${MAX_LINES} (source looks concatenated)`);

const imports = source.match(/^\s*import\s.+$/gm) ?? [];
assert(imports.length === 1, `expected exactly 1 import statement, found ${imports.length}`);
assert((source.match(/^\s*import\s*\{\s*createClient\s*\}/gm) ?? []).length === 1,
  'createClient must be imported exactly once');
assert((source.match(/\bcreateClient\s*\(/g) ?? []).length === 1,
  'createClient must be called exactly once (one admin client)');
assert((source.match(/\bDeno\.serve\s*\(/g) ?? []).length === 1,
  'Deno.serve must be registered exactly once');
assert((source.match(/^const\s+admin\s*=/gm) ?? []).length === 1,
  'the admin client must be created exactly once');

// --- 2. Duplicate top-level identifiers --------------------------------------
// This is the precise failure mode seen in production.
const topLevel = new Map();
for (const [index, line] of lines.entries()) {
  const match = /^(?:export\s+)?(?:const|let|var|function|async\s+function|class)\s+([A-Za-z_$][\w$]*)/.exec(line);
  if (!match) continue;
  const name = match[1];
  if (topLevel.has(name)) problems.push(`duplicate top-level declaration '${name}' at lines ${topLevel.get(name)} and ${index + 1}`);
  else topLevel.set(name, index + 1);
}
assert(topLevel.has('handler'), 'the request handler declaration is missing');
assert(source.includes('Deno.serve(handler)'), 'Deno.serve must be wired to handler');

// --- 3. Real ESM parse check -------------------------------------------------
// `node --check file.ts` parses as CommonJS and silently misses duplicate ESM
// imports, so strip the types first and parse the result as a module. This
// reproduces the exact production failure:
//   SyntaxError: Identifier 'createClient' has already been declared
let parsed = false;
try {
  const { stripTypeScriptTypes } = await import('node:module');
  const { writeFile, rm } = await import('node:fs/promises');
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const run = promisify(execFile);
  const tmp = new URL('../.function-parse-check.mjs', import.meta.url);
  await writeFile(tmp, stripTypeScriptTypes(source, { mode: 'strip' }));
  try {
    await run(process.execPath, ['--no-warnings', '--check', tmp.pathname]);
    parsed = true;
  } catch (error) {
    const detail = String(error.stderr || error.message).split('\n').filter(l => /SyntaxError|Error:/.test(l))[0] ?? 'parse failure';
    problems.push(`index.ts is not a valid ES module: ${detail.trim()}`);
  } finally {
    await rm(tmp, { force: true });
  }
} catch {
  // Node without stripTypeScriptTypes: fall back to the structural checks above.
  console.warn('note: ESM parse check skipped (requires Node >= 22.13); structural checks still applied.');
}
if (parsed) console.log('  ESM parse: index.ts is a single valid ES module.');

// --- 4. Security invariants that must survive any redeploy --------------------
const required = ['PBKDF2', '310000', 'name_taken', 'loginId', 'bq_consume_attempt', 'token_hash', 'record-answer'];
for (const term of required) assert(source.includes(term), `server feature ${term}`);
assert.equal((source.match(/^import \{ createClient \}/gm) || []).length, 1, 'one Supabase client import');
assert.equal((source.match(/\bcreateClient\s*\(/g) || []).length, 1, 'one admin client initialization');
assert.equal((source.match(/Deno\.serve\(handler\)/g) || []).length, 1, 'one Edge Function entrypoint');
for (const term of ["action==='signup'", "action==='login'", "action==='recover-id'", "action==='logout'", "action==='record-answer'", "action==='profile'"]) assert(source.includes(term), `server action ${term}`);
assert(source.includes("return json({ok:false,code:'rate_limited'},429,origin)"), 'server enforces rate limits');
assert(source.includes("p_choice:choice"), 'answer rewards use the server-side answer RPC');
const logArguments = [...source.matchAll(/console\.(?:log|error)\(([^;]*?)\);/g)].map(m => m[1].replace(/(['"])[^'"]*\1/g, ''));
assert(logArguments.every(args => !/(?:\bSECRET\b|\bPEPPER\b|\bAuthorization\b|\btoken\b|\banswer\b|\braw\b)/i.test(args)), 'never log secrets, sessions, auth headers, or secret answers');
assert(!/secret answer.{0,50}console\.log/i.test(source), 'do not log secret answers');

if (problems.length) {
  console.error(`FAIL: ${problems.length} problem(s):`);
  for (const p of problems) console.error(' - ' + p);
  process.exit(1);
}
console.log(`PASS: blind-quiz-api source is one clean ${lines.length}-line module (1 import, 1 createClient, 1 admin client, 1 Deno.serve), no duplicate declarations, security and logging invariants intact.`);
