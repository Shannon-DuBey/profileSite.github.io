document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', async () => {
  // Content is rendered from /data/site.json by render.js
  try { await window.siteReady; } catch (e) {
    document.getElementById('site-main').textContent = 'Could not load site content. Serve this folder over HTTP (e.g. python3 -m http.server).';
    return;
  }
  const ui = window.siteData;
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('nav-menu');
  const setOpen = open => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));

  document.getElementById('year').textContent = new Date().getFullYear();

  const items = document.querySelectorAll('.section .card, .case, .about');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    items.forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }

  // Back to top: scroll without adding a "#top" history entry, so Back still leaves the page
  document.querySelector('.footer a[href="#top"]').addEventListener('click', e => {
    e.preventDefault();
    window.scrollTo({ top: 0 });
  });
  // Experience: mobile accordion
  document.querySelectorAll('.job__toggle').forEach(btn => btn.addEventListener('click', () => {
    const job = btn.closest('.job');
    const open = job.dataset.open !== '1';
    job.dataset.open = open ? '1' : '0';
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.job__sr').textContent = open ? ui.experience.hideDetails : ui.experience.showDetails;
  }));

  // Experience: highlight the index item for the job in view
  const xpLinks = [...document.querySelectorAll('.xp__item')];
  const jobs = xpLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (jobs.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      xpLinks.forEach(a => { a.dataset.on = a.getAttribute('href') === '#' + e.target.id ? '1' : '0'; });
    }), { rootMargin: '-35% 0px -55% 0px' });
    jobs.forEach(j => spy.observe(j));
  }

  // Theme toggle (light "cream" <-> dark "tokyo-night"), saved in localStorage
  const themeBtn = document.querySelector('.themepick');
  const syncThemeBtn = () => {
    const label = document.documentElement.dataset.theme === 'dark' ? ui.nav.switchToLight : ui.nav.switchToDark;
    themeBtn.setAttribute('aria-label', label);
    themeBtn.title = label;
  };
  syncThemeBtn();
  themeBtn.addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    if (dark) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
    syncThemeBtn();
  });
});
