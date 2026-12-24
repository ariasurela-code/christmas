const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } } };

/* ========= every letter its own colour ========= */
const seg = window.Intl?.Segmenter ? new Intl.Segmenter() : null;
const chars = t => seg ? [...seg.segment(t)].map(s => s.segment) : [...t];
let ci = 0;
function paint(node) {
  if (node.nodeType === 3) {
    const t = node.nodeValue, p = node.parentElement;
    if (!t.trim() || !p || p.closest('svg,script,style,.l')) return;
    const frag = document.createDocumentFragment();
    t.split(/(\s+)/).forEach(word => {
      if (!word) return;
      if (/^\s+$/.test(word)) return frag.append(' ');
      const w = mk('span', 'w');
      chars(word).forEach(c => { const s = mk('span', 'l'); s.textContent = c; s.style.color = PAL[ci++ % PAL.length]; w.append(s); });
      frag.append(w);
    });
    /* flex buttons keep their spacing when wrapped in one span */
    const box = mk('span'); box.append(frag); node.replaceWith(box);
  } else if (node.nodeType === 1 && !node.matches('svg,script,style,input,canvas,.l')) [...node.childNodes].forEach(paint);
}
const say = (el, text) => { el.textContent = text; paint(el); };

/* ========= saved progress ========= */
let got = new Set(store.get('lights', []));

/* ========= build scenes ========= */
_seed = 11;
$('#cover').innerHTML = `<svg class="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${sky('s0c', '#090024', '#3a0ca3', '#ff7aa2')}${skyStars(160, 600)}${moon(1330, 190, 70)}${hills(660, '#5e60ce', 130)}${hills(720, '#8da0e8', 90)}${house(60, 790, 190, 160, '#ff6b6b', '#6a040f')}${house(280, 800, 150, 130, '#ffd166', '#3a0ca3')}${house(1180, 800, 160, 140, '#80ed99', '#9d0208')}${house(1370, 790, 180, 180, '#4cc9f0', '#3a0ca3')}${ground()}${pine(130, 880, 1.5)}${pine(470, 830, 1.1)}${pine(1130, 840, 1.3)}${pine(1500, 890, 1.8)}${at(800, 872, santa(), .82)}${snowman(590, 870, 1)}${[0, 1, 2, 3, 4].map(i => gift(960 + i * 58, 862 + (i % 2) * 22, .9)).join('')}<g transform="translate(330 560)">${bhoot(.9)}</g>${garland(0, 6)}</svg>
<div class="inner"><h1>DEAR SIRIE</h1><p class="fancy" style="font-size:clamp(22px,4vw,38px)">Tumhare liye poori duniya ka Christmas 🌍🎄</p><button id="enter">🎁 Safar shuru karo</button></div>`;
$('#town svg').innerHTML = sky('sky0', '#10063a', '#4c3fb1', '#ffa6c1') + town();
$('#flyer').innerHTML = sleigh();

_seed = 31;
(function home() {
  let o = '';
  for (let x = 0; x < 1600; x += 120) o += R(x, 0, 60, 630, '#ffffff0d');
  o += garland(10, 6, 1600, 60);
  o += R(80, 300, 300, 330, '#b5651d') + R(60, 270, 340, 40, '#7f4f24', 8) + P('M140 630V450q90 -90 180 0V630Z', '#1b0903');
  for (let i = 0; i < 7; i++) o += P(`M${160 + i * 20} 625q5 -${rnd(60, 120)} 20 -${rnd(90, 140)}q20 60 10 ${rnd(90, 140)}Z`, pick(['#ff7b00', '#ffb703', '#ff4d00']), `class="flame" style="animation-delay:${-rnd()}s"`);
  [110, 180, 280, 350].forEach((x, i) => o += P(`M${x - 18} 312h36v54q0 24 -30 22l-24 -6q-6 -20 18 -20Z`, PAL[i * 2], '') + R(x - 21, 308, 42, 14, '#fff', 6));
  o += R(470, 140, 250, 250, '#7f4f24', 12) + R(485, 155, 220, 220, '#0b1d51') + moon(650, 210, 26) + L('M595 155v220M485 265h220', '#7f4f24', 12);
  for (let i = 0; i < 30; i++) o += C(rnd(490, 700), rnd(160, 370), rnd(2, 4), '#fff', 'class="tw"');
  o += E(800, 800, 620, 80, '#c1121f') + E(800, 800, 520, 62, 'none', 'stroke="#ffd60a" stroke-width="8" stroke-dasharray="22 16"');
  o += `<g class="hit" id="hTree" tabindex="0" role="button" aria-label="Christmas tree">${pine(1010, 780, 3.1)}<g id="orn"></g></g>`;
  o += `<g class="hit" id="hSanta" tabindex="0" role="button" aria-label="Santa">${at(560, 820, santa(), 1.05)}</g>`;
  o += `<g class="hit" id="hSnow" tabindex="0" role="button" aria-label="Snowman">${snowman(1350, 820, 1.35)}</g>`;
  [[860, 826, 1.5, '#4cc9f0'], [950, 856, 1.2, '#ff5cd6'], [1080, 836, 1.7, '#3ddc97'], [1190, 866, 1.1, '#ffb703'], [220, 830, 1.4, '#c77dff'], [330, 860, 1, '#ff4d6d']].forEach(([x, y, s, c], i) => o += `<g class="hit hGift" data-i="${i}" tabindex="0" role="button" aria-label="Gift">${gift(x, y, s, c, '#fff')}</g>`);
  $('#home svg').innerHTML = o;
})();

