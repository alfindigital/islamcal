import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const files = ['/', '/manifest.json', '/favicon.ico', '/icon-192.png', '/icon-512.png', '/logo.png',
  ...readdirSync('dist/assets').sort().map(name => '/assets/' + name)];
const source = readFileSync('scripts/worker.js', 'utf8');
const hash = createHash('sha256').update(source);
for (const file of files) hash.update(file).update(readFileSync(file === '/' ? 'dist/index.html' : 'dist' + file));
writeFileSync('dist/sw.js', 'const cacheName = "islamcal-' + hash.digest('hex') +
  '";\nconst files = ' + JSON.stringify(files) + ';\n' + source);
