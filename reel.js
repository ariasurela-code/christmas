(function () {
  const f = document.createElement('canvas'); f.width = f.height = 84; const x = f.getContext('2d');
  x.fillStyle = '#070914'; x.fillRect(0, 0, 84, 84); x.font = '7px monospace';
  const abc = 'SIRIE<3{}();=love01अआ愛';
  for (let Y = 6; Y < 90; Y += 7) for (let X = 0; X < 84; X += 5) { x.fillStyle = ['#ff8fc7', '#8fd0ff', '#fff1c9', '#7dffb8'][Math.random() * 4 | 0]; x.fillText(abc[Math.random() * abc.length | 0], X, Y); }
  document.documentElement.style.setProperty('--frame', `url(${f.toDataURL()})`);
  const vid = (src, cls) => `<video class="${cls}" src="${src}.mp4" muted loop playsinline preload="metadata"></video>`;
  document.body.insertAdjacentHTML('afterbegin', vid('n1', '').replace('class=""', 'id="bg"'));
  const bg = $('#bg'); bg.play().catch(() => {});

  /* Tagore, Stray Birds (1916) + apni wishes */
  const Q = [
    'The butterfly counts not months but moments, and has time enough.',
    'If you shed tears when you miss the sun, you also miss the stars.',
    'Clouds come floating into my life… to add color to my sunset sky.'];
  const type = (el, text) => {
    clearTimeout(el.t); el.textContent = ''; const w = text.split(/( +|\n)/); let i = 0;
    (function step() { if (i < w.length) { el.textContent += w[i++]; el.t = setTimeout(step, /^\s+$/.test(w[i - 1]) ? 0 : 230); } })();
  };
  [['m4', '#town', 'Tum ho, toh sardi bhi\nnarm lagti hai.'],
   ['v1', '#town', 'Kuch log ghar nahi hote,\nphir bhi ghar jaise lagte hain.'],
   ['m2', '#town', 'Jo waqt tumhare saath guzra,\nwoh ginti se bahar hai.'],
   ['v2', '#night', 'Ek chhoti si roshni bhi\nlambi raat kaat deti hai.'],
   ['n6', '#night', 'Andhera jitna gehra,\ntaare utne saaf.'],
   ['m3', '#night', 'Thak jao toh ruk jaana,\nrukna haarna nahi hota.'],
   ['n1', '#home', 'Jahan tum ho,\nwahan bahaar hai.'],
   ['n4', '#home', 'Tumhari masoomiyat\nkabhi kam na ho.'],
   ['v4', '#worlds', 'Thandi duniya mein\ntum apni garmi bachaye rakhna.'],
   ['m1', '#games', 'Har rang tumhara hai,\nudaas wale bhi.'],
   ['m5', '#memories', 'Saath baithna bhi\nek tarah ki baat hai.'],
   ['n2', '#memories', 'Apne dil ko\nutni hi narmi do, jitni sabko deti ho.'],
   ['n7', '#letter', 'Kuch tohfe haathon mein nahi,\nyaadon mein rakhe jaate hain.'],
   ['v5', '#letter', 'Har zubaan mein\nmatlab bas itna: khush raho.'],
   ['n3', '#secret', 'Jo dil se ugta hai,\nwoh der tak khilta hai.'],
   ['v3', '#secret', 'Dheere khilna bhi\nkhilna hi hai.'],
   ['n5', '#finale', 'Tumhare hisse mein\nhamesha phool aayein.']].forEach(([src, before, wish]) => {
    const s = mk('section', 'reel', vid(src, 'back') + vid(src, 'front') + '<div class="wish"></div>');
    s.id = 'reel-' + src; s.style.setProperty('--c', { n1: '#ffc1dc', n3: '#f3a6d0', m1: '#ff9f66', m2: '#d9dcff', m3: '#a9c8ff', m4: '#ffd79a', m5: '#ffb3cf', v1: '#ffb38a', v2: '#ffe6bd', n6: '#ececec', n4: '#ffc08f', v4: '#bfe6ff', n2: '#3ff3e4', n7: '#8fc4ff', v5: '#ff93c4', v3: '#d3d4ff', n5: '#ff9fc9' }[src]); s.dataset.name = '🎬 ' + wish.split('\n')[0].slice(0, 22); s.dataset.snow = 'none';
    $(before).before(s);
    new IntersectionObserver(([e]) => {
      const on = e.isIntersecting; s.classList.toggle('live', on);
      s.querySelectorAll('video').forEach(v => on ? v.play().catch(() => {}) : v.pause());
      if (on) type(s.querySelector('.wish'), wish);
    }, { threshold: .4 }).observe(s);
    const a = mk('a'); a.href = '#' + s.id; a.textContent = s.dataset.name; $('#menu').append(a);
  });

  /* taale ki jagah code wala phool */
  $('#door').innerHTML = vid('n3', '');
  const lock = $('#door video');
  new IntersectionObserver(([e]) => e.isIntersecting ? lock.play().catch(() => {}) : lock.pause()).observe(lock);

  /* shehar: poora page code wali wish */
  const tint = ['#ff8f8f', '#ffc46b', '#ffb7d5', '#ffe27a', '#9fe8a8', '#c9b6ff', '#9fd4ff', '#bfe6ff', '#ff9e6b', '#8ff0e0', '#7fd8ff'];
  $$('.world').forEach((sec, i) => {
    const w = WORLDS[i], box = mk('div', 'wish');
    sec.style.setProperty('--c', tint[i % 11]); sec.querySelector('.card').append(box);
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      type(box, ['Door ho ya paas, dua wahi rehti hai.', 'Tumhari hasi se ghar roshan rahe.', 'Har safar tumhe tum tak laaye.', 'Umeed ko thoda sa paani dete rehna.', 'Pyaar shor nahi karta, saath rehta hai.', 'Khoobsurti dekhne wali aankhen salamat rahein.', 'Achhe dost mausam nahi dekhte.', 'Darr ke saath chalna bhi himmat hai.', 'Khushi chhoti ho, toh bhi poori jeena.', 'Sapne der se sahi, raasta dhoondh lete hain.', 'Jahan bhi jao, khud ko saath le jaana.'][i % 11]);
      got.add(w.id); store.set('lights', [...got]); refresh();
    }, { threshold: .5 }).observe(sec);
  });
  $('#advent').remove(); $('#menu a[href="#advent"]')?.remove();

  /* games: sirf Beat Bloom */
  $('#catch').closest('.game').remove(); $('#memo').closest('.game').remove();
  say($('#games > p'), 'Ek gaana, ek phool. Beat par tap karo.');

  /* kone wala Santa */
  $('#boo').innerHTML = `<svg>${santa()}</svg>`; $('#boo').setAttribute('aria-label', 'Santa');
  const sv = $('#boo svg'), b = sv.firstElementChild.parentNode.getBBox(); sv.setAttribute('viewBox', `${b.x} ${b.y} ${b.width} ${b.height}`);
  const talkBox = booTalk; let k = 0;
  booTalk = () => talkBox(['Ho ho ho, SIRIE! 🎅', 'Neeche chalo, kuch khaas hai ✨', 'Tum nice list mein sabse upar ho 💖', 'Merry Christmas! 🎄'][k++ % 4]);
  booTalk();

  $('#enter').remove();
  const start = e => {
    if (e.target.closest?.('#snd')) return;
    removeEventListener('pointerdown', start); removeEventListener('keydown', start);
    if (!music.playing) music.on();
  };
  addEventListener('pointerdown', start); addEventListener('keydown', start);

  /* video tez: halka sharpen */
  document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute"><filter id="sharp" color-interpolation-filters="sRGB"><feConvolveMatrix order="3" preserveAlpha="true" kernelMatrix="0 -.35 0 -.35 2.4 -.35 0 -.35 0"/></filter></svg>');

  /* ek ek word */
  $$('section').forEach(s => s.querySelectorAll('p .w, h2 .w, h3 .w').forEach((w, i) => w.style.setProperty('--i', Math.min(i, 40))));

  /* har video ki apni awaaz */
  const au = new Audio(); let now = 0, gaming = false;
  const label = on => { music.playing = on; say($('#snd'), on ? '🔊 Sound' : '🔇 Sound'); };
  const play = n => { au.src = `v${n}.mp4`; au.play().catch(() => {}); };
  const snd = new Audio(); snd.loop = true;
  const sync = () => {
    const s = $$('section').find(s => { const r = s.getBoundingClientRect(); return r.top <= innerHeight / 2 && r.bottom > innerHeight / 2; });
    const cur = s?.matches('.reel') ? s.querySelector('.front') : s?.id === 'secret' ? lock : null;
    if (gaming && s?.id !== 'games') { gaming = false; au.pause(); }
    if (!music.playing || gaming) return snd.pause();
    const src = cur ? cur.getAttribute('src') : 'n2.mp4';
    if (snd.getAttribute('src') !== src) { snd.src = src; snd.currentTime = cur ? cur.currentTime : 0; }
    if (snd.paused) snd.play().catch(() => {});
  };
  music.on = () => { music.init(); label(true); sync(); };
  music.off = () => { label(false); au.pause(); gaming = false; sync(); };
  setInterval(sync, 300); label(false);

  /* chitthi, word by word */
  const env = $('#env').cloneNode(true); $('#env').replaceWith(env);
  let opened = false;
  env.onclick = env.onkeydown = () => {
    if (opened) return; opened = true; env.style.display = 'none';
    const p = $('#paper'); p.style.display = 'block';
    type(p, '// for_sirie.js\n' + letterLines.map(l => `write("${l}");`).join('\n') + '\n\nletter.send(SIRIE); // 💖');
  };

  /* beat game */
  $('#whack').closest('.game').remove();
  const box = mk('div', 'game', '<h3>Beat Bloom</h3><p>Gaane ki beat par lane tap karo (keys D F J K). Har hit se phool khilta hai.</p><canvas id="beat" width="440" height="600"></canvas><button>▶ run bloom.js</button>');
  box.style.width = 'min(96vw,520px)'; $('#games .games').prepend(box);
  const cv = box.querySelector('canvas'), g = cv.getContext('2d'), keys = 'dfjk', col = ['#ff6fae', '#8fd0ff', '#7dffb8', '#fff1c9'], tok = ['<3', '{ }', '( )', '=>'];
  let notes = [], score = 0, combo = 0, hits = 0, flash = [0, 0, 0, 0], msg = 'press run';
  box.querySelector('button').onclick = () => {
    music.init(); gaming = true; label(true); play(5); au.loop = false; score = combo = hits = 0; msg = '';
    notes = BEATS.map((t, i) => ({ t, k: (i * 7 + (i >> 2)) % 4 }));
    au.onended = () => { gaming = false; au.loop = true; msg = `${hits}/${BEATS.length} bloomed`; now = 0; };
  };
  const hit = k => {
    flash[k] = 1; if (!gaming) return;
    const n = notes.find(n => !n.done && n.k === k && Math.abs(n.t - au.currentTime) < .25);
    if (n) { n.done = 1; hits++; combo++; score += 100 + combo * 10; msg = Math.abs(n.t - au.currentTime) < .1 ? 'perfect ✨' : 'nice'; } else { combo = 0; msg = 'miss'; }
  };
  cv.onpointerdown = e => { const r = cv.getBoundingClientRect(); hit(Math.min(3, (e.clientX - r.left) / r.width * 4 | 0)); };
  addEventListener('keydown', e => { const k = keys.indexOf(e.key.toLowerCase()); if (k >= 0 && !e.target.matches('input')) hit(k); });
  const rain = Array.from({ length: 44 }, () => Math.random() * 600);
  (function draw() {
    requestAnimationFrame(draw);
    if (!$('#games').classList.contains('live')) return;
    g.fillStyle = '#02040a'; g.fillRect(0, 0, 440, 600); g.textAlign = 'center';
    g.font = '11px monospace'; g.fillStyle = '#2b7a5a';
    rain.forEach((y, i) => { rain[i] = (y + 1 + i % 3) % 600; for (let j = 0; j < 6; j++) g.fillText(abc[(i + j * 3) % abc.length], i * 10 + 5, rain[i] - j * 13); });
    for (let i = 0; i < hits * 24; i++) { const a = i * 2.4, r = Math.sqrt(i) * 5; g.fillStyle = i % 3 ? '#e83e8c' : '#ffc2da'; g.fillText('love'[i % 4], 220 + Math.cos(a) * r, 250 + Math.sin(a) * r * .7); }
    flash.forEach((v, k) => { g.globalAlpha = .15 + v * .5; g.fillStyle = col[k]; g.fillRect(k * 110 + 4, 500, 102, 50); flash[k] = v * .85; g.globalAlpha = 1; g.font = '14px monospace'; g.fillText(keys[k].toUpperCase(), k * 110 + 55, 575); });
    g.font = 'bold 26px monospace';
    if (gaming) notes.forEach(n => { const y = 525 - (n.t - au.currentTime) * 260; if (!n.done && y > -20 && y < 600) { g.fillStyle = col[n.k]; g.shadowColor = col[n.k]; g.shadowBlur = 16; g.fillText(tok[n.k], n.k * 110 + 55, y); g.shadowBlur = 0; } });
    g.fillStyle = '#fff'; g.font = '18px monospace'; g.fillText(`score ${score}  combo x${combo}`, 220, 30); g.fillText(msg, 220, 56);
  })();
})();
