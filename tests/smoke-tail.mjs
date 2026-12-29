import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
{ // Task 15: visuals for sighted players are decorative only, so screen-reader output does not change
  const html2=await readFile(new URL('../index.html',import.meta.url),'utf8'),main2=await readFile(new URL('../src/main.js',import.meta.url),'utf8'),lui=await readFile(new URL('../src/letters-ui.js',import.meta.url),'utf8'),css=await readFile(new URL('../styles.css',import.meta.url),'utf8');
  assert(/<span class="hud" aria-hidden="true">[\s\S]*id="hud-timer"[\s\S]*id="hud-score"/.test(html2),'visible timer and score HUD is aria-hidden (announcements already cover it)');
  assert(html2.includes('id="result-stars" aria-hidden="true"')&&html2.includes('id="letters-slots" aria-hidden="true"')&&html2.includes('id="letters-pips" aria-hidden="true"'),'stars, word slots and goal pips are decorative');
  assert(/category-icon\\?" aria-hidden=\\?"true/.test(main2)&&main2.includes("CATEGORY_ICON={"),'category icons are aria-hidden');
  assert(/function updateHud\(\)/.test(main2)&&/state\.timeLeft--;updateHud\(\)/.test(main2),'timer is shown visually every second');
  assert(/dataset\.order/.test(lui)&&/prefers-reduced-motion:reduce/.test(css)&&/\.reduce-motion \*/.test(css),'pick order shown on tiles; animations honour reduced motion');
  assert(html2.includes('<b id="total-categories">25</b> categories'),'home shows the current category count');
}
console.log('PASS: Task 15 sighted-player visuals are decorative and motion-safe.');

