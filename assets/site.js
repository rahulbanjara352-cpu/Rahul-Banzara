// Website side of the backend: reads your public settings and free dates, and sends booking requests.
{
  const C = window.RB_CONFIG || {}, on = !!(C.apiKey && C.projectId);
  const url = p => `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(C.projectId)}/databases/(default)/documents/${p}key=${encodeURIComponent(C.apiKey)}`;
  const RB = window.RB = {};
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    const s = document.createElement('script');
    s.src = 'assets/app.js';
    document.body.append(s);
  };
  if (!on) start();
  else {
    // Send a request straight into the admin. Only new, pending requests are allowed by the rules.
    RB.book = async ({ id, ...b }) => {
      const v = x => typeof x === 'string' ? { stringValue: x } : typeof x === 'boolean' ? { booleanValue: x } : { integerValue: String(x) };
      const r = await fetch(url(`bookings?documentId=${id}&`), {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(10000), keepalive: true,
        body: JSON.stringify({ fields: Object.fromEntries(Object.entries(b).map(([k, x]) => [k, v(x)])) })
      });
      if (!r.ok) throw new Error('booking ' + r.status);
    };
    fetch(url('public/site?'), { cache: 'no-store' })
      .then(r => r.ok ? r.json() : Promise.reject(new Error('site ' + r.status)))
      .then(d => { const s = JSON.parse(d.fields.json.stringValue); if (started) RB.setSite?.(s); else RB.site = s; })
      .catch(e => console.warn('Using site-data.js:', e.message))
      .finally(start);
    setTimeout(start, 2500); // slow connection: show the site, newer dates replace it when they arrive
  }
}
