// Website motion: the "I shoot" reel and the photography game. Used by app.js through window.RBPlay.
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
        for (let j = 0; j <= 40; j++) { const v = j / 40, w = sin(v * 4.2 + t * 1.2 + k * 2.4) * .075 + sin(v * 8 - t * .9 + k * 5) * .028, px = wide ? W * (.4 + .56 * k + w * (1 + k) - v * .1) : W * (.04 + .92 * k + w), py = H * (wide ? v * 1.06 - .03 : v * .72 - .03); j ? x.lineTo(px, py) : x.moveTo(px, py); }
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

  /* ---------- the game: press the shutter when the product is centred and sharp ---------- */
  // image, where the product is in it, speed
  const SHOTS = [[0, 338, 290, .8], [1, 330, 205, .95], [2, 335, 175, 1.1], [3, 365, 312, 1.25]], TIME = 12, VW = 414, VH = 276;
  const g = { on: false, n: 0, t0: 0, hold: 0, got: [], best: 0, name: '' };
  try { g.best = +localStorage.getItem('rb-game') || 0; } catch (e) {}
  const soft = pics.map(() => null);
  const blurOf = i => {
    if (soft[i]) return soft[i]; const im = pics[i], c = document.createElement('canvas'); c.width = 668; c.height = 520; const x = c.getContext('2d');
    if ('filter' in x) { x.filter = 'blur(13px)'; x.drawImage(im, -26, -20, 720, 560); } else { const s = document.createElement('canvas'); s.width = 34; s.height = 26; s.getContext('2d').drawImage(im, 0, 0, 34, 26); x.imageSmoothingQuality = 'high'; x.drawImage(s, 0, 0, 668, 520); }
    return soft[i] = c;
  };
  const pose = t => { // how far the product is from the centre, and how sharp it is
    const [, px, py, v] = SHOTS[g.n], k = t * v + g.n * 1.7, a = sin(k * 1.25 + 1.1), b = sin(k * .95 + .5), side = (q, lo, hi) => q < 0 ? q * lo : q * hi;
    return { ox: side(a, Math.min(120, px - VW / 2), Math.min(120, 668 - px - VW / 2)), oy: side(b, Math.min(95, py - VH / 2), Math.min(95, 520 - py - VH / 2)), f: Math.pow(.5 + .5 * cos(k * 1.7 + .9), .8) };
  };
  const score = p => Math.round(55 * cl(1.12 - Math.hypot(p.ox, p.oy) / 95) + 45 * cl(p.f * 1.1));
  const gameBody = () => {
    const avg = g.got.length ? Math.round(g.got.reduce((a, s) => a + s.s, 0) / SHOTS.length) : 0;
    if (!g.on && g.got.length) return `<div class="gs">${g.got.map(s => `<figure><img src="${s.img}" alt=""><figcaption>${s.s}</figcaption></figure>`).join('')}</div><div class="ge"><div><b>${avg}</b><span>out of 100</span></div><p>${avg >= 85 ? 'You have the eye. Come and assist me.' : avg >= 60 ? 'Good eye. One more take?' : 'Every photographer starts here. Try again.'}<br><small>Your best: ${g.best}</small></p><div class="row"><button class="b p" data-game="start">Play again</button><button class="b" data-a="jump" data-v="book">Book ${esc(g.name)} instead</button></div></div>`;
    return `<div class="gv"><canvas id="game-c" width="900" height="600" ${g.on ? 'data-game="shoot"' : ''} aria-label="Camera view"></canvas>${g.on ? '' : '<button class="b pill gp1" data-game="start">Play</button>'}</div>${g.on ? `<div class="gb"><span>Shot ${g.n + 1} of ${SHOTS.length}</span><button class="shut" id="shut" data-game="shoot" aria-label="Take the photo"></button><span id="game-m" role="status"></span></div>` : ''}`;
  };
  const gameHTML = name => { g.name = name; return `<div class="gm"><div><h2>Can you get the shot?</h2><p>The camera is moving and the focus drifts. Press the shutter when the product is in the box and sharp. You have four shots.</p></div><div class="gq" id="game">${gameBody()}</div></div>`; };
  const redraw = () => { const e = $('game'); if (e) e.innerHTML = gameBody(); };
  const start = () => { Object.assign(g, { on: true, n: 0, got: [], hold: 0, t0: performance.now() / 1000 }); redraw(); $('shut')?.focus({ preventScroll: true }); };
  const view = (x, p, W = 900, H = 600) => { const [i, px, py] = SHOTS[g.n], a = [px + p.ox - VW / 2, py + p.oy - VH / 2, VW, VH, 0, 0, W, H]; x.globalAlpha = 1; x.drawImage(blurOf(i), ...a); x.globalAlpha = cl(p.f * 1.15 - .1); x.drawImage(pics[i], ...a); x.globalAlpha = 1; };
  const shoot = late => {
    if (!g.on || g.hold) return; const now = performance.now() / 1000, p = pose(now - g.t0), s = late ? 0 : score(p), c = document.createElement('canvas'); c.width = 420; c.height = 280; view(c.getContext('2d'), p, 420, 280);
    g.got.push({ s, img: c.toDataURL('image/jpeg', .85) }); g.hold = now; g.p = p; const m = $('game-m'); if (m) m.textContent = late ? 'Too late' : s >= 85 ? s + ', perfect' : s >= 60 ? s + ', good' : p.f < .5 ? s + ', soft focus' : s + ', off centre';
  };
  const drawGame = now => {
    const c = $('game-c'); if (!c || !seen(c)) { if (g.on && !g.hold && g.last) g.t0 += now - g.last; g.last = now; return; } g.last = now;
    if (!pics.every(ok)) return; const x = c.getContext('2d');
    if (!g.on) { const n = g.n; g.n = 0; view(x, calm.matches ? { ox: 0, oy: 0, f: 1 } : pose(now * .45)); g.n = n; x.fillStyle = 'rgba(20,9,12,.35)'; x.fillRect(0, 0, 900, 600); return; }
    if (g.hold && now - g.hold > 1.1) { g.hold = 0; if (++g.n >= SHOTS.length) { g.on = false; g.n = 0; const a = Math.round(g.got.reduce((q, s) => q + s.s, 0) / SHOTS.length); if (a > g.best) { g.best = a; try { localStorage.setItem('rb-game', a); } catch (e) {} } redraw(); return; } g.t0 = now; redraw(); $('shut')?.focus({ preventScroll: true }); return; }
    const t = g.hold ? g.hold - g.t0 : now - g.t0; if (!g.hold && t > TIME) { shoot(true); return; } const p = g.hold ? g.p : pose(t), good = score(p) >= 80; view(x, p);
    x.strokeStyle = 'rgba(255,236,225,.22)'; x.lineWidth = 1.5; x.beginPath(); for (const k of [1, 2]) { x.moveTo(300 * k, 0); x.lineTo(300 * k, 600); x.moveTo(0, 200 * k); x.lineTo(900, 200 * k); } x.stroke();
    x.strokeStyle = good ? '#7dffb0' : '#ffece1'; x.lineWidth = 5; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = 450 + a * 165, Y = 300 + b * 165; x.beginPath(); x.moveTo(X - a * 46, Y); x.lineTo(X, Y); x.lineTo(X, Y - b * 46); x.stroke(); }
    x.fillStyle = 'rgba(20,9,12,.6)'; x.fillRect(0, 588, 900, 12); x.fillStyle = '#f87f23'; x.fillRect(0, 588, 900 * (1 - t / TIME), 12);
    if (g.hold) { const k = cl((now - g.hold) / .28), h = 300 * (1 - Math.abs(k * 2 - 1)); x.fillStyle = '#0b0506'; x.fillRect(0, 0, 900, h); x.fillRect(0, 600 - h, 900, h); }
  };

  document.addEventListener('click', e => {
    const r = e.target.closest('[data-reel]'); if (r) { reel.stop = true; cut(+r.dataset.reel, performance.now() / 1000); return; }
    const q = e.target.closest('[data-game]')?.dataset.game; if (q === 'start') start(); else if (q === 'shoot' && e.target.id === 'shut') shoot();
  });
  document.addEventListener('pointerdown', e => { if (e.target.id === 'game-c' && g.on) shoot(); });
  const loop = ms => { drawReel(ms / 1000); drawGame(ms / 1000); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  window.RBPlay = { reelHTML, gameHTML };
}
