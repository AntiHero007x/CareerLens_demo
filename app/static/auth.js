// Email, Google, and optional GitHub sign-in through Firebase Authentication. Loaded before app.js.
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
  signInWithEmail: async () => { throw new Error('Sign-in is not configured.'); },
  signUpWithEmail: async () => { throw new Error('Sign-in is not configured.'); },
  resetPassword: async () => { throw new Error('Sign-in is not configured.'); },
  signOut: async () => {},
};
window.CareerLensAuth = api;

function friendly(error) {
  const code = error?.code || '';
  if (code === 'auth/unauthorized-domain') return 'This address is not allowed in Firebase. Add this app domain in Firebase Authentication settings.';
  if (code === 'auth/operation-not-allowed') return 'Email and password sign-in is not enabled in Firebase Authentication settings.';
  if (code === 'auth/account-exists-with-different-credential') return 'This email already uses another sign-in method. Use that method instead.';
  if (['auth/invalid-credential','auth/invalid-login-credentials','auth/user-not-found','auth/wrong-password'].includes(code)) return 'That email and password do not match an account.';
  if (code === 'auth/email-already-in-use') return 'An account already uses this email. Sign in instead.';
  if (code === 'auth/weak-password') return 'Choose a stronger password with at least 8 characters.';
  if (code === 'auth/too-many-requests') return 'Too many attempts. Wait a little, then try again.';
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
    const providerLabel = id => (id === 'github' ? 'GitHub' : id === 'password' ? 'Email' : 'Google');
    const viewUser = (user, providerId='') => {
      if (!user) return null;
      const id=providerId||user.providerData?.[0]?.providerId||'';
      return {uid:user.uid,email:user.email||'',name:user.displayName||'',photo:user.photoURL||'',provider:providerLabel(id.includes('github')?'github':id==='password'?'password':'google')};
    };

    api.enabled = true;
    api.github = Boolean(config.github);
    api.ready = new Promise(resolve => {
      authLib.onAuthStateChanged(firebaseAuth, user => {
        currentUser = user;
        api.user = viewUser(user);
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
        api.user = viewUser(result.user);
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
    api.signInWithEmail = async (email,password) => {
      try {
        const result=await authLib.signInWithEmailAndPassword(firebaseAuth,email,password);
        currentUser=result.user;api.user=viewUser(result.user,'password');return api.user;
      } catch(error) { throw new Error(friendly(error)); }
    };
    api.signUpWithEmail = async (name,email,password) => {
      try {
        const result=await authLib.createUserWithEmailAndPassword(firebaseAuth,email,password);
        if(name) await authLib.updateProfile(result.user,{displayName:name});
        currentUser=result.user;api.user=viewUser(result.user,'password');return api.user;
      } catch(error) { throw new Error(friendly(error)); }
    };
    api.resetPassword = async email => {
      try { await authLib.sendPasswordResetEmail(firebaseAuth,email); }
      catch(error) { throw new Error(friendly(error)); }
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
