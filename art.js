/* ===== Art engine: everything on this page is drawn by code (SVG) ===== */
const PAL = ['#ff4d6d','#ffb703','#3ddc97','#4cc9f0','#c77dff','#ff8fab','#f9f871','#ff7b00','#80ed99','#72ddf7','#ff5cd6','#a0c4ff'];
let _seed = 7;
const rnd = (a = 0, b = 1) => { _seed = (_seed * 16807) % 2147483647; return a + (b - a) * (_seed / 2147483647); };
const pick = a => a[Math.floor(rnd(0, a.length))];
const R = (x, y, w, h, f, r = 0, ex = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${ex}/>`;
const C = (x, y, r, f, ex = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ex}/>`;
const E = (x, y, rx, ry, f, ex = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`;
const P = (d, f, ex = '') => `<path d="${d}" fill="${f}" ${ex}/>`;
const L = (d, s, w, ex = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
const G = (inner, ex = '') => `<g ${ex}>${inner}</g>`;
const at = (x, y, inner, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const T = (x, y, text, size, ex = '') => {
  let i = Math.floor(x) % PAL.length;
  const ls = [...text].map(c => c === ' ' ? '<tspan> </tspan>' : `<tspan fill="${PAL[i++ % PAL.length]}">${c}</tspan>`).join('');
  return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-family="'Mountains of Christmas',cursive" font-weight="700" xml:space="preserve" paint-order="stroke" stroke="#1b0b33" stroke-width="${size / 7}" ${ex}>${ls}</text>`;
};

/* ---------- decorations ---------- */
function pine(x, y, s = 1, deco = true, snow = true) {
  let o = R(-10, -26, 20, 28, '#7a4a24', 3);
  [[0, -175, 48, -115], [0, -140, 64, -70], [0, -100, 80, -22]].forEach(([, top, w, bot], i) => {
    o += P(`M0 ${top} L${w} ${bot} Q${w / 2} ${bot + 14} 0 ${bot + 4} Q${-w / 2} ${bot + 14} ${-w} ${bot} Z`, ['#1f9d63', '#178a55', '#127a4b'][i]);
    if (snow) o += P(`M0 ${top} L${w * .38} ${top + (bot - top) * .38} q-10 10 -18 0 q-10 12 -20 0 q-10 10 ${38 - w * .76} 0 Z`, '#fff', 'opacity=".9"');
  });
  if (deco) for (let k = 0; k < 11; k++) o += C(rnd(-48, 48), rnd(-130, -30), 6, pick(PAL), `class="tw" style="animation-delay:${-rnd(0, 2)}s"`);
  if (deco) o += star(0, -182, 16);
  return at(x, y, o, s);
}
function star(x, y, r, f = '#ffd60a', ex = 'class="tw"') {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1); }
  return P(d + 'Z', f, ex);
}
function gift(x, y, s = 1, c, r) {
  c = c || pick(PAL); r = r || pick(['#fff', '#ffd60a', '#e5383b', '#4361ee']);
  return at(x, y, R(-30, -50, 60, 50, c, 4) + R(-34, -60, 68, 16, c, 4, 'stroke="#0002" stroke-width="2"') + R(-7, -60, 14, 60, r) +
    P('M0 -60 C-34 -92 -44 -56 0 -60 C44 -56 34 -92 0 -60Z', r), s);
}
function house(x, y, w, h, wall, roof, opt = {}) {
  let o = R(0, -h, w, h, wall) + R(0, -h, w * .12, h, '#0000001c');
  const rh = opt.roofH || w * .45;
  if (opt.flat) o += R(-6, -h - 14, w + 12, 18, roof, 4) + R(-6, -h - 20, w + 12, 10, '#fff', 5);
  else o += P(`M-14 ${-h} L${w / 2} ${-h - rh} L${w + 14} ${-h} Z`, roof) + P(`M-14 ${-h} L${w / 2} ${-h - rh} L${w + 14} ${-h} L${w} ${-h - 8} L${w / 2} ${-h - rh + 18} L0 ${-h - 8}Z`, '#fff');
  const cols = Math.max(1, Math.floor(w / 55)), rows = Math.max(1, Math.floor((h - 50) / 60));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const wx = (w / cols) * c + (w / cols - 30) / 2, wy = -h + 18 + r * 58;
    o += R(wx, wy, 30, 36, rnd() > .25 ? '#ffd166' : '#7bdff2', opt.arch ? 14 : 3, `class="win" style="animation-delay:${-rnd(0, 6)}s"`) + L(`M${wx + 15} ${wy}v36M${wx} ${wy + 18}h30`, '#5a3418', 3) + R(wx - 3, wy + 36, 36, 6, '#fff', 3);
  }
  o += R(w / 2 - 16, -44, 32, 44, opt.door || '#8d2b0b', 14) + C(w / 2 + 8, -20, 3, '#ffd60a') + C(w / 2, -54, 11, 'none', 'stroke="#2d9d4e" stroke-width="7"') + C(w / 2, -45, 4, '#e5383b');
  if (opt.lights !== false) for (let i = 0; i <= w; i += 18) o += C(i, -h + 4 + (i % 36 ? 5 : 0), 4.5, PAL[(i / 18) % PAL.length], `class="tw" style="animation-delay:${-i / 90}s"`);
  return at(x, y, o);
}
function garland(y, n = 8, w = 1600, drop = 46) {
  let o = '', step = w / n;
  for (let i = 0; i < n; i++) {
    const x = i * step;
    o += L(`M${x} ${y} Q${x + step / 2} ${y + drop * 2} ${x + step} ${y}`, '#14532d', 12);
    for (let k = 1; k < 8; k++) { const t = k / 8, px = x + step * t, py = y + 4 * drop * t * (1 - t); o += E(px, py + 13, 7, 10, PAL[(i * 7 + k) % PAL.length], `class="tw" style="animation-delay:${-(k + i) / 5}s"`); }
    o += G(L(`M0 0v34`, '#ffd60a', 2) + C(0, 50, 18, PAL[i % PAL.length]) + C(-6, 44, 5, '#fff9'), `transform="translate(${x} ${y})"`);
  }
  return o;
}
function cloud(x, y, s = 1, o = .85) { return at(x, y, G(E(0, 0, 80, 26, '#fff') + C(-24, -14, 30, '#fff') + C(22, -22, 38, '#fff'), `class="drift" opacity="${o}" style="animation-delay:${-rnd(0, 40)}s"`), s); }
function skyStars(n, maxY = 420) { let o = ''; for (let i = 0; i < n; i++) o += C(rnd(0, 1600), rnd(0, maxY), rnd(1, 3.4), pick(['#fff', '#fff3b0', '#bde0fe', '#ffc8dd']), `class="tw" style="animation-delay:${-rnd(0, 3)}s"`); return o; }
function moon(x, y, r = 60) { return C(x, y, r * 1.6, '#fff6', 'class="glow"') + C(x, y, r, '#fff3b0') + C(x - r * .3, y - r * .2, r * .18, '#f1df8a') + C(x + r * .3, y + r * .3, r * .12, '#f1df8a'); }
function hills(y, c, amp = 70, snow = '') { let d = `M0 900 V${y}`; for (let x = 0; x < 1600; x += 320) d += ` q160 ${-amp * rnd(.5, 1.5)} 320 0`; return P(d + ' V900Z', c, snow); }
function ground(c1 = '#eaf6ff', c2 = '#cfe8ff') {
  let o = P('M0 735 Q400 690 800 728 T1600 715 V900 H0Z', c1) + P('M0 815 Q380 775 760 815 T1600 800 V900 H0Z', c2);
  for (let i = 0; i < 70; i++) o += C(rnd(0, 1600), rnd(745, 895), rnd(1.5, 4), '#fff', `class="tw" style="animation-delay:${-rnd(0, 3)}s"`);
  return o;
}
function fence(y, x0, x1) { let o = ''; for (let x = x0; x < x1; x += 34) o += R(x, y - 40, 12, 44, '#a0522d', 5) + C(x + 6, y - 40, 8, '#fff'); return o + R(x0, y - 26, x1 - x0, 6, '#a0522d'); }
function candy(x, y, s = 1) { return at(x, y, L('M0 0 V-90 q0 -30 26 -30 q22 0 22 24', '#fff', 16) + L('M0 0 V-90 q0 -30 26 -30 q22 0 22 24', '#e5383b', 16, 'stroke-dasharray="12 14" stroke-linecap="butt"'), s); }
function lamp(x, y) { return at(x, y, R(-6, -190, 12, 190, '#264653', 4) + R(-6, -80, 12, 20, '#e5383b') + C(0, -205, 44, '#ffd16655', 'class="glow"') + R(-18, -228, 36, 42, '#ffe08a', 10) + P('M-26 -228 L0 -252 L26 -228Z', '#264653') + P('M-20 -184 l20 14 20-14', '#2d9d4e') + C(0, -176, 7, '#e5383b')); }
function snowman(x, y, s = 1) {
  return at(x, y, C(0, -40, 44, '#fff', 'stroke="#bcd" stroke-width="3"') + C(0, -108, 32, '#fff', 'stroke="#bcd" stroke-width="3"') + C(0, -160, 24, '#fff', 'stroke="#bcd" stroke-width="3"') +
    C(-8, -166, 3.5, '#222') + C(8, -166, 3.5, '#222') + P('M0 -159 L30 -154 L0 -150Z', '#ff7b00') + L('M-10 -146q10 8 20 0', '#222', 3) +
    R(-28, -188, 56, 9, '#222', 3) + R(-18, -218, 36, 32, '#222', 3) + R(-18, -196, 36, 7, '#e5383b') +
    L('M-24 -134q24 14 48 0l8 36', '#e5383b', 11) + C(0, -112, 4, '#333') + C(0, -94, 4, '#333') + L('M-30 -112l-40 -30m16 12l-4 -18', '#7a4a24', 5) + G(L('M30 -112l40 -30m-14 10l20 0', '#7a4a24', 5), 'class="wave" style="transform-origin:30px -112px"'), s);
}
/* small background people */
function walker(y, dur, delay, dir = 1, s = 1) {
  const c = pick(PAL), h = pick(PAL);
  const b = G(R(-9, -30, 7, 30, '#333', 3), 'class="legA"') + G(R(3, -30, 7, 30, '#333', 3), 'class="legB"') + R(-15, -68, 30, 42, c, 12) + C(0, -82, 14, pick(['#ffd7b5', '#e0ac69', '#8d5524', '#f1c27d'])) + P('M-15 -87 Q0 -118 18 -90 Z', h) + C(18, -90, 5, '#fff') + C(5, -82, 2, '#222') + gift(20, -34, .35);
  return G(at(0, y, G(b, `transform="scale(${dir * s} ${s})"`)), `class="${dir > 0 ? 'walkR' : 'walkL'}" style="animation-duration:${dur}s;animation-delay:${-delay}s"`);
}

