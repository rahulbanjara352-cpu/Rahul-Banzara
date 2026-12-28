// Admin side of the backend: login, online database, backup and the installable app.
{
  const C = window.RB_CONFIG || {}, cloud = !!(C.apiKey && C.projectId), $ = i => document.getElementById(i);
  const COLS = ['bookings', 'clients', 'invoices', 'quotes', 'leads', 'edits', 'tasks', 'files', 'gear', 'expenses'];
  const ID = /^[A-Za-z0-9]{1,60}$/;
  const RB = window.RB = { cloud };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const download = (name, data) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(data);
    a.download = name;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  };
  RB.save = async ({ filename, data }) => download(filename, data);
  const startApp = () => {
    $('login').hidden = true;
    const s = document.createElement('script');
    s.src = '../assets/app.js';
    document.body.append(s);
  };

  /* ---------- app on phone and computer ---------- */
  let prompt = null;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const changed = () => dispatchEvent(new Event('rb-install'));
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; changed(); });
  addEventListener('appinstalled', () => { prompt = null; changed(); });
  RB.desktop = {
    app: standalone ? { dock: { setIcon: async () => {}, setBadge: async n => navigator.setAppBadge?.(+n || 0) } } : null,
    install: {
      state: async () => prompt ? 'available' : '',
      request: async () => { if (!prompt) return 'cancelled'; const p = prompt; prompt = null; p.prompt(); return (await p.userChoice).outcome === 'accepted' ? 'installed' : 'cancelled'; }
    }
  };
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(e => console.warn(e));

  /* ---------- backup, same file as your old studio.html ---------- */
  let readAll, writeAll, currentSite;
  RB.backup = async () => download('RB studio backup.json', new Blob([JSON.stringify({ data: await readAll(), site: JSON.stringify(currentSite()) })], { type: 'application/json' }));
  RB.restore = () => $('restore').click();
  $('restore').onchange = async e => {
    const file = e.target.files[0];
    try {
      const b = JSON.parse(await file.text()), site = b.site ? JSON.parse(b.site) : null;
      const ok = p => { const [c, id, x] = p.split('/'); return !x && ((COLS.includes(c) && ID.test(id || '')) || p === 'settings/invoice'); };
      if (!b.data || typeof b.data !== 'object' || !Object.keys(b.data).every(ok) || (site && !(site.p && Array.isArray(site.types) && Array.isArray(site.week)))) throw new Error('not a backup');
      if (!confirm(cloud ? 'Add everything in this backup to your online studio? Items with the same ID are replaced.' : 'Replace everything saved here with this backup?')) return;
      await writeAll(b.data, site);
      location.reload();
    } catch (x) { console.error(x); alert(x.message === 'not a backup' || x instanceof SyntaxError ? 'This is not a studio backup file.' : 'The backup could not be saved. Check your internet and try again.'); }
    finally { e.target.value = ''; }
  };

  if (!cloud) {
    /* ---------- before the database is connected: this browser only ---------- */
    const KEY = 'rb-studio-data', SITE = 'rb-studio-site';
    const load = () => JSON.parse(localStorage.getItem(KEY) || '{}');
    const store = o => localStorage.setItem(KEY, JSON.stringify(o));
    const subs = [], fire = () => subs.forEach(f => f());
    const watch = (get, cb) => { const f = () => cb(get()); subs.push(f); setTimeout(f, 0); };
    RB.site = JSON.parse(localStorage.getItem(SITE) || 'null') || window.RB_SITE;
    RB.db = {
      collection: c => ({ onSnapshot: cb => watch(() => { const o = load(); return { docs: Object.keys(o).filter(k => k.startsWith(c + '/')).map(k => ({ id: k.slice(c.length + 1), data: () => o[k] })) }; }, cb) }),
      doc: p => ({
        async set(v) { const o = load(); o[p] = v; store(o); setTimeout(fire, 0); },
        async delete() { const o = load(); delete o[p]; store(o); setTimeout(fire, 0); },
        onSnapshot: cb => watch(() => { const v = load()[p]; return { exists: !!v, data: () => v }; }, cb)
      })
    };
    RB.publish = async s => {
      RB.site = s; localStorage.setItem(SITE, JSON.stringify(s));
      // clients see the change after this file replaces the old site-data.js on GitHub
      download('site-data.js', new Blob(['window.RB_SITE = ' + JSON.stringify(s, null, 2) + ';\n'], { type: 'text/javascript' }));
    };
    currentSite = () => RB.site;
    readAll = async () => load();
    writeAll = async (d, s) => { store(d); if (s) localStorage.setItem(SITE, JSON.stringify(s)); };
    addEventListener('storage', e => { if (e.key === KEY) fire(); });
    const LOCK = window.RB_LOCK || '', opened = () => { try { return localStorage.getItem('rb-owner') === LOCK; } catch (e) { return false; } };
    if (!LOCK || opened()) startApp();
    else {
      const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
      $('l-e').hidden = $('l-forgot').hidden = true; $('l-email').required = false; $('l-pl').textContent = 'Owner code'; $('l-go').textContent = 'Unlock';
      $('l-msg').textContent = 'This page is private.'; $('login').hidden = false;
      $('login').onsubmit = async e => {
        e.preventDefault(); $('l-go').disabled = true;
        try {
          const [salt, want] = LOCK.split(':'), k = await crypto.subtle.importKey('raw', new TextEncoder().encode($('l-pass').value.trim().toLowerCase()), 'PBKDF2', false, ['deriveBits']);
          const got = hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: 400000, salt: Uint8Array.from(salt.match(/../g), x => parseInt(x, 16)) }, k, 256));
          if (got === want) { localStorage.setItem('rb-owner', LOCK); $('l-pass').value = ''; startApp(); } else $('l-msg').textContent = 'Wrong code.';
        } catch (x) { console.error(x); $('l-msg').textContent = 'Could not unlock here. Open the admin link in Chrome.'; }
        $('l-go').disabled = false;
      };
    }
  } else {
    /* ---------- online: Firebase login and Firestore ---------- */
    const app = FB.initializeApp(C), auth = FB.initializeAuth(app, { persistence: FB.browserLocalPersistence });
    const fs = FB.initializeFirestore(app, { localCache: FB.persistentLocalCache({ tabManager: FB.persistentMultipleTabManager() }) });
    const ref = p => FB.doc(fs, ...p.split('/')), msg = t => { $('l-msg').textContent = t; };
    // Offline changes are kept on the device and sent when internet is back
    const send = p => {
      let late = false;
      p.catch(e => { if (late) { console.error(e); alert('A change could not be saved online (' + (e.code || 'error') + ').'); } });
      return Promise.race([p, wait(navigator.onLine ? 8000 : 0).then(() => { late = true; })]);
    };
    const set = (p, v) => send(FB.setDoc(ref(p), v));
    RB.db = {
      collection: c => ({ onSnapshot: (cb, bad) => FB.onSnapshot(FB.collection(fs, c), cb, bad) }),
      doc: p => ({ set: v => set(p, v), delete: () => send(FB.deleteDoc(ref(p))), onSnapshot: (cb, bad) => FB.onSnapshot(ref(p), s => cb({ exists: s.exists(), data: () => s.data() }), bad) })
    };
    const siteRef = () => ref('public/site'), parse = s => s.exists() ? JSON.parse(s.data().json) : null;
    RB.publish = async s => { RB.site = s; await set('public/site', { json: JSON.stringify(s), at: Date.now() }); };
    RB.onSite = cb => FB.onSnapshot(siteRef(), s => { const v = parse(s); if (v) { RB.site = v; cb(JSON.parse(JSON.stringify(v))); } }, e => console.error(e));
    currentSite = () => RB.site;
    const once = r => new Promise((ok, no) => { const un = FB.onSnapshot(r, s => { setTimeout(() => un(), 0); ok(s); }, no); });
    readAll = async () => {
      const o = {};
      for (const c of COLS) (await once(FB.collection(fs, c))).docs.forEach(d => { o[c + '/' + d.id] = d.data(); });
      const s = await once(ref('settings/invoice'));
      if (s.exists()) o['settings/invoice'] = s.data();
      return o;
    };
    writeAll = async (d, s) => { // needs a real answer from the server before the page reloads
      if (!navigator.onLine) throw new Error('offline');
      for (const [p, v] of Object.entries(d)) await FB.setDoc(ref(p), v);
      if (s) await FB.setDoc(siteRef(), { json: JSON.stringify(s), at: Date.now() });
    };
    RB.logout = async () => { await FB.signOut(auth); await FB.terminate(fs); await FB.clearIndexedDbPersistence(fs).catch(() => {}); location.reload(); };

    // A stranger must not be able to read your private data. This asks without a login and expects a refusal.
    const openToAll = () => fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(C.projectId)}/databases/(default)/documents/settings/invoice?key=${encodeURIComponent(C.apiKey)}`)
      .then(r => r.status === 200 || r.status === 404 ? 'Danger: anyone can read your data. Publish backend/firestore.rules in Firebase now.' : '', () => '');

    let running = false;
    FB.onAuthStateChanged(auth, async user => {
      if (!user) { if (!running) { $('login').hidden = false; $('l-email').focus(); } return; }
      if (running) return;
      running = true; RB.email = user.email; msg('Opening your studio…');
      RB.site = await Promise.race([FB.getDoc(siteRef()).then(parse), wait(6000)]).catch(() => null) || window.RB_SITE;
      RB.warning = openToAll();
      startApp();
    });
    const say = e => ({ 'auth/invalid-credential': 'Wrong email or password.', 'auth/wrong-password': 'Wrong email or password.', 'auth/user-not-found': 'Wrong email or password.', 'auth/invalid-email': 'Check the email address.', 'auth/too-many-requests': 'Too many tries. Wait a few minutes.', 'auth/network-request-failed': 'No internet connection.', 'auth/operation-not-allowed': 'Turn on Email/Password in Firebase Authentication.', 'auth/invalid-api-key': 'The apiKey in config.js is not right.' })[e.code] || 'Could not log in (' + (e.code || e.message) + ').';
    $('login').onsubmit = async e => {
      e.preventDefault(); $('l-go').disabled = true; msg('Logging in…');
      try { await FB.signInWithEmailAndPassword(auth, $('l-email').value.trim(), $('l-pass').value); $('l-pass').value = ''; } catch (x) { msg(say(x)); }
      $('l-go').disabled = false;
    };
    $('l-forgot').onclick = async () => {
      const m = $('l-email').value.trim();
      if (!m) { msg('Type your email first.'); $('l-email').focus(); return; }
      try { await FB.sendPasswordResetEmail(auth, m); msg('If this email has an account, a reset link is on its way.'); } catch (x) { msg(say(x)); }
    };
  }
}
