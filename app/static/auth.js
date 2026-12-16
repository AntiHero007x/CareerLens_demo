// Google and GitHub sign-in through Firebase Authentication. Loaded as a module before app.js.
// When Firebase is not configured on the server, the app runs as before with no sign-in.
const listeners = new Set();
let currentUser = null;
let firebaseAuth = null;
let authMod = null;

const api = {
  enabled: false,
  github: false,
  user: null,
  ready: Promise.resolve(null),
  getToken: async () => null,
  onChange: cb => { listeners.add(cb); cb(currentUser); return () => listeners.delete(cb); },
  signIn: async () => { throw new Error('Sign-in is not configured.'); },
  signOut: async () => {},
};
window.CareerLensAuth = api;

function friendly(error) {
  const code = error?.code || '';
  if (code === 'auth/unauthorized-domain') return 'This address is not allowed in Firebase. Add 127.0.0.1 to Authorized domains in Firebase Console.';
  if (code === 'auth/operation-not-allowed') return 'This sign-in method is not enabled in Firebase Console.';
  if (code === 'auth/account-exists-with-different-credential') return 'This email already uses another sign-in method. Use that method instead.';
  if (code === 'auth/invalid-api-key') return 'The Firebase API key is not valid. Check .env and restart the server.';
  if (code === 'auth/network-request-failed') return 'Could not reach Firebase. Check your internet connection.';
  if (code === 'auth/popup-blocked') return 'The browser blocked the sign-in popup. Allow popups for this page and try again.';
  return error?.message || 'Sign-in failed. Try again.';
}

try {
  const config = await fetch('/api/auth/config').then(r => r.json());
  if (config?.enabled) {
    const [appMod, authLib] = await Promise.all([
      import('/static/vendor/firebase/firebase-app.js'),
      import('/static/vendor/firebase/firebase-auth.js'),
    ]);
    authMod = authLib;
    const app = appMod.initializeApp({
      apiKey: config.apiKey,
      authDomain: config.authDomain,
      projectId: config.projectId,
      appId: config.appId,
    });
    firebaseAuth = authLib.getAuth(app);
    const providers = {
      google: new authLib.GoogleAuthProvider(),
      github: new authLib.GithubAuthProvider(),
    };
    providers.google.setCustomParameters({ prompt: 'select_account' });
    const providerLabel = id => (id === 'github' ? 'GitHub' : 'Google');

    api.enabled = true;
    api.github = Boolean(config.github);
    api.ready = new Promise(resolve => {
      authLib.onAuthStateChanged(firebaseAuth, user => {
        currentUser = user;
        const providerId = user?.providerData?.[0]?.providerId || '';
        api.user = user ? { uid: user.uid, email: user.email || '', name: user.displayName || '', photo: user.photoURL || '', provider: providerLabel(providerId.includes('github') ? 'github' : 'google') } : null;
        listeners.forEach(cb => { try { cb(api.user); } catch {} });
        resolve(api.user);
      });
    });
    api.getToken = async (force = false) => {
      const user = currentUser || firebaseAuth.currentUser;
      return user ? user.getIdToken(force) : null;
    };
    api.signIn = async (providerId = 'google') => {
      const provider = providers[providerId] || providers.google;
      try {
        const result = await authLib.signInWithPopup(firebaseAuth, provider);
        currentUser = result.user;
        const signedInProvider = result.user?.providerData?.[0]?.providerId || '';
        api.user = result.user ? { uid: result.user.uid, email: result.user.email || '', name: result.user.displayName || '', photo: result.user.photoURL || '', provider: providerLabel(signedInProvider.includes('github') ? 'github' : 'google') } : null;
        return api.user;
      } catch (error) {
        if (error?.code === 'auth/popup-closed-by-user' || error?.code === 'auth/cancelled-popup-request') return null;
        if (error?.code === 'auth/popup-blocked' || error?.code === 'auth/operation-not-supported-in-this-environment') {
          await authLib.signInWithRedirect(firebaseAuth, provider);
          return null;
        }
        throw new Error(friendly(error));
      }
    };
    api.signOut = async () => {
      if (firebaseAuth) await authLib.signOut(firebaseAuth);
      currentUser = null;
      api.user = null;
    };
  }
} catch (error) {
  console.error('Firebase sign-in could not start:', error);
} finally {
  window.CareerLensAuthInitialized = true;
  window.dispatchEvent(new Event('careerlensauthready'));
}
