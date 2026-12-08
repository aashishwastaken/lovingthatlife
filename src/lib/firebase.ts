import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { Analytics, getAnalytics, isSupported, logEvent } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyC3hbmq-xg7ZHE-y3BRfRkFP6SfqOuOIXk',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'lovingthatlife.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'lovingthatlife',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'lovingthatlife.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '865338559237',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:865338559237:web:324f423532028e0a74456c',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-GL926GPHP3',
};

let appInstance: FirebaseApp | null = null;
let analyticsPromise: Promise<Analytics | null> | null = null;

/** Returns the singleton Firebase App instance when configured. */
export function getFirebaseApp(): FirebaseApp {
  if (!appInstance) {
    appInstance = getApps()[0] ?? initializeApp(firebaseConfig);
  }
  return appInstance;
}

/** Lazily initializes Firebase Analytics in supported browser environments. */
export function getFirebaseAnalytics(): Promise<Analytics | null> {
  if (!firebaseConfig.measurementId) {
    return Promise.resolve(null);
  }
  if (!analyticsPromise) {
    analyticsPromise = isSupported()
      .then((supported) => (supported ? getAnalytics(getFirebaseApp()) : null))
      .catch(() => null);
  }
  return analyticsPromise;
}

/** Logs a custom Firebase Analytics event if Analytics is active. */
export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  void getFirebaseAnalytics().then((analytics) => {
    if (analytics) {
      logEvent(analytics, eventName, params);
    }
  });
}

/** Logs a SPA route page_view event in Firebase Analytics. */
export function trackPageView(pagePath: string) {
  trackEvent('page_view', {
    page_path: pagePath,
    page_title: typeof document !== 'undefined' ? document.title : 'Loving That Life',
  });
}
