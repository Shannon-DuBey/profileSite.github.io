// Builds the HTML version's content from the shared /data/site.json (the same file the
// React version reads). Edit that file to change text; do not hardcode text in html/index.html.
// Needs a web server (e.g. python3 -m http.server), because browsers block fetch() on file://.
(() => {
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Arrays alternate plain text and <strong> text: ['Built ', 'key feature', ' that ...']
  const rich = parts => parts.map((p, i) => (i % 2 ? `<strong>${esc(p)}</strong>` : esc(p))).join('');
  const chips = tags => `<div class="s-chips">${tags.map(t => `<span class="s-chip">${esc(t)}</span>`).join('')}</div>`;
  const setMeta = (sel, value) => { const el = document.querySelector(sel); if (el) el.setAttribute('content', value); };

  const entry = it => {
    const body = `<strong>${esc(it.title)}</strong><span>${esc(it.sub)}</span>${it.meta ? `<span class="muted">${esc(it.meta)}</span>` : ''}`;
    return it.href ? `<a class="entry entry--link" href="${esc(it.href)}"${linkAttrs(it.href).attrs}>${body}</a>` : `<div class="entry">${body}</div>`;
  };
  const stats = c => `<div class="card"><h3>${esc(c.title)}</h3><ul class="stats">${c.items.map(i => `<li class="stat"><strong>${esc(i.value)}</strong><span>${esc(i.label)}</span></li>`).join('')}</ul></div>`;
  const tagCard = c => `<div class="card"><h3>${esc(c.title)}</h3>${chips(c.tags)}</div>`;
  // cols = 2 puts the entries in two columns (Education); the default is four (Leadership)
  const facts = (c, cols) => `<div class="card"><h3>${esc(c.title)}</h3><ul class="facts${cols === 2 ? ' facts--2' : ''}">${c.items.map(i => `<li class="fact"><strong>${esc(i.title)}</strong><span>${esc(i.sub)}</span>${i.meta ? `<span class="muted">${esc(i.meta)}</span>` : ''}</li>`).join('')}</ul></div>`;
  const card = c => `<div class="card"><h3>${esc(c.title)}</h3>${c.items.map(entry).join('<hr class="divider">')}</div>`;

  const job = (j, ui, i) => `
      <article class="job" id="${esc(j.id)}" data-open="0">
        <p class="job__when"><b>${esc(j.when)}</b>${esc(j.where)}</p>
        <h3><button type="button" class="job__toggle" aria-expanded="false" aria-controls="${esc(j.id)}-body"><span>${esc(j.title)} <span class="job__at">— ${esc(j.company)}</span></span><span class="job__chev" aria-hidden="true"></span><span class="job__sr">${esc(ui.showDetails)}</span></button></h3>
        <div class="job__body" id="${esc(j.id)}-body">
          <p class="job__lede">${esc(j.lede)}</p>
          <ul class="job__points">${j.points.map(p => `<li>${rich(p)}</li>`).join('')}</ul>
          ${chips(j.tags)}
        </div>
      </article>`;

  // Link behavior by target: web/app store and PDF open in a new tab, PowerPoint/Keynote download.
  const linkAttrs = href => /\.(pptx?|key)(\?.*)?$/i.test(href) ? { arrow: '↓', attrs: ' download' }
    : /\.pdf(\?.*)?$|^https?:\/\//i.test(href) ? { arrow: '→', attrs: ' target="_blank" rel="noopener noreferrer"' }
    : { arrow: '→', attrs: '' };
  const project = (p, ui) => {
    const l = linkAttrs(p.href);
    return `
      <article class="case">
        <a class="case__shot" href="${esc(p.href)}" tabindex="-1" aria-hidden="true"><img src="../images/${esc(p.image)}" alt="" loading="lazy" width="1600" height="900"></a>
        <div class="case__body">
          <p class="case__no">${esc(p.date)}</p>
          <h3>${esc(p.title)}</h3>
          <p class="case__tag">${esc(p.tagline)}</p>
          <p class="case__lede">${esc(p.description)}</p>
          ${chips(p.tags)}
          <a class="case__go" href="${esc(p.href)}"${l.attrs}>${esc(ui.viewLabel)} <span aria-hidden="true">${l.arrow}</span></a>
        </div>
      </article>`;
  };

  const tool = t => t.icon
    ? `<span class="s-tool"><img src="../images/skills/${esc(t.icon)}.svg" alt="" width="30" height="30">${esc(t.name)}</span>`
    : `<span class="s-tool s-tool--text">${esc(t.name)}</span>`;

  function render(d, myPath) {
    const { profile: p, nav, hero, about, skills, experience: xp, projects, background: bg, contact, footer } = d;
    const [first, ...rest] = p.name.split(' ');
    const title = `${p.name} — ${p.title}`;
    document.title = title;
    setMeta('meta[name="description"]', p.description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', p.description);

    // projects.show: false in data/site.json hides the Featured Projects section and its nav link
    const showProjects = projects.show !== false;
    document.getElementById('nav-menu').innerHTML =
      nav.links.filter(l => showProjects || l.id !== 'work').map(l => `<a href="#${esc(l.id)}">${esc(l.label)}</a>`).join('') +
      `<a href="../files/SDuBey26.pdf" class="btn btn--small" target="_blank" rel="noopener noreferrer">${esc(nav.resumeButton)}</a>`;
    document.querySelector('.nav__toggle').setAttribute('aria-label', nav.menuLabel);

    document.getElementById('site-main').innerHTML = `
<!-- HERO -->
<section class="hero">
  <div class="container hero__inner">
    <div class="hero__text">
      <div class="hero__title">
        <h1>${esc(first)} <span class="accent">${esc(rest.join(' '))}</span></h1>
        <p class="hero__role">${esc(p.role)}</p>
      </div>
      <div class="hero__row">
        <p class="hero__tagline">${rich(hero.tagline)}</p>
        <a href="#skills" class="btn">${esc(hero.button)} <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </div>
</section>
<!-- ABOUT -->
<section id="about" class="section">
  <div class="container">
    <p class="section__label">${esc(about.label)}</p>
    <div class="about">
      <div class="about__body">
        <h2>${esc(about.headline)}</h2>
        <div class="about__intro">
          <div class="about__pic${about.imageStyle === 'figure' ? ' about__pic--figure' : ''}">${(fig => `<img class="about__img${fig ? ' about__img--figure' : ''}" src="../images/${esc(about.image || 'avatar.svg')}" alt="${esc(about.imageAltPrefix + p.name)}" width="${fig ? 398 : 400}" height="${fig ? 800 : 400}" loading="lazy">`)(about.imageStyle === 'figure')}</div>
          <div class="about__text">
        ${about.paragraphs.map(t => `<p>${esc(t)}</p>`).join('\n        ')}
        ${myPath ? `<p><a class="case__go" href="my-path.html">${esc(myPath.links.about)} <span aria-hidden="true">→</span></a></p>` : ''}
          </div>
        </div>
        <h3 class="about__how">${esc(about.howIWork.title)}</h3>
        <ul class="facts facts--2">${about.howIWork.items.map(i => `<li class="fact"><strong>${esc(i.title)}</strong><span>${esc(i.sub)}</span></li>`).join('')}</ul>
      </div>
    </div>
  </div>
</section>
<!-- SKILLS -->
<section id="skills" class="section">
  <div class="container">
    <div class="section__head">
      <p class="section__label">${esc(skills.label)}</p>
      <h2>${esc(skills.headline)}</h2>
    </div>
    <div class="skills__grid">
      ${skills.groups.map(g => `<div class="skillgroup"><h3>${esc(g.title)}</h3><div><div class="s-tools">${g.tools.map(tool).join('')}</div>${g.note ? `<p class="s-note">${esc(g.note)}</p>` : ''}</div></div>`).join('\n      ')}
    </div>
  </div>
</section>
<!-- EXPERIENCE -->
<section id="experience" class="section xp">
  <div class="container xp__grid">
    <aside class="xp__index">
      <div class="section__head section__head--flush">
        <p class="section__label">${esc(xp.label)}</p>
        <h2>${esc(xp.headline)}</h2>
      </div>
      <ol class="xp__list" aria-label="${esc(xp.rolesLabel)}">
        ${xp.jobs.map((j, i) => `<li><a class="xp__item" href="#${esc(j.id)}" data-on="${i === 0 ? 1 : 0}"><span class="xp__bullet" aria-hidden="true"></span><span><b>${esc(j.company)}</b><span>${esc(j.index)}</span></span></a></li>`).join('\n        ')}
      </ol>
    </aside>
    <div class="xp__detail">${xp.jobs.map(j => job(j, xp)).join('')}
    </div>
  </div>
</section>
${showProjects ? `<!-- WORK -->
<section id="work" class="section">
  <div class="container">
    <div class="section__head">
      <p class="section__label">${esc(projects.label)}</p>
      <h2>${esc(projects.headline)}</h2>
    </div>
    <div class="cases">${projects.items.map(i => project(i, projects)).join('')}
    </div>
  </div>
</section>` : ''}
<!-- BACKGROUND -->
<section id="highlights" class="section">
  <div class="container">
    <p class="section__label">${esc(bg.label)}</p>
    <h2>${esc(bg.headline)}</h2>
    <div class="grid grid--stack">${stats(bg.impact)}${facts(bg.leadership)}${tagCard(bg.industries)}${facts(bg.education, 2)}</div>
  </div>
</section>
<!-- CONTACT -->
<section id="contact" class="section contact">
  <div class="container">
    <p class="section__label">${esc(contact.label)}</p>
    <h2 class="contact__title">${esc(contact.headline)}</h2>
    <p>${esc(contact.blurb)}</p>
    <a class="contact__email" href="#contact">${esc(p.email.user)}<span hidden>nospam</span>&#64;${esc(p.email.domain)}</a>
    <div class="contact__links">
      ${p.showGithub ? `<a href="${esc(p.github)}" rel="noopener" target="_blank">${esc(contact.githubLabel)}</a>` : ''}
      <a href="${esc(p.linkedin)}" rel="noopener" target="_blank">${esc(contact.linkedinLabel)}</a>
      <a href="../files/SDuBey26.pdf" target="_blank" rel="noopener noreferrer">${esc(contact.resumeLabel)}</a>
    </div>
  </div>
</section>`;

    // Email anti-scraping: the address is stored as user/domain parts (no "@" in the data), the text has a
    // hidden decoy span, and the real mailto: link is only set on hover, focus or touch.
    const mail = document.querySelector('.contact__email');
    const arm = () => { mail.href = `mailto:${p.email.user}@${p.email.domain}`; };
    ['mouseenter', 'focus', 'touchstart'].forEach(ev => mail.addEventListener(ev, arm, { once: true, passive: true }));

    document.getElementById('site-footer').innerHTML =
      `<div class="container"><span>© <span id="year"></span> ${esc(p.name)}</span>${myPath ? `<a href="my-path.html">${esc(myPath.links.footer)}</a>` : ''}<a href="#top">${esc(footer.backToTop)}</a></div>`;
  }

  // main.js waits on this before wiring up behavior
  const load = file => fetch(`../data/${file}`)
    .then(r => { if (!r.ok) throw new Error(`${file}: HTTP ${r.status}`); return r.json(); });
  // Work history lives in its own file, data/work-history.json, and is merged into experience.jobs.
  // data/my-path.json is optional: if it is missing, the My Path links are simply left out.
  window.siteReady = Promise.all([load('site.json'), load('work-history.json'), load('my-path.json').catch(() => null)])
    .then(([d, wh, mp]) => { d.experience.jobs = wh.jobs; window.siteData = d; render(d, mp); });
})();