/* worlds */
function placeGreet(s) { const t = s.greet; if (!t) return; const m = innerWidth <= 860; t.setAttribute('x', m ? 800 : 1050); t.setAttribute('y', 150); t.setAttribute('font-size', m ? 46 : 66); t.setAttribute('stroke-width', m ? 7 : 10); }
const worldsBox = $('#worlds');
WORLDS.forEach((w, n) => {
  _seed = 100 + n * 37;
  const s = mk('section', 'world'); s.id = w.id; s.dataset.name = w.flag + ' ' + w.country; s.dataset.snow = w.snow; s.dataset.n = n;
  s.style.setProperty('--a', w.frame[0]); s.style.setProperty('--b', w.frame[1]);
  s.innerHTML = `<svg class="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${w.scene()}</svg>
  <div class="bubble" aria-live="polite"></div>
  <article class="card"><p class="fancy">${w.flag} Padaav ${n + 1}/11: ${w.city}, ${w.country}</p><h2>${w.title}</h2><h3>${w.emoji} ${w.name}</h3><p>${w.story}</p><p class="think">💭 ${w.think}</p><p>🎅 ${w.link}</p>
  <div class="acts"><button class="talk">💬 Baat karo</button><button class="take">✨ ${w.light} ki roshni lo</button><button class="carol">🎵 Yahan ki dhun</button></div></article><div class="frame"></div>`;
  worldsBox.append(s);
  s.greet = s.querySelector('svg.scene > text:last-child'); placeGreet(s);
  let k = 0, timer;
  const talk = () => { const b = s.querySelector('.bubble'); say(b, w.say[k++ % w.say.length]); b.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => b.classList.remove('on'), 2600); sfx([660, 880, 990]); burst(innerWidth * .6, innerHeight * .5, 24, w.emoji); };
  const h = s.querySelector('.hero');
  h.addEventListener('click', talk); h.addEventListener('keydown', e => e.key === 'Enter' && talk());
  s.querySelector('.talk').onclick = talk;
  s.querySelector('.carol').onclick = () => { music.setStyle(w.music); music.song = n % music.songs.length; music.i = 0; music.on(); };
  s.querySelector('.take').onclick = () => { got.add(w.id); store.set('lights', [...got]); refresh(); h.classList.add('boost'); sfx([523, 659, 784, 1047]); burst(innerWidth / 2, innerHeight / 2, 70); booTalk(`${w.light} mil gayi! ${got.size}/11 ✨`); };
});
function refresh() {
  say($('#lights'), `✨ ${got.size}/11`);
  WORLDS.forEach(w => { if (got.has(w.id)) say($(`#${w.id} .take`), `✅ ${w.light} mil gayi`); });
  const left = WORLDS.filter(w => !got.has(w.id));
  say($('#lockMsg'), left.length ? `🔒 Taala tab khulega jab 11 roshniyan jama hon. Baaki hain: ${left.map(w => w.flag + ' ' + w.country).join(', ')}` : '🔓 Saari roshniyan mil gayi! Darwaze par tap karo, SIRIE!');
}

