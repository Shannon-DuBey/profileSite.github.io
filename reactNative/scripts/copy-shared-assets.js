const fs = require('node:fs');
const path = require('node:path');

const appDirectory = path.resolve(__dirname, '..');
const repositoryDirectory = path.resolve(appDirectory, '..');
const outputDirectory = path.join(appDirectory, 'dist');

for (const directory of ['images', 'files', 'html']) {
  const source = path.join(repositoryDirectory, directory);
  const destination = path.join(outputDirectory, directory);

  fs.rmSync(destination, { force: true, recursive: true });
  fs.cpSync(source, destination, { dereference: true, recursive: true });
}

const faviconLink = '<link rel="icon" href="/images/favicon.svg" type="image/svg+xml"/>';
const faviconPattern = /<link\s+rel="icon"\s+href="[^"]+"(?:\s*\/)?\s*>/;

for (const file of fs.readdirSync(outputDirectory).filter(file => file.endsWith('.html'))) {
  const filePath = path.join(outputDirectory, file);
  const html = fs.readFileSync(filePath, 'utf8');
  const updatedHtml = html.replace(faviconPattern, faviconLink);

  if (updatedHtml === html && !html.includes(faviconLink)) {
    throw new Error(`Could not find Expo favicon link in ${filePath}`);
  }

  fs.writeFileSync(filePath, updatedHtml);
}
