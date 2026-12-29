/* Firebase Cloud Messaging service worker for Blind Quiz.
   This file runs in its own scope (./firebase-cloud-messaging-push-scope/), so it does not
   replace the app's own service worker (sw.js). The SDK shows the notification from the
   "notification" field while the page is closed, and opens the game when it is clicked. */
importScripts('https://www.gstatic.com/firebasejs/11.7.0/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/11.7.0/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyAdupJo5hVWcCNgQK0OFEjDvbeO28W3JYs',
  authDomain: 'blind-quiz-936e7.firebaseapp.com',
  projectId: 'blind-quiz-936e7',
  storageBucket: 'blind-quiz-936e7.firebasestorage.app',
  messagingSenderId: '942351011922',
  appId: '1:942351011922:web:094b055ee25eaa14ee4f8b',
});
firebase.messaging();
