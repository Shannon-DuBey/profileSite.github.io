// Renders html/my-path.html from data/my-path.json (page text) and data/site.json (name, theme labels).
// One static page serves both the HTML and React versions. Needs a web server, like the rest of the site.
(() => {
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const setMeta = (sel, value) => { const el = document.querySelector(sel); if (el) el.setAttribute('content', value); };
  const load = file => fetch(`../data/${file}`).then(r => { if (!r.ok) throw new Error(`${file}: HTTP ${r.status}`); return r.json(); });

  // Return to whichever version the visitor came from (/react/ or /html/); default to the HTML version.
  let home = 'index.html';
  try {
    const ref = new URL(document.referrer);
    if (ref.origin === location.origin && /^\/(react|html)\//.test(ref.pathname)) home = ref.pathname;
  } catch (e) {}

  Promise.all([load('site.json'), load('my-path.json')]).then(([site, mp]) => {
    const { profile: p, nav } = site;
    const pg = mp.page;
    const title = `${pg.title} — ${p.name}`;
    document.title = title;
    setMeta('meta[name="description"]', pg.description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', pg.description);

    document.getElementById('mypath-resume').textContent = nav.resumeButton;
    document.getElementById('site-main').innerHTML = `
<section class="section">
  <div class="container mypath">
    <a class="mypath__back" href="${esc(home)}#about">${esc(pg.back)}</a>
    <p class="section__label">${esc(pg.label)}</p>
    <h1 class="mypath__title">${esc(pg.headline)}</h1>
    <div class="mypath__body">
      ${pg.paragraphs.map(t => `<p>${esc(t)}</p>`).join('\n      ')}
      <p class="mypath__intro">${esc(pg.listIntro)}</p>
      <ul class="mypath__list">${pg.list.map(i => `<li><strong>${esc(i.title)}</strong> ${esc(i.text)}</li>`).join('')}</ul>
      <p>${esc(pg.closing)}</p>
    </div>
    <div class="mypath__actions">
      <a class="btn" href="../files/SDuBey26.pdf" target="_blank" rel="noopener noreferrer">${esc(pg.resumeLabel)} <span aria-hidden="true">→</span></a>
      <a class="btn btn--ghost" href="${esc(home)}#contact">${esc(pg.contactLabel)}</a>
    </div>
  </div>
</section>`;
    document.getElementById('site-footer').innerHTML =
      `<div class="container"><span>© ${new Date().getFullYear()} ${esc(p.name)}</span><a href="${esc(home)}">${esc(pg.backToPortfolio)}</a></div>`;

    const themeBtn = document.querySelector('.themepick');
    const syncThemeBtn = () => {
      const label = document.documentElement.dataset.theme === 'dark' ? nav.switchToLight : nav.switchToDark;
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
  }).catch(() => {
    document.getElementById('site-main').textContent = 'Could not load this page. Serve the site over HTTP (e.g. python3 -m http.server).';
  });
})();