/* ---------- characters (feet at 0,0) ---------- */
function eyes(x1, x2, y, r = 9) {
  return G(E(x1, y, r, r * 1.25, '#24123a') + E(x2, y, r, r * 1.25, '#24123a') + C(x1 + 3, y - 4, r * .38, '#fff') + C(x2 + 3, y - 4, r * .38, '#fff'), 'class="blink"');
}
const limb = (cls, ox, oy, inner) => G(inner, `class="${cls}" style="transform-origin:${ox}px ${oy}px"`);
function human(o) {
  const skin = o.skin || '#ffd7b5', coat = o.coat || '#e5383b', pant = o.pant || '#33415c';
  let s = E(0, 4, 90, 14, '#0003');
  s += limb('legA', -24, -95, R(-38, -98, 30, 90, pant, 14) + E(-27, -6, 27, 13, o.boot || '#4a2c17'));
  s += limb('legB', 24, -95, R(8, -98, 30, 90, pant, 14) + E(27, -6, 27, 13, o.boot || '#4a2c17'));
  s += P('M-52 -195 Q0 -225 52 -195 L66 -82 Q0 -66 -66 -82Z', coat) + L('M0 -200V-80', o.trim || '#fff', 7) + C(0, -160, 6, '#ffd60a') + C(0, -125, 6, '#ffd60a') + L('M-64 -86q64 16 128 0', o.trim || '#fff', 12);
  s += limb('armA', -46, -185, L('M-46 -185 Q-82 -150 -82 -112', coat, 27) + C(-82, -106, 15, skin));
  s += limb('armB', 46, -185, L('M46 -185 Q86 -170 96 -222', coat, 27) + C(98, -229, 15, skin) + (o.hand || ''));
  if (o.scarf) s += L('M-36 -200q36 20 72 0', o.scarf, 20) + L('M22 -194l12 54', o.scarf, 18);
  let h = (o.hairBack || '') + C(0, -265, 66, skin) + C(-62, -262, 12, skin) + C(62, -262, 12, skin);
  h += o.hairTop || P('M-68 -270 Q-60 -345 8 -334 Q74 -326 68 -262 Q48 -306 20 -298 Q-16 -282 -68 -270Z', o.hair || '#3b2314');
  h += eyes(-24, 24, -256) + C(-42, -235, 11, '#ff6b8b66') + C(42, -235, 11, '#ff6b8b66') + P('M-18 -232 Q0 -206 18 -232Z', '#8a1c33') + (o.hat || '');
  return s + limb('nod', 0, -200, h);
}
function santa(wave = true) {
  let s = E(0, 4, 130, 18, '#0003');
  s += R(-70, -90, 52, 84, '#c1121f', 20) + R(18, -90, 52, 84, '#c1121f', 20) + E(-48, -8, 45, 19, '#222') + E(48, -8, 45, 19, '#222');
  s += E(0, -165, 110, 112, '#e5243b') + R(-16, -270, 32, 190, '#fff') + R(-108, -160, 216, 30, '#222', 8) + R(-24, -166, 48, 42, '#ffd60a', 6) + R(-12, -156, 24, 22, '#222', 3) + L('M-98 -82q98 36 196 0', '#fff', 26);
  s += L('M-88 -230 Q-150 -190 -132 -128', '#e5243b', 48) + C(-132, -122, 25, '#1f7a4d');
  s += limb(wave ? 'wave' : '', 88, -230, L('M88 -230 Q152 -238 162 -316', '#e5243b', 48) + L('M150 -298l26 8', '#fff', 18) + C(164, -332, 26, '#1f7a4d'));
  let h = C(0, -325, 68, '#ffd7b5') + eyes(-25, 25, -336) + L('M-42 -358q16 -12 32 0M10 -358q16 -12 32 0', '#fff', 9) + C(-45, -310, 14, '#ff6b8b88') + C(45, -310, 14, '#ff6b8b88');
  h += P('M-72 -312 C-110 -230 -60 -180 -30 -196 C-20 -160 20 -160 30 -196 C60 -180 110 -230 72 -312 C40 -268 -40 -268 -72 -312Z', '#fff');
  h += P('M-52 -296 Q-22 -322 0 -298 Q22 -322 52 -296 Q26 -270 0 -290 Q-26 -270 -52 -296Z', '#f4f4f4', 'stroke="#dde" stroke-width="3"') + C(0, -308, 16, '#ff8a80') + E(0, -268, 13, 10, '#8a1c33');
  h += P('M-66 -368 Q-30 -468 50 -440 Q112 -420 108 -340 L82 -352 Q70 -392 66 -368Z', '#e5243b') + R(-76, -386, 152, 30, '#fff', 15) + C(108, -336, 22, '#fff');
  return s + limb('nod', 0, -250, h);
}
function panda(hand) {
  let s = E(0, 4, 100, 15, '#0003') + limb('legA', -40, -60, E(-44, -28, 32, 40, '#222')) + limb('legB', 40, -60, E(44, -28, 32, 40, '#222'));
  s += E(0, -125, 88, 96, '#fff') + P('M-84 -162 Q0 -120 84 -162 L74 -105 Q0 -70 -74 -105Z', '#d90429') + L('M-70 -130q70 40 140 0', '#ffd60a', 6) + star(0, -118, 14);
  s += limb('armA', -70, -170, L('M-70 -170 Q-112 -130 -96 -100', '#222', 38)) + limb('armB', 70, -170, L('M70 -170 Q118 -160 112 -215', '#222', 38) + (hand || ''));
  let h = C(-66, -335, 30, '#222') + C(66, -335, 30, '#222') + E(0, -270, 88, 76, '#fff') + E(-32, -274, 24, 30, '#222', 'transform="rotate(28 -32 -274)"') + E(32, -274, 24, 30, '#222', 'transform="rotate(-28 32 -274)"') +
    G(C(-30, -272, 10, '#fff') + C(30, -272, 10, '#fff') + C(-28, -272, 6, '#000') + C(28, -272, 6, '#000'), 'class="blink"') + E(0, -242, 14, 10, '#222') + L('M-14 -226q14 12 28 0', '#222', 5) + C(-58, -238, 12, '#ff6b8b77') + C(58, -238, 12, '#ff6b8b77');
  h += P('M-55 -335 Q0 -405 55 -335Z', '#d90429') + R(-60, -344, 120, 16, '#ffd60a', 8) + C(0, -376, 12, '#ffd60a');
  return s + limb('nod', 0, -210, h);
}
function animal(kind) {
  const k = {
    fox: { body: '#ff8c32', belly: '#fff3e0', ear: '#ff8c32' },
    koala: { body: '#9aa5b1', belly: '#e9eef3', ear: '#9aa5b1' },
    hedge: { body: '#8d6346', belly: '#f3d9b1', ear: '#8d6346' }
  }[kind];
  let s = E(0, 4, 95, 14, '#0003');
  if (kind === 'fox') s += limb('wave', 50, -80, P('M50 -80 Q190 -90 150 -220 Q130 -150 60 -150Z', '#ff8c32') + P('M150 -220 Q165 -185 162 -160 Q140 -170 135 -175Z', '#fff'));
  if (kind === 'hedge') for (let i = 0; i < 18; i++) { const a = Math.PI * (.85 + i / 13), x = Math.cos(a) * 95, y = -190 + Math.sin(a) * 120; s += P(`M${x * .6} ${y * .6 - 60}L${x * 1.3} ${y - 20}L${x * .7 + 18} ${y * .7 - 30}Z`, '#5c3d2e'); }
  s += limb('legA', -35, -55, E(-36, -18, 30, 24, k.body)) + limb('legB', 35, -55, E(36, -18, 30, 24, k.body));
  s += E(0, -112, 72, 90, k.body) + E(0, -98, 46, 66, k.belly);
  s += limb('armA', -58, -160, L('M-58 -160 Q-100 -130 -90 -95', k.body, 30)) + limb('armB', 58, -160, L('M58 -160 Q104 -160 104 -215', k.body, 30));
  let h = '';
  if (kind === 'koala') h += C(-78, -285, 42, k.ear) + C(78, -285, 42, k.ear) + C(-78, -285, 24, '#fbc4d4') + C(78, -285, 24, '#fbc4d4');
  else h += P('M-72 -285 L-62 -370 L-16 -318Z', k.ear) + P('M72 -285 L62 -370 L16 -318Z', k.ear) + P('M-60 -305L-56 -345L-34 -318Z', '#fbc4d4') + P('M60 -305L56 -345L34 -318Z', '#fbc4d4');
  h += E(0, -260, 76, 68, k.body) + (kind === 'koala' ? '' : E(0, -240, 54, 46, k.belly)) + eyes(-28, 28, -270) + E(0, -243, kind === 'koala' ? 19 : 11, kind === 'koala' ? 27 : 9, '#2b1b17') + L('M-16 -212q16 14 32 0', '#2b1b17', 5) + C(-52, -240, 12, '#ff6b8b77') + C(52, -240, 12, '#ff6b8b77');
  h += at(20, -322, P('M-44 0 Q0 -90 70 -30 L44 -20 Q30 -40 26 0Z', '#e5243b') + R(-50, -6, 84, 18, '#fff', 9) + C(70, -26, 13, '#fff'));
  return s + limb('nod', 0, -200, h);
}
function goat() {
  const straw = '#e9b949', dk = '#c8922c';
  let s = E(0, 6, 190, 20, '#0003');
  s += limb('legA', -90, -150, L('M-90 -160L-110 -8M-60 -160L-50 -8', straw, 30)) + limb('legB', 80, -150, L('M80 -160L60 -8M110 -160L130 -8', straw, 30));
  s += E(0, -185, 150, 78, straw);
  for (let i = -130; i < 140; i += 15) s += L(`M${i} ${-230 + Math.abs(i) / 5}l${rnd(-8, 8)} ${95 - Math.abs(i) / 3}`, dk, 3);
  s += L('M-70 -258V-112M30 -262V-108', '#e5243b', 18) + L('M-150 -200q-40 -20 -36 -60', straw, 24);
  let h = L('M95 -215L150 -330', straw, 62) + L('M95 -215L150 -330', '#e5243b', 66, 'stroke-dasharray="14 200" stroke-dashoffset="-70"');
  h += L('M160 -365C130 -450 60 -440 70 -390M180 -360C190 -450 110 -470 95 -440', dk, 18) + E(178, -345, 55, 36, straw, 'transform="rotate(18 178 -345)"') + eyes(165, 198, -355, 7) + L('M205 -318l-8 46M195 -318l-22 40', dk, 7) + L('M190 -328q20 8 36 -4', '#5c3d0a', 5);
  return s + limb('nod', 95, -215, h);
}
function bhoot(s = 1, hat = true) {
  return G(G(P('M-50 0 C-58 -120 58 -120 50 0 L50 36 q-12 18 -25 0 q-12 -18 -25 0 q-12 18 -25 0 q-12 -18 -25 0Z', '#f4f1ff', 'stroke="#c8b6ff" stroke-width="4"') +
    eyes(-18, 18, -38, 9) + C(-30, -18, 8, '#ff8fab99') + C(30, -18, 8, '#ff8fab99') + E(0, -12, 9, 11, '#3b1c5a') + E(-58, -6, 14, 9, '#f4f1ff') + E(58, -20, 14, 9, '#f4f1ff') +
    (hat ? P('M-36 -78 Q-6 -148 46 -112 L30 -104 Q20 -112 30 -74Z', '#e5243b') + R(-42, -84, 80, 15, '#fff', 7) + C(48, -108, 11, '#fff') : ''), 'class="float"'), `transform="scale(${s})"`);
}
function deer(x, y, red) {
  return at(x, y, limb('gA', -26, 14, L('M-26 14l-18 34M-12 16l-6 36', '#8a5a33', 9)) + limb('gB', 26, 14, L('M26 14l20 32M14 16l8 36', '#8a5a33', 9)) +
    E(0, 0, 42, 22, '#a86f3e') + E(-38, -6, 9, 12, '#fff') + L('M28 -4L48 -30', '#a86f3e', 17) + E(56, -36, 22, 15, '#a86f3e') + L('M48 -48l-8 -24m3 9l-14 -6M56 -50l6 -26m-2 10l14 -8', '#f3d9a4', 5) +
    C(58, -40, 3.5, '#222') + C(77, -34, red ? 9 : 5, red ? '#ff1f3d' : '#3b2314', red ? 'class="glow"' : '') + L('M26 -14q10 22 24 -6', '#e5243b', 6) + C(34, 0, 5, '#ffd60a'));
}
function sleigh() {
  let o = L('M150 40 Q330 -5 560 36', '#ffd60a', 5);
  [[320, 30], [420, 6], [520, 26], [620, 0]].forEach((p, i) => o += deer(p[0], p[1], i === 3));
  o += at(80, 80, santa(false), .34);
  o += P('M-20 8 Q-10 92 90 92 L150 88 Q196 76 190 30 Q176 56 150 46 L60 46 Q30 40 26 -6 Q10 14 -20 8Z', '#d90429', 'stroke="#ffd60a" stroke-width="5"');
  o += L('M-6 112H170q34 0 34 -28M30 90v22M130 90v22', '#ffd60a', 7);
  o += gift(10, 30, .8) + gift(-24, 40, .6) + gift(48, 24, .55);
  for (let i = 0; i < 14; i++) o += star(-40 - i * 24, 60 + Math.sin(i) * 22, 11 - i * .6, PAL[i % PAL.length], `class="tw" style="animation-delay:${-i / 8}s"`);
  return o;
}

