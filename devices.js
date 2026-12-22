// The app moves on the three devices while they are on screen, with a button to pause it. With Reduce Motion it stays still.
(() => {
  const devices = document.querySelector('.devices'), button = document.querySelector('.pause');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false, seen = false;
  const show = () => {
    button.hidden = still.matches;
    button.textContent = paused ? 'Play' : 'Pause';
    devices.classList.toggle('moving', !still.matches);
    devices.classList.toggle('paused', paused || !seen);
  };
  button.addEventListener('click', () => { paused = !paused; show(); });
  still.addEventListener('change', show);
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; show(); }).observe(devices);
  show();
})();