/* ========= menu, visibility, parallax ========= */
let current = $('#cover');
$$('section').forEach(s => { const a = mk('a'); a.href = '#' + s.id; a.textContent = s.dataset.name; a.onclick = e => { e.preventDefault(); $('#menu').classList.remove('on'); s.scrollIntoView(); }; $('#menu').append(a); });
$('#nav').onclick = () => $('#menu').classList.toggle('on');
$('#lights').onclick = () => { const w = WORLDS.find(w => !got.has(w.id)); $(w ? '#' + w.id : '#secret').scrollIntoView(); };
const lines = { cover: 'Boo! 👻 Neeche scroll karo!', town: 'Dekho, sheher jag raha hai! 🏘️', advent: 'Main darwazon ke peeche chhupta hoon 🤫', night: 'Taara pakdo, jaldi! 🌠', home: 'Santa thoda pareshan hai... 🎅', games: 'Mujhe pakad ke dikhao! 😜', memories: 'Cheese bolo! 📸', letter: 'Maine nahi padhi... sach mein 👀', secret: 'Shhh... andar kuch khaas hai 🗝️', finale: 'Boom! Kitna sundar! 🎆' };
let booTimer;
function booTalk(t) { const b = $('#booSay'); say(b, t); b.style.opacity = 1; clearTimeout(booTimer); booTimer = setTimeout(() => b.style.opacity = 0, 3500); }
$('#boo').innerHTML = `<svg viewBox="-80 -160 160 220">${bhoot(1)}</svg>`;
$('#boo').onclick = () => { booTalk(pick(['Hehe, gudgudi mat karo! 👻', 'SIRIE best hai, sabko pata hai 💖', 'Main darawna bhoot nahi, cute wala hoon', 'Sab characters se baat ki kya? 💬'])); sfx([880, 440, 880]); };
const io = new IntersectionObserver(es => es.forEach(e => {
  e.target.classList.toggle('live', e.isIntersecting);
}), { rootMargin: '10% 0px' });
$$('section').forEach(s => io.observe(s));
function onScroll() {
  const mid = innerHeight / 2;
  const s = $$('section').find(s => { const r = s.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
  if (s && s !== current) {
    current = s; initFlakes(s.dataset.snow);
    booTalk(s.classList.contains('world') ? `Welcome to ${WORLDS[s.dataset.n].city}! ${WORLDS[s.dataset.n].flag}` : lines[s.id]);
  }
}
addEventListener('scroll', onScroll, { passive: true });
$('#town').addEventListener('pointermove', e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; $('#town svg').style.transform = `scale(1.06) translate(${-x * 26}px,${-y * 18}px)`; });

/* ========= snow: a different motion for every world ========= */
const cv = $('#snow'), cx = cv.getContext('2d'), fxc = $('#fx'), fx = fxc.getContext('2d');
let W, H, flakes = [], mode = 'soft', sparks = [];
const small = () => innerWidth < 700;
function size() { W = cv.width = fxc.width = innerWidth; H = cv.height = fxc.height = innerHeight; }
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function initFlakes(m) {
  mode = m; const base = { soft: 110, petal: 50, marigold: 45, swirl: 110, sparkle: 70, heavy: 190, wind: 130, drizzle: 170, blizzard: 260, confetti: 110, crystal: 45, bubble: 40, none: 0 }[m] || 0;
  flakes = Array.from({ length: reduce ? 0 : Math.round(base * (small() ? .5 : 1)) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 3.5, p: Math.random() * 6.3, c: PAL[Math.random() * PAL.length | 0] }));
}
function drawFlake(f, t) {
  const { r } = f; let vx = Math.sin(t + f.p) * .4, vy = .5 + r * .25;
  cx.save(); cx.fillStyle = cx.strokeStyle = '#fff';
  if (mode === 'heavy') { vy = .4 + r * .5; vx = Math.sin(t * .5 + f.p) * .2; }
  if (mode === 'blizzard') { vy = 2 + r; vx = 3 + Math.sin(t * 2 + f.p); }
  if (mode === 'wind') { vx = 1.2 + Math.sin(t) * 1.4; vy = .8 + r * .2; }
  if (mode === 'swirl') { vx = Math.cos(t * 1.8 + f.p) * 1.5; vy = .9 + Math.sin(t * 1.8 + f.p) * .7; }
  if (mode === 'drizzle') { vy = 5 + r; vx = -1; }
  if (mode === 'bubble') { vy = -(.6 + r * .2); vx = Math.sin(t * 2 + f.p) * .8; }
  if (mode === 'sparkle') { vy = .25; vx = Math.sin(t + f.p) * .6; }
  if (mode === 'confetti') { vy = 1.2 + r * .3; vx = Math.sin(t * 3 + f.p) * 1.4; }
  f.x = (f.x + vx + W) % W; f.y = (f.y + vy + H) % H;
  cx.translate(f.x, f.y);
  if (mode === 'petal' || mode === 'marigold') { cx.rotate(t * 1.5 + f.p); cx.fillStyle = mode === 'petal' ? (f.p > 3 ? '#ff4d6d' : '#ffd60a') : (f.p > 3 ? '#ff9e00' : '#ffd000'); cx.beginPath(); cx.ellipse(0, 0, r * 2.6, r * 1.3 * Math.abs(Math.cos(t * 2 + f.p)) + .5, 0, 0, 7); cx.fill(); }
  else if (mode === 'confetti') { cx.rotate(t * 3 + f.p); cx.fillStyle = f.c; cx.fillRect(-r * 1.6, -r * .8, r * 3.2, r * 1.6 * Math.abs(Math.sin(t * 4 + f.p))); }
  else if (mode === 'sparkle') { cx.fillStyle = f.c; cx.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 3 + f.p)); const q = r * 3; cx.beginPath(); cx.moveTo(0, -q); cx.quadraticCurveTo(0, 0, q, 0); cx.quadraticCurveTo(0, 0, 0, q); cx.quadraticCurveTo(0, 0, -q, 0); cx.quadraticCurveTo(0, 0, 0, -q); cx.fill(); }
  else if (mode === 'crystal') { cx.rotate(t + f.p); cx.lineWidth = 1.5; const q = r * 3.5; for (let i = 0; i < 3; i++) { cx.rotate(1.047); cx.beginPath(); cx.moveTo(-q, 0); cx.lineTo(q, 0); cx.moveTo(q * .5, -q * .3); cx.lineTo(q * .7, 0); cx.lineTo(q * .5, q * .3); cx.moveTo(-q * .5, -q * .3); cx.lineTo(-q * .7, 0); cx.lineTo(-q * .5, q * .3); cx.stroke(); } }
  else if (mode === 'bubble') { cx.lineWidth = 1.5; cx.globalAlpha = .8; cx.beginPath(); cx.arc(0, 0, r * 3, 0, 7); cx.stroke(); }
  else if (mode === 'drizzle') { cx.globalAlpha = .6; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(-2, 9); cx.stroke(); }
  else { cx.globalAlpha = .85; cx.beginPath(); cx.arc(0, 0, mode === 'heavy' ? r * 1.4 : r, 0, 7); cx.fill(); }
  cx.restore();
}
function burst(x, y, n = 40, emoji) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 2 + Math.random() * 8; sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, life: 1, c: PAL[i % PAL.length], e: emoji && i % 4 === 0 ? emoji : null }); } }

