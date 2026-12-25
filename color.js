// The home page's color: one of nine, picked at random each time the page opens and never the same twice in a row in a
// tab. It loads before the page is drawn, so no other color flashes first. Without it, the page is sky blue.
(() => {
  const DARK = ['#1463e6', '#6a2fa8']; // these take white words
  const COLORS = ['#ff8266', '#8ccbff', '#ffd45e', '#93e2bd', '#cdb2ff', '#ffb0cf', '#ffffff', ...DARK];
  let last = null;
  try { last = sessionStorage.getItem('color'); } catch { /* storage is off: any color will do */ }
  const left = COLORS.filter((color) => color !== last);
  const color = left[Math.floor(Math.random() * left.length)];
  try { sessionStorage.setItem('color', color); } catch { /* the same color may come twice */ }
  const root = document.documentElement;
  root.style.setProperty('--ground', color);
  root.classList.toggle('white-words', DARK.includes(color));
  document.querySelector('meta[name="theme-color"]').content = color;
})();