{ // Task 16: own game identity (self-hosted OFL fonts), Get the app section with QR codes and APK link
  const { statSync, existsSync } = await import('node:fs');
  const html3=await readFile(new URL('../index.html',import.meta.url),'utf8'),css3=await readFile(new URL('../styles.css',import.meta.url),'utf8');
  for(const f of ['atkinson-hyperlegible-latin-400-normal.woff2','atkinson-hyperlegible-latin-700-normal.woff2','bungee-latin-400-normal.woff2'])assert(statSync(new URL(`../assets/fonts/${f}`,import.meta.url)).size>5000&&css3.includes(`assets/fonts/${f}`),`font ${f} is self-hosted and used`);
  assert(/SIL Open Font License/i.test(await readFile(new URL('../assets/fonts/OFL.txt',import.meta.url),'utf8')),'font licence shipped');
  assert(!/fonts\.googleapis|fonts\.gstatic/.test(html3+css3),'no third-party font requests (CSP stays self-only)');
  assert(html3.includes('href="download/blind-quiz.apk" download')&&html3.includes('src="assets/qr-apk.svg"')&&html3.includes('src="assets/qr-site.svg"')&&existsSync(new URL('../assets/qr-apk.svg',import.meta.url)),'Get the app: APK link and QR codes');
  assert(!/No email, password, phone, or OTP|Anyone who knows it may be able to access/.test(html3)&&html3.includes('Log in with your name, Login ID and secret answer.'),'simplified sign-in text');
  const sw3=await readFile(new URL('../sw.js',import.meta.url),'utf8');assert(sw3.includes("url.pathname.includes('/download/')"),'service worker never caches the APK');
}
console.log('PASS: Task 16 identity, fonts, app download and sign-in text.');
{ // Task 16: word meanings in Letters to Words (WordNet, bundled, fetched per first letter)
  const { readdirSync, readFileSync } = await import('node:fs');
  const { WORD_TIERS } = await import('../src/words.js'); const { SHORT_WORD_TIERS } = await import('../src/short-words.js');
  const dir = new URL('../assets/meanings/', import.meta.url);
  const all = Object.assign({}, ...readdirSync(dir).filter(f => /^[a-z]\.json$/.test(f)).map(f => JSON.parse(readFileSync(new URL(f, dir), 'utf8'))));
  const words = [...new Set([...SHORT_WORD_TIERS, ...WORD_TIERS].flatMap(t => t.split(' ')).filter(Boolean))];
  const missing = words.filter(w => !all[w]);
  assert(missing.length / words.length < 0.03, `meanings cover at least 97% of answer words (missing ${missing.length})`);
  for (const w of ['see', 'sees', 'ran', 'is', 'cat', 'tiger']) assert(all[w], `meaning for ${w}`);
  assert(!/goddess|Maine|nursing/.test(JSON.stringify([all.ate, all.me, all.an])), 'no proper-noun or abbreviation senses for everyday words');
  assert(/WordNet 3\.1 Copyright 2011 by Princeton University/.test(readFileSync(new URL('LICENSE.txt', dir), 'utf8')), 'WordNet licence shipped with the meanings');
  const lui = readFileSync(new URL('../src/letters-ui.js', import.meta.url), 'utf8');
  assert(!/earlier game|profile XP/.test(lui), 'no "earlier game" or "profile XP" wording');
  assert(lui.includes('meaningLine(m)') && readFileSync(new URL('../index.html', import.meta.url), 'utf8').includes('id="letters-meaning"'), 'meaning is spoken and shown');
}
console.log('PASS: Task 16 word meanings for Letters to Words.');
{ // Task 17: legal links only in Settings (never in the footer shown during play); Contact us email in Settings
  const { readFileSync } = await import('node:fs');
  const h=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  const footer=h.slice(h.indexOf('<footer'),h.indexOf('</footer>'));
  assert(!/privacy-policy|terms-and-conditions/.test(footer),'no legal links in the game footer');
  const settings=h.slice(h.indexOf('id="view-settings"'),h.indexOf('id="view-results"'));
  assert(settings.includes('href="privacy-policy.html"')&&settings.includes('href="terms-and-conditions.html"'),'legal links stay in Settings');
  assert(settings.includes('href="mailto:numbersareplaying@gmail.com?subject=Blind%20Quiz%20feedback"')&&settings.includes('id="copy-email"'),'Contact us email and copy button in Settings');
  for(const p of ['privacy-policy.html','terms-and-conditions.html'])assert(readFileSync(new URL('../'+p,import.meta.url),'utf8').includes('mailto:numbersareplaying@gmail.com'),p+' contact email');
}
console.log('PASS: Task 17 legal links in Settings only, Contact us email.');
// Task 19 stage A/B: notifications, feedback replies, presence, player cards and friends (Migration 019).
{
  const { readFileSync } = await import('node:fs');
  const r = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const m19 = r('supabase/migrations/202610060019_social_notifications.sql'), soc = r('src/social.js'), api = r('supabase/functions/blind-quiz-api/index.ts'), html = r('index.html'), fb = r('src/feedback.js');
  assert(!/\b(drop|truncate)\b/i.test(m19.replace(/--[^\n]*/g, '')) && /create table if not exists public\.bq_friendships/.test(m19) && /create table if not exists public\.bq_notifications/.test(m19), 'Migration 019 is additive');
  const card = m19.slice(m19.indexOf('function public.bq_player_card'), m19.indexOf('function public.bq_friend_request'));
  assert(card.length > 100 && !/login_id|secret_question|answer_hash|answer_salt/.test(card), 'player cards never include the Login ID, secret question or hashes');
  assert(!/loginId|login_id|secretQuestion/.test(soc), 'the social UI never reads Login IDs or secret questions');
  for (const a of ['touch', 'notifications', 'notifications-read', 'set-notifications', 'my-feedback', 'online-players', 'player-card', 'friend-request', 'friend-respond', 'friend-remove', 'friends', 'admin-feedback-reply', 'admin-announce']) assert(api.includes(`'${a}':['bq_`), `API social action ${a}`);
  assert(/'admin-feedback-reply':\['bq_feedback_reply',[^\n]*,true\]/.test(api) && /'admin-announce':\['bq_announce',[^\n]*,true\]/.test(api) && /if\(adminOnly&&!await isAdmin\(profileId\)\)/.test(api), 'admin social actions are admin only');
  for (const id of ['notif-open', 'view-notifications', 'view-multiplayer', 'view-player', 'notif-on', 'my-feedback-box', 'announce-form', 'mp-open']) assert(html.includes(`id="${id}"`), `UI element ${id}`);
  assert(fb.includes("callApi('admin-feedback-reply'") && fb.includes("callApi('admin-announce'"), 'admin inbox can reply and announce');
  assert(soc.includes('To send ${p.name} a match, you need to be friends first.') && soc.includes("act('friend-request'"), 'matches need friendship; Add friend sends a request');
  assert(JSON.parse(r('scripts/audio/sources.json')).sfx.notify?.mixkitId === 253, 'notification chime is a pinned Mixkit recording');
  console.log('PASS: Task 19 notifications, feedback replies, player cards and friends (private by design).');
}
// Task 19 stage C: end-to-end encryption with real WebCrypto (Node has the same API as browsers).
{
  const { readFileSync } = await import('node:fs');
  const E = await import('../src/e2ee.js');
  const alice = await E.deviceKey(E.memoryStore(), 'A'), bob = await E.deviceKey(E.memoryStore(), 'B'), bob2 = await E.deviceKey(E.memoryStore(), 'B2'), eve = await E.deviceKey(E.memoryStore(), 'E');
  assert(/^[A-Za-z0-9+/]{87}=$/.test(alice.publicKey) && alice.privateKey.extractable === false, 'device public key is raw P-256 base64; the private key is non-extractable');
  const store = E.memoryStore(); const k1 = await E.deviceKey(store, 'X'), k2 = await E.deviceKey(store, 'X'); assert(k1.deviceId === k2.deviceId, 'the device key is kept');
  const boxes = await E.seal('Meet in room Blind Quiz at 7?', alice, [bob, bob2, alice]);
  assert.deepEqual(Object.keys(boxes).sort(), [bob.deviceId, bob2.deviceId, alice.deviceId].sort(), 'one sealed box per device');
  assert(!JSON.stringify(boxes).includes('Meet'), 'ciphertext only');
  assert.equal((await E.open(boxes[bob.deviceId], bob, alice.deviceId, alice.publicKey)).t, 'Meet in room Blind Quiz at 7?');
  assert.equal((await E.open(boxes[bob2.deviceId], bob2, alice.deviceId, alice.publicKey)).t, 'Meet in room Blind Quiz at 7?');
  assert.equal((await E.open(boxes[alice.deviceId], alice, alice.deviceId, alice.publicKey)).t, 'Meet in room Blind Quiz at 7?', 'the sender can read its own copy');
  const rejects = async f => { try { await f(); return false; } catch { return true; } };
  assert(await rejects(() => E.open(boxes[bob.deviceId], eve, alice.deviceId, alice.publicKey)), 'another device cannot open the box');
  const flipped = { ...boxes[bob.deviceId], ct: (() => { const b = E.unb64(boxes[bob.deviceId].ct); b[3] ^= 1; return E.b64(b); })() };
  assert(await rejects(() => E.open(flipped, bob, alice.deviceId, alice.publicKey)), 'a changed message fails verification');
  assert(await rejects(() => E.open(boxes[bob.deviceId], bob, alice.deviceId, eve.publicKey)), 'a swapped sender key fails');
  assert(await rejects(() => E.open(boxes[bob.deviceId], bob, bob2.deviceId, alice.publicKey)), 'the box is bound to its sender device id');
  const c1 = await E.safetyCode([alice.publicKey], [bob.publicKey, bob2.publicKey]), c2 = await E.safetyCode([bob2.publicKey, bob.publicKey], [alice.publicKey]);
  assert(c1 === c2 && /^(\d{5} ){5}\d{5}$/.test(c1) && c1 !== await E.safetyCode([alice.publicKey], [bob.publicKey, eve.publicKey]), 'safety code is the same on both sides and changes with the keys');
  const ls = { m: {}, getItem(k) { return this.m[k] ?? null; }, setItem(k, v) { this.m[k] = v; } }; const pins = E.keyPins(ls, 'acct');
  assert(pins.check('Bob', ['k1']).firstTime); pins.accept('Bob', ['k1']); assert(!pins.check('bob', ['k1']).changed && pins.check('Bob', ['k1', 'k2']).changed, 'key pinning warns about new keys');
  const chat = readFileSync(new URL('../src/chat.js', import.meta.url), 'utf8'), api = readFileSync(new URL('../supabase/functions/blind-quiz-api/index.ts', import.meta.url), 'utf8'), m20 = readFileSync(new URL('../supabase/migrations/202610060020_private_messages.sql', import.meta.url), 'utf8');
  assert(!/callApi\('send-message',\s*\{[^}]*\btext\b/.test(chat) && /callApi\('send-message', \{ name: friend, deviceId: me\.deviceId, boxes \}\)/.test(chat), 'only sealed boxes are sent, never the text');
  assert(!/\b(body|plaintext|message)\s+text\b/i.test(m20.slice(m20.indexOf('create table if not exists public.bq_messages'), m20.indexOf('create index if not exists bq_messages_pair_idx'))), 'the messages table has no plaintext column');
  assert(/'send-message':\['bq_send_message',boxesArg,300\]/.test(api) && /'message-keys':\['bq_message_keys',nameArg,600\]/.test(api), 'message API actions');
  assert(/Send \$\{p\.name\} a private message/.test(readFileSync(new URL('../src/social.js', import.meta.url), 'utf8')), 'friends can open a private chat from the card');
  console.log('PASS: Task 19 end-to-end encrypted private messages (real WebCrypto: seal, open, tamper and key-swap rejection, safety code, key pinning).');
}
// Task 19 stage D: rooms, room games, spectators hearing the player's sounds and announcements, comments.
{
  const { readFileSync } = await import('node:fs');
  const R = await import('../src/rooms.js');
  const read = f => readFileSync(new URL(f, import.meta.url), 'utf8');
  const main = read('../src/main.js'), html = read('../index.html'), social = read('../src/social.js'), api = read('../supabase/functions/blind-quiz-api/index.ts'), rooms = read('../src/rooms.js');
  assert(R.gameTitle('quiz', { category: 'history', mode: 'rapid' }, [{ id: 'history', name: 'History' }]) === 'Quiz: History, Rapid Fire' && R.gameTitle('soundmatch', { level: 'hard' }) === 'Sound Match: Hard' && R.gameTitle('letters') === 'Letters to Words', 'room game titles');
  assert(R.eventText({ kind: 'say', name: 'Ann', body: 'Correct!' }) === "Ann's game: Correct!" && R.eventText({ kind: 'comment', name: 'Bo', body: 'Nice' }) === 'Bo commented: Nice' && R.eventText({ kind: 'sfx', name: 'Ann', body: 'correct' }) === null, 'spectator log lines (sound effects are heard, not listed)');
  for (const id of ['view-room', 'view-watch', 'mp-rooms', 'mp-room-list', 'room-create-form', 'room-new-public', 'room-games', 'room-game-form', 'room-game-kind', 'room-game-category', 'room-game-mode', 'room-game-level', 'room-chat', 'room-chat-form', 'room-invite-form', 'watch-log', 'watch-scores', 'watch-comment-form', 'back-to-room']) assert(html.includes(`id="${id}"`), `rooms markup #${id}`);
  assert(html.includes('data-mp-tab="rooms"'), 'Rooms tab in Multiplayer');
  for (const a of ['rooms', 'room-create', 'room-remove', 'room-leave', 'room-state', 'room-say', 'room-invite', 'match-invite', 'game-create', 'game-join', 'game-watch', 'game-post']) assert(api.includes(`'${a}':['bq_`), `API action ${a}`);
  assert(/function livePush\(k,b\)\{if\(!live\|\|/.test(main) && /const announce=\(text,urgent=false\)=>\{livePush\('say',text\);/.test(main) && /function playSfx\(slot,\.\.\.a\)\{livePush\('sfx',slot\)/.test(main) && /function playMatchSound\(slot,\.\.\.a\)\{livePush\('match',slot\)/.test(main), 'room games broadcast announcements, sound effects and Sound Match sounds only while live');
  assert(/playSfx:rawSfx,playMatchSound:rawMatch/.test(main), 'spectators replay with plain audio (never re-broadcast)');
  assert(/state\.view==='room'&&\(view==='watch'\|\|\(live&&view===LIVE_VIEWS\[live\.kind\]\)\)/.test(main), 'starting or watching a room game does not ask to leave the room');
  assert(/Send \$\{p\.name\} a match/.test(social) && /callApi\('match-invite'/.test(social) && /'room_invite', 'game_invite'\].includes\(n\.kind\) && n\.ref/.test(social), 'friends can send a match; invites open the room');
  assert(!/loginId|login_id/.test(rooms), 'rooms never handle Login IDs');
  console.log('PASS: Task 19 rooms (public and private rooms, chat, room games, live spectators, comments, match invites).');
}
// Ringtones and alert sounds; Android app background notifications; automatic update news.
{
  const { readFileSync } = await import('node:fs');
  const read = f => readFileSync(new URL(f, import.meta.url), 'utf8');
  const store = new Map();
  globalThis.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) };
  const A = await import('../src/alerts.js');
  const manifest = JSON.parse(read('../assets/audio/manifest.json')).assets;
  assert(A.ALERT_SOUNDS.every(([id]) => manifest[id] && manifest[id].file.endsWith('.mp3')), 'every alert sound is a real recording in the manifest');
  assert.equal(A.alertSound('call'), 'match_doorbell', 'default call ringtone');
  assert(A.setAlertSound('message', 'match_songbird') && A.alertSound('message') === 'match_songbird', 'a chosen sound is kept');
  assert(!A.setAlertSound('message', 'music_menu') && !A.setAlertSound('nope', 'notify'), 'only listed sounds and kinds');
  store.set('bq-sound-alert', 'bogus'); assert.equal(A.alertSound('alert'), 'match_crystal_chime', 'a broken stored value falls back');
  assert.equal(A.appBridge(), null, 'no app bridge on the website');
  delete globalThis.localStorage;
  const html = read('../index.html'), social = read('../src/social.js'), direct = read('../src/direct.js'), chat = read('../src/chat.js');
  for (const id of ['sound-choice-rows', 'app-notify-box', 'app-notify-on', 'app-notify-sounds']) assert(html.includes(`id="${id}"`), `markup #${id}`);
  assert(/playSfx\(alertSound\(obj\.t === 'call' \? 'call' : 'alert'\)\)/.test(direct) && /setInterval\(ring, 4000\)/.test(direct) && (direct.match(/clearInterval\(sess\.ringLoop\)/g) || []).length === 2, 'incoming calls ring with the chosen ringtone until answered or ended');
  assert(chat.includes("playSfx(alertSound('message'))") && social.includes("playSfx(alertSound('alert'))"), 'messages and alerts use the chosen sounds');
  assert(/callApi\('notify-register'\)/.test(social) && /op: 'logout'/.test(social) && /op: 'disable'/.test(social) && /op: 'sounds'/.test(social), 'the app bridge enables, disables, signs out and opens phone sound settings');
  const news = JSON.parse(read('../news.json'));
  assert(typeof news.id === 'string' && news.id && /^\d{4}-\d{2}-\d{2}$/.test(news.date) && news.title && news.text && news.text.length <= 240, 'news.json drives the automatic update notification');
  assert(read('../scripts/build.mjs').includes("'news.json'"), 'news.json is published with the site');
  const kt = read('../android-app/native/NotifyWorker.kt');
  assert(kt.includes('notify-check') && kt.includes('news.json') && !/import [^\n]*firebase/i.test(kt) && !/firebase/i.test(read('../.github/workflows/build-android.yml').replace(/no Firebase/g, '')), 'the app checks without Firebase');
  console.log('PASS: ringtones and alert sounds (real recordings), Android background notifications bridge, and automatic update news.');
}
// Applied migrations never re-run: only Migration 023's own files trigger it; 019-022 are manual only.
{
  const { readFileSync } = await import('node:fs');
  for (const n of ['010', '011', '012', '013', '014', '015', '016', '017', '018', '019', '020', '021', '022', '023', '024']) {
    const wf = readFileSync(new URL(`../.github/workflows/apply-migration-${n}.yml`, import.meta.url), 'utf8');
    assert(!/^\s+push:/m.test(wf), `Migration ${n} workflow has no push trigger`);
  }
  const wf23 = readFileSync(new URL('../.github/workflows/apply-migration-023.yml', import.meta.url), 'utf8');
  assert(!wf23.includes("- 'tests/db-migrations.mjs'") && !wf23.includes("- 'scripts/lib/guarded-migration.mjs'"), 'Migration 023 does not run on shared file changes');
  console.log('PASS: applied migrations 010-024 never re-run on push (manual recovery only).');
}
// Task 19: room voice messages (24 hours) and direct calls/files between online friends with sealed signals.
{
  const { readFileSync } = await import('node:fs');
  const read = f => readFileSync(new URL(f, import.meta.url), 'utf8');
  const E = await import('../src/e2ee.js');
  const st = E.memoryStore(), a = await E.deviceKey(st, 'a'), b = await E.deviceKey(st, 'b'), eve = await E.deviceKey(st, 'e');
  const rejects = async f => { try { await f(); return false; } catch { return true; } };
  const sdp = 'v=0\r\n' + 'a=fingerprint:sha-256 AB:CD\r\n'.repeat(200);
  const boxes = await E.sealData({ t: 'offer', sdp }, a, [b]);
  assert.equal((await E.openData(boxes[b.deviceId], b, a.deviceId, a.publicKey)).sdp, sdp, 'sealed connection description opens on the friend\'s device');
  assert(await rejects(() => E.openData(boxes[b.deviceId], b, a.deviceId, eve.publicKey)), 'a forged sender is rejected');
  assert(await rejects(() => E.open(boxes[b.deviceId], b, a.deviceId, a.publicKey)), 'a signal can never be read as a chat message');
  assert(await rejects(() => E.openData(boxes[b.deviceId], b, a.deviceId, a.publicKey, Date.now() + 600000)), 'old signals cannot be replayed');
  const html = read('../index.html'), main = read('../src/main.js'), rooms = read('../src/rooms.js'), direct = read('../src/direct.js'), api = read('../supabase/functions/blind-quiz-api/index.ts');
  for (const id of ['room-voice-record', 'room-voice-cancel', 'direct-call-audio', 'direct-call-video', 'direct-send-file', 'direct-file-input', 'direct-panel', 'direct-progress', 'direct-remote', 'direct-local']) assert(html.includes(`id="${id}"`), `markup #${id}`);
  assert(!/startCall|createDirect|RTCPeerConnection/.test(rooms), 'rooms have no calls, only voice messages');
  assert(/'room-voice-send':\['bq_room_voice_send'/.test(api) && /'signal-send':\['bq_signal_send'/.test(api) && /'signals':\['bq_signals_poll'/.test(api), 'voice and signal API actions');
  assert(/sealData\(\{ \.\.\.obj, s: sess\.id \}, me, targets\)/.test(direct) && !/callApi\('signal-send', \{[^}]*sdp/.test(direct), 'only sealed boxes carry connection details');
  assert(!/turn:/i.test(direct), 'no paid relay server is used');
  assert(/direct\.startFile\(chat\.friend,f\)/.test(main) && /onRing:\(\)=>direct\.poll\(\)/.test(main), 'files and calls start from the friend chat; heartbeat rings');
  console.log('PASS: Task 19 room voice messages and direct calls/files between online friends (sealed signals: open, forged sender, cross-use and replay rejected).');
}
// Task 19 stage E: exit confirmation for games, modes and rooms (buttons, brand link and Android/browser Back).
{
  const { readFileSync } = await import('node:fs');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8'), html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert(/function go\(view,opts=\{\}\)\{if\(!opts\.confirmed&&needsExitConfirm\(view\)\)/.test(main) && /function onHistory\(e\)\{[^\n]*needsExitConfirm\(v\)/.test(main), 'every way out of a game asks first, including Back');
  assert(/game:\['Exit this quiz\?'/.test(main) && /letters:\['Exit Letters to Words\?'/.test(main) && /soundmatch:\['Exit Sound Match\?'/.test(main) && /room:\['Leave this room\?'/.test(main) && /view!=='results'/.test(main), 'quiz, Letters, Sound Match and rooms are protected; finishing a round never asks');
  assert(/role="alertdialog" aria-modal="true" aria-labelledby="exit-title" aria-describedby="exit-text"/.test(html) && html.includes('id="exit-stay"') && html.includes('id="exit-leave"'), 'accessible exit dialog');
  console.log('PASS: Task 19 exit confirmation (games, modes, rooms; buttons, logo and Back).');
}

{ // Web push notifications (Firebase Cloud Messaging, project blind-quiz-936e7): public config only, official SDK from gstatic, CSP, server and migration wiring.
  const read = f => readFile(new URL(`../${f}`, import.meta.url), 'utf8');
  const cfg = await read('src/config.js'), push = await read('src/push.js'), fcmSw = await read('firebase-messaging-sw.js');
  const html = await read('index.html'), social = await read('src/social.js'), api = await read('supabase/functions/blind-quiz-api/index.ts');
  const priv = await read('privacy-policy.html');
  assert(cfg.includes("projectId: 'blind-quiz-936e7'") && cfg.includes('FIREBASE_VAPID_KEY') && cfg.includes('AIza'), 'Firebase web config (public values only) is in config.js');
  assert(push.includes("import('https://www.gstatic.com/firebasejs/11.7.0/firebase-app.js')") && push.includes("import('https://www.gstatic.com/firebasejs/11.7.0/firebase-messaging.js')") && push.includes('firebase-cloud-messaging-push-scope') && push.includes('getToken(') && push.includes('deleteToken('), 'web push loads the official Firebase SDK and uses its own service worker scope');
  assert(fcmSw.includes("importScripts('https://www.gstatic.com/firebasejs/11.7.0/firebase-app-compat.js'") && fcmSw.includes('firebase.messaging()'), 'Firebase messaging service worker loads the official SDK');
  assert(html.includes("script-src 'self' https://www.gstatic.com;") && html.includes('connect-src \'self\' https://zchircgdkyjnowqcdwvf.supabase.co https://*.googleapis.com;'), 'CSP allows the Firebase SDK and endpoints and keeps everything else self-hosted');
  assert(social.includes("callApi('push-register'") && social.includes("callApi('push-unregister'") && social.includes('enableWebPush') && social.includes('disableWebPush'), 'Settings turns web push on and off through the API');
  assert(api.includes("body.action==='push-dispatch'") && api.includes("body.action==='push-register'") && api.includes("body.action==='push-unregister'") && api.includes("Deno.env.get('FIREBASE_SERVICE_ACCOUNT')") && !/json\([^)]*FIREBASE_SERVICE_ACCOUNT/.test(api), 'API sends web push with a server-only service-account secret that is never returned');
  const mig = await read('supabase/migrations/202612290026_web_push.sql');
  assert(mig.includes('create table if not exists public.bq_push_tokens') && mig.includes('create trigger bq_notifications_push') && mig.includes('create extension if not exists pg_net'), 'Migration 026 adds push tokens and the notification trigger');
  assert(/Browser push notifications/i.test(priv) && /Firebase Cloud Messaging/i.test(priv), 'Privacy Policy describes browser push');
  console.log('PASS: web push (Firebase Cloud Messaging) config, SDK, CSP, API and Migration 026 wiring.');
}