/* ========= music: instrumental carols made live with WebAudio ========= */
const N = { C4: 261.6, D4: 293.7, E4: 329.6, F4: 349.2, 'F#4': 370, G4: 392, A4: 440, 'A#4': 466.2, B4: 493.9, C5: 523.3, D5: 587.3, E5: 659.3, F5: 698.5 };
const tune = s => s.split(' ').map(t => { const [n, d] = t.split(':'); return [N[n], +d || 1]; });
const music = {
  ctx: null, playing: false, i: 0, song: 0, wave: 'triangle', shift: 0, speed: 1, timer: null,
  songs: [
    tune('E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4 D4 E4:4 F4 F4 F4 F4 F4 E4 E4 E4 E4 D4 D4 E4 D4:2 G4:2 E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4 D4 E4:4 F4 F4 F4 F4 F4 E4 E4 E4 G4 G4 F4 D4 C4:4'),
    tune('D4 G4 G4:.5 A4:.5 G4:.5 F#4:.5 E4 E4 E4 A4 A4:.5 B4:.5 A4:.5 G4:.5 F#4 D4 D4 B4 B4:.5 C5:.5 B4:.5 A4:.5 G4 E4 D4:.5 D4:.5 E4 A4 F#4 G4:3'),
    tune('G4:1.5 A4:.5 G4 E4:3 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 B4:3 C5:2 C5 G4:3 A4:2 A4 C5:1.5 B4:.5 A4 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 F5:1.5 D5:.5 B4 C5:3 E5:3 C5 G4 E4 G4:1.5 F4:.5 D4 C4:4'),
    tune('G4:1.5 F4:.5 E4 D4 C4 D4 E4 C4 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4 B4:1 C5:2 G4:1.5 F4:.5 E4 D4 C4 D4 E4 C4 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:3')
  ],
  setStyle([w, sh, sp]) { this.wave = w; this.shift = sh; this.speed = sp; },
  note(f, dur, vol, wave) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.type = wave; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .05);
  },
  step() {
    if (!this.playing) return;
    const s = this.songs[this.song], [f, d] = s[this.i], beat = .36 / this.speed, k = 2 ** (this.shift / 12);
    const soft = this.wave === 'square' || this.wave === 'sawtooth' ? .035 : .1;
    this.note(f * k, d * beat * 1.6, soft, this.wave); this.note(f * k * 2, d * beat, .025, 'sine');
    if (this.i % 2 === 0) this.note(f * k / 2, d * beat * 2, .05, 'sine');
    if (++this.i >= s.length) { this.i = 0; this.song = (this.song + 1) % this.songs.length; }
    this.timer = setTimeout(() => this.step(), d * beat * 1000);
  },
  init() { try { this.ctx ||= new (window.AudioContext || window.webkitAudioContext)(); this.ctx.resume(); return true; } catch { return false; } },
  on() { if (!this.init()) return; clearTimeout(this.timer); this.playing = true; this.step(); say($('#snd'), '🔊 Music'); $('#snd').setAttribute('aria-pressed', 'true'); },
  off() { this.playing = false; clearTimeout(this.timer); say($('#snd'), '🔇 Music'); $('#snd').setAttribute('aria-pressed', 'false'); }
};
function sfx(list) { if (!music.playing) return; list.forEach((f, i) => setTimeout(() => music.note(f, .25, .09, 'sine'), i * 80)); }
$('#snd').onclick = () => music.playing ? music.off() : music.on();
$('#enter').onclick = () => { music.on(); burst(innerWidth / 2, innerHeight * .6, 90); $('#town').scrollIntoView(); };
$('#again').onclick = () => $('#cover').scrollIntoView();

/* ========= countdown ========= */
const now0 = new Date();
const xmas = new Date(now0.getMonth() === 11 && now0.getDate() > 26 ? now0.getFullYear() + 1 : now0.getFullYear(), 11, 25);
const units = [['Din', 86400, '🎄'], ['Ghante', 3600, '⏰'], ['Minute', 60, '🎅'], ['Second', 1, '❄️']];
units.forEach(([n, , e]) => { const t = mk('button', 'tile', `<b></b>${e} ${n}`); t.onclick = () => { t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); sfx([784, 1047]); burst(t.getBoundingClientRect().x + 40, t.getBoundingClientRect().y, 25, e); }; $('#count').append(t); });
function tick() {
  let left = Math.max(0, Math.floor((xmas - new Date()) / 1000));
  const merry = new Date().getMonth() === 11 && [25, 26].includes(new Date().getDate());
  $$('.tile').forEach((t, i) => { const v = Math.floor(left / units[i][1]); left %= units[i][1]; const b = t.querySelector('b'), txt = merry ? '🎉' : String(v).padStart(2, '0'); if (b.dataset.v !== txt) { b.dataset.v = txt; say(b, txt); } });
}
setInterval(tick, 1000);
$('#sleighBtn').onclick = () => { flight = 0; boost = 1; sfx([1047, 1319, 1568, 2093]); booTalk('Ho ho ho! Santa aa gaya! 🛷'); };

/* ========= advent ========= */
const doorMsgs = ['Tumhari hasi Christmas lights se zyada chamakti hai ✨', 'Aaj ek garam chocolate tumhare naam ☕', 'Tum jahan hoti ho, mood achha ho jaata hai 🌈', 'Coupon: ek lambi gup-shup, jab chaho 📞', 'Aaj khud ko ek shabaashi do 👏', 'Coupon: tumhari pasand ki treat 🍫', 'Yaad rakhna: tum kaafi ho 💖', 'Santa ki nice list mein tumhara naam sabse upar 📜', 'Ek virtual jhappi 🤗', 'Aane wala saal tumhare liye meharbaan ho 🍀', 'Coupon: ek movie night 🎬', 'Tumhare sapne bade hain, aur woh hone chahiye 🚀', 'Aaj bina wajah dance karo 💃', 'Koi tumhe yaad karke muskura raha hai 🙂', 'Coupon: ek photo walk 📸', 'Thak jao toh rukna, haar mat maanna 🌙', 'Tum dosti ko aasaan bana deti ho 🤝', 'Aaj ka rang: jo tumhe pasand ho 🎨', 'Ek cookie extra allowed hai 🍪', 'Tumhari baatein yaad reh jaati hain 💬', 'Coupon: ek "I told you so" free 😄', 'Kal se zyada khushi aaj milegi ☀️', 'Aaj Night of Radishes hai, mooli ko bhi izzat do 🥕', 'Kal ki raat jaadui hai. Aasman dekhna 🌠'];
const today = now0.getMonth() === 11 ? now0.getDate() : 31;
[7, 19, 2, 23, 11, 14, 5, 21, 1, 17, 9, 24, 3, 15, 12, 20, 6, 22, 8, 16, 4, 18, 10, 13].forEach(d => {
  const b = mk('button', 'door', `${d}`); b.style.background = ['#c1121f', '#1d7a4f', '#3a0ca3', '#0b6e99', '#9d4edd'][d % 5];
  b.onclick = () => { if (d > today) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return say($('#doorMsg'), `Sabar! ${d} December ko khulega 🔒`); } say(b, ['🎁', '⭐', '🍬', '🔔', '🦌'][d % 5]); say($('#doorMsg'), `Darwaza ${d}: ${doorMsgs[d - 1]}`); sfx([659, 988]); const r = b.getBoundingClientRect(); burst(r.x + r.width / 2, r.y, 26); };
  $('#doors').append(b);
});

