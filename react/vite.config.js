import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';

// Repo root holds the assets shared by every framework version:
//   /css     global styles
//   /images  global images
//   /docs    other downloads
//   /files   résumé (SDuBey26.pdf) and source documents
//   /        the landing page (index.html) that links to each version
const shared = resolve(fileURLToPath(new URL('..', import.meta.url)));
const sharedDirs = ['images', 'docs', 'files', 'css', 'js', 'html', 'data'];
const types = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.pdf': 'application/pdf',
};

// Serve the landing page at / and /images, /docs, /css straight from the repo root
// (dev and preview), so the React app keeps no private copies and you can start
// at the landing page and click through to /react/.
const serveShared = () => {
  const middleware = (req, res, next) => {
    let path = decodeURIComponent((req.url || '').split('?')[0]);
    if (path === '/' || path === '/index.html') path = '/index.html';
    if (path === '/html' || path.endsWith('/') && path.startsWith('/html/')) path += (path.endsWith('/') ? '' : '/') + 'index.html';
    const dir = path === '/index.html' ? '' : sharedDirs.find(d => path.startsWith(`/${d}/`));
    if (dir === undefined) return next();
    const file = normalize(join(shared, path));
    if (!file.startsWith(join(shared, dir)) || !existsSync(file) || !statSync(file).isFile()) return next();
    res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream');
    createReadStream(file).pipe(res);
  };
  return {
    name: 'serve-shared-assets',
    configureServer(s) { s.middlewares.use(middleware); },
    configurePreviewServer(s) { s.middlewares.use(middleware); },
  };
};

// Fill the <title> and meta tags in index.html from the shared /data/site.json,
// so crawlers see the same text without running JavaScript.
const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const siteMeta = () => ({
  name: 'site-meta-from-data',
  transformIndexHtml(html) {
    const { profile } = JSON.parse(readFileSync(join(shared, 'data/site.json'), 'utf8'));
    return html
      .replaceAll('%SITE_TITLE%', esc(`${profile.name} — ${profile.title}`))
      .replaceAll('%SITE_DESCRIPTION%', esc(profile.description));
  },
});
export default defineConfig({
  // The built app is deployed at <site>/react/
  base: '/react/',
  plugins: [react(), serveShared(), siteMeta()],
  // open: start the browser on the landing page instead of /react/
  server: { open: '/', fs: { allow: [shared] } },
});
