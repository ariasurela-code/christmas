(function () {
  const s = mk('section', 'choice', `<canvas></canvas><div class="ask"><h2>Tumhe kya pasand hai?</h2><input maxlength="24" placeholder="phool, chaand, barf, pyaar…" aria-label="Apni pasand likho"><button>Jaadu dikhao ✨</button><div class="chips"></div><p aria-live="polite"></p></div>`);
  s.id = 'choice'; s.dataset.name = '💫 Tumhari pasand'; s.dataset.snow = 'none'; $('#finale').before(s);
  const a = mk('a'); a.href = '#choice'; a.textContent = s.dataset.name; $('#menu').append(a);
  /* pehchan, emoji, rang, chaal, video, line */
  const T = [
    [/phool|flower|gulab|rose|lily|garden|फूल/i, '🌸', '#ff8fc7', 'fall', 'v1', 'Lo, tumhare liye poora bageecha.'],
    [/cha+nd|moon|taar|star|raat|night|sky|चांद/i, '✨', '#cfe0ff', 'rise', 'v4', 'Aaj ka aasman tumhare naam.'],
    [/barf|snow|sard|winter|christmas/i, '❄️', '#dff3ff', 'fall', 'v2', 'Narm si barf, sirf tumhare liye.'],
    [/pya+r|love|dil|heart|dost|friend|प्यार/i, '💖', '#ff5c9d', 'rise', 'v5', 'Jitna likha, usse zyada dua.'],
    [/billi|cat|kitten|animal|dog|puppy/i, '🐾', '#ffd79a', 'burst', 'm4', 'Ek pyaara sa dost haazir hai.'],
    [/ped|tree|cherry|sakura|nature|pahad|mountain/i, '🍃', '#ffb3cf', 'fall', 'm5', 'Thodi hawa, thoda sukoon.'],
    [/chai|coffee|choco|cake|pizza|momo|khana|food|ice/i, '🍫', '#ffc48a', 'burst', 'n5', 'Meethi cheezein, meethe din.']];
  const cv = s.querySelector('canvas'), g = cv.getContext('2d'), input = s.querySelector('input'), bg = document.createElement('video');
  bg.muted = bg.loop = bg.playsInline = true; s.prepend(bg);
  let dots = [], rain = [], live = false;
  function show(raw) {
    const word = raw.trim(); if (!word) return;
    const [, emoji, color, move, video, line] = T.find(t => t[0].test(word)) || [0, '🎆', '#ffe27a', 'burst', 'n3', `“${word}” — ab yeh bhi is duniya ka hissa hai.`];
    const W = cv.width = s.clientWidth, H = cv.height = s.clientHeight;
    g.clearRect(0, 0, W, H); g.textAlign = 'center';
    let size = 160; do { g.font = `bold ${size}px sans-serif`; size -= 4; } while (size > 24 && g.measureText(word).width > W * .9);
    g.fillStyle = '#fff'; g.fillText(word, W / 2, H * .24);
    const d = g.getImageData(0, 0, W, Math.ceil(H * .34)).data, step = Math.max(4, Math.round(size / 24));
    dots = [];
    for (let y = 0; y < H * .34; y += step) for (let x = 0; x < W; x += step) if (d[(y * W + x) * 4 + 3] > 128) dots.push({ x: Math.random() * W, y: Math.random() * H, tx: x, ty: y, r: step * .42 });
    rain = Array.from({ length: 60 }, () => ({ x: move === 'burst' ? W / 2 : Math.random() * W, y: move === 'burst' ? H / 2 : Math.random() * H, vx: (Math.random() - .5) * (move === 'burst' ? 9 : 1), vy: move === 'fall' ? 1 + Math.random() * 2 : move === 'rise' ? -1 - Math.random() * 2 : (Math.random() - .5) * 9, z: 16 + Math.random() * 22, emoji, color, move }));
    bg.src = video + '.mp4'; bg.play().catch(() => {});
    s.style.setProperty('--c', color); say(s.querySelector('p'), line);
  }
  s.querySelector('button').onclick = () => show(input.value);
  input.onkeydown = e => { if (e.key === 'Enter') show(input.value); };
  ['Phool', 'Chaand', 'Barf', 'Pyaar', 'Billi', 'Chocolate'].forEach(w => { const b = mk('button', '', w); b.onclick = () => { input.value = w; show(w); }; s.querySelector('.chips').append(b); });
  new IntersectionObserver(([e]) => { live = e.isIntersecting; s.classList.toggle('live', live); if (bg.src) live ? bg.play().catch(() => {}) : bg.pause(); }, { threshold: .2 }).observe(s);
  (function draw() {
    requestAnimationFrame(draw); if (!live) return;
    const W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
    g.fillStyle = getComputedStyle(s).getPropertyValue('--c');
    dots.forEach(p => { p.x += (p.tx - p.x) * .05; p.y += (p.ty - p.y) * .05; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); });
    rain.forEach(p => {
      p.x += p.vx + Math.sin(p.y / 40); p.y += p.vy;
      if (p.y > H + 30) p.y = -30; if (p.y < -30) p.y = H + 30; if (p.x > W + 30) p.x = -30; if (p.x < -30) p.x = W + 30;
      g.font = p.z + 'px serif'; g.fillText(p.emoji, p.x, p.y);
    });
  })();
})();
