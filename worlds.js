/* ===== 11 worlds: one hero character each ===== */
const sky = (id, a, b, c) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>${R(0, 0, 1600, 900, `url(#${id})`)}`;
const hero = (art, motion, x = 870, y = 850, s = 1.12) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="hero m-${motion}" tabindex="0" role="button" aria-label="Character ko tap karo">${art}</g></g>`;
const crowd = (y = 790) => walker(y, 34, 3, 1, .9) + walker(y - 20, 46, 20, -1, .8) + walker(y + 50, 28, 14, 1, 1) + walker(y - 34, 52, 41, 1, .7);
const houses = (y, list) => list.map(([x, w, h, c, r, opt]) => house(x, y, w, h, c, r, opt || {})).join('');
function lantern(x, y, s = 1, c = '#e5243b', text = '') {
  return at(x, y, G(L('M0 -90V-34', '#ffd60a', 3) + E(0, 0, 46, 36, c) + E(0, 0, 24, 36, 'none', 'stroke="#ffd60a" stroke-width="3"') + R(-20, -42, 40, 10, '#ffd60a', 3) + R(-20, 32, 40, 10, '#ffd60a', 3) + L('M-8 42v30M0 42v38M8 42v30', '#ffd60a', 4) + (text ? T(0, 12, text, 34) : ''), `class="swing" style="transform-origin:0px -90px;animation-delay:${-rnd(0, 3)}s"`), s);
}
function parol(x, y, r) {
  let o = C(0, 0, r * 1.25, '#fff3b044', 'class="glow"') + star(0, 0, r, '#ff4d6d', '') + star(0, 0, r * .78, '#ffd60a', '') + star(0, 0, r * .55, '#3ddc97', '') + star(0, 0, r * .34, '#4cc9f0', '');
  for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10; o += C(Math.cos(a) * r * .9, Math.sin(a) * r * .9, r * .055, PAL[i % PAL.length], `class="tw" style="animation-delay:${-i / 10}s"`); }
  return at(x, y, o + L(`M${-r * .4} ${r * .8}l-10 ${r * .7}M${r * .4} ${r * .8}l10 ${r * .7}`, '#ff8fab', r * .08));
}

