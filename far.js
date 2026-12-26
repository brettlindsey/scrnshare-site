// The home page's picture: your Mac stays home while you go from the couch to the other side of the world. Six drawings,
// each with a gap that the one before fits into; scrolling pulls the camera back, and it glides to where the scroll says
// instead of jumping with each notch of a mouse wheel. With Reduce Motion it cuts from one
// drawing to the next. Everything is drawn here, so there is nothing to download but this file.

// Follows a value that changes with the scroll: draws it every frame, closing most of the gap in a tenth of a second.
// A leap of more than a screen, as when a reload returns to where you were, is not followed: it's there at once.
// aim() says where to be. draw(at, now) may return true to be drawn again even when it's there. Also used by first.js.
const glide = (aim, draw) => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let at = aim(), then = 0, asked = false, was = scrollY;
  const step = (now) => {
    asked = false;
    const to = aim(), leap = Math.abs(scrollY - was) > innerHeight * 1.2;
    was = scrollY;
    at = still.matches || leap || Math.abs(to - at) < .0004 ? to : at + (to - at) * (1 - Math.exp(-(then ? Math.min(now - then, 50) : 16) / 85));
    const more = draw(at, now);
    if (at !== to || more) { then = now; ask(); } else then = 0;
  };
  const ask = () => { if (!asked) { asked = true; requestAnimationFrame(step); } };
  addEventListener('scroll', ask, { passive: true });
  draw(at, 0);
  ask();
  return ask;
};

