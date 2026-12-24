/* characters -> roshni ke dots */
function dotify(el) {
  const b = el.getBBox(); if (!b.width) return;
  const W = Math.ceil(b.width), H = Math.ceil(b.height), img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'); x.drawImage(img, 0, 0, W, H);
    const d = x.getImageData(0, 0, W, H).data, step = Math.max(3, Math.round(W / 85));
    const layers = [0, 1].map(() => { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; return o; });
    for (let y = 0; y < H; y += step) for (let i = 0; i < W; i += step) {
      const p = (y * W + i) * 4; if (d[p + 3] < 120) continue;
      const g = layers[Math.random() * 2 | 0].getContext('2d');
      const col = `rgb(${[0, 1, 2].map(k => Math.min(255, d[p + k] * .8 + 65) | 0)})`;
      for (const [r, a] of [[step * 1.6, .16], [step * .72, 1]]) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.arc(i * 2, y * 2, r, 0, 7); g.fill(); }
    }
    [...el.children].forEach(n => n.style.opacity = 0);
    layers.forEach(l => { const m = document.createElementNS('http://www.w3.org/2000/svg', 'image'); for (const [k, v] of Object.entries({ href: l.toDataURL(), x: b.x, y: b.y, width: W, height: H, class: 'dots' })) m.setAttribute(k, v); el.append(m); });
  };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b.x} ${b.y} ${W} ${H}" width="${W}" height="${H}">${el.innerHTML}</svg>`);
}
$$('.hero, #hSanta, #hSnow').forEach(dotify);

/* cover: gulab -> barf ka kamal -> for you */
(function () {
  const cv = document.createElement('canvas'); cv.id = 'bloom'; $('#cover').prepend(cv);
  const g = cv.getContext('2d'), N = 3200, R = Math.random, T = Math.PI * 2;
  const words = ['i love you', 'मैं तुमसे प्यार करता हूँ', "je t'aime", 'te amo', '愛してる', 'SIRIE'];
  const rose = i => {
    if (i < N * .16) { const t = R(); return [R() * .03 + Math.sin(t * 3) * .08, .3 + t * .95, '#4fe0a0']; }
    const k = i % 7 + 1, a = R() * T, r = k / 7 * (.72 + .2 * Math.abs(Math.sin(a * 2.5 + k))) * (R() < .7 ? 1 : .9 + R() * .1);
    return [Math.cos(a) * r, Math.sin(a) * r * .55 - (7 - k) * .06, k < 3 ? '#ffc2da' : k < 5 ? '#ff6fae' : '#e83e8c'];
  };
  const lotus = i => {
    const n = i % 14, a = n / 14 * T, t = R(), s = (R() < .6 ? (R() < .5 ? -1 : 1) : R() * 2 - 1) * Math.sin(t * Math.PI) * .17, L = n % 2 ? 1 : .68;
    const x = Math.cos(a) * t * L - Math.sin(a) * s, y = (Math.sin(a) * t * L + Math.cos(a) * s) * .45 - t * t * (n % 2 ? .2 : .55);
    return [x, y, t < .3 ? '#ffd9c2' : t < .7 ? '#cfe9ff' : '#7fc4ff'];
  };
  const text = () => {
    const c = document.createElement('canvas'); c.width = 500; c.height = 200; const x = c.getContext('2d');
    x.font = "130px 'Great Vibes', cursive"; x.textAlign = 'center'; x.fillText('for you', 250, 135);
    const d = x.getImageData(0, 0, 500, 200).data, pts = [];
    for (let p = 3; p < d.length; p += 4) if (d[p] > 128) pts.push((p - 3) / 4);
    return () => { const q = pts[R() * pts.length | 0] || 0; return [(q % 500 - 250) / 210, ((q / 500 | 0) - 100) / 210, R() < .2 ? '#ff9ccb' : '#fff1c9']; };
  };
  const ps = Array.from({ length: N }, () => ({ x: R() * 4 - 2, y: R() * 4 - 2, c: '#fff', s: R() * T }));
  let shape = 0, last = 0;
  const morph = () => { const f = [rose, lotus, text()][shape++ % 3]; ps.forEach((p, i) => [p.tx, p.ty, p.c] = f(i)); last = performance.now(); };
  cv.onclick = morph; morph(); document.fonts?.load("130px 'Great Vibes'");
  (function draw(ms) {
    requestAnimationFrame(draw);
    if (!$('#cover').classList.contains('live')) return;
    const w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    if (ms - last > 6500) morph();
    g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'lighter';
    const S = Math.min(w * .44, h * .27);
    g.font = '11px serif';
    ps.forEach((p, i) => {
      p.x += (p.tx - p.x) * .045; p.y += (p.ty - p.y) * .045;
      const X = w / 2 + (p.x * Math.cos(Math.sin(ms / 3000)) - Math.sin(p.s) * .25 * Math.sin(Math.sin(ms / 3000))) * S * [1, 1.35, .85][(ms / 6500 | 0) % 3] + Math.sin(ms / 900 + p.s) * 1.5, Y = h * .53 + p.y * S + Math.cos(ms / 800 + p.s) * 1.5;
      g.fillStyle = p.c; g.globalAlpha = .5 + .45 * Math.sin(ms / 500 + p.s);
      if (i % 110 === 0) g.fillText(words[i / 110 % words.length | 0], X, Y); else g.fillRect(X, Y, 1.8, 1.8);
    });
  })(0);
})();
