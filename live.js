(function () {
  const cv = mk('canvas'); cv.id = 'snowall'; document.body.append(cv);
  const g = cv.getContext('2d'), balls = [], flakes = [];
  let W = 0, H = 0, ly = 0, pile = [], held = null;
  const fit = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; ly = H - 4; pile = Array(Math.ceil(W / 6) + 1).fill(6); balls.length = 0; held = null; };
  fit(); let wait; addEventListener('resize', () => { if (innerWidth === W) { H = cv.height = innerHeight; ly = H - 4; return; } clearTimeout(wait); wait = setTimeout(fit, 200); });
  addEventListener('pointerdown', e => {
    if (e.target.closest?.('button,a,input,label,canvas,[role=button]')) return;
    const x = e.clientX, y = e.clientY, i = x / 6 | 0;
    held = [...balls].reverse().find(b => Math.hypot(b.x - x, b.y - y) < b.r + 6);
    if (!held && y > ly - pile[i] - 24) { if (balls.length > 14) balls.shift(); balls.push(held = { x, y, r: 14, v: 0 }); for (let k = i - 4; k <= i + 4; k++) if (pile[k]) pile[k] *= .4; }
    if (held) e.preventDefault();
  });
  addEventListener('touchmove', e => { if (held) e.preventDefault(); }, { passive: false });
  addEventListener('pointermove', e => {
    if (!held) return;
    const x = e.clientX, y = e.clientY, i = x / 6 | 0;
    if (y > ly - pile[i] - held.r && pile[i] > 2 && held.r < 40) { held.r += .8; pile[i] -= 2; }
    held.x = x; held.y = y; held.v = 0;
  });
  const drop = () => { held = null; };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  const circle = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  (function draw() {
    requestAnimationFrame(draw);
    g.clearRect(0, 0, W, H);
    if (flakes.length < 90) flakes.push({ x: Math.random() * W, y: -5, r: 1 + Math.random() * 2.5 });
    flakes.forEach(f => {
      f.y += f.r * .7; f.x += Math.sin(f.y / 30) * .5;
      const i = f.x / 6 | 0;
      if (i >= 0 && i < pile.length && f.y >= ly - pile[i]) { for (let k = -2; k <= 2; k++) if (pile[i + k] < 26) pile[i + k] += (3 - Math.abs(k)) * .35; f.y = -5; f.x = Math.random() * W; }
      if (f.y > H) f.y = -5;
      circle(f.x, f.y, f.r, '#fff');
    });
    g.fillStyle = '#f4f8ff'; g.beginPath(); g.moveTo(0, H);
    pile.forEach((h, i) => g.lineTo(i * 6, ly - h)); g.lineTo(W, H); g.fill();
    balls.forEach(b => {
      b.below = null;
      if (b === held) return;
      let floor = ly - (pile[b.x / 6 | 0] || 0) * .5 - b.r;
      balls.forEach(o => { if (o !== b && o !== held && o.y > b.y && Math.abs(o.x - b.x) < o.r) { const top = o.y - o.r - b.r * .7; if (top < floor) { floor = top; b.below = o; } } });
      b.v += .5; b.y += b.v; if (b.y >= floor) { b.y = floor; b.v = 0; }
    });
    balls.forEach(b => {
      circle(b.x, b.y, b.r, '#f4f8ff');
      if (!b.below) return;
      const e = b.r * .3;
      circle(b.x - e, b.y - e, 2.5, '#222'); circle(b.x + e, b.y - e, 2.5, '#222');
      g.fillStyle = '#ff8c1a'; g.beginPath(); g.moveTo(b.x, b.y - 2); g.lineTo(b.x + b.r * .75, b.y + 3); g.lineTo(b.x, b.y + 5); g.fill();
      g.fillStyle = '#e5383b'; g.fillRect(b.x - b.r * .8, b.y + b.r * .68, b.r * 1.6, 7);
      const o = b.below; g.strokeStyle = '#8d5524'; g.lineWidth = 3; g.beginPath();
      [-1, 1].forEach(d => { g.moveTo(o.x + d * o.r * .85, o.y); g.lineTo(o.x + d * (o.r + 24), o.y - 18); }); g.stroke();
    });
  })();
  /* har page par ungli ke peeche chamak */
  let last = 0;
  addEventListener('pointermove', e => {
    if (e.timeStamp - last < 45) return; last = e.timeStamp;
    const d = mk('i', 'trail', Math.random() < .5 ? '✦' : '❄'); d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px';
    document.body.append(d); setTimeout(() => d.remove(), 900);
  });
})();