(() => {
  const svg = document.querySelector('#far');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 820px) and (min-height: 561px), (max-width: 560px)');
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const part = (x, from, to) => { const t = clamp((x - from) / (to - from)); return t * t * (3 - 2 * t); };

  const WALL = `<rect width="1280" height="800" fill="#a5d2f6"/><path d="M0 430C180 330 330 400 520 360S900 230 1280 380V800H0Z" fill="#83abd8"/><path d="M0 560C220 470 420 590 660 520S1080 420 1280 520V800H0Z" fill="#3f77ba"/><path d="M0 700C260 610 520 720 800 660S1160 620 1280 660V800H0Z" fill="#20508f"/>`;
  const LAKE = `<rect width="760" height="330" fill="#f9c9a2"/><circle cx="520" cy="138" r="34" fill="#fff3da"/><path d="M0 160l110-74 92 60 120-92 138 104 96-52 204 78v40H0Z" fill="#b7808a"/><path d="M0 184l150-46 130 40 190-34 290 44v20H0Z" fill="#7d6583"/><rect y="196" width="760" height="134" fill="#7f9bb0"/><g fill="#fff3da" opacity=".6"><rect x="476" y="208" width="88" height="3"/><rect x="490" y="222" width="60" height="3"/><rect x="468" y="238" width="104" height="3"/><rect x="500" y="256" width="44" height="3"/></g><path d="M178 262h150c-8 20-26 26-46 26h-62c-20 0-36-8-42-26Z" fill="#3d3144"/><path d="M250 258V170l56 78Z" fill="#fff"/><path d="M244 258v-70l-38 62Z" fill="#ffe2c4"/>`;
  const NS = 'http://www.w3.org/2000/svg', times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, R = (a, b) => (a + rnd() * (b - a)).toFixed(1);
  const you = (x, y, hx, hy, bend = -160) => `<g class="late"><path d="M${x} ${y}Q${(x + hx) / 2} ${Math.min(y, hy) + bend} ${hx} ${hy}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 20"/><image href="/img/icon.svg" x="${x - 38}" y="${y - 38}" width="76" height="76"/></g>`;
  const tree = (x, y, h, c = '#2b7a5c', d = '#1f5f48') => `<path d="M${x - 5} ${y}h10v${-h * .5}h-10Z" fill="#4a2745"/><ellipse cx="${x}" cy="${y - h * .66}" rx="${h * .3}" ry="${h * .38}" fill="${c}"/><path d="M${x} ${y - h * 1.04}a${h * .3} ${h * .38} 0 010 ${h * .76}Z" fill="${d}"/>`;
  const house = (x, y, w, c, roof, lit = '#ffd98a') => `<g><path d="M${x} ${y}v${-w * .6}h${w}v${w * .6}Z" fill="${c}"/><path d="M${x + w * .62} ${y}v${-w * .6}h${w * .38}v${w * .6}Z" fill="#0002"/><path d="M${x - w * .08} ${y - w * .6}L${x + w / 2} ${y - w * 1.02}L${x + w * 1.08} ${y - w * .6}Z" fill="${roof}"/><rect x="${x + w * .14}" y="${y - w * .46}" width="${w * .22}" height="${w * .2}" fill="${lit}"/><rect x="${x + w * .66}" y="${y - w * .42}" width="${w * .18}" height="${w * .42}" fill="${roof}"/></g>`;
  const SKY = `<rect width="1600" height="1000" fill="#5a2b7c"/><rect y="250" width="1600" height="180" fill="#8b3f86"/><rect y="430" width="1600" height="140" fill="#c85a80"/><rect y="560" width="1600" height="440" fill="#ff8f70"/>`;
  const L = [
    { art: `<g transform="scale(1.250)"><svg width="1280" height="800" viewBox="0 0 1280 800">${WALL}</svg><rect width="1280" height="34" fill="#fff" opacity=".45"/><rect x="330" y="96" width="620" height="470" rx="16" fill="#20242c"/><svg x="330" y="140" width="620" height="320" viewBox="0 0 760 330" preserveAspectRatio="xMidYMid slice">${LAKE}</svg><g transform="translate(350 118)"><circle r="7" fill="#ff5f57"/><circle cx="22" r="7" fill="#febc2e"/><circle cx="44" r="7" fill="#28c840"/></g><rect x="350" y="482" width="230" height="28" rx="7" fill="#3f7fd6"/><rect x="586" y="482" width="344" height="28" rx="7" fill="#5a95e2"/><rect x="350" y="518" width="420" height="28" rx="7" fill="#3b9c74"/><rect x="760" y="400" width="300" height="230" rx="16" fill="#fff"/><g fill="none" stroke="#0a7aff" stroke-width="5"><circle cx="794" cy="450" r="12"/><circle cx="794" cy="500" r="12"/><circle cx="794" cy="550" r="12"/></g><g fill="#c3cbd6"><rect x="824" y="443" width="190" height="14" rx="7"/><rect x="824" y="493" width="150" height="14" rx="7"/><rect x="824" y="543" width="170" height="14" rx="7"/></g></g>` },
    { hole: [730, 372, 300], art: `<rect width="1600" height="1000" fill="#8a4a86"/><path d="M0 0h700L300 760H0Z" fill="#7b3f7b"/><rect y="760" width="1600" height="240" fill="#4a2459"/><rect x="600" y="655" width="620" height="26" rx="6" fill="#ffb488"/><path d="M640 681h26v190h-26zM1150 681h26v190h-26z" fill="#d98663"/><path d="M790 559h22l-20 96h-22zM948 559h22l20 96h-22z" fill="#2a1438"/><rect x="718" y="360" width="324" height="212" rx="10" fill="#1b0d29"/><path d="M1096 655v-120" stroke="#2a1438" stroke-width="9"/><path d="M1052 540l24-70h42l24 70Z" fill="#ffd98a"/><g fill="#2b7a5c"><path d="M1300 700c-60-60-60-150-20-220 40 70 50 150 20 220Z"/><path d="M1310 700c0-90 40-150 100-190 10 90-20 160-100 190Z" fill="#3a9672"/><path d="M1290 700c-20-70-70-110-120-130 0 70 40 120 120 130Z" fill="#1f5f48"/></g><path d="M1240 700h120l-16 120h-88Z" fill="#ff8266"/><rect x="560" y="800" width="460" height="130" rx="40" fill="#ff8266"/><rect x="520" y="830" width="90" height="150" rx="36" fill="#e56a50"/><rect x="970" y="830" width="90" height="150" rx="36" fill="#e56a50"/><rect x="600" y="870" width="380" height="80" rx="26" fill="#ff9d84"/>${you(660, 800, 800, 600, -40)}` },
    { hole: [716, 430, 168], art: `${SKY}<circle cx="1280" cy="250" r="64" fill="#fff3dc"/><path d="M0 700C300 600 600 660 900 640S1400 580 1600 660V1000H0Z" fill="#4c2a68"/><path d="M0 800C400 730 1000 770 1600 740V1000H0Z" fill="#2b7a5c"/><path d="M0 890C500 830 1100 880 1600 840V1000H0Z" fill="#1f5f48"/><path d="M600 770V380h400v390Z" fill="#fff3dc"/><path d="M880 770V380h120v390Z" fill="#e8cdb8"/><path d="M560 390L800 200L1040 390Z" fill="#a8385c"/><path d="M800 200L1040 390H880Z" fill="#8a2a4c"/><rect x="704" y="418" width="192" height="129" rx="5" fill="#24123b"/><rect x="640" y="610" width="90" height="160" rx="4" fill="#ff8266"/><rect x="790" y="620" width="130" height="80" fill="#ffd98a"/><path d="M852 620h6v80h-6z" fill="#24123b"/>${tree(470, 800, 260)}${tree(1130, 790, 200, '#3a9672', '#2b7a5c')}${tree(1310, 800, 300)}<path d="M860 862h130v14H860zM872 876h12v40h-12zM966 876h12v40h-12zM860 820h130v14H860z" fill="#ffb488"/>${you(925, 838, 840, 560, 60)}` },
    { hole: [735, 385, 130], fade: 1, art: `${SKY}<circle cx="1180" cy="210" r="46" fill="#fff3dc"/><path d="M0 560C300 430 560 500 800 440S1300 420 1600 520V1000H0Z" fill="#4c2a68"/><path d="M0 660C300 600 700 640 1000 600S1400 590 1600 620V1000H0Z" fill="#35205a"/>${house(755, 466, 90, '#fff3dc', '#a8385c', '#7cc3ff')}${tree(720, 470, 70)}${tree(880, 474, 84)}<path d="M795 470C760 560 900 600 860 700S700 860 760 1000H900C880 880 960 800 950 700S840 560 806 470Z" fill="#ffb488"/>${times(16, i => house(60 + i * 98 + (i > 6 ? 40 : 0) - (i < 7 ? 20 : 0), 640 + (i * 37) % 60, 74, ['#ff8266', '#fff3dc', '#c96a9a', '#ffd98a'][i % 4], ['#6b2a5e', '#a8385c'][i % 2]))}<path d="M0 860C400 790 1100 850 1600 800V1000H0Z" fill="#1f5f48"/><path d="M640 870V700h220v170Z" fill="#ff8266"/><path d="M624 700h252v44c-14 18-28 18-42 0-14 18-28 18-42 0-14 18-28 18-42 0-14 18-28 18-42 0-14 18-28 18-42 0-14 18-28 18-42 0Z" fill="#fff3dc"/><rect x="664" y="766" width="90" height="70" fill="#ffd98a"/><rect x="782" y="766" width="52" height="104" fill="#24123b"/>${tree(560, 880, 150)}${tree(1010, 870, 130, '#3a9672', '#2b7a5c')}${you(915, 810, 830, 480, 60)}` },
    { hole: [650, 300, 110], fade: 1, art: `<rect width="1600" height="1000" fill="#2b7a5c"/>${times(46, i => { const c = i % 9, r = Math.floor(i / 9); return `<path d="M${c * 190 - 60 + r * 20} ${r * 150 - 30}l${R(120, 176)} ${R(-10, 24)}l${R(-6, 14)} ${R(90, 134)}l${R(-170, -120)} ${R(-20, 14)}Z" fill="${['#3a9672', '#257055', '#5aa96a', '#8db65f', '#1f5f48'][i % 5]}"/>`; })}<path d="M0 700C260 640 420 760 640 700S980 560 1160 640S1420 760 1600 690V1000H0Z" fill="#ffd9a0"/><path d="M0 760C260 700 420 820 640 760S980 620 1160 700S1420 820 1600 750V1000H0Z" fill="#fff3dc"/><path d="M0 790C260 730 420 850 640 790S980 650 1160 730S1420 850 1600 780V1000H0Z" fill="#3f8fd0"/><path d="M0 860C300 800 500 900 800 840S1300 860 1600 850V1000H0Z" fill="#2f6fb8"/><path d="M700 340C760 420 640 520 760 600S900 560 1000 640" fill="none" stroke="#ffb488" stroke-width="12"/><path d="M-20 200C300 260 420 120 700 200S1300 320 1620 180" fill="none" stroke="#7cc3ff" stroke-width="26"/><g class="dots"><circle cx="705" cy="334" r="9" fill="#fff"/>${times(40, () => `<circle cx="${R(560, 860)}" cy="${R(250, 430)}" r="4" fill="#ffd98a"/>`)}</g><g><path d="M860 700l70-34 70 34Z" fill="#ff8266"/><path d="M930 666v66" stroke="#24123b" stroke-width="6"/></g>${you(890, 742, 712, 345, 40)}` },
    { hole: [660, 380, 60], fade: 1, art: `<rect width="1600" height="1000" fill="#24123b"/><g class="dots">${times(110, () => `<circle cx="${R(0, 1600)}" cy="${R(0, 1000)}" r="${R(1, 3.4)}" fill="#fff3dc"/>`)}</g><circle cx="800" cy="500" r="292" fill="#6b3a8c"/><circle cx="800" cy="500" r="262" fill="#3f8fd0"/><clipPath id="gl"><circle cx="800" cy="500" r="262"/></clipPath><g clip-path="url(#gl)"><path d="M560 300c80-60 200-60 230 0s-30 90-60 130 20 90-40 120-120-40-150-110-50-90 20-140Z" fill="#3a9672"/><path d="M880 420c60-40 190-30 230 40s-20 170-90 200-90-50-140-90-60-110 0-150Z" fill="#3a9672"/><path d="M690 640c50-10 110 20 100 80s-60 70-100 40-60-110 0-120Z" fill="#8db65f"/><path d="M860 200a320 320 0 010 640 420 420 0 00200-320 420 420 0 00-200-320Z" fill="#24123b" opacity=".35"/></g><g class="dots"><circle cx="690" cy="399" r="8" fill="#fff"/></g>${you(960, 560, 690, 399, -190)}` }];

  L.forEach((l, i) => {
    l.g = document.createElementNS(NS, 'g');
    l.g.innerHTML = l.art;
    if (!i) return;
    const [x, y, w] = l.hole;
    l.k = w / 1600;
    l.x = x / (1 - l.k); // the point the camera pulls back from
    l.y = y / (1 - l.k);
    l.h = document.createElementNS(NS, 'g');
    l.h.setAttribute('transform', `translate(${x} ${y}) scale(${l.k})`);
    if (l.fade) { // a much bigger place: the one before shrinks away in a circle
      l.h.setAttribute('clip-path', `url(#lens${i})`);
      l.g.insertAdjacentHTML('afterbegin', `<clipPath id="lens${i}"><circle cx="800" cy="500" r="960"/></clipPath>`);
      l.lens = l.g.querySelector(`#lens${i} circle`);
    }
    l.late = l.g.lastElementChild; // the dotted line and the app, which arrive last
    l.late.before(l.h);
    l.dots = l.g.querySelectorAll('.dots');
  });

  // p is how far the story has got: 0 the Mac's screen, 1 the couch, 2 the backyard, up to 5.
  let top = 0;
  const draw = (p) => {
    const j = Math.min(L.length - 2, Math.floor(p)), l = L[j + 1], x = p - j, t = part(x, .2, 1); // rests while the words are read, so the next drawing's edge doesn't show early, then takes its time
    if (top !== j + 1) {
      top = j + 1;
      svg.replaceChildren(l.g);
      for (let i = j; i >= 0; i--) {
        L[i].g.removeAttribute('transform');
        L[i + 1].h.replaceChildren(L[i].g);
        if (L[i].fade) { L[i].h.style.opacity = 0; break; }
      }
      if (L[j].late) { L[j].late.style.opacity = 1; L[j].dots.forEach((d) => { d.style.opacity = 1; }); }
    }
    const s = (1 / l.k) ** (1 - t);
    l.g.setAttribute('transform', `translate(${l.x} ${l.y}) scale(${s}) translate(${-l.x} ${-l.y})`);
    l.h.style.opacity = l.fade ? 1 - part(t, .5, .8) : 1;
    if (l.lens) l.lens.setAttribute('r', 960 - 490 * part(t, 0, .1));
    l.late.style.opacity = part(t, .62, .98);
    l.dots.forEach((d) => { d.style.opacity = part(t, .4, .8); });
  };

  if (svg.dataset.at) { draw(Number(svg.dataset.at)); return; } // one still drawing, for the share picture

  const steps = [...document.querySelectorAll('.step')];
  let marks = []; // where each step's middle and bottom are on the page, measured once so scrolling never waits for layout
  const measure = () => {
    marks = steps.map((s) => { const r = s.getBoundingClientRect(); return { middle: scrollY + r.top + r.height / 2, bottom: scrollY + r.bottom }; });
  };
  const aim = () => {
    const line = scrollY + innerHeight / 2;
    // On narrow screens the words sit under the picture, so they fade before they would slide over it. The last ones leave with it.
    steps.forEach((s, i) => {
      const risen = Math.max(0, scrollY + innerHeight - marks[i].bottom);
      s.firstElementChild.style.opacity = narrow.matches && i + 1 < steps.length ? clamp(1.1 - risen / (innerHeight * .08)) : 1;
    });
    const i = marks.filter((m) => line >= m.middle).length - 1;
    if (i < 0) return 0;
    const p = i + 1 < marks.length ? i + (line - marks[i].middle) / (marks[i + 1].middle - marks[i].middle) : i;
    return still.matches ? Math.round(p) : p;
  };
  measure();
  const move = glide(aim, draw);
  const again = () => { measure(); move(); };
  addEventListener('resize', again);
  document.fonts.ready.then(again);
})();
