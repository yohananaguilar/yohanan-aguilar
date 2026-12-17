// Gera os ícones PNG (192/512/180) e a imagem de compartilhamento (1200x630) a partir de SVGs.
// Uso: node tools/generate-icons.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const assets = fileURLToPath(new URL('../src/assets/', import.meta.url));
const favicon = await readFile(`${assets}favicon.svg`);

const icons = [
    ['icon-192.png', 192],
    ['icon-512.png', 512],
    ['apple-touch-icon.png', 180]
];

for (const [file, size] of icons) {
    await sharp(favicon, { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toFile(`${assets}${file}`);
}

const ogImage = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="bg" cx="50%" cy="0%" r="90%">
      <stop offset="0%" stop-color="#1c1e24"/>
      <stop offset="100%" stop-color="#0b0b0c"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="60" y="60" width="1080" height="510" rx="18" fill="#121316" stroke="#474c57" stroke-width="2"/>
  <rect x="60" y="60" width="1080" height="64" rx="18" fill="#13141a"/>
  <rect x="60" y="106" width="1080" height="18" fill="#13141a"/>
  <circle cx="100" cy="92" r="9" fill="#ff5f56"/>
  <circle cx="132" cy="92" r="9" fill="#ffbd2e"/>
  <circle cx="164" cy="92" r="9" fill="#27c93f"/>
  <text x="600" y="98" font-size="22" fill="#a7afbd" text-anchor="middle" font-family="Consolas, 'Courier New', monospace">sec-admin@os:~</text>
  <text x="110" y="230" font-size="34" fill="#4ade80" font-family="Consolas, 'Courier New', monospace">$&gt; whoami</text>
  <text x="110" y="340" font-size="92" font-weight="700" fill="#f5f7fa" font-family="Consolas, 'Courier New', monospace">Yohanan Aguilar</text>
  <text x="110" y="420" font-size="36" fill="#a7afbd" font-family="Consolas, 'Courier New', monospace">Desenvolvimento de software,</text>
  <text x="110" y="470" font-size="36" fill="#a7afbd" font-family="Consolas, 'Courier New', monospace">automação e segurança digital</text>
  <text x="110" y="535" font-size="30" fill="#4ade80" font-family="Consolas, 'Courier New', monospace">yohananaguilar.github.io/yohanan-aguilar</text>
</svg>`;

await sharp(Buffer.from(ogImage)).png({ compressionLevel: 9 }).toFile(`${assets}og-image.png`);
await writeFile(`${assets}.gitkeep`, '');

console.log('Geradas: icon-192.png, icon-512.png, apple-touch-icon.png e og-image.png em src/assets/');
