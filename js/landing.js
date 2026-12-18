// Landing page: disable buttons for versions that aren't built yet.
// A version counts as ready when its folder serves an HTML page (HTTP 200, text/html).
// To hide a version that exists but isn't finished, add data-ready="false" to its button.
document.addEventListener('DOMContentLoaded', async () => {
  const themeButton = document.querySelector('.landing__theme');
  let themeLabels = { switchToDark: 'Switch to dark', switchToLight: 'Switch to light' };
  const updateThemeButton = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    const label = dark ? themeLabels.switchToLight : themeLabels.switchToDark;
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
  };
  themeButton.addEventListener('click', () => {
    if (document.documentElement.dataset.theme === 'dark') {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = 'dark';
    }
    updateThemeButton();
  });

  // Text and links come from the shared /data/site.json
  try {
    const d = await (await fetch('data/site.json')).json();
    const t = d.landing;
    themeLabels = d.nav;
    updateThemeButton();
    document.title = t.title;
    document.querySelector('meta[name="description"]').setAttribute('content', t.description);
    document.querySelector('meta[property="og:title"]').setAttribute('content', t.title);
    document.querySelector('meta[property="og:description"]').setAttribute('content', t.description);
    document.querySelector('meta[name="twitter:title"]').setAttribute('content', t.title);
    document.querySelector('meta[name="twitter:description"]').setAttribute('content', t.description);
    document.querySelector('.landing h1').textContent = d.profile.name;
    document.querySelector('.landing__role').textContent = d.profile.role;
    const tagline = document.querySelector('.landing__tagline');
    tagline.replaceChildren(...d.hero.tagline.map((part, index) => {
      if (index % 2 === 0) return document.createTextNode(part);
      const strong = document.createElement('strong');
      strong.textContent = part;
      return strong;
    }));
    document.querySelector('.landing__lede').textContent = t.lede;
    document.querySelector('.landing__choices h2').textContent = t.headline;
    const nav = document.querySelector('.landing__links');
    nav.setAttribute('aria-label', t.navLabel);
    t.links.forEach(l => {
      const a = document.createElement('a');
      a.className = 'btn'; a.href = l.href; a.textContent = l.label;
      nav.append(a);
    });
  } catch (e) {
    document.querySelector('.landing__links').textContent = 'Could not load site content. Serve this folder over HTTP (e.g. python3 -m http.server).';
    return;
  }
  const disable = (btn, reason) => {
    btn.dataset.href = btn.getAttribute('href');
    btn.removeAttribute('href');           // an <a> without href can't be followed or focused
    btn.setAttribute('aria-disabled', 'true');
    btn.classList.add('btn--disabled');
    btn.title = reason;
  };

  const isReady = async url => {
    try {
      const res = await fetch(url, { method: 'HEAD', cache: 'no-store' });
      return res.ok && (res.headers.get('content-type') || '').includes('text/html');
    } catch {
      return false;                          // network error, or opened via file://
    }
  };

  document.querySelectorAll('.landing__links a[href]').forEach(async btn => {
    if (btn.dataset.ready === 'false') return disable(btn, 'Not ready yet');
    if (!(await isReady(btn.getAttribute('href')))) disable(btn, 'Not built yet');
  });
});
