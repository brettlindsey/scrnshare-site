// The first view: a window from the picture stands under the sentence. Scrolling grows it until it is the whole picture,
// and site/far.js, which must load first, takes over from there. With Reduce Motion it cuts from one to the other.
(() => {
  const scene = document.querySelector('.scene'), svg = scene.querySelector('#far'), hint = scene.querySelector('.hint');
  const poster = scene.querySelector('.poster'), title = poster.querySelector('h1'), buy = poster.querySelector('.buy');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 820px) and (min-height: 561px), (max-width: 560px)');
  const clamp = (x) => Math.min(1, Math.max(0, x)), mix = (a, b, t) => a + (b - a) * t;
  const part = (x, from, to) => { const t = clamp((x - from) / (to - from)); return t * t * (3 - 2 * t); };
  const WINDOW = [412.5, 120, 775, 587]; // where far.js draws it, in its 1600 × 1000 picture

  let size;
  let risen = still.matches ? 1 : 0; // the window rises into place once, as the page opens
  const measure = () => {
    const W = scene.clientWidth, H = scene.clientHeight, w = svg.clientWidth, h = svg.clientHeight;
    const s = Math.max(w / 1600, h / 1000), [x, y, a, b] = WINDOW;
    const under = buy.offsetTop + buy.offsetHeight + 18;
    // Beside the sentence, the window starts below every line long enough to reach it.
    title.style.transform = '';
    const words = document.createRange();
    words.selectNodeContents(title);
    const top = scene.getBoundingClientRect().top;
    const lines = [...words.getClientRects()].filter((line) => line.right > W * .535 - 12);
    const below = Math.max(0, ...lines.map((line) => line.bottom - top + 6));
    size = {
      W, H, w, h, left: parseFloat(getComputedStyle(svg).marginLeft),
      x: w / 2 + (x - 800) * s, y: h / 2 + (y - 500) * s, a: a * s, b: b * s,
      from: narrow.matches ? [W * .08, Math.max(H * .665, under), W * .84] : [W * .535, Math.max(H * .5, below), W * .43],
    };
  };
  let begun, ready = false;
  const draw = (q, now) => {
    if (risen < 1 && ready && now) {
      begun ??= now;
      risen = 1 - (1 - clamp((now - begun) / 1200)) ** 4;
    }
    const { W, H, w, h, left, x, y, a, b, from } = size;
    const t = part(q, 0, 1), rest = 1 - part(q, .15, .95), k = mix(from[2] / a, 1, t);
    const px = mix(from[0] - left, x, t), py = mix(from[1], y, t) + (1 - risen) * H * .6 * (1 - t);
    svg.style.transform = q < 1 ? `translate(${px - x * k}px, ${py - y * k}px) scale(${k})` : '';
    svg.style.clipPath = q < 1 ? `inset(${y * rest}px ${(w - x - a) * rest}px ${(h - y - b) * rest}px ${x * rest}px round ${18 * rest}px)` : '';
    svg.style.overflow = q < 1 ? 'visible' : ''; // on a phone the window is wider than the part of the picture that shows
    title.style.transform = `translateY(${-t * H * .5}px)`;
    poster.style.opacity = 1 - part(q, .72, .96);
    buy.style.visibility = q > .96 ? 'hidden' : ''; // the badge can't be tapped or tabbed to once it can't be seen; the headline stays for screen readers
    return ready && risen < 1;
  };
  const aim = () => {
    const q = clamp(scrollY / (size.H * .95));
    return still.matches ? Math.round(q) : q;
  };

  const look = () => hint.classList.toggle('gone', scrollY > 24);
  addEventListener('scroll', look, { passive: true });
  look();
  hint.addEventListener('click', (e) => {
    e.preventDefault();
    const start = document.querySelector('#start');
    start.focus({ preventScroll: true }); // the arrow is about to go, so keyboards and screen readers carry on from there
    start.scrollIntoView({ block: 'center', behavior: still.matches ? 'auto' : 'smooth' });
  });

  measure();
  const move = glide(aim, draw);
  addEventListener('resize', () => { measure(); move(); });
  // The window rises once the headline has its font, so nothing shifts under it on the way, but it doesn't wait long.
  const rise = () => { measure(); ready = true; move(); };
  document.fonts.ready.then(rise);
  setTimeout(rise, 600);
})();
