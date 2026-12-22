// The visit counter in the home page's footer. Abacus, a free counting service, keeps the total. Each visit (one tab,
// until it's closed) counts once; a reload only reads the total. Nothing is sent but the request itself. Only the live
// site counts, and if the total can't be had, nothing shows.
(async () => {
  if (location.hostname !== 'scrnshare.co') return;
  let counted = false;
  try { counted = sessionStorage.getItem('counted') === '1'; } catch { /* storage is off: count this load */ }
  try {
    const reply = await fetch(`https://abacus.jasoncameron.dev/${counted ? 'get' : 'hit'}/scrnshare.co/visits`,
      { credentials: 'omit', referrerPolicy: 'no-referrer' });
    if (!reply.ok) return;
    const total = Math.floor(Number((await reply.json()).value));
    if (!(total > 0)) return;
    try { sessionStorage.setItem('counted', '1'); } catch { /* storage is off */ }
    const line = document.querySelector('.visits');
    line.textContent = `${total.toLocaleString('en-US')} ${total === 1 ? 'visit' : 'visits'}`;
    line.hidden = false;
  } catch { /* no counter today */ }
})();