/* ========= Santa's home ========= */
let orn = 0, snowHit = 0;
const press = (el, fn) => { el.addEventListener('click', fn); el.addEventListener('keydown', e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), fn(e))); };
press($('#hTree'), () => { orn++; let o = ''; for (let i = 0; i < 6; i++) { const y = 250 + Math.random() * 450, half = 40 + (y - 250) * .42; const x = 1010 + (Math.random() * 2 - 1) * half; o += i % 3 ? C(x, y, 13, PAL[Math.random() * 12 | 0], 'class="tw" stroke="#fff" stroke-width="3"') : star(x, y, 18); } $('#orn').insertAdjacentHTML('beforeend', o); say($('#homeMsg'), pick(['Wah! Tree aur sundar ho gaya 🎄', 'SIRIE, tumhari sajawat best hai ✨', 'Aur lagao! Santa khush hai 🤩']) + ` (${orn * 6} sajawat)`); sfx([784, 988, 1175]); });
const giftStuff = ['🧸 Ek gale lagne wala teddy!', '🍫 Chocolate ka pahaad!', '📚 Ek nayi kahani!', '🎧 Tumhari favourite playlist!', '🧣 Narm sa muffler!', '🐶 Ek puppy wali jhappi!'];
$$('.hGift').forEach(g => press(g, () => { say($('#homeMsg'), `Gift khula: ${giftStuff[g.dataset.i]}`); const r = g.getBoundingClientRect(); burst(r.x + r.width / 2, r.y, 45, '🎁'); sfx([523, 784, 1047]); g.classList.remove('shake'); void g.getBoundingClientRect(); g.classList.add('shake'); }));
press($('#hSnow'), () => { say($('#homeMsg'), ['⛄ Brrr! Gudgudi mat karo!', '⛄ Meri naak gajar hai, khana mat!', '⛄ Garam chai? Nahi nahi, main pighal jaunga!', '⛄ Snowball fight!! ❄️❄️❄️'][snowHit % 4]); if (snowHit++ % 4 === 3) for (let i = 0; i < 4; i++) setTimeout(() => burst(Math.random() * W, Math.random() * H * .7, 30, '❄️'), i * 180); sfx([330, 440, 330]); });
press($('#hSanta'), () => { say($('#homeMsg'), pick(['Ho ho ho! Scroll karo, China se safar shuru hota hai 🇨🇳', 'Har dost se "roshni lo" dabana mat bhoolna ✨', 'SIRIE, tum meri nice list mein ho 📜'])); sfx([196, 165, 131]); });

/* ========= night sky ========= */
const sc = $('#skyc'), s2 = sc.getContext('2d');
let nstars = [], shoots = [], caught = 0, wishStars = [];
function skySize() { sc.width = $('#night').clientWidth; sc.height = $('#night').clientHeight; nstars = Array.from({ length: 320 }, () => ({ x: Math.random() * sc.width, y: Math.random() * sc.height * .9, r: Math.random() * 1.8 + .3, p: Math.random() * 6, c: ['#fff', '#ffd6ff', '#bde0fe', '#fff3b0'][Math.random() * 4 | 0] })); }
const shoot = (x = Math.random() * sc.width, y = Math.random() * sc.height * .4) => shoots.push({ x, y, vx: (Math.random() < .5 ? -1 : 1) * (4 + Math.random() * 3), vy: 1.6 + Math.random() * 2, life: 1, c: PAL[Math.random() * 12 | 0] });
sc.addEventListener('pointerdown', e => {
  const r = sc.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const hit = shoots.findIndex(s => Math.hypot(s.x - x, s.y - y) < 70);
  if (hit >= 0) { shoots.splice(hit, 1); caught++; wishStars.push({ x, y }); say($('#wishCount'), `Pakde hue taare: ${caught} ${['🌟 Wish maan li gayi!', '💫 Ek aur dua SIRIE ke naam!', '✨ Jaadu!'][caught % 3]}`); burst(e.clientX, e.clientY, 40, '⭐'); sfx([1047, 1568, 2093]); }
  else shoot(x, y);
});
function drawSky(t) {
  const w = sc.width, h = sc.height; s2.clearRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) { s2.beginPath(); for (let x = 0; x <= w; x += 30) s2.lineTo(x, h * (.42 + i * .05) + Math.sin(x / 160 + t + i) * 34); s2.strokeStyle = ['#3ddc97', '#4cc9f0', '#c77dff', '#ff5cd6'][i]; s2.globalAlpha = .16; s2.lineWidth = 38; s2.stroke(); }
  nstars.forEach(s => { s2.globalAlpha = .35 + .65 * Math.abs(Math.sin(t * 1.5 + s.p)); s2.fillStyle = s.c; s2.beginPath(); s2.arc(s.x, s.y, s.r, 0, 7); s2.fill(); });
  s2.globalAlpha = 1;
  if (wishStars.length) { s2.strokeStyle = '#ffd60a88'; s2.lineWidth = 1.5; s2.beginPath(); wishStars.forEach((p, i) => i ? s2.lineTo(p.x, p.y) : s2.moveTo(p.x, p.y)); s2.stroke(); s2.font = '24px serif'; wishStars.forEach(p => s2.fillText('⭐', p.x - 12, p.y + 8)); }
  if (Math.random() < .02) shoot();
  shoots = shoots.filter(s => (s.life -= .006) > 0);
  shoots.forEach(s => { s.x += s.vx; s.y += s.vy; const g = s2.createLinearGradient(s.x, s.y, s.x - s.vx * 22, s.y - s.vy * 22); g.addColorStop(0, '#fff'); g.addColorStop(.3, s.c); g.addColorStop(1, 'transparent'); s2.strokeStyle = g; s2.lineWidth = 4; s2.beginPath(); s2.moveTo(s.x, s.y); s2.lineTo(s.x - s.vx * 22, s.y - s.vy * 22); s2.stroke(); s2.fillStyle = '#fff'; s2.beginPath(); s2.arc(s.x, s.y, 4.5, 0, 7); s2.fill(); });
  s2.fillStyle = '#0b0424'; s2.beginPath(); s2.moveTo(0, h); for (let x = 0; x <= w + 40; x += 40) { s2.lineTo(x, h - 70 - Math.sin(x / 220) * 30); s2.lineTo(x + 20, h - 130 - Math.sin(x / 220) * 30); } s2.lineTo(w, h); s2.fill();
}

