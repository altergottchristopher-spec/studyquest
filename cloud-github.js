// Cloud sync when the site is hosted outside claude.ai (for example on GitHub Pages), through your own free Firebase project.
// Paste your web app's config below (Firebase console > Project settings > Your apps). It is public by design: firestore.rules protects the data.
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyCnbbS-KY_y7IwNqKFDDYxnWrlJlgmbdhY',
  authDomain: 'study-956b3.firebaseapp.com',
  projectId: 'study-956b3',
  appId: '1:478684642107:web:5821bd5a8c46c62696551e',
};

// Gives the page the same small db/user interface claude.ai provides, so the existing sync and password code runs unchanged.
(() => {
  if (window.claude || !FIREBASE_CONFIG.apiKey) return; // claude.ai brings its own; no config means progress stays in this browser
  const V = 'https://www.gstatic.com/firebasejs/13.4.0/';
  let ready = null;
  const start = () => ready ??= (async () => {
    const [{ initializeApp }, { getAuth, signInAnonymously }, F] = await Promise.all(
      ['firebase-app', 'firebase-auth', 'firebase-firestore'].map(s => import(V + s + '.js')));
    const app = initializeApp(FIREBASE_CONFIG), fs = F.getFirestore(app);
    const { user } = await signInAnonymously(getAuth(app)); // one anonymous id per browser; passwords link accounts across devices
    const ref = p => {
      const r = F.doc(fs, p);
      return {
        id: r.id,
        get: async () => { const s = await F.getDoc(r); return { id: r.id, exists: s.exists(), data: () => s.data(), metadata: { fromCache: s.metadata.fromCache } }; },
        set: d => F.setDoc(r, d),
        delete: () => F.deleteDoc(r),
        acquire: async () => ({ acquired: true }), // shortcut: no lease, so two people claiming one username in the same second could collide; add a Firestore transaction if that matters
      };
    };
    // top(n): the leaderboard's highest-XP entries; one orderBy needs no composite index
    const top = async n => (await F.getDocs(F.query(F.collection(fs, 'lb'), F.orderBy('xp', 'desc'), F.limit(n)))).docs.map(d => ({ id: d.id, ...d.data() }));
    return { db: { doc: ref, collection: c => ({ doc: id => ref(c + '/' + id) }), top }, uid: user.uid };
  })();
  window.claude = {
    use: async n => {
      try { const s = await start(); return n === 'db' ? s.db : n === 'user' ? { id: async () => s.uid } : null; }
      catch (e) { console.warn('Cloud sync unavailable:', e); return null; }
    },
  };
  window.SQ_HOSTED = true;
})();
