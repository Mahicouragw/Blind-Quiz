// Web push notifications (Firebase Cloud Messaging, project blind-quiz-936e7).
// The player turns them on in Settings. The browser gives a device token; the server stores it
// and sends a push when the player gets a new notification, even when Blind Quiz is closed.
// The official Firebase JS SDK (v11.7.0) loads from Google's gstatic CDN, allowed in the page CSP.
// Only public Firebase values ship to the browser; the service-account key stays on the server.
import { FIREBASE_CONFIG, FIREBASE_VAPID_KEY } from './config.js';

const WANTED_KEY = 'bq.webPush';
const SW_URL = './firebase-messaging-sw.js';
const SW_SCOPE = './firebase-cloud-messaging-push-scope/';

export function pushSupported() {
  return typeof window !== 'undefined' && typeof navigator !== 'undefined'
    && 'serviceWorker' in navigator && 'PushManager' in window
    && typeof Notification !== 'undefined' && !!FIREBASE_VAPID_KEY;
}
export function pushWanted() { try { return localStorage.getItem(WANTED_KEY) === 'on'; } catch { return false; } }
export function setPushWanted(on) { try { if (on) localStorage.setItem(WANTED_KEY, 'on'); else localStorage.removeItem(WANTED_KEY); } catch {} }

let sdk = null;
async function loadSdk() {
  if (!sdk) sdk = (async () => {
    const [appMod, msgMod] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/11.7.0/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/11.7.0/firebase-messaging.js'),
    ]);
    const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(FIREBASE_CONFIG);
    const messaging = msgMod.getMessaging(app);
    if (!globalThis.__bqFcmForeground) {
      globalThis.__bqFcmForeground = true;
      // A push that arrives while the tab is open but hidden: show it on the device.
      // Visible tabs already get the in-app alert from the normal heartbeat check.
      msgMod.onMessage(messaging, payload => {
        try {
          if (!document.hidden || Notification.permission !== 'granted') return;
          const n = payload.notification || {};
          new Notification(n.title || 'Blind Quiz', { body: n.body || 'New notification.', icon: 'assets/icon-192.png', tag: 'bq-notification' });
        } catch {}
      });
    }
    return { msgMod, messaging };
  })().catch(err => { sdk = null; throw err; });
  return sdk;
}

async function swRegistration() {
  const known = await navigator.serviceWorker.getRegistration(SW_SCOPE);
  if (known) return known;
  return navigator.serviceWorker.register(SW_URL, { scope: SW_SCOPE });
}

// Asks the browser for permission, gets this device's push token and saves the on-choice.
export async function enableWebPush() {
  if (!pushSupported()) return { ok: false, reason: 'unsupported' };
  const permission = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
  if (permission !== 'granted') return { ok: false, reason: 'blocked' };
  const { msgMod, messaging } = await loadSdk();
  const reg = await swRegistration();
  const token = await msgMod.getToken(messaging, { vapidKey: FIREBASE_VAPID_KEY, serviceWorkerRegistration: reg });
  if (!token) return { ok: false, reason: 'failed' };
  setPushWanted(true);
  return { ok: true, token };
}

// The current token for this browser (may be new after the browser rotates it). Null when unavailable.
export async function currentPushToken() {
  if (!pushSupported() || Notification.permission !== 'granted') return null;
  try {
    const { msgMod, messaging } = await loadSdk();
    const reg = await swRegistration();
    return await msgMod.getToken(messaging, { vapidKey: FIREBASE_VAPID_KEY, serviceWorkerRegistration: reg }) || null;
  } catch { return null; }
}

// Turns the option off locally and deletes the token at Firebase. Returns the old token, if known.
export async function disableWebPush() {
  const token = await currentPushToken().catch(() => null);
  setPushWanted(false);
  try { const { msgMod, messaging } = await loadSdk(); await msgMod.deleteToken(messaging); } catch {}
  return token;
}