/* ========= games ========= */
/* 1: gift catcher */
const cg = $('#catch'), c2 = cg.getContext('2d');
let game = null;
const move = e => { if (!game) return; const r = cg.getBoundingClientRect(); game.px = Math.max(40, Math.min(380, (e.clientX - r.left) * 420 / r.width)); };
cg.addEventListener('pointermove', move); cg.addEventListener('pointerdown', move);
addEventListener('keydown', e => { if (game && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) game.px = Math.max(40, Math.min(380, game.px + (e.key === 'ArrowLeft' ? -36 : 36))); });
function rainbow(ctx, text, x, y) { ctx.textAlign = 'left'; let px = x - ctx.measureText(text).width / 2; chars(text).forEach((c, i) => { ctx.fillStyle = PAL[i % PAL.length]; ctx.fillText(c, px, y); px += ctx.measureText(c).width; }); }
$('#catchBtn').onclick = () => { game = { px: 210, items: [], score: 0, lives: 3, f: 0 }; };
function drawCatch() {
  c2.clearRect(0, 0, 420, 380);
  c2.fillStyle = '#fff'; c2.fillRect(0, 355, 420, 25);
  if (!game) { c2.font = "800 30px 'Baloo 2', sans-serif"; rainbow(c2, '▶️ Khelo dabao!', 210, 190); return; }
  const g = game;
  if (g.lives > 0) {
    if (g.f++ % Math.max(22, 48 - g.score) === 0) g.items.push({ x: 30 + Math.random() * 360, y: -20, e: Math.random() < .22 ? '🪨' : ['🎁', '🍬', '⭐', '🍪', '🧸'][Math.random() * 5 | 0] });
    g.items.forEach(i => { i.y += 2.4 + Math.min(g.score * .07, 3); if (i.y > 315 && i.y < 350 && Math.abs(i.x - g.px) < 46) { i.dead = 1; if (i.e === '🪨') { g.lives--; sfx([160, 120]); } else { g.score++; sfx([880, 1175]); } } });
    g.items = g.items.filter(i => !i.dead && i.y < 400);
  }
  c2.font = '34px serif'; c2.textAlign = 'center'; g.items.forEach(i => c2.fillText(i.e, i.x, i.y));
  c2.font = '56px serif'; c2.fillText('🧺', g.px, 355);
  if (g.lives <= 0) { c2.font = "800 34px 'Baloo 2', sans-serif"; rainbow(c2, `Khatam! Score ${g.score} 🎉`, 210, 180); }
  const info = `Score: ${g.score}  ${'❤️'.repeat(Math.max(0, g.lives))}`; if ($('#catchInfo').dataset.v !== info) { $('#catchInfo').dataset.v = info; say($('#catchInfo'), info); }
}
/* 2: memory match */
function memo() {
  const set = ['🎅', '🎄', '🦌', '⛄', '🎁', '🔔', '🍪', '👻']; const deck = [...set, ...set].sort(() => Math.random() - .5);
  let open = [], moves = 0, done = 0, lock = false; $('#memo').innerHTML = ''; say($('#memoInfo'), 'Chaal: 0');
  deck.forEach(e => { const b = mk('button', '', '❄️'); b.onclick = () => {
    if (lock || b.dataset.open) return; b.dataset.open = 1; b.textContent = e; open.push([b, e]); sfx([700]);
    if (open.length === 2) { moves++; const [[a, x], [c, y]] = open; open = []; if (x === y) { done += 2; a.style.background = c.style.background = '#1d7a4f'; if (done === 16) burst(innerWidth / 2, innerHeight / 2, 80, '🎉'); } else { lock = true; setTimeout(() => { [a, c].forEach(q => { q.textContent = '❄️'; delete q.dataset.open; }); lock = false; }, 750); } say($('#memoInfo'), done === 16 ? `Jeet gayi! ${moves} chaal mein 🏆` : `Chaal: ${moves}`); }
  }; $('#memo').append(b); });
}
$('#memoBtn').onclick = memo; memo();
/* 3: catch the ghost */
let wScore = 0, wTime = 0, wTimer;
for (let i = 0; i < 9; i++) { const b = mk('button', '', '❄️'); b.onclick = () => { if (b.textContent !== '👻') return; wScore++; b.textContent = '💥'; sfx([990]); say($('#whackInfo'), `Score: ${wScore}`); }; $('#whack').append(b); }
$('#whackBtn').onclick = () => { clearInterval(wTimer); wScore = 0; wTime = 26; say($('#whackInfo'), 'Score: 0'); wTimer = setInterval(() => { const bs = $$('#whack button'); bs.forEach(b => b.textContent = '❄️'); if (--wTime <= 0) { clearInterval(wTimer); return say($('#whackInfo'), `Time up! ${wScore} bhoot pakde 👻`); } bs[Math.random() * 9 | 0].textContent = '👻'; }, 770); };

