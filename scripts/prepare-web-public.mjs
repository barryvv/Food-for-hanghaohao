import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const src = process.env.EXPO_WEB_OUT || 'dist-web';
const dest = 'public';

if (!existsSync(src)) {
  console.error(`prepare-web-public: missing ${src}. Run expo export first.`);
  process.exit(1);
}

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });

// Keep a committed og.jpg if present beside the script output.
const ogSrc = join('assets', 'web', 'og.jpg');
if (existsSync(ogSrc)) {
  cpSync(ogSrc, join(dest, 'og.jpg'));
}

const indexPath = join(dest, 'index.html');
if (existsSync(indexPath)) {
  let html = readFileSync(indexPath, 'utf8');
  if (!html.includes('og:title') && existsSync(join(dest, 'og.jpg'))) {
    const tags = `
    <meta property="og:title" content="家常菜单">
    <meta property="og:image" content="/og.jpg">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">`;
    html = html.replace('</head>', `${tags}\n  </head>`);
    writeFileSync(indexPath, html);
  }
}

console.log(`prepare-web-public: copied ${src} -> ${dest}`);
