import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist-standalone');
const outPath = path.resolve('..', 'ap-yks-uni-rehberi.html');

const jsPath = path.join(distDir, 'bundle.js');
const cssPath = path.join(distDir, 'bundle.css');

if (!fs.existsSync(jsPath)) {
  throw new Error('bundle.js bulunamadı. Önce vite build --config vite.standalone.config.ts çalıştırın.');
}

const js = fs.readFileSync(jsPath, 'utf8').replace(/<\/script>/gi, '<\\/script>');
const css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf8') : '';

const html = `<!doctype html>
<html lang="tr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AP–YKS Üniversite Rehberi — Lise Ders Seçimi &amp; Üniversite Karar Destek</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400&display=swap" rel="stylesheet" />
    <style>${css}</style>
  </head>
  <body>
    <div id="root"></div>
    <script>${js}</script>
  </body>
</html>
`;

fs.writeFileSync(outPath, html, 'utf8');
console.log('Standalone tek dosya HTML olusturuldu:', outPath, `(${Math.round(html.length / 1024)} KB)`);