/* ========= memories ========= */
const memoriesList = [['🤝', 'Pehli baat', 'Jab se baatein shuru hui, din thode aur rangeen ho gaye.'], ['😂', 'Woh hasi', 'Woh pal jab hasi rukne ka naam hi nahi le rahi thi.'], ['🌧️', 'Mushkil din', 'Bure din mein bhi saath, wahi asli dosti.'], ['🍕', 'Khaana adda', 'Aakhri tukda kisne liya? Yeh behas abhi baaki hai.'], ['🎂', 'Jashn', 'Har khushi baantne se badi hoti hai.'], ['🚀', 'Sapne', 'Aage bahut kuch hai, aur hum cheer karenge.']];
function polaroid(pic, title, text, isImg) {
  const b = mk('button', 'pola', `<span class="in"><span class="face"><span class="pic"></span><span>${title}</span></span><span class="face back">${text}</span></span>`);
  const p = b.querySelector('.pic');
  if (isImg) p.style.backgroundImage = `url(${pic})`; else { p.textContent = pic; p.style.background = `linear-gradient(140deg,${PAL[ci % 12]},${PAL[(ci + 4) % 12]})`; }
  b.onclick = () => { b.classList.toggle('flip'); sfx([600, 800]); };
  $('#polas').append(b); paint(b);
}
memoriesList.forEach(m => polaroid(...m));
let photos = store.get('photos', []);
photos.forEach((p, i) => polaroid(p, `Yaad ${i + 1}`, 'Ek pyaari yaad 💖', true));
$('#addBtn').onclick = () => $('#file').click();
$('#file').onchange = e => [...e.target.files].forEach(f => {
  const img = new Image(), url = URL.createObjectURL(f);
  img.onload = () => { const k = Math.min(1, 520 / Math.max(img.width, img.height)), c = mk('canvas'); c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); const data = c.toDataURL('image/jpeg', .75); URL.revokeObjectURL(url); photos.push(data); polaroid(data, `Yaad ${photos.length}`, 'Ek pyaari yaad 💖', true); if (!store.set('photos', photos)) booTalk('Photo dikh rahi hai, par save nahi ho payi 😕'); };
  img.src = url;
});

/* ========= letter ========= */
const letterLines = ['Dear SIRIE,', 'Yeh koi aam Christmas card nahi hai. Socha tumhare liye ek poori duniya hi bana dein.', 'Is duniya mein panda seb deta hai, lomdi cake le kar daudti hai, aur ek bhoose ka bakra himmat sikhaata hai. Sabke paas tumhare liye ek dua hai.', 'Tum jaisi dost roz nahi milti. Jo sunti hai, hasati hai, aur bina bole samajh leti hai.', 'Agle saal tumhe sukoon mile, hasi mile, aur woh sab mile jiska tum sapna dekhti ho. Aur jab din bhaari lage, yahan wapas aa jaana.', 'Merry Christmas! 🎄', 'Hamesha tumhara dost 💖'];
let opened = false;
press($('#env'), () => {
  if (opened) return; opened = true; $('#env').classList.add('open'); sfx([392, 523, 659, 784]);
  setTimeout(() => { $('#env').style.display = 'none'; const p = $('#paper'); p.style.display = 'block'; let i = 0; const next = () => { if (i >= letterLines.length) return burst(innerWidth / 2, innerHeight / 2, 60, '💖'); const el = mk('p', '', letterLines[i++]); el.style.cssText = 'margin-bottom:14px;animation:rise .8s'; p.append(el); paint(el); setTimeout(next, 1100); }; next(); }, 1800);
});

/* ========= secret room ========= */
let knocks = 0;
$('#door').innerHTML = `<svg viewBox="0 0 300 400">${R(20, 40, 260, 360, '#5a3418', 130)}${R(40, 65, 220, 335, '#8d5524', 110)}${L('M95 90V398M150 68V398M205 90V398', '#5a3418', 7)}${C(150, 190, 56, 'none', 'stroke="#2d9d4e" stroke-width="22"')}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => C(150 + Math.cos(i * .785) * 56, 190 + Math.sin(i * .785) * 56, 9, PAL[i], 'class="tw"')).join('')}${R(120, 255, 60, 52, '#ffd60a', 8)}${L('M133 255v-18q17 -26 34 0v18', '#ffd60a', 10)}${C(150, 277, 8, '#5a3418')}${R(146, 280, 8, 16, '#5a3418')}</svg>`;
function openRoom() {
  $('#door').style.display = 'none'; const r = $('#room'); r.style.display = 'flex';
  _seed = 5;
  r.innerHTML = `<svg viewBox="0 0 900 480">${R(0, 0, 900, 480, '#3a0b4a', 24)}${garland(0, 4, 900, 40)}${skyStars(0)}${E(450, 420, 380, 50, '#c1121f')}${pine(120, 420, 1.6)}${pine(790, 420, 1.6)}${[220, 290, 610, 680].map(x => gift(x, 430, 1.1)).join('')}<g transform="translate(360 380)">${bhoot(.9)}</g>
  <g id="big" class="hit" tabindex="0" role="button" aria-label="Bada tohfa kholo">${at(470, 420, R(-90, -130, 180, 130, '#ff4d6d', 8) + R(-18, -130, 36, 130, '#ffd60a') + `<g id="lid" style="transition:transform 1s">${R(-104, -166, 208, 44, '#ff758f', 8)}${R(-18, -166, 36, 44, '#ffd60a')}${P('M0 -166C-90 -240 -110 -150 0 -166C110 -150 90 -240 0 -166Z', '#ffd60a')}</g>`)}</g>${T(450, 80, 'SIRIE ka Surprise', 58)}</svg>
  <p id="hint">Bade tohfe par tap karo 🎁</p><div class="wishes" id="wishes"></div>`;
  paint($('#hint'));
  press($('#big'), () => {
    if ($('#wishes').children.length) return;
    $('#lid').style.transform = 'translate(90px,-150px) rotate(35deg)'; music.setStyle(['sine', 0, .8]); music.song = 2; music.i = 0; music.on();
    say($('#hint'), 'Tohfe ke andar: 11 duniyaon ki 11 duaayein, sirf tumhare liye 💖');
    WORLDS.forEach((w, i) => { const d = mk('div', '', `${w.flag} ${w.light}`); d.style.animationDelay = i * .25 + 's'; $('#wishes').append(d); paint(d); });
    for (let i = 0; i < 7; i++) setTimeout(() => burst(Math.random() * W, Math.random() * H * .6, 55, '💖'), i * 350);
  });
}
press($('#door'), () => {
  if (got.size >= 11) return openRoom();
  const d = $('#door'); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake'); sfx([140, 120]);
  if (++knocks >= 7) { booTalk('Theek hai, Boo ne chupke se taala khol diya 👻🗝️'); return openRoom(); }
  booTalk(knocks > 3 ? `Zid achhi hai! ${7 - knocks} aur knock... 🤫` : `Abhi ${11 - got.size} roshniyan baaki hain!`);
});

