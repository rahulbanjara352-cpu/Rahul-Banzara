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
    // Send a request into the database. The rules let visitors add one, never read or change any.
    RB.book = async b => {
      const root = `projects/${C.projectId}/databases/(default)/documents`, d = String(b.phone).replace(/\D/g, '').replace(/^0+/, '');
      const doc = {
        name: b.name.slice(0, 80), phone: '+' + (d.length === 10 ? '91' + d : d).slice(0, 15), email: b.email, brand: b.brand, kind: b.kind, loc: b.loc,
        budget: b.budget, idea: b.idea.slice(0, 1500), refs: b.refs, typeId: b.typeId.slice(0, 20), date: b.date, s: b.s, urgent: b.urgent
      };
      const v = x => typeof x === 'string' ? { stringValue: x } : typeof x === 'boolean' ? { booleanValue: x } : { integerValue: String(x) };
      const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789', id = [...crypto.getRandomValues(new Uint8Array(20))].map(n => abc[n % 62]).join('');
      const req = {
        update: { name: `${root}/requests/${id}`, fields: Object.fromEntries(Object.entries(doc).map(([k, x]) => [k, v(x)])) },
        updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }], currentDocument: { exists: false }
      };
      // The hold has only the day and time, no client details, so the calendar can show it to everyone
      const hold = b.e && !b.urgent && {
        update: { name: `${root}/holds/${id}`, fields: { d: v(b.date), s: v(b.s), e: v(b.e) } },
        updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }], currentDocument: { exists: false }
      };
      const send = writes => fetch(`https://firestore.googleapis.com/v1/${root}:commit?key=${encodeURIComponent(C.apiKey)}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(10000), keepalive: true, body: JSON.stringify({ writes })
      });
      let r = await send(hold ? [req, hold] : [req]);
      if (hold && r.status === 403) r = await send([req]); // the request matters more than the hold
      else if (hold && r.ok) (RB.holds ||= []).push({ d: b.date, s: b.s, e: b.e, at: Date.now() });
      if (!r.ok) throw new Error('booking ' + r.status);
      return !!hold && (RB.holds || []).some(h => h.d === b.date && h.s === b.s);
    };
    // Days on hold from requests of the last days
    fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(C.projectId)}/databases/(default)/documents:runQuery?key=${encodeURIComponent(C.apiKey)}`, {
      method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'holds' }], where: { fieldFilter: { field: { fieldPath: 'at' }, op: 'GREATER_THAN', value: { timestampValue: new Date(Date.now() - 7 * 864e5).toISOString() } } }, limit: 300 } })
    }).then(r => { RB.holdsOn = r.ok; return r.ok ? r.json() : []; })
      .then(l => { RB.holds = l.filter(x => x.document).map(x => x.document.fields).map(f => ({ d: f.d.stringValue, s: +f.s.integerValue, e: +f.e.integerValue, at: Date.parse(f.at.timestampValue) })); if (started) RB.onHolds?.(); })
      .catch(e => console.warn('No holds:', e.message));
    fetch(url('public/site?'), { cache: 'no-store' })
      .then(r => r.ok ? r.json() : Promise.reject(new Error('site ' + r.status)))
      .then(d => { const s = JSON.parse(d.fields.json.stringValue); if (started) RB.setSite?.(s); else RB.site = s; })
      .catch(e => console.warn('Using site-data.js:', e.message))
      .finally(start);
    setTimeout(start, 2500); // slow connection: show the site, newer dates replace it when they arrive
  }
}
