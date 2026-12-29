// Supabase browser configuration. Publishable keys are designed for public clients.
// Keep service/secret keys in Supabase Edge Function secrets only.
export const SUPABASE_URL = 'https://zchircgdkyjnowqcdwvf.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_raQlRdkDriEGoGj0iZ3ZhQ_e6CofOfM';

// Firebase web app configuration (public values). The service-account key stays in the
// Supabase Edge Function secret FIREBASE_SERVICE_ACCOUNT and is never sent to browsers.
export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAdupJo5hVWcCNgQK0OFEjDvbeO28W3JYs',
  authDomain: 'blind-quiz-936e7.firebaseapp.com',
  projectId: 'blind-quiz-936e7',
  storageBucket: 'blind-quiz-936e7.firebasestorage.app',
  messagingSenderId: '942351011922',
  appId: '1:942351011922:web:094b055ee25eaa14ee4f8b',
};
// Web Push certificate public key (Firebase Console > Cloud Messaging > Web Push certificates).
export const FIREBASE_VAPID_KEY = 'BNXC_K7L_EWj0VdiGQsWS-aA4dXcWxwzPXdz65ZGr-53TXivxOQSPaP60ojutUf84sn2_Z0sxDA5HvRiCNmHawU';