const WORLDS = [
{ id: 'china', flag: '🇨🇳', country: 'China', city: 'Shanghai', name: 'Mei-Mei Panda', emoji: '🍎', light: 'Shanti (Peace)', snow: 'petal', frame: ['#d90429', '#ffd60a'], music: ['triangle', 0, 1],
  title: 'Shanti wala Seb', story: 'Shanghai ki chamakti raat mein Mei-Mei har saal dher saare lal seb chamkile dabbon mein pack karti hai. China mein Christmas Eve ko "Ping\'an Ye" (shaant raat) kehte hain, aur seb ko "pingguo". Isliye seb gift karna matlab shanti ki dua dena.',
  think: '"Santa ji sabko khilone dete hain... unko shanti kaun dega? Main dungi!"', link: 'Santa pehli baar yahan thak kar ruka tha. Mei-Mei ne use ek seb diya, aur Santa ne seekha ki sabse chhota gift bhi sabse bada sukoon de sakta hai.', motion: 'bounce',
  say: ['Ping\'an Ye Kuaile! 🍎', 'Yeh seb tumhare liye, SIRIE!', 'Panda roll time! 🐼'],
  scene() { let o = sky('s1', '#14022e', '#5a0b4d', '#ff6b35') + skyStars(90) + moon(1380, 130, 55);
    for (let i = 0; i < 16; i++) o += R(i * 105, 640 - rnd(60, 260), 80, 330, pick(['#2b1055', '#3c096c', '#240046']), 6);
    for (let i = 0; i < 120; i++) o += R(rnd(0, 1590), rnd(430, 640), 8, 12, pick(PAL), 1, `class="tw" style="animation-delay:${-rnd(0, 4)}s" opacity=".75"`);
    /* Oriental Pearl tower */
    o += L('M1130 720L1180 330M1270 720L1220 330', '#b5179e', 20) + R(1188, 90, 24, 640, '#f72585') + C(1200, 470, 85, '#ff4d6d') + C(1200, 260, 54, '#ff4d6d') + C(1200, 150, 26, '#ffd60a') + L('M1200 120V30', '#ffd60a', 7) + L('M1118 470q82 30 164 0M1150 260q50 20 100 0', '#ffd60a', 8);
    /* pagoda */
    for (let k = 0; k < 4; k++) { const w = 250 - k * 44, y = 690 - k * 92; o += R(420 - w / 2 + 28, y - 62, w - 56, 62, '#c1121f') + P(`M${420 - w / 2 - 30} ${y - 58} Q${420 - w / 2 + 10} ${y - 66} ${420 - w / 2 + 26} ${y - 100} H${420 + w / 2 - 26} Q${420 + w / 2 - 10} ${y - 66} ${420 + w / 2 + 30} ${y - 58}Z`, '#2a9d8f') + L(`M${420 - w / 2 + 28} ${y - 100}H${420 + w / 2 - 28}`, '#fff', 9) + R(405, y - 44, 30, 44, '#ffd166', 14, 'class="win"'); }
    o += ground('#f7e9ff', '#e4d4ff') + L('M0 70 Q400 200 800 90 T1600 80', '#3d0c11', 4);
    [[120, 165, '平'], [330, 215, '安'], [560, 205, '夜'], [760, 185, '圣'], [960, 160, '诞'], [1460, 165, '福']].forEach(([x, y, t]) => o += lantern(x, y, 1.05, '#e5243b', t));
    o += pine(130, 790, 1.4) + pine(1500, 780, 1.5) + pine(1360, 735, .9);
    [[620, 836], [668, 850], [640, 800], [1090, 850], [1140, 835]].forEach(([x, y], i) => o += at(x, y, gift(0, 0, .9, '#e5243b', '#ffd60a') + C(0, -78, 18, '#ff2e4d') + L('M0 -95q4 -10 12 -12', '#2d6a4f', 5)));
    o += crowd() + lantern(1330, 560, .7, '#ff7b00') + lantern(200, 470, .7, '#ff7b00');
    return o + hero(panda(at(112, -240, C(0, 0, 30, '#ff2e4d') + C(-10, -10, 8, '#fff7') + L('M0 -28q6 -18 20 -20', '#2d6a4f', 7))), 'bounce') + T(420, 250, '圣诞快乐 Shanghai', 62); } },

{ id: 'india', flag: '🇮🇳', country: 'India', city: 'Goa', name: 'Arjun', emoji: '⭐', light: 'Roshni (Light)', snow: 'marigold', frame: ['#ff7b00', '#3ddc97'], music: ['sine', 2, 1.1],
  title: 'Sitaron wali Gali', story: 'Goa ki galiyon mein har ghar ke bahar bada sa star lantern latakta hai. Arjun apne haathon se star banata hai, aur uski mummy kuswar (Christmas ki mithaiyaan) banati hain. Raat ko poora mohalla saath khaata hai.',
  think: '"Agar Santa raasta bhool gaye toh? Har chhat par ek taara latka dunga!"', link: 'Toofan wali raat Santa sach mein raasta bhool gaya tha. Arjun ke star ne use neeche ka rasta dikhaya. Tab Santa ne seekha: roshni baantne se kam nahi hoti.', motion: 'dance',
  say: ['Merry Christmas, SIRIE! ⭐', 'Bebinca khaoge? 🍰', 'Dhol bajao! 🥁'],
  scene() { let o = sky('s2', '#0b1d51', '#7b2d8b', '#ffb347') + skyStars(80) + moon(240, 130, 50) + hills(560, '#3a5a9b', 90);
    for (let i = 0; i < 9; i++) { const x = pick([40, 1500]) + rnd(-30, 80); o += L(`M${x} 720Q${x + 20} 560 ${x + 8} 470`, '#8d5524', 18); [-150, -110, -60, -20, 200].forEach(a => o += E(x + 8 + Math.cos(a * .0175) * 55, 470 + Math.sin(a * .0175) * 30, 62, 15, '#2d9d5f', `transform="rotate(${a} ${x + 8 + Math.cos(a * .0175) * 55} ${470 + Math.sin(a * .0175) * 30})"`)); }
    o += houses(720, [[130, 200, 190, '#ffbe0b', '#d00000', { arch: 1 }], [350, 170, 150, '#06d6a0', '#bc3908', { arch: 1 }], [1110, 180, 170, '#ff5d8f', '#9d0208', { arch: 1 }], [1310, 190, 200, '#48cae4', '#d00000', { arch: 1 }]]);
    /* whitewashed church */
    o += R(560, 370, 440, 350, '#fffaf0') + R(560, 370, 90, 350, '#f1e9dc') + R(910, 370, 90, 350, '#f1e9dc') + P('M640 370 Q680 360 690 310 Q780 200 870 310 Q880 360 920 370Z', '#fffaf0') + P('M560 370l45 -70l45 70ZM910 370l45 -70l45 70Z', '#ffe8d6') + L('M780 235V180M757 202h46', '#ffd60a', 10) + C(780, 325, 32, '#4cc9f0', 'class="win" stroke="#ffd60a" stroke-width="7"');
    [600, 940].forEach(x => o += R(x - 20, 430, 40, 66, '#4cc9f0', 20, 'class="win"') + R(x - 20, 540, 40, 66, '#ffd166', 20, 'class="win"'));
    [700, 780, 860].forEach(x => o += R(x - 30, 620, 60, 100, '#7f4f24', 30) + R(x - 22, 440, 44, 90, '#ffd166', 22, 'class="win"'));
    o += ground('#ffe9c7', '#ffd8a0') + garland(40, 6, 1600, 60);
    [[230, 210, 55], [470, 250, 42], [1130, 240, 46], [1400, 200, 58]].forEach(([x, y, r]) => o += L(`M${x} 40V${y - r}`, '#fff8', 3) + G(parol(x, y, r), `class="swing" style="transform-origin:${x}px 40px"`));
    for (let x = 30; x < 1600; x += 90) o += C(x, 872 + rnd(-8, 8), 13, '#c1440e') + P(`M${x - 9} 866 q9 -30 9 -30 q0 0 9 30Z`, '#ffd60a', 'class="flame"');
    o += pine(1250, 800, 1.1) + gift(600, 840) + gift(660, 850, .7) + snowman(440, 810, .75) + crowd();
    return o + hero(human({ skin: '#c68642', coat: '#ff7b00', trim: '#fff', hair: '#1b1009', pant: '#fff', hand: G(parol(100, -275, 50), 'class="swing" style="transform-origin:98px -229px"') }), 'dance') + T(400, 310, 'Feliz Natal Goa', 66); } },

{ id: 'japan', flag: '🇯🇵', country: 'Japan', city: 'Tokyo', name: 'Yuki Fox', emoji: '🍰', light: 'Saath (Togetherness)', snow: 'swirl', frame: ['#ff5c8a', '#4cc9f0'], music: ['square', 4, 1.15],
  title: 'Strawberry Cake Mission', story: 'Tokyo mein Christmas ka matlab hai strawberry wala safed cake aur fried chicken ki party. Yuki Fox poore sheher mein cake deliver karta hai, neon lights ke beech daudte hue.',
  think: '"Cake akele khaya toh sirf meetha hai... saath khaya toh Christmas hai!"', link: 'Santa hamesha akele kaam karta tha. Yuki ne use pehli baar saath baithkar cake khilaya. Santa ne seekha ki koi bhi party akele nahi hoti.', motion: 'run',
  say: ['Meri Kurisumasu! 🎄', 'Cake time, SIRIE! 🍓', 'Kon kon! 🦊'],
  scene() { let o = sky('s3', '#03045e', '#3a0ca3', '#ff70a6') + skyStars(70);
    o += P('M0 720 L330 310 Q380 280 430 310 L760 720Z', '#4361ee') + P('M330 310 Q380 280 430 310 L500 396 l-40 -12 l-30 30 l-45 -34 l-40 30 l-25 -20 l-55 12Z', '#fff');
    for (let i = 0; i < 9; i++) { const x = 640 + i * 110 + (i > 4 ? 40 : 0), h = rnd(200, 420); o += R(x, 720 - h, 92, h, pick(['#10002b', '#240046', '#3c096c']), 5); for (let y = 720 - h + 20; y < 680; y += 42) o += R(x + 14, y, 64, 14, pick(PAL), 4, `class="tw" style="animation-delay:${-rnd(0, 4)}s"`); }
    o += L('M1060 720L1150 130L1240 720', '#ff5400', 20) + L('M1085 600h130M1105 470h90M1125 330h50M1085 600l125 -130M1215 600l-125 -130M1105 470l80 -140M1195 470l-80 -140', '#ff5400', 8) + R(1108, 340, 84, 40, '#fff', 6) + R(1130, 210, 40, 24, '#fff', 4) + L('M1150 130V40', '#fff', 7) + C(1150, 40, 10, '#ff1f3d', 'class="tw"');
    [['クリスマス', 710, 420], ['ケーキ 🍰', 1400, 380], ['東京', 930, 330]].forEach(([t, x, y]) => o += R(x - 105, y - 48, 210, 68, '#160033', 14, 'stroke="#4cc9f0" stroke-width="5" class="neon"') + T(x, y, t, 40));
    o += ground('#f3f8ff', '#dbe9ff');
    for (let x = 30; x < 1600; x += 200) { o += L(`M${x} 730q-6 -70 0 -110m0 40l-40 -50m40 30l45 -55`, '#4a2c4f', 10); for (let k = 0; k < 22; k++) o += C(x + rnd(-60, 60), 610 + rnd(-45, 40), rnd(5, 9), pick(['#ffc8dd', '#4cc9f0', '#fff', '#ff70a6']), 'class="tw"'); }
    o += at(1190, 850, R(-110, -90, 220, 16, '#8d5524', 6) + R(-90, -78, 14, 78, '#8d5524') + R(76, -78, 14, 78, '#8d5524') + E(0, -92, 80, 16, '#eee') + R(-62, -160, 124, 68, '#fff', 16) + L('M-62 -128q31 20 62 0q31 20 62 0', '#ff8fab', 9) + [-36, 0, 36].map(x => P(`M${x - 14} -168q14 -34 28 0q-4 22 -14 24q-10 -2 -14 -24Z`, '#e5243b') + P(`M${x - 10} -180l10 6 10 -6`, '#2d9d4e')).join(''));
    o += snowman(330, 830) + pine(120, 800, 1.2) + pine(1500, 800, 1.3) + gift(580, 850) + crowd(770);
    return o + hero(animal('fox') + at(112, -238, E(0, 0, 46, 9, '#eee') + R(-32, -40, 64, 36, '#fff', 8) + P('M-12 -44q12 -28 24 0q-4 16 -12 18q-8 -2 -12 -18Z', '#e5243b')), 'run') + T(380, 160, 'メリークリスマス Tokyo', 56); } },

{ id: 'philippines', flag: '🇵🇭', country: 'Philippines', city: 'San Fernando', name: 'Lito', emoji: '🏮', light: 'Umeed (Hope)', snow: 'sparkle', frame: ['#4361ee', '#ffd60a'], music: ['triangle', 5, 1.2],
  title: 'Giant Parol ka Jaadu', story: 'San Fernando ko Philippines ki "Christmas Capital" kehte hain. Yahan gaon-gaon mil kar ghar se bade parol (rangeen star lanterns) banate hain aur unki lights music par naachti hain.',
  think: '"Andhera kitna bhi bada ho, hamara parol usse bada banega!"', link: 'Jab North Pole ki saari lights bujh gayi, Santa yahan aaya. Lito ke giant parol ne use umeed di ki har bujhi roshni dobara jal sakti hai.', motion: 'jump',
  say: ['Maligayang Pasko! 🌟', 'Parol ghumao, SIRIE!', 'Fiesta!! 🎉'],
  scene() { let o = sky('s4', '#020024', '#0b3d91', '#00b4d8') + skyStars(150, 500) + hills(620, '#1b6b4a', 100);
    o += parol(800, 290, 235) + parol(300, 370, 130) + parol(1320, 340, 150);
    o += houses(720, [[60, 150, 130, '#f15bb5', '#3a0ca3', { flat: 1 }], [230, 130, 110, '#fee440', '#d00000'], [1180, 140, 140, '#00bbf9', '#d00000'], [1350, 190, 120, '#80ed99', '#7b2cbf', { flat: 1 }]]);
    [300, 800, 1320].forEach(x => o += R(x - 12, 520, 24, 200, '#8d5524'));
    o += ground('#c9f2d8', '#a7e8bd') + garland(20, 9, 1600, 40);
    for (let i = 0; i < 9; i++) o += parol(80 + i * 180 + (i === 4 ? 90 : 0), 660 + (i % 2) * 30, 28);
    for (let i = 0; i < 24; i++) o += E(rnd(0, 1600), rnd(780, 890), 11, 7, pick(PAL));
    o += pine(130, 830, 1) + pine(1480, 830, 1.1) + gift(560, 860) + gift(1110, 850) + gift(1170, 866, .7) + crowd(775) + walker(860, 24, 9, -1, 1);
    return o + hero(human({ skin: '#d49a6a', coat: '#4361ee', trim: '#ffd60a', hair: '#111', pant: '#ffb703', hand: parol(118, -270, 58) }), 'jump') + T(800, 140, 'Maligayang Pasko', 74); } },

{ id: 'germany', flag: '🇩🇪', country: 'Germany', city: 'Nuremberg', name: 'Greta Oma', emoji: '🍪', light: 'Pyaar (Love)', snow: 'heavy', frame: ['#9d0208', '#3ddc97'], music: ['sine', -3, .85],
  title: 'Gingerbread wali Bazaar', story: 'Nuremberg ka Christkindlesmarkt duniya ke sabse mashhoor Christmas bazaaron mein hai. Lal-safed dhaari wale stall, Lebkuchen (gingerbread) ki khushbu, aur Greta Oma ki garam kukiyaan.',
  think: '"Recipe mein sab kuch naapti hoon... bas pyaar kabhi nahi naapti."', link: 'Santa ke pet ka raaz yahi hain! Greta ne use gingerbread khilayi aur sikhaya ki jo cheez pyaar se banti hai woh yaad reh jaati hai.', motion: 'sway',
  say: ['Frohe Weihnachten! 🍪', 'Garam cookie, SIRIE?', 'Aur khao, sharmao mat! 👵'],
  scene() { let o = sky('s5', '#1b263b', '#415a77', '#ffcad4') + skyStars(50) + moon(1400, 120, 45);
    o += houses(690, [[0, 150, 260, '#e07a5f', '#6a040f', { roofH: 140 }], [170, 130, 220, '#f2cc8f', '#3d405b', { roofH: 130 }], [320, 160, 290, '#81b29a', '#6a040f', { roofH: 150 }], [1120, 140, 270, '#f4a261', '#264653', { roofH: 150 }], [1280, 160, 230, '#e5989b', '#6a040f', { roofH: 130 }], [1460, 140, 300, '#a8dadc', '#3d405b', { roofH: 140 }]]);
    /* Frauenkirche-style church */
    o += P('M630 330L800 90L970 330Z', '#b5523b') + R(630, 330, 340, 370, '#c8694a') + L('M655 330L800 125L945 330', '#fff', 12) + L('M800 90V45M782 62h36', '#ffd60a', 8) + C(800, 250, 42, '#fff') + L('M800 250v-28M800 250h20', '#222', 5) + C(800, 410, 46, '#ffd166', 'stroke="#fff" stroke-width="10" class="win"');
    [680, 750, 850, 920].forEach(x => o += R(x - 20, 490, 40, 90, '#ffd166', 20, 'class="win"'));
    o += ground() ;
    [['#d00000', 130, 'Lebkuchen'], ['#2d6a4f', 420, 'Glühwein'], ['#d00000', 1050, 'Spielzeug'], ['#3a0ca3', 1320, 'Kerzen']].forEach(([c, x, name]) => {
      o += R(x, 640, 14, 140, '#7f4f24') + R(x + 196, 640, 14, 140, '#7f4f24') + R(x, 700, 210, 85, '#a0522d', 6);
      for (let k = 0; k < 7; k++) o += P(`M${x - 20 + k * 36} 640 l20 -70 h36 l-20 70 q-18 30 -36 0Z`, k % 2 ? '#fff' : c);
      for (let k = 0; k < 6; k++) o += C(x + 26 + k * 32, 696, 13, PAL[(k + x) % PAL.length]) + L(`M${x + 26 + k * 32} 640v${20 + k % 3 * 9}`, '#fff8', 3) + star(x + 26 + k * 32, 668 + k % 3 * 9, 12);
      o += T(x + 105, 752, name, 36); });
    o += pine(640, 790, 1.3) + pine(1560, 830, 1.4) + candy(560, 850) + candy(1140, 860) + snowman(330, 870, .9) + crowd(800);
    const cookie = at(115, -250, C(0, -30, 20, '#b5651d') + L('M0 -12v34M-28 0h56M-18 42L0 20l18 22', '#b5651d', 15) + C(-7, -34, 3, '#fff') + C(7, -34, 3, '#fff') + L('M-8 -23q8 7 16 0', '#fff', 3) + C(0, 0, 4, '#e5243b'));
    return o + hero(human({ skin: '#ffd7b5', coat: '#2d6a4f', trim: '#fff', scarf: '#d00000', hairTop: C(0, -338, 34, '#e9ecef') + P('M-68 -262Q-66 -340 0 -336Q66 -340 68 -262Q40 -310 0 -308Q-40 -310 -68 -262Z', '#e9ecef') + L('M-44 -258h38M6 -258h38M-6 -258h12', '#8d99ae', 0) + C(-24, -256, 20, 'none', 'stroke="#c9a227" stroke-width="4"') + C(24, -256, 20, 'none', 'stroke="#c9a227" stroke-width="4"'), hand: cookie }), 'sway') + T(380, 200, 'Frohe Weihnachten', 64); } },

{ id: 'france', flag: '🇫🇷', country: 'France', city: 'Strasbourg', name: 'Amélie', emoji: '🎀', light: 'Khoobsurti (Beauty)', snow: 'wind', frame: ['#4361ee', '#ff8fab'], music: ['sine', 7, .9],
  title: 'Capitale de Noël', story: 'Strasbourg khud ko "Capitale de Noël" yaani Christmas ki raajdhani kehta hai. Lakdi ke dhaari wale ghar, gulabi cathedral aur har khidki par bhalu aur ribbon. Amélie har darwaze par ek ribbon baandhti hai.',
  think: '"Gift ke andar kya hai woh baad mein... pehle usse pyaara toh banao!"', link: 'Santa ke gifts pehle akhbaar mein lipte hote the 😅. Amélie ne use ribbon baandhna sikhaya. Tab se har gift ek chhota sa art hai.', motion: 'twirl',
  say: ['Joyeux Noël! 🎀', 'Très jolie, SIRIE!', 'Ta-da! Ek ghoomar 💃'],
  scene() { let o = sky('s6', '#23074d', '#8e54e9', '#ffc3a0') + skyStars(70) + cloud(300, 150, 1, .5) + cloud(1350, 110, .8, .5);
    o += R(600, 280, 290, 420, '#c97b63') + P('M600 280L745 160L890 280Z', '#b56550') + R(890, 110, 120, 590, '#d68c72') + P('M880 110L950 -40L1020 110Z', '#b56550') + L('M950 -40v-30', '#ffd60a', 8) + C(745, 350, 72, '#4cc9f0', 'stroke="#ffd60a" stroke-width="10" class="win"');
    for (let a = 0; a < 8; a++) o += L(`M745 350l${Math.cos(a * .785) * 70} ${Math.sin(a * .785) * 70}`, PAL[a], 6);
    [640, 700, 790, 850, 920, 980].forEach(x => o += R(x - 14, 480, 28, 120, '#ffd166', 14, 'class="win"')); [160, 250, 340].forEach(y => o += R(930, y, 40, 60, '#ffd166', 20, 'class="win"'));
    [[20, 190, 240, '#ffe8d6'], [230, 170, 300, '#ffafcc'], [420, 160, 220, '#bde0fe'], [1030, 170, 260, '#fdf0a6'], [1220, 180, 310, '#caffbf'], [1420, 170, 230, '#ffc6ff']].forEach(([x, w, h, c]) => {
      o += house(x, 720, w, h, c, '#6d3b47', { roofH: 130, lights: false });
      o += L(`M${x} ${720 - h + 70}h${w}M${x} ${720 - 68}h${w}M${x + 4} ${720 - h}v${h}M${x + w - 4} ${720 - h}v${h}M${x} ${720 - h + 70}l${w / 2} -70l${w / 2} 70`, '#6f4518', 7);
      for (let k = 0; k < w; k += 34) o += C(x + k + 17, 720 - h + 72, 11, k % 68 ? '#e5243b' : '#ffd60a', 'class="tw"');
      o += at(x + w / 2, 720 - h + 66, C(-11, -28, 8, '#a0663c') + C(11, -28, 8, '#a0663c') + C(0, -18, 16, '#a0663c') + C(0, -13, 6, '#f3d9b1') + C(-6, -23, 2.5, '#111') + C(6, -23, 2.5, '#111')); });
    o += ground('#f6f0ff', '#e2d6ff') + garland(30, 5, 1600, 55);
    o += pine(560, 800, 1.6) + pine(110, 840, 1) + candy(1150, 850) + lamp(360, 850) + lamp(1330, 850);
    for (let i = 0; i < 7; i++) o += gift(1050 + i * 58 + rnd(-8, 8), 850 + (i % 2) * 26, rnd(.6, 1));
    o += crowd(780);
    return o + hero(human({ skin: '#ffdfc4', coat: '#4361ee', trim: '#fff', pant: '#ff8fab', hair: '#8b3a0f', hairBack: E(0, -240, 80, 84, '#8b3a0f'), hat: E(4, -326, 66, 24, '#e5243b') + C(8, -350, 9, '#e5243b'), hand: at(110, -250, gift(0, 26, 1, '#ff8fab', '#fff')) }), 'twirl') + T(330, 200, 'Joyeux Noël', 90); } },

{ id: 'uk', flag: '🇬🇧', country: 'United Kingdom', city: 'London', name: 'Pip Hedgehog', emoji: '🎩', light: 'Dosti (Friendship)', snow: 'drizzle', frame: ['#c1121f', '#1d3557'], music: ['triangle', -5, 1],
  title: 'Big Ben ki Ghanti', story: 'London ke Trafalgar Square mein har saal Norway se tohfe mein aaya bada ped sajta hai, dosti ki yaad mein. Pip Hedgehog lal bus ke saath daud kar sabko Christmas crackers baant-ta hai.',
  think: '"Cracker akele nahi khulta... do log chahiye. Dosti bhi waisi hi hai!"', link: 'Pip ne Santa ke saath cracker kheencha. Andar se ek kagaz ka taaj nikla. Santa ne seekha ki dost woh hai jiske saath tum bewakoof dikh sako aur hanso 👑', motion: 'hop',
  say: ['Happy Christmas, mate! 🎩', 'Cracker kheecho, SIRIE! 🎉', 'Mind the gap! 🚇'],
  scene() { let o = sky('s7', '#0d1b2a', '#1b4965', '#9d8cff') + skyStars(60) + moon(980, 130, 48);
    o += R(230, 200, 150, 520, '#c9a227') + P('M225 200L305 40L385 200Z', '#2a6f5b') + L('M305 40V0', '#ffd60a', 7) + C(305, 280, 58, '#fff', 'stroke="#5c4300" stroke-width="10" class="glow2"') + L('M305 280v-42', '#222', 7) + G(L('M305 280h34', '#222', 7), 'class="spin" style="transform-origin:305px 280px"');
    for (let y = 370; y < 700; y += 60) [255, 290, 325].forEach(x => o += R(x, y, 22, 40, '#ffd166', 10, 'class="win"'));
    for (let x = 390; x < 720; x += 46) { o += R(x, 540, 44, 180, '#a8841f') + P(`M${x} 540l22 -42 22 42Z`, '#2a6f5b') + R(x + 12, 570, 20, 40, '#ffd166', 9, 'class="win"'); }
    o += L('M1150 560A190 190 0 1 0 1530 560A190 190 0 1 0 1150 560', '#e0e1dd', 12);
    let w = ''; for (let a = 0; a < 16; a++) { const x = 1340 + Math.cos(a * .393) * 190, y = 560 + Math.sin(a * .393) * 190; w += L(`M1340 560L${x} ${y}`, '#e0e1dd', 4) + C(x, y, 18, PAL[a % PAL.length]); }
    o += G(w, 'class="spin slow" style="transform-origin:1340px 560px"') + L('M1270 730L1340 560L1410 730', '#fff', 14);
    o += houses(720, [[720, 140, 210, '#9d4b3b', '#22333b'], [875, 130, 250, '#e9c46a', '#22333b'], [1020, 130, 190, '#457b9d', '#22333b']]);
    o += ground('#e8f1f8', '#cddcea') + garland(20, 6, 1600, 60);
    let bus = R(0, -170, 330, 150, '#d00000', 20) + R(0, -96, 330, 10, '#ffd60a'); for (let i = 0; i < 5; i++) bus += R(18 + i * 62, -154, 46, 44, '#bde0fe', 6) + R(18 + i * 62, -78, 46, 38, '#bde0fe', 6); bus += C(62, -16, 28, '#111') + C(62, -16, 11, '#ccc') + C(268, -16, 28, '#111') + C(268, -16, 11, '#ccc');
    o += G(at(0, 790, bus + T(165, -88, 'MERRY XMAS SIRIE', 28)), 'class="bus"');
    o += R(520, 660, 66, 130, '#d00000', 8) + P('M515 660q38 -40 76 0Z', '#9d0208') + R(531, 678, 44, 84, '#ffd166', 3, 'class="win"') + L('M553 678v84M531 706h44M531 734h44', '#9d0208', 4);
    o += pine(120, 850, 1.7) + lamp(1210, 860) + snowman(1500, 860, .8) + gift(620, 870) + gift(1100, 870) + crowd(830);
    return o + hero(animal('hedge') + at(112, -232, R(-48, -14, 96, 30, '#3ddc97', 8) + P('M-48 -14l-26 -10v50l26 -10ZM48 -14l26 -10v50l-26 -10Z', '#ff4d6d') + star(0, 1, 11)), 'hop') + T(640, 150, 'Happy Christmas London', 60); } },

{ id: 'sweden', flag: '🇸🇪', country: 'Sweden', city: 'Gävle', name: 'Bocke the Goat', emoji: '🐐', light: 'Himmat (Courage)', snow: 'blizzard', frame: ['#006aa7', '#fecc02'], music: ['square', -2, .9],
  title: 'Bhoose ka Bahadur Bakra', story: 'Gävle mein har saal bhoose (straw) ka ek vishaal bakra khada kiya jaata hai. Kai baar usse nuksaan pahunchaya gaya, phir bhi agle saal woh wapas khada ho jaata hai. Milo Bocke se.',
  think: '"Girna koi badi baat nahi. Agle December phir khade hona badi baat hai."', link: 'Jab toofan mein Santa ki sleigh toot gayi, Bocke ne use himmat di: "Phir se banao!" Sleigh pehle se bhi mazboot bani.', motion: 'stomp',
  say: ['God Jul! 🐐', 'Meeee... himmat rakho SIRIE!', 'Main phir khada hoon! 💪'],
  scene() { let o = sky('s8', '#01082d', '#062a5e', '#2ec4b6') + skyStars(130);
    ['#3ddc97', '#4cc9f0', '#c77dff', '#80ed99'].forEach((c, i) => o += L(`M-100 ${130 + i * 55} C300 ${-20 + i * 60} 650 ${330 + i * 20} 950 ${150 + i * 40} S1500 ${60 + i * 50} 1720 ${200 + i * 30}`, c, 46, `class="aurora" style="animation-delay:${-i * 1.6}s"`));
    o += hills(560, '#7aa6d6', 150) + hills(640, '#a9c9ee', 90);
    for (let i = 0; i < 26; i++) o += pine(i * 64 + rnd(-15, 15), 690 + rnd(-20, 25), rnd(.6, 1.05), false);
    o += houses(740, [[90, 210, 150, '#a4161a', '#2b2d42'], [1090, 180, 130, '#a4161a', '#2b2d42'], [1330, 230, 170, '#e9a100', '#2b2d42']]);
    o += ground() + fence(800, 0, 440) + fence(800, 1120, 1600);
    [560, 1190, 1250].forEach(x => { o += E(x, 862, 34, 12, '#bde0fe') + R(x - 14, 815, 28, 46, '#fff', 4) + P(`M${x - 8} 812q8 -34 8 -34q0 0 8 34Z`, '#ffb703', 'class="flame"') + C(x, 800, 36, '#ffd16644', 'class="glow"'); });
    o += snowman(330, 870) + pine(1520, 880, 1.5) + gift(640, 870) + gift(1100, 875, .8) + walker(775, 40, 10) + walker(860, 30, 2, -1);
    return o + hero(goat(), 'stomp', 850, 860, 1.05) + T(460, 420, 'God Jul Gävle', 80); } },

{ id: 'mexico', flag: '🇲🇽', country: 'Mexico', city: 'Oaxaca', name: 'Lupita', emoji: '🪅', light: 'Khushi (Joy)', snow: 'confetti', frame: ['#ff006e', '#3ddc97'], music: ['sawtooth', 3, 1.25],
  title: 'Piñata aur Mooli Mela', story: 'Mexico mein 16 se 24 December tak "Las Posadas" ke jaloos aur piñata party chalti hai. Oaxaca mein 23 December ko "Noche de Rábanos" hota hai, jahan log badi mooliyon ko taraash kar kalakari banate hain!',
  think: '"Piñata todne ka raaz? Aankh band, dil khula, aur zor se!"', link: 'Santa bahut serious ho gaya tha. Lupita ne uski aankhon par patti baandhi aur piñata pakda diya. Santa itna hansa ki "Ho Ho Ho" yahin se famous hua 😄', motion: 'swingbat',
  say: ['¡Feliz Navidad! 🪅', 'Dale dale dale, SIRIE!', 'Mooli bhi art hai! 🥕'],
  scene() { let o = sky('s9', '#3c1361', '#ff006e', '#ffbe0b') + skyStars(50) + moon(200, 120, 55) + hills(560, '#7b2cbf', 110);
    [[0, 170, 200, '#ffbe0b'], [175, 160, 250, '#fb5607'], [340, 180, 180, '#3a86ff'], [1060, 170, 230, '#06d6a0'], [1235, 190, 190, '#ff006e'], [1430, 170, 260, '#8338ec']].forEach(([x, w, h, c]) => o += house(x, 720, w, h, c, pick(PAL), { flat: 1, arch: 1 }));
    o += R(640, 330, 330, 390, '#ffd6a5') + R(590, 250, 90, 470, '#f4a261') + R(930, 250, 90, 470, '#f4a261') + C(635, 250, 45, '#3a86ff') + C(975, 250, 45, '#3a86ff') + P('M660 330Q805 180 950 330Z', '#ffd6a5') + L('M805 255v-55M785 220h40', '#ffd60a', 9) + R(750, 560, 110, 160, '#7f4f24', 55) + C(805, 430, 44, '#4cc9f0', 'class="win" stroke="#e76f51" stroke-width="9"');
    [635, 975].forEach(x => [330, 440, 550].forEach(y => o += R(x - 20, y, 40, 60, '#ffd166', 20, 'class="win"')));
    o += ground('#ffe5b4', '#ffd08a');
    for (let r = 0; r < 3; r++) { const y = 40 + r * 75; o += L(`M0 ${y}Q800 ${y + 90} 1600 ${y}`, '#fff', 3); for (let x = 20; x < 1600; x += 82) { const t = x / 1600, yy = y + 180 * t * (1 - t); o += P(`M${x} ${yy}h58v50l-10 -10l-9 10l-10 -10l-10 10l-9 -10l-10 10Z`, PAL[(x / 82 + r * 4 | 0) % PAL.length], `class="swing" style="transform-origin:${x + 29}px ${yy}px;animation-delay:${-x / 300}s"`); } }
    let pin = ''; for (let a = 0; a < 7; a++) { const an = a * .898; pin += P(`M${Math.cos(an - .35) * 40} ${Math.sin(an - .35) * 40}L${Math.cos(an) * 110} ${Math.sin(an) * 110}L${Math.cos(an + .35) * 40} ${Math.sin(an + .35) * 40}Z`, PAL[a]) + C(Math.cos(an) * 110, Math.sin(an) * 110, 9, '#fff'); }
    o += G(L('M1130 180V420', '#fff', 5) + at(1130, 440, pin + C(0, 0, 50, '#ff006e') + C(0, 0, 32, '#ffbe0b') + C(0, 0, 15, '#3a86ff')), 'class="swing big" style="transform-origin:1130px 180px"');
    o += at(330, 850, R(-160, -74, 320, 20, '#8d5524', 6) + R(-140, -56, 14, 56, '#8d5524') + R(126, -56, 14, 56, '#8d5524') + [-110, -40, 35, 110].map((x, i) => E(x, -105, 24, 34, '#e63963') + L(`M${x} -138q-20 -30 -28 -14M${x} -138q4 -40 18 -20`, '#2d9d4e', 10) + C(x - 8, -112, 3, '#fff') + C(x + 8, -112, 3, '#fff') + L(`M${x - 8} -98q8 8 16 0`, '#fff', 3)).join('') + T(0, -20, 'Noche de Rábanos', 32));
    for (let i = 0; i < 6; i++) o += R(1210 + i * 58, 850 - (i % 2) * 20, 30, 38, pick(PAL), 8) + C(1225 + i * 58, 832 - (i % 2) * 20, 28, '#2d9d4e') + star(1225 + i * 58, 826 - (i % 2) * 20, 18, '#e5243b', '');
    o += gift(620, 870) + gift(1100, 872) + crowd(780);
    return o + hero(human({ skin: '#c98e5a', coat: '#06d6a0', trim: '#ffbe0b', pant: '#ff006e', hair: '#1b1009', hairBack: E(-66, -215, 22, 70, '#1b1009') + E(66, -215, 22, 70, '#1b1009') + C(-66, -150, 14, '#ff006e') + C(66, -150, 14, '#ff006e'), hat: C(-48, -316, 16, '#ff006e') + C(-48, -316, 7, '#ffbe0b'), hand: L('M98 -229l70 -86', '#8d5524', 14) + L('M118 -254l12 -14M140 -281l12 -14', '#ffbe0b', 16) }), 'swingbat') + T(800, 160, '¡Feliz Navidad!', 80); } },

{ id: 'usa', flag: '🇺🇸', country: 'USA', city: 'New York', name: 'Max', emoji: '⛸️', light: 'Sapne (Dreams)', snow: 'crystal', frame: ['#4cc9f0', '#c1121f'], music: ['square', 0, 1.3],
  title: 'Barf par Sapne', story: 'New York ke Rockefeller Center mein ek vishaal Christmas tree jagmagata hai aur uske neeche ice-skating rink. Max girta hai, uthta hai, aur phir ghoomta hai.',
  think: '"Aaj gira, kal spin maarunga, ek din poora sheher dekhega!"', link: 'Max ne Santa ko skating sikhaane ki koshish ki. Santa 14 baar gira 😂 par haar nahi maani. Usne seekha: bade bhi naye sapne dekh sakte hain.', motion: 'skate',
  say: ['Merry Christmas! ⛸️', 'Watch this spin, SIRIE!', 'Wooaah... main theek hoon! 😅'],
  scene() { let o = sky('s10', '#030637', '#3c0753', '#f05a7e') + skyStars(70);
    for (let i = 0; i < 17; i++) { const x = i * 96, h = rnd(240, 500); o += R(x, 700 - h, 84, h, pick(['#1a1a40', '#270082', '#0f3460', '#321e5a'])); for (let y = 720 - h; y < 670; y += 34) for (let k = 0; k < 3; k++) if (rnd() > .4) o += R(x + 12 + k * 24, y, 12, 18, pick(['#ffd166', '#fff3b0', '#4cc9f0', '#ff8fab']), 2, `class="win" style="animation-delay:${-rnd(0, 6)}s"`); }
    o += R(330, 190, 140, 510, '#adb5bd') + R(355, 120, 90, 70, '#ced4da') + R(380, 70, 40, 50, '#dee2e6') + L('M400 70V0', '#fff', 7) + R(355, 130, 90, 20, '#e5243b', 3, 'class="tw"') + R(355, 160, 90, 20, '#3ddc97', 3, 'class="tw"');
    for (let y = 210; y < 690; y += 30) o += R(345, y, 110, 12, '#ffd166', 2, 'class="win"');
    o += ground('#dcecff', '#c3dbff') + pine(1150, 750, 3.5) + star(1150, 100, 46);
    o += E(760, 850, 560, 70, '#bdf3ff') + E(760, 850, 560, 70, 'none', 'stroke="#fff" stroke-width="10"') + L('M400 845q120 -30 240 0M900 870q120 -20 200 -40', '#fff', 5);
    for (let x = 60; x < 1600; x += 170) o += L(`M${x} 750V570`, '#ccc', 6) + P(`M${x} 572h80v52h-80Z`, PAL[(x / 170 | 0) % PAL.length], 'class="flag"');
    o += walker(830, 14, 2, 1, .9) + walker(866, 18, 9, -1, .9) + walker(780, 36, 5) + gift(90, 880) + gift(150, 890, .7) + gift(1520, 885) + candy(1420, 880) + snowman(230, 830);
    return o + hero(human({ skin: '#8d5524', coat: '#e5243b', trim: '#fff', scarf: '#3ddc97', pant: '#1d3557', boot: '#fff', hair: '#111', hat: P('M-66 -292Q-60 -362 0 -362Q60 -362 66 -292Z', '#4cc9f0') + R(-70, -302, 140, 24, '#fff', 10) + C(0, -372, 20, '#fff') }), 'skate', 800, 860) + T(720, 180, 'Merry Christmas NYC', 68); } },

{ id: 'australia', flag: '🇦🇺', country: 'Australia', city: 'Sydney', name: 'Kai Koala', emoji: '🏄', light: 'Aazadi (Freedom)', snow: 'bubble', frame: ['#00b4d8', '#ffb703'], music: ['triangle', 4, 1.2],
  title: 'Garmi wala Christmas!', story: 'Australia mein December yaani garmi! Log beach par Christmas manate hain, aur raat ko "Carols by Candlelight" mein mombatti lekar saath gaate hain. Kai Koala surfboard par gifts deliver karta hai.',
  think: '"Barf nahi toh kya? Ret ka snowman bana lenge!"', link: 'Santa yahan lal coat mein pasina-pasina ho gaya 🥵 Kai ne use shorts pehnaye aur sikhaya: Christmas mausam mein nahi, mood mein hota hai.', motion: 'surf',
  say: ['G\'day & Merry Chrissy! 🏄', 'Wave aa rahi hai, SIRIE! 🌊', 'Eucalyptus snack? 🌿'],
  scene() { let o = sky('s11', '#0077b6', '#48cae4', '#ffe8a3') + C(1370, 150, 130, '#ffd60a55', 'class="glow"') + C(1370, 150, 75, '#ffd60a') + cloud(350, 130) + cloud(820, 90, .6) + cloud(1100, 220, .5);
    /* harbour bridge + opera house */
    o += L('M40 560Q330 230 620 560', '#6c757d', 22) + L('M0 560H660', '#495057', 16); for (let x = 90; x < 600; x += 45) { const t = (x - 40) / 580; o += L(`M${x} ${560 - 660 * t * (1 - t)}V560`, '#6c757d', 5); }
    [[880, 130], [980, 190], [1090, 150], [1190, 100]].forEach(([x, h]) => o += P(`M${x - 70} 560Q${x - 40} ${560 - h * 1.4} ${x + 70} ${560 - h}Q${x + 20} ${560 - h * .5} ${x + 50} 560Z`, '#fff', 'stroke="#ced4da" stroke-width="4"'));
    o += R(790, 555, 500, 28, '#d4a373', 6);
    o += R(0, 578, 1600, 190, '#0096c7');
    for (let r = 0; r < 4; r++) { let d = `M-200 ${600 + r * 42}`; for (let x = -200; x < 1800; x += 100) d += ` q50 -26 100 0`; o += L(d, ['#90e0ef', '#caf0f8', '#48cae4', '#fff'][r], 7, `class="wavey" style="animation-delay:${-r * .7}s"`); }
    o += P('M0 740Q400 700 800 750T1600 730V900H0Z', '#ffe1a8') + P('M0 830Q380 800 760 835T1600 820V900H0Z', '#ffd27f');
    [[240, '#ff006e'], [1340, '#3a86ff']].forEach(([x, c]) => { o += L(`M${x} 850L${x + 20} 650`, '#8d5524', 10); for (let k = 0; k < 6; k++) o += P(`M${x + 20} 640L${x - 110 + k * 44} 700q22 -20 44 0Z`, k % 2 ? '#fff' : c); });
    o += at(470, 860, C(0, -40, 44, '#f4c56f') + C(0, -106, 30, '#f4c56f') + C(-9, -112, 4, '#222') + C(9, -112, 4, '#222') + L('M-12 -96q12 10 24 0', '#222', 4) + P('M-30 -128Q0 -190 40 -140Z', '#e5243b') + C(40, -142, 9, '#fff'));
    o += pine(1500, 830, 1.1, true, false) + gift(1130, 870) + gift(1190, 880, .7) + gift(330, 885, .8);
    for (let i = 0; i < 12; i++) o += star(rnd(60, 1540), rnd(850, 890), 15, pick(['#ff7b00', '#ff4d6d']), '');
    o += walker(790, 38, 12) + walker(810, 44, 30, -1);
    return o + hero(E(0, -4, 190, 30, '#ff006e') + L('M-170 -4H170', '#ffd60a', 10) + at(0, -18, animal('koala')), 'surf', 820, 830, 1.05) + T(680, 190, 'Merry Chrissy Sydney', 70); } }
];
