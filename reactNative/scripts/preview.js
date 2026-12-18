const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const root = path.resolve(__dirname, '../dist');
const basePath = '/react-native-web';
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const server = http.createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end('Invalid URL');
    return;
  }

  if (pathname === '/') {
    response.writeHead(302, { Location: `${basePath}/` }).end();
    return;
  }

  if (pathname === basePath) {
    response.writeHead(301, { Location: `${basePath}/` }).end();
    return;
  }

  const relativePath = pathname.startsWith(`${basePath}/`)
    ? pathname.slice(basePath.length)
    : pathname;
  const filePath = path.resolve(
    root,
    `.${relativePath === '/' ? '/index.html' : relativePath}`,
  );

  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(400).end('Invalid path');
    return;
  }

  fs.stat(filePath, (error, stats) => {
    if (error || !stats.isFile()) {
      response.writeHead(404).end('Not found');
      return;
    }

    response.setHeader(
      'Content-Type',
      contentTypes[path.extname(filePath)] || 'application/octet-stream',
    );
    fs.createReadStream(filePath)
      .on('error', streamError => {
        console.error('Preview file error:', streamError);
        if (!response.headersSent) response.writeHead(500);
        response.end('Unable to read file');
      })
      .pipe(response);
  });
});

const port = Number(process.env.PORT || 8082);
server.listen(port, '127.0.0.1', () => {
  console.log(`Preview server running at http://localhost:${port}${basePath}/`);
});