/* ========= finale fireworks ========= */
const fw = $('#fw'), f2 = fw.getContext('2d');
let rockets = [], bits = [];
function fwSize() { fw.width = $('#finale').clientWidth; fw.height = $('#finale').clientHeight; }
const launch = (x = Math.random() * fw.width, y = 80 + Math.random() * fw.height * .4) => rockets.push({ x, y: fw.height, ty: y, c: PAL[Math.random() * 12 | 0] });
function explode(x, y, c) {
  const kind = Math.random() * 3 | 0, n = small() ? 46 : 80;
  for (let i = 0; i < n; i++) { const a = i / n * 6.283; let v = 2 + Math.random() * 4; if (kind === 1) v = 4.5; let vx = Math.cos(a) * v, vy = Math.sin(a) * v; if (kind === 2) { vx = .28 * 16 * Math.sin(a) ** 3; vy = -.28 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); } bits.push({ x, y, vx, vy, life: 1, c: i % 3 ? c : PAL[i % 12] }); }
  sfx([220 + Math.random() * 200]);
}
fw.addEventListener('pointerdown', e => { const r = fw.getBoundingClientRect(); launch(e.clientX - r.left, e.clientY - r.top); });
$('#boom').onclick = () => { for (let i = 0; i < 18; i++) setTimeout(launch, i * 230); };
function drawFw() {
  const w = fw.width, h = fw.height; f2.globalCompositeOperation = 'destination-out'; f2.fillStyle = 'rgba(0,0,0,.2)'; f2.fillRect(0, 0, w, h); f2.globalCompositeOperation = 'source-over';
  if (Math.random() < .028) launch();
  rockets = rockets.filter(r => { r.y -= 9; f2.fillStyle = '#fff'; f2.beginPath(); f2.arc(r.x, r.y, 3, 0, 7); f2.fill(); if (r.y <= r.ty) { explode(r.x, r.y, r.c); return false; } return true; });
  bits = bits.filter(b => (b.life -= .012) > 0);
  bits.forEach(b => { b.x += b.vx; b.y += b.vy; b.vy += .035; b.vx *= .98; b.vy *= .98; f2.globalAlpha = b.life; f2.fillStyle = b.c; f2.beginPath(); f2.arc(b.x, b.y, 3, 0, 7); f2.fill(); });
  f2.globalAlpha = 1;
}
$('#wishBtn').onclick = () => {
  const inp = $('#wish'), t = inp.value.trim() || 'Sab khush rahein 💖';
  const l = mk('div', 'sky-lantern'); l.textContent = t; l.style.left = 10 + Math.random() * 60 + 'vw'; document.body.append(l); paint(l); setTimeout(() => l.remove(), 11200);
  inp.value = ''; sfx([523, 784, 1047]); for (let i = 0; i < 4; i++) setTimeout(launch, i * 250);
};

/* ========= flying sleigh + main loop ========= */
let flight = 0, boost = 0, last = performance.now();
function loop(ms) {
  const dt = Math.min(50, ms - last) / 1000, t = ms / 1000; last = ms;
  cx.clearRect(0, 0, W, H); flakes.forEach(f => drawFlake(f, t));
  fx.clearRect(0, 0, W, H);
  sparks = sparks.filter(s => (s.life -= .016) > 0);
  sparks.forEach(s => { s.x += s.vx; s.y += s.vy; s.vy += .2; fx.globalAlpha = s.life; if (s.e) { fx.font = '22px serif'; fx.fillText(s.e, s.x, s.y); } else { fx.fillStyle = s.c; fx.fillRect(s.x, s.y, 7, 7); } });
  fx.globalAlpha = 1;
  /* sleigh crosses the screen over the outdoor scenes */
  const fl = $('#flyer'), show = current.id === 'town' || current.id === 'night' || boost > 0;
  flight += dt / (boost > 0 ? 5 : 15); if (flight > 1) { flight = 0; boost = 0; }
  fl.style.display = show ? '' : 'none';
  if (show) { const fwid = fl.getBoundingClientRect().width; fl.style.transform = `translate(${-fwid + flight * (W + fwid * 2)}px,${H * ((current.id === 'town' || current.id === 'night' ? .46 : .2) - Math.sin(flight * Math.PI) * .12) + Math.sin(t * 3) * 9}px) rotate(${Math.sin(t * 3) * 2 - 3}deg) scale(${boost ? 1.25 : 1})`; }
  if ($('#night').classList.contains('live')) drawSky(t);
  if ($('#games').classList.contains('live')) drawCatch();
  if ($('#finale').classList.contains('live')) drawFw();
  requestAnimationFrame(loop);
}
function fitHome() { const m = innerWidth <= 700, v = $('#home svg'); v.setAttribute('viewBox', m ? '400 140 1070 760' : '0 0 1600 900'); v.setAttribute('preserveAspectRatio', m ? 'xMidYMax meet' : 'xMidYMax slice'); }
function resize() { fitHome(); $$('.world').forEach(placeGreet); size(); skySize(); fwSize(); initFlakes(mode); }
addEventListener('resize', resize);
paint(document.body); refresh(); tick(); resize(); onScroll();
requestAnimationFrame(loop);
setTimeout(() => $('#booSay').style.opacity = 0, 5000);
window.claude?.hot?.snapshot?.(() => ({ y: scrollY }));
window.claude?.hot?.ready?.(d => d?.y && scrollTo(0, d.y));
