// Email alert for new bookings and calls. Runs in Rahul's own Google account (script.google.com), every 5 minutes.
// Setup: paste this in a new Apps Script project, paste email-alert.json as appsscript.json, run start() once and allow it.
const PROJECT = 'bookingrbphotography';
const ADMIN = 'https://bookingrbphotography.web.app/admin/';

function start() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  PropertiesService.getScriptProperties().setProperty('sent', JSON.stringify(find().map(r => r.id))); // old ones: no email
  ScriptApp.newTrigger('check').timeBased().everyMinutes(5).create();
  MailApp.sendEmail(me(), 'Booking alerts are on', 'You will get an email here when a client sends a booking or asks for a call on your website.');
}

function check() {
  const p = PropertiesService.getScriptProperties(), sent = JSON.parse(p.getProperty('sent') || '[]');
  find().filter(r => !sent.includes(r.id)).forEach(r => {
    const call = r.typeId === 'call' || r.call, lines = [
      'Name: ' + r.name, 'Phone: ' + r.phone, 'Work: ' + (r.kind || r.need || '-'),
      (call ? 'Call on: ' : 'Date: ') + (r.date || r.next) + ', ' + clock(r.s ?? r.tm),
      r.loc ? 'Where: ' + r.loc : '', r.idea || r.note ? 'Note: ' + (r.idea || r.note) : '', '', 'Open your admin: ' + ADMIN];
    MailApp.sendEmail(me(), (call ? 'Call request: ' : 'New booking request: ') + String(r.name).replace(/\s+/g, ' ').slice(0, 60), lines.filter((x, i) => x || i > 5).join('\n'));
    sent.push(r.id);
    p.setProperty('sent', JSON.stringify(sent.slice(-250)));
  });
}

const me = () => Session.getEffectiveUser().getEmail();
const clock = m => Utilities.formatDate(new Date(Date.UTC(2000, 0, 1, 0, Number(m) || 0)), 'UTC', 'h:mm a');

// New requests wait in "requests". When the admin is open they move to "bookings" or "leads" with the same id, so all three are checked.
function find() {
  const week = Date.now() - 7 * 864e5, out = {};
  [['requests', { timestampValue: new Date(week).toISOString() }], ['bookings', { integerValue: String(week) }], ['leads', { integerValue: String(week) }]].forEach(([c, value]) => {
    const r = UrlFetchApp.fetch('https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents:runQuery', {
      method: 'post', contentType: 'application/json', headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': PROJECT },
      payload: JSON.stringify({ structuredQuery: { from: [{ collectionId: c }], where: { fieldFilter: { field: { fieldPath: 'at' }, op: 'GREATER_THAN', value } }, limit: 100 } })
    });
    JSON.parse(r.getContentText()).filter(x => x.document).forEach(({ document: d }) => {
      const id = d.name.split('/').pop(), o = { id };
      Object.keys(d.fields || {}).forEach(k => { o[k] = Object.values(d.fields[k])[0]; });
      const site = /^[A-Za-z0-9]{20}$/.test(id) && (c === 'requests' || (c === 'bookings' && o.status === 'pending') || (c === 'leads' && o.call));
      if (site) out[id] = o;
    });
  });
  return Object.values(out);
}