/* ---------- isometric 3D town ---------- */
function town() {
  _seed = 91;
  const W = 108, H = 58, OX = 800, OY = 190;
  const iso = (i, j) => [OX + (i - j) * W, OY + (i + j) * H];
  let o = R(0, 0, 1600, 900, 'url(#sky0)') + skyStars(120, 330) + moon(1370, 120) + cloud(250, 130) + cloud(980, 90, .7) + hills(300, '#5e60ce', 110) + hills(360, '#7b8cde', 80);
  o += P('M800 120 L1680 600 L800 1080 L-80 600Z', '#eef7ff');
  const house3 = (cx, cy, wall, side, roof, ht) => {
    const w = 62, d = 33;
    let s = E(cx + 8, cy + 6, 82, 30, '#5566aa33');
    s += P(`M${cx - w} ${cy} L${cx} ${cy + d} V${cy + d - ht} L${cx - w} ${cy - ht}Z`, wall) + P(`M${cx + w} ${cy} L${cx} ${cy + d} V${cy + d - ht} L${cx + w} ${cy - ht}Z`, side);
    const ax = cx, ay = cy - ht - 62;
    s += P(`M${cx - w - 8} ${cy - ht} L${cx} ${cy - ht + d + 6} L${ax} ${ay}Z`, roof) + P(`M${cx + w + 8} ${cy - ht} L${cx} ${cy - ht + d + 6} L${ax} ${ay}Z`, roof) + P(`M${cx + w + 8} ${cy - ht} L${cx} ${cy - ht + d + 6} L${ax} ${ay}Z`, '#0003');
    s += P(`M${ax} ${ay} l-30 26 l12 2 l8 8 l12 -6 l12 8 l12 -8 l6 0Z`, '#fff');
    s += R(cx + 24, cy - ht - 52, 14, 30, '#8d5524') + [0, 1, 2].map(k => C(cx + 31, cy - ht - 62, 7 + k * 2, '#fff9', `class="smoke" style="animation-delay:${-k * 1.3}s"`)).join('');
    const win = (x, y, sk) => P(`M${x} ${y} l18 ${sk} v22 l-18 ${-sk}Z`, '#ffd166', `class="win" style="animation-delay:${-rnd(0, 6)}s" stroke="#fff" stroke-width="3"`);
    for (let r = 0; r < (ht > 75 ? 2 : 1); r++) s += win(cx - 48, cy - ht + 14 + r * 38, 9) + win(cx - 22, cy - ht + 28 + r * 38, 9) + win(cx + 14, cy - ht + 36 + r * 38, -9) + win(cx + 38, cy - ht + 23 + r * 38, -9);
    for (let k = 0; k <= 6; k++) s += C(cx - w + k * w / 6, cy - ht + k * d / 6 + 5, 4, PAL[k], 'class="tw"') + C(cx + w - k * w / 6, cy - ht + k * d / 6 + 5, 4, PAL[k + 4], 'class="tw"');
    return s;
  };
  const items = [];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const [x, y] = iso(i, j);
    if (x < -60 || x > 1660 || y > 960) continue;
    if (i === 3 || j === 4) { items.push([y - 200, P(`M${x} ${y - H} L${x + W} ${y} L${x} ${y + H} L${x - W} ${y}Z`, '#9db4d8') + P(`M${x - 8} ${y} l8 -4 l8 4 l-8 4Z`, '#fff')]); continue; }
    if ((i === 4 && j === 3) || (i === 4 && j === 5)) continue;
    const t = rnd();
    if (t < .66) { const c = pick([['#ff6b6b', '#d64550'], ['#4cc9f0', '#2a9dc4'], ['#ffd166', '#e0a92f'], ['#c77dff', '#9d4edd'], ['#80ed99', '#4cbf6f'], ['#ff8fab', '#e76f8c']]); items.push([y, house3(x, y, c[0], c[1], pick(['#b02a37', '#3a0ca3', '#1d6f5b', '#7b2cbf']), rnd() > .5 ? 92 : 62)]); }
    else if (t < .9) items.push([y, pine(x - 28, y - 5, .55) + pine(x + 32, y + 18, .7)]);
    else items.push([y, snowman(x, y + 8, .5) + gift(x + 45, y + 22, .7)]);
  }
  const [px, py] = iso(4, 3), [qx, qy] = iso(4, 5);
  items.push([py, E(px, py, 90, 45, '#bde0fe') + pine(px, py + 8, 1.15) + gift(px - 60, py + 20, .6) + gift(px + 55, py + 24, .7)]);
  /* church */
  items.push([qy, E(qx, qy + 8, 100, 40, '#5566aa33') + R(qx - 55, qy - 90, 110, 100, '#f4e3c1') + P(`M${qx - 66} ${qy - 90}L${qx} ${qy - 140}L${qx + 66} ${qy - 90}Z`, '#9d0208') + R(qx - 24, qy - 200, 48, 90, '#f4e3c1') + P(`M${qx - 30} ${qy - 200}L${qx} ${qy - 270}L${qx + 30} ${qy - 200}Z`, '#9d0208') + star(qx, qy - 278, 14) + C(qx, qy - 160, 14, '#ffd166', 'class="win"') + R(qx - 16, qy - 40, 32, 50, '#7f4f24', 16)]);
  items.sort((a, b) => a[0] - b[0]).forEach(it => o += it[1]);
  for (let k = 0; k < 7; k++) o += G(walker(0, 1, 0, 1, .55).replace('walkR', ''), `class="path${k % 2}" style="animation-delay:${-k * 3.7}s"`);
  return o + garland(-6, 7);
}
