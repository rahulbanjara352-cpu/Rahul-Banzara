// Website motion: the "I shoot" reel and the camera. Used by app.js through window.RBPlay.
{
  const ROOT = new URL('..', document.currentScript.src).href, $ = i => document.getElementById(i);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos, lerp = (a, b, k) => a + (b - a) * k, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const rnd = i => { const x = sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }; // same number every time
  const pics = ['perfume', 'drinks', 'jewellery', 'gold'].map(n => { const i = new Image(); i.src = `${ROOT}assets/img/work-${n}.webp`; return i; });
  const ok = i => i.complete && i.naturalWidth;

  /* ---------- the reel: one moving scene for each type of shoot ---------- */
  const glow = (x, W, H, px, py, r, stops) => { const g = x.createRadialGradient(W * px, H * py, 0, W * px, H * py, Math.max(W, H) * r); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); x.fillStyle = g; x.fillRect(0, 0, W, H); };
  const at = (W, H) => W > H ? [W * .77, H * .48, H] : [W * .5, H * .36, W * .82]; // centre and size of the drawing: right on wide, top on phones
  const SCENES = {
    ad(x, W, H, t) { // a bottle on set while the key light sweeps across it
      const [cx, cy, u] = at(W, H), s = sin(t * 1.1), lx = cx + s * u * .5;
      glow(x, W, H, lx / W, .4, .62, ['#ffb05c', '#f2602f', '#8a2a18', '#2a0f12']);
      const top = cy - u * .3, bw = u * .3, bh = u * .5, floor = top + u * .12 + bh;
      x.fillStyle = 'rgba(20,6,8,.55)'; x.fillRect(0, floor, W, H - floor);
      const bottle = () => {
        const g = x.createLinearGradient(cx - bw / 2, 0, cx + bw / 2, 0), k = cl(.5 + s * .42, .06, .94);
        g.addColorStop(0, '#2b0d0c'); g.addColorStop(cl(k - .22), '#7a2613'); g.addColorStop(k, '#ffd9a8'); g.addColorStop(cl(k + .1), '#d9562a'); g.addColorStop(1, '#2b0d0c');
        x.fillStyle = g; x.beginPath(); x.moveTo(cx - bw * .5, top + u * .16); x.quadraticCurveTo(cx - bw * .5, top + u * .11, cx - bw * .3, top + u * .11); x.lineTo(cx + bw * .3, top + u * .11); x.quadraticCurveTo(cx + bw * .5, top + u * .11, cx + bw * .5, top + u * .16); x.lineTo(cx + bw * .4, floor); x.lineTo(cx - bw * .4, floor); x.closePath(); x.fill();
        x.fillStyle = '#16080a'; x.fillRect(cx - bw * .17, top - u * .04, bw * .34, u * .14);
        x.fillStyle = 'rgba(255,236,225,.75)'; x.fillRect(cx - bw * .17 + bw * .34 * cl(.5 + s * .4), top - u * .04, bw * .035, u * .14);
        x.fillStyle = 'rgba(255,236,225,.9)'; x.fillRect(cx - bw * .2, top + u * .33, bw * .4, u * .008); x.fillRect(cx - bw * .12, top + u * .36, bw * .24, u * .005);
      };
      bottle(); x.save(); x.globalAlpha = .2; x.translate(0, floor * 2); x.scale(1, -1); bottle(); x.restore();
    },
    music(x, W, H, t) { // bars around a speaker, beating
      const [cx, cy, u] = at(W, H), beat = Math.pow(1 - (t * 2 % 1), 3);
      glow(x, W, H, cx / W, cy / H, .6, ['#7d2415', '#3a1214', '#14090c']);
      for (let i = 0; i < 4; i++) { const k = (t * .55 + i / 4) % 1; x.strokeStyle = `rgba(255,140,90,${(1 - k) * .4})`; x.lineWidth = u * .004; x.beginPath(); x.arc(cx, cy, u * (.2 + k * .6), 0, TAU); x.stroke(); }
      const n = 72; x.lineWidth = u * .009; x.lineCap = 'round';
      for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .15, v = Math.abs(sin(i * .55 + t * 4) * sin(i * .21 - t * 2.3)) * .15 + .015 + beat * .05 * rnd(i), r = u * .235; x.strokeStyle = i % 3 ? '#f4683f' : '#ffd0a0'; x.beginPath(); x.moveTo(cx + cos(a) * r, cy + sin(a) * r); x.lineTo(cx + cos(a) * (r + v * u), cy + sin(a) * (r + v * u)); x.stroke(); }
      const r = u * (.17 + beat * .022), g = x.createRadialGradient(cx - r * .3, cy - r * .3, 0, cx, cy, r); g.addColorStop(0, '#ffb05c'); g.addColorStop(.6, '#ef5a30'); g.addColorStop(1, '#7d2415'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fill();
      x.fillStyle = '#14090c'; x.beginPath(); x.arc(cx, cy, r * .3, 0, TAU); x.fill(); x.lineCap = 'butt';
    },
    film(x, W, H, t) { // projector beam, dust and wide-screen bars
      x.fillStyle = '#10070a'; x.fillRect(0, 0, W, H);
      const px = W * 1.02, py = H * .1, f = .82 + .12 * sin(t * 19) * sin(t * 7), sw = sin(t * .5) * H * .06;
      const g = x.createRadialGradient(px, py, 0, px, py, W * 1.1); g.addColorStop(0, `rgba(255,228,190,${f})`); g.addColorStop(.35, `rgba(248,127,35,${f * .5})`); g.addColorStop(1, 'rgba(109,38,31,.05)');
      x.fillStyle = g; x.beginPath(); x.moveTo(px, py); x.lineTo(-W * .1, H * .22 + sw); x.lineTo(-W * .1, H * 1.25 + sw); x.closePath(); x.fill();
      for (let i = 0; i < 90; i++) { const k = (rnd(i) + t * .035 * (.4 + rnd(i + 9))) % 1, d = 1 - k, y = lerp(py, H * (.22 + rnd(i + 40) * 1), d) + sin(t + i) * H * .015; x.fillStyle = `rgba(255,236,215,${.15 + rnd(i + 70) * .6})`; x.beginPath(); x.arc(W * k, y, Math.max(W, H) * (.0008 + rnd(i + 3) * .0022), 0, TAU); x.fill(); }
      const b = H * lerp(0, .09, cl((t % 100) * 1.4)); x.fillStyle = '#000'; x.fillRect(0, 0, W, b); x.fillRect(0, H - b, W, b);
    },
    product(x, W, H, t) { // a box turning on a plinth
      const [cx, cy, u] = at(W, H); glow(x, W, H, cx / W, .3, .65, ['#ffe0c4', '#ffab66', '#e2592c', '#5a1a16']);
      const s = u * .19, a = t * .8, py = cy + u * .24;
      x.fillStyle = '#4c1614'; x.beginPath(); x.ellipse(cx, py + u * .1, u * .36, u * .085, 0, 0, TAU); x.fill(); x.fillRect(cx - u * .36, py, u * .72, u * .1);
      x.fillStyle = '#ffd3ad'; x.beginPath(); x.ellipse(cx, py, u * .36, u * .085, 0, 0, TAU); x.fill();
      x.fillStyle = 'rgba(60,15,10,.35)'; x.beginPath(); x.ellipse(cx, py, s * 1.5, s * .36, 0, 0, TAU); x.fill();
      const P = (i, y) => [cx + cos(a + i * TAU / 4) * s * 1.35, y + sin(a + i * TAU / 4) * s * .33], h = s * 2.1, lift = u * .045 + sin(t * 1.6) * u * .015;
      for (let i = 0; i < 4; i++) { const m = a + (i + .5) * TAU / 4; if (sin(m) <= 0) continue; const p = P(i, py - lift), q = P(i + 1, py - lift), l = cl(.5 + cos(m) * .5); x.fillStyle = `rgb(${lerp(70, 244, l)},${lerp(20, 104, l)},${lerp(22, 63, l)})`; x.beginPath(); x.moveTo(...p); x.lineTo(...q); x.lineTo(q[0], q[1] - h); x.lineTo(p[0], p[1] - h); x.closePath(); x.fill();
        x.fillStyle = 'rgba(255,240,228,.85)'; const e = (k, v) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k) - h * v]; x.beginPath(); x.moveTo(...e(.22, .62)); x.lineTo(...e(.78, .62)); x.lineTo(...e(.78, .56)); x.lineTo(...e(.22, .56)); x.closePath(); x.fill(); }
      x.fillStyle = '#ffc48f'; x.beginPath(); for (let i = 0; i < 4; i++) { const p = P(i, py - lift - h); i ? x.lineTo(...p) : x.moveTo(...p); } x.closePath(); x.fill();
    },
    fashion(x, W, H, t) { // silk moving in the wind
      glow(x, W, H, .8, .1, .9, ['#8a2f1d', '#3c1315', '#14090c']);
      const n = 64, wide = W > H; x.lineWidth = Math.max(1, H * .0075);
      for (let i = 0; i < n; i++) { const k = i / n, sh = .5 + .5 * sin(k * 15 + sin(t * .7) * 2 + t * .9); x.strokeStyle = `rgba(${lerp(120, 255, sh)},${lerp(32, 176, sh * sh)},${lerp(26, 118, sh * sh)},.92)`; x.beginPath();
        for (let j = 0; j <= 40; j++) { const v = j / 40, w = sin(v * 4.2 + t * 1.2 + k * 2.4) * .075 + sin(v * 8 - t * .9 + k * 5) * .028, px = wide ? W * (.4 + .56 * k + w * (1 + k) - v * .1) : W * (.04 + .92 * k + w), py = H * (v * 1.06 - .03); j ? x.lineTo(px, py) : x.moveTo(px, py); }
        x.stroke(); }
    },
    reels(x, W, H, t) { // vertical videos rolling past, with your own work in them
      x.fillStyle = '#1c0b0e'; x.fillRect(0, 0, W, H); const wide = W > H, cw = wide ? W * .165 : W * .3, ch = cw * 1.7, gap = cw * .1, x0 = wide ? W * .45 : W * .01;
      x.save(); x.translate(W * .7, H / 2); x.rotate(-.1); x.translate(-W * .7, -H / 2);
      for (let c = 0; c < 3; c++) for (let r = -1; r < Math.ceil(H / ch) + 2; r++) {
        const L = ch + gap, off = t * H * (.07 + c * .025) * (c % 2 ? 1 : -1), base = Math.floor(off / L), y = r * L + (off - base * L) - gap, px = x0 + c * (cw + gap), im = pics[(((r - base) + c * 2) % 4 + 4) % 4];
        x.save(); x.beginPath(); x.roundRect(px, y, cw, ch, cw * .09); x.clip();
        if (ok(im)) { const sw = im.naturalHeight / 1.7, fx = [.5, .5, .5, .52][pics.indexOf(im)]; x.drawImage(im, cl(im.naturalWidth * fx - sw / 2, 0, im.naturalWidth - sw), 0, sw, im.naturalHeight, px, y, cw, ch); } else { x.fillStyle = '#b43518'; x.fillRect(px, y, cw, ch); }
        const k = (t * .3 + rnd(r * 3 + c)) % 1; x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(px + cw * .08, y + ch * .95, cw * .84, ch * .008); x.fillStyle = '#fff'; x.fillRect(px + cw * .08, y + ch * .95, cw * .84 * k, ch * .008); x.restore();
      }
      x.restore();
    },
    event(x, W, H, t) { // party lights out of focus, with paper falling
      x.fillStyle = '#1d0a0d'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 34; i++) { const r = Math.max(W, H) * (.02 + rnd(i) * .05), px = W * (.25 + rnd(i + 20) * .8) + sin(t * .4 + i) * W * .02, py = H * rnd(i + 50) * .85 + cos(t * .3 + i * 2) * H * .02, a = .1 + .22 * Math.abs(sin(t * (.5 + rnd(i + 5)) + i)); x.fillStyle = ['rgba(255,162,77,', 'rgba(241,90,58,', 'rgba(255,214,170,'][i % 3] + a + ')'; x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill(); }
      x.globalCompositeOperation = 'source-over';
      for (let i = 0; i < 60; i++) { const k = (rnd(i + 7) + t * (.09 + rnd(i) * .1)) % 1, s = Math.max(W, H) * .008; x.save(); x.translate(W * rnd(i + 33) + sin(t * 1.4 + i) * W * .02, H * (k * 1.1 - .05)); x.rotate(t * 2 * (rnd(i) - .5) + i); x.scale(1, cos(t * 4 + i)); x.fillStyle = ['#ffa24d', '#f15a3a', '#ffece1'][i % 3]; x.fillRect(-s, -s / 2, s * 2, s); x.restore(); }
    },
    corporate(x, W, H, t) { // a skyline switching its lights on
      const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a1a16'); g.addColorStop(.6, '#ef6a35'); g.addColorStop(1, '#ffb871'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.fillStyle = '#ffe0bd'; x.beginPath(); x.arc(W * .72, H * lerp(.6, .34, cl(t / 5)), Math.min(W, H) * .13, 0, TAU); x.fill();
      for (let l = 0; l < 3; l++) { const bw = Math.max(W, H) * (.05 + l * .017), sh = t * W * .008 * (l + 1), n = Math.ceil(W / bw) + 2, s0 = Math.floor(sh / bw); for (let i = 0; i < n; i++) { const id = i + s0 + l * 100, h = H * (.62 - l * .13) * (.55 + rnd(id) * .5) * cl(t * 1.6 - i / n * .8), px = i * bw - (sh - s0 * bw); x.fillStyle = ['#a03a22', '#61201b', '#1f0b0e'][l]; x.fillRect(px, H - h, bw * .92, h);
        if (l) for (let a = 0; a < 3; a++) for (let b = 0; b < 14; b++) { const y = H - h + bw * .2 + b * bw * .34; if (y > H || rnd(id * 7 + a * 31 + b * 13) < .55) continue; x.fillStyle = `rgba(255,205,140,${cl(sin(t * .8 + rnd(id + a + b * 5) * 9) * 2 + .6)})`; x.fillRect(px + bw * (.14 + a * .24), y, bw * .14, bw * .17); } } }
    },
    lens(x, W, H, t) { // an aperture opening and closing
      const [cx, cy, u] = at(W, H), R = u * .4, o = .5 + .42 * sin(t * 1.2), n = 8; glow(x, W, H, cx / W, cy / H, .7, ['#6d261f', '#2a1012', '#14090c']);
      x.save(); x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.clip(); glow(x, W, H, cx / W, cy / H, .3, ['#fff1dc', '#ffa24d', '#f15a3a']);
      const r = R * lerp(.12, .8, o), tw = (1 - o) * .9;
      for (let i = 0; i < n; i++) { const a = i / n * TAU + tw, b = a + TAU / n, p = [cx + cos(a) * r, cy + sin(a) * r], q = [cx + cos(b) * r, cy + sin(b) * r], d = [q[0] - p[0], q[1] - p[1]], m = Math.hypot(...d) || 1, e = [p[0] - d[0] / m * R * 2.4, p[1] - d[1] / m * R * 2.4], c = lerp(28, 78, .5 + .5 * cos(a - .8)); x.fillStyle = `rgb(${c * 1.25},${c * .5},${c * .5})`; x.strokeStyle = 'rgba(255,190,160,.35)'; x.lineWidth = u * .003; x.beginPath(); x.moveTo(...q); x.lineTo(...e); x.lineTo(cx + cos(a - .5) * R * 2.6, cy + sin(a - .5) * R * 2.6); x.lineTo(cx + cos(b) * R * 2.6, cy + sin(b) * R * 2.6); x.closePath(); x.fill(); x.stroke(); }
      x.restore(); x.strokeStyle = '#1a0b0d'; x.lineWidth = u * .05; x.beginPath(); x.arc(cx, cy, R + u * .02, 0, TAU); x.stroke(); x.strokeStyle = 'rgba(255,190,160,.55)'; x.lineWidth = u * .004; x.beginPath(); x.arc(cx, cy, R + u * .046, 0, TAU); x.stroke();
    }
  };
  const sceneOf = k => SCENES[[[/music|song/i, 'music'], [/short|film(?!.*ad)/i, 'film'], [/product|food/i, 'product'], [/fashion|model|cloth/i, 'fashion'], [/reel|social/i, 'reels'], [/event|wedding|party/i, 'event'], [/corporate|company|business/i, 'corporate']].find(([r]) => !/^ad\b/i.test(k) && r.test(k))?.[1] || (/^ad\b|advert|commercial/i.test(k) ? 'ad' : 'lens')];

  const HOLD = 4.2, reel = { kinds: [], i: 0, old: -1, t0: 0, tOld: 0, stop: false };
  const word = k => esc(k).split(' ').map(w => `<span class="rw">${[...w.matchAll(/&#\d+;|[\s\S]/g)].map((m, i) => `<i style="--n:${i}" aria-hidden="true">${m[0]}</i>`).join('')}</span>`).join(' ');
  const reelHTML = kinds => {
    kinds = kinds.filter(k => !/^others?$/i.test(k)); if (!kinds.length) return '';
    reel.kinds = kinds; if (reel.i >= kinds.length) reel.i = 0; const k = kinds[reel.i] || '';
    return `<div class="reel" id="reel"><div class="stage"><canvas id="reel-c" aria-hidden="true"></canvas><div class="rt"><p>I shoot</p><h2 id="reel-w" aria-label="${esc(k)}">${word(k)}</h2><button class="b pill" id="reel-b" data-a="kindjump" data-v="${esc(k)}">Book this</button></div></div><div class="rk" role="group" aria-label="Types of shoot">${kinds.map((x, i) => `<button data-reel="${i}" class="${i === reel.i ? 'on' : ''}" aria-pressed="${i === reel.i}">${esc(x)}<i></i></button>`).join('')}</div></div>`;
  };
  const cut = (i, now) => {
    if (i === reel.i) return; reel.old = reel.i; reel.tOld = reel.t0; reel.i = i; reel.t0 = now; const k = reel.kinds[i];
    $('reel-w').innerHTML = word(k); $('reel-w').setAttribute('aria-label', k); $('reel-b').dataset.v = k;
    document.querySelectorAll('[data-reel]').forEach((b, n) => { b.classList.toggle('on', n === i); b.setAttribute('aria-pressed', n === i); b.querySelector('i').style.transform = ''; if (n === i) { const p = b.parentElement; p.scrollTo({ left: b.offsetLeft - p.clientWidth / 2 + b.clientWidth / 2, behavior: calm.matches ? 'auto' : 'smooth' }); } });
  };
  const fit = (c, max = 1500) => { const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2, max / (r.width || 1)), w = Math.round(r.width * d), h = Math.round(r.height * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } return c.getContext('2d'); };
  const seen = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; };
  const drawReel = now => {
    const c = $('reel-c'); if (!c || !seen(c) || !reel.kinds.length) return; if (!reel.t0) reel.t0 = now;
    let t = now - reel.t0; if (!calm.matches && !reel.stop && t > HOLD && reel.kinds.length > 1) { cut((reel.i + 1) % reel.kinds.length, now); t = 0; }
    const x = fit(c), W = c.width, H = c.height, k = calm.matches ? 1 : cl(t / .7), go = (i, s) => { x.save(); sceneOf(reel.kinds[i])(x, W, H, calm.matches ? 2 : s); x.restore(); };
    if (k < 1 && reel.old >= 0 && reel.kinds[reel.old]) { // the next scene opens like a lens
      go(reel.old, now - reel.tOld); const [cx, cy] = at(W, H), r = Math.hypot(W, H) * (1 - Math.pow(1 - k, 3)), a0 = k * 1.4;
      x.save(); x.beginPath(); for (let i = 0; i < 8; i++) x.lineTo(cx + cos(a0 + i * TAU / 8) * r, cy + sin(a0 + i * TAU / 8) * r); x.closePath(); x.clip(); go(reel.i, t); x.restore();
    } else go(reel.i, t);
    const on = document.querySelector('.rk .on i'); if (on) on.style.transform = `scaleX(${reel.stop || calm.matches ? 1 : cl(t / HOLD)})`;
  };

  /* ---------- the camera: Rahul clicks and his best product photos come out, or the visitor shoots ---------- */
  const me = new Image(); me.src = ROOT + 'assets/img/rahul-camera.webp';
  // photo, centre of the product, height of the crop (prints are 4:5), what it is
  const BEST = [[0, 338, 260, 520, 'Perfume bottle held in warm light'], [1, 340, 235, 450, 'Layered drink in a glass'], [2, 335, 165, 250, 'Diamond ring on red'], [3, 225, 190, 380, 'Gold necklace on a stand'], [0, 340, 262, 320, 'Perfume label up close'], [1, 345, 205, 280, 'Colours of the drink up close'], [2, 480, 170, 250, 'Diamond ring on green'], [3, 455, 325, 385, 'Pair of gold earrings']];
  const SUBJ = [[0, 338, 262, .8], [1, 340, 215, .95], [3, 400, 310, 1.1], [2, 335, 180, 1.25]];
  const SET = ['1/200  f/2.8  ISO 100', '1/160  f/4  ISO 200', '1/250  f/8  ISO 100', '1/125  f/5.6  ISO 200'];
  const cam = { root: null, mode: 'me', n: 0, got: [], t0: 0, next: 0, last: -9, hold: 0, beep: 0, sheet: false, name: '', mute: false, back: null };
  const now = () => performance.now() / 1000;

  /* sound: made in the browser, starts only after a tap */
  let ac = null, noise = null;
  const wake = () => { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); if (!noise) { noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } } catch (e) {} };
  const burst = (at0, len, type, freq, vol) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain(), t = ac.currentTime + at0; s.buffer = noise; f.type = type; f.frequency.value = freq; v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(.0008, t + len); s.connect(f).connect(v).connect(ac.destination); s.start(t, Math.random() * .5, len + .02); };
  const tone = (at0, len, a, b, vol, type = 'sine') => { const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + at0; o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + len); v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + len + .02); };
  const loud = f => { if (ac && noise && !cam.mute) try { f(); } catch (e) {} };
  const clickSound = () => loud(() => { burst(0, .035, 'bandpass', 3200, .9); tone(0, .05, 190, 70, .5); burst(.012, .16, 'lowpass', 900, .35); burst(.085, .03, 'bandpass', 2300, .7); tone(.085, .04, 150, 60, .35); for (let i = 0; i < 4; i++) burst(.15 + i * .022, .012, 'highpass', 4200, .12); tone(.25, 1, 2200, 7600, .012); });
  const beepSound = () => loud(() => { tone(0, .05, 2350, 2350, .07); tone(.09, .05, 2350, 2350, .07); });

  const shotOf = i => { // one of Rahul's photos as a print
    const b = BEST[i]; if (b.url) return b.url; const [p, x, y, h] = b, w = h * .8, c = document.createElement('canvas'); c.width = 640; c.height = 800; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
    g.drawImage(pics[p], cl(x - w / 2, 0, 668 - w), cl(y - h / 2, 0, 520 - h), w, h, 0, 0, 640, 800); return b.url = c.toDataURL('image/jpeg', .9);
  };
  const soft = [];
  const blurOf = i => { if (soft[i]) return soft[i]; const c = document.createElement('canvas'), s = document.createElement('canvas'); c.width = 668; c.height = 520; const x = c.getContext('2d'); if ('filter' in x) { x.filter = 'blur(13px)'; x.drawImage(pics[i], -26, -20, 720, 560); } else { s.width = 34; s.height = 26; s.getContext('2d').drawImage(pics[i], 0, 0, 34, 26); x.imageSmoothingQuality = 'high'; x.drawImage(s, 0, 0, 668, 520); } return soft[i] = c; };
  const pose = (t, a) => { // visitor's view: how far the product is from the centre, and how sharp
    const [, px, py, v] = SUBJ[cam.n % 4], h = Math.min(430, 440 / a), w = h * a, k = t * v + cam.n * 1.7, side = (q, lo, hi) => q < 0 ? q * Math.min(110, Math.max(0, lo)) : q * Math.min(110, Math.max(0, hi));
    return { w, h, px, py, ox: side(sin(k * 1.25 + 1.1), px - w / 2, 668 - px - w / 2), oy: side(sin(k * .95 + .5), py - h / 2, 520 - py - h / 2), f: Math.pow(.5 + .5 * cos(k * 1.7 + .9), .8) };
  };
  const score = p => Math.round(55 * cl(1.12 - Math.hypot(p.ox, p.oy) / 95) + 45 * cl(p.f * 1.1));
  const subject = (x, p, W, H) => { const i = SUBJ[cam.n % 4][0], a = [cl(p.px + p.ox - p.w / 2, 0, 668 - p.w), cl(p.py + p.oy - p.h / 2, 0, 520 - p.h), p.w, p.h, 0, 0, W, H]; x.globalAlpha = 1; x.drawImage(blurOf(i), ...a); x.globalAlpha = cl(p.f * 1.15 - .1); x.drawImage(pics[i], ...a); x.globalAlpha = 1; };
  const studio = (x, W, H, t) => { // Rahul with his camera; returns where his lens is
    const a = W / H, m = calm.matches ? 0 : 1, z = .965 + .018 * cos(t * .5) * m, bw = a < .75 ? 1280 * a : 960, bh = a < .75 ? 1280 : 960 / a, w = bw * z, h = bh * z, x0 = (a < .75 ? 0 : 0) + (bw - w) * (.5 + .4 * sin(t * .7) * m), y0 = Math.max(0, Math.min(1280 - bh, 1230 - bh)) + (bh - h) * (.5 + .4 * cos(t * .9) * m);
    x.drawImage(me, x0, y0, w, h, 0, 0, W, H); return [(112 - x0) / w * W, (1105 - y0) / h * H];
  };
  const corners = (x, cx, cy, r, len, col, lw) => { x.strokeStyle = col; x.lineWidth = lw; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = cx + a * r, Y = cy + b * r; x.beginPath(); x.moveTo(X - a * len, Y); x.lineTo(X, Y); x.lineTo(X, Y - b * len); x.stroke(); } };
  const finder = (c, t) => {
    const x = fit(c, 1400), W = c.width, H = c.height, u = Math.min(W, H); let good = false, cx = W / 2, cy = H / 2, r = u * .2;
    if (cam.mode === 'me') {
      const [lx, ly] = studio(x, W, H, t), k = t - cam.last; cx = lx; cy = ly; r = u * .11; good = cam.root && cam.next - t < .5 && !cam.sheet; cam.lens = [lx / W, ly / H];
      if (k >= 0 && k < .5 && !calm.matches) { const p = Math.pow(1 - k / .5, 2), g = x.createRadialGradient(lx, ly, 0, lx, ly, Math.max(W, H) * .9); g.addColorStop(0, `rgba(255,255,255,${p})`); g.addColorStop(.16, `rgba(255,250,240,${p * .85})`); g.addColorStop(1, 'rgba(255,240,220,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
    } else { const p = cam.hold ? cam.pose : pose(t - cam.t0, W / H); subject(x, p, W, H); good = score(p) >= 80; }
    const v = x.createRadialGradient(W / 2, H / 2, u * .45, W / 2, H / 2, Math.hypot(W, H) * .56); v.addColorStop(0, 'rgba(10,4,5,0)'); v.addColorStop(1, 'rgba(10,4,5,.6)'); x.fillStyle = v; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(255,236,225,.2)'; x.lineWidth = Math.max(1, u * .002); x.beginPath(); for (const k of [1, 2]) { x.moveTo(W * k / 3, 0); x.lineTo(W * k / 3, H); x.moveTo(0, H * k / 3); x.lineTo(W, H * k / 3); } x.stroke();
    corners(x, W / 2, H / 2, u * .46, u * .07, 'rgba(255,236,225,.75)', Math.max(2, u * .005)); corners(x, cx, cy, r, r * .34, good ? '#7dffb0' : '#ffd0a0', Math.max(2, u * .008));
  };

  const camBody = (mini, name) => `<div class="cbody${mini ? ' mini' : ''}"><div class="plate" aria-hidden="true"><span class="dial"><i></i></span><span class="fhead"></span><span class="knob"></span></div><div class="lcd"><canvas id="${mini ? 'cam-m' : 'cam-c'}" aria-hidden="true"></canvas>${mini ? '<button class="b pill" data-cam="open">Open the camera</button>' : '<div class="prints" id="cam-p"></div>'}</div>${mini ? '' : `<div class="deck"><button class="tray" data-cam="sheet" aria-label="See the photos"><span id="cam-n">0</span></button><button class="shut" id="shut" data-cam="fire" aria-label="Take a photo"></button><p id="cam-r">${SET[0].split('  ').join('<br>')}</p></div>`}</div>`;
  const gameHTML = name => { cam.name = name; return `<div class="gm"><div><h2>Step behind my camera</h2><p>I click, the flash fires, and my best product photos come out. Then take the camera and try it yourself.</p></div>${camBody(true, name)}</div>`; };

  const openCam = () => {
    if (cam.root) return; wake(); cam.back = document.activeElement; const d = cam.root = document.createElement('div'); d.id = 'cam'; d.className = 'cam wb'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Camera');
    d.innerHTML = `<div class="cbar"><button class="cx" data-cam="close" aria-label="Close the camera">✕</button><div class="cmode"><button data-cam="me">${esc(cam.name)} shoots</button><button data-cam="you">You shoot</button></div><button class="cx" data-cam="mute" id="cam-s"></button></div>${camBody(false)}<p class="chint" id="cam-h" role="status"></p><div class="sheet" id="cam-sheet" hidden></div><div class="fl" id="cam-f"></div>`;
    document.body.append(d); sound(); begin('me');
  };
  const closeCam = () => { cam.root?.remove(); cam.root = null; cam.mode = 'me'; cam.last = -9; if (cam.back?.isConnected) cam.back.focus({ preventScroll: true }); };
  const sound = () => { const b = $('cam-s'); b.setAttribute('aria-label', cam.mute ? 'Turn sound on' : 'Turn sound off'); b.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>${cam.mute ? '<path d="M16 9.5l5 5m0-5l-5 5"/>' : '<path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>'}</svg>`; };
  const total = () => cam.mode === 'me' ? BEST.length : SUBJ.length;
  const begin = mode => {
    const t = now(); Object.assign(cam, { mode, n: 0, got: [], t0: t, next: t + 1.5, last: -9, hold: 0, beep: 0, sheet: false, end: 0 }); $('cam-p').innerHTML = ''; $('cam-sheet').hidden = true; cam.root.classList.remove('done'); tray();
    cam.root.querySelectorAll('.cmode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.cam === mode)); $('cam-h').textContent = mode === 'me' ? 'Watch, or tap the shutter to click faster' : 'Tap the shutter when the product is centred and sharp'; $('shut').focus({ preventScroll: true });
  };
  const tray = () => { const b = cam.root.querySelector('.tray'), l = cam.got.at(-1); b.style.backgroundImage = l ? `url(${l.img})` : ''; b.disabled = !l; $('cam-n').textContent = `${cam.got.length}/${total()}`; };
  const putAway = () => $('cam-p').querySelectorAll('.print:not(.out)').forEach(e => { // slide the print into the tray
    e.classList.add('out'); const a = e.getBoundingClientRect(), b = cam.root.querySelector('.tray').getBoundingClientRect(), k = b.width / a.width;
    const m = e.animate([{ transform: 'translate(-50%,-50%) rotate(-2deg)', opacity: 1 }, { transform: `translate(calc(-50% + ${b.x + b.width / 2 - a.x - a.width / 2}px),calc(-50% + ${b.y + b.height / 2 - a.y - a.height / 2}px)) scale(${k})`, opacity: .3 }], { duration: calm.matches ? 1 : 360, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' }); m.onfinish = () => { e.remove(); if (cam.root) tray(); };
  });
  const fire = () => {
    const t = now(); if (!cam.root || cam.sheet || t - cam.last < .8 || cam.hold || cam.got.length >= total() || !pics.every(ok) || !ok(me)) return; wake(); putAway(); let s;
    if (cam.mode === 'me') s = { img: shotOf(cam.n), alt: BEST[cam.n][4] };
    else { const c = $('cam-c'), p = cam.pose = pose(t - cam.t0, c.width / c.height), o = document.createElement('canvas'), q = { ...p }; if (p.w / p.h > .8) q.w = p.h * .8; else q.h = p.w / .8; o.width = 640; o.height = 800; subject(o.getContext('2d'), q, 640, 800); const v = score(p); s = { img: o.toDataURL('image/jpeg', .88), alt: 'Your photo', s: v, say: v >= 85 ? 'Perfect' : v >= 60 ? 'Good shot' : p.f < .5 ? 'Soft focus' : 'Off centre' }; cam.hold = t; }
    cam.got.push(s); cam.last = t; cam.next = t + 2.7; cam.beep = 0; clickSound(); navigator.vibrate?.(25);
    if (!calm.matches) { $('cam-f').animate([{ opacity: .85 }, { opacity: 0 }], { duration: 380, easing: 'ease-out' }); cam.root.querySelector('.fhead').animate([{ background: '#fff', boxShadow: '0 0 70px 30px rgba(255,245,225,.95)' }, {}], { duration: 600, easing: 'ease-out' }); }
    cam.root.querySelector('.dial i').style.transform = `rotate(${cam.got.length * 45}deg)`; $('cam-r').innerHTML = SET[cam.got.length % 4].split('  ').join('<br>');
    const f = document.createElement('figure'); f.className = 'print'; f.innerHTML = `<img src="${s.img}" alt="${esc(s.alt)}">${s.say ? `<figcaption><b>${s.s}</b> ${s.say}</figcaption>` : ''}`; $('cam-p').append(f);
    const L = cam.mode === 'me' && cam.lens ? cam.lens : [.5, .5], r = $('cam-p').getBoundingClientRect(), from = `translate(calc(-50% + ${(L[0] - .5) * r.width}px),calc(-50% + ${(L[1] - .5) * r.height}px)) scale(.06) rotate(-28deg)`;
    f.animate(calm.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: from, filter: 'brightness(4)', opacity: 0 }, { opacity: 1, offset: .2 }, { transform: 'translate(-50%,-50%) scale(1.05) rotate(1deg)', filter: 'brightness(2.2)', offset: .7 }, { transform: 'translate(-50%,-50%) rotate(-2deg)', filter: 'brightness(1)', opacity: 1 }], { duration: calm.matches ? 200 : 620, easing: 'cubic-bezier(.2,.8,.2,1)' });
    cam.n++; if (cam.mode === 'you') cam.n--; if (cam.got.length >= total()) cam.end = t + 2.3; tray();
  };
  const showSheet = () => {
    if (!cam.got.length) return; cam.sheet = true; cam.hold = 0; $('cam-p').innerHTML = ''; cam.root.classList.add('done'); const you = cam.mode === 'you', avg = you ? Math.round(cam.got.reduce((a, s) => a + s.s, 0) / cam.got.length) : 0;
    const e = $('cam-sheet'); e.hidden = false; e.innerHTML = `<div class="shin"><h2>${you ? (avg >= 85 ? 'You have the eye' : avg >= 60 ? 'Good eye' : 'Keep shooting') : 'The best moments'}</h2><p>${you ? `You scored ${avg} out of 100. ${avg >= 85 ? 'Come and assist me.' : 'One more take?'}` : 'Real photos from my shoots. Tap one to see it big.'}</p><div class="cont">${cam.got.map((s, i) => `<button data-cam="big" data-i="${i}" style="--i:${i}"><img src="${s.img}" alt="${esc(s.alt)}">${s.say ? `<b>${s.s}</b>` : ''}</button>`).join('')}</div><div class="row"><button class="b p" data-cam="book">Book your shoot</button><button class="b" data-cam="${you ? 'you' : 'you'}">${you ? 'Shoot again' : 'Now you shoot'}</button>${you ? `<button class="b" data-cam="me">Watch ${esc(cam.name)}</button>` : ''}</div></div>`; e.scrollTop = 0; e.querySelector('.row .b').focus({ preventScroll: true });
  };
  const big = i => { const s = cam.got[i], d = document.createElement('button'); d.className = 'bigp'; d.dataset.cam = 'small'; d.setAttribute('aria-label', 'Close photo'); d.innerHTML = `<img src="${s.img}" alt="${esc(s.alt)}">`; cam.root.append(d); d.focus(); };
  const drawCam = t => {
    if (!ok(me) || !pics.every(ok)) return; const m = $('cam-m'); if (!cam.root) { if (m && seen(m)) finder(m, t); return; } if (cam.sheet) return; const c = $('cam-c'); if (!c) return;
    if (cam.end && t > cam.end) { cam.end = 0; showSheet(); return; }
    if (cam.mode === 'me' && !cam.end) { if (!cam.beep && cam.next - t < .5) { cam.beep = 1; beepSound(); putAway(); } if (t > cam.next) fire(); }
    if (cam.mode === 'you' && cam.hold && !cam.end && t - cam.hold > 1.7) { putAway(); cam.hold = 0; cam.n++; cam.t0 = t; }
    finder(c, t);
  };

  document.addEventListener('click', e => {
    const r = e.target.closest('[data-reel]'); if (r) { reel.stop = true; cut(+r.dataset.reel, now()); return; }
    const b = e.target.closest('[data-cam]'); if (!b) return; const q = b.dataset.cam;
    if (q === 'open') openCam(); else if (q === 'close') closeCam(); else if (q === 'fire') fire(); else if (q === 'me' || q === 'you') { wake(); begin(q); } else if (q === 'sheet') showSheet(); else if (q === 'mute') { cam.mute = !cam.mute; wake(); sound(); }
    else if (q === 'big') big(+b.dataset.i); else if (q === 'small') b.remove(); else if (q === 'book') { closeCam(); $('book')?.scrollIntoView({ block: 'start' }); }
  });
  document.addEventListener('keydown', e => { if (!cam.root) return; if (e.key === 'Escape') { const g = cam.root.querySelector('.bigp'); g ? g.remove() : closeCam(); } if (e.key === 'Tab') { const l = [...cam.root.querySelectorAll('button:not(:disabled)')].filter(b => b.offsetParent), f = l[0], z = l.at(-1); if (e.shiftKey && document.activeElement === f) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); f.focus(); } } });
  const loop = ms => { drawReel(ms / 1000); drawCam(ms / 1000); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  window.RBPlay = { reelHTML, gameHTML };
}
