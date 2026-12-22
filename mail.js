// Puts the support address together only when someone taps the button, so programs that collect addresses from web
// pages don't find it here. The address then shows on the page too, for anyone without a mail app set up.
document.querySelector('button.mail').addEventListener('click', (event) => {
  const address = ['support', ['scrnshare', 'co'].join('.')].join(String.fromCharCode(64));
  const link = document.createElement('a');
  link.href = `mailto:${address}`;
  link.textContent = address;
  event.currentTarget.replaceWith(link);
  link.focus();
  link.click();
});
