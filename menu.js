// The menu at the top right opens by itself (it's a <details>). This closes it: Escape, a tap anywhere else, or moving on
// past it with the keyboard. Coming back to a page with the browser's Back button finds it closed too.
(() => {
  const menu = document.querySelector('.menu'), button = menu.querySelector('summary');
  const away = (e) => { if (!menu.contains(e.target)) menu.open = false; };
  document.addEventListener('pointerdown', away);
  document.addEventListener('focusin', away);
  addEventListener('pagehide', () => { menu.open = false; });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    button.focus();
  });
})();
