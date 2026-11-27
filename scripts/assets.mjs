// Generates derived static assets into public/ before each build:
//  - profile photo (WebP + JPG, 400px) from assets/photo-source.jpg
//  - Open Graph images per locale (1200x630 PNG)
//  - PNG favicons / apple-touch-icon from the HC monogram
import sharp from 'sharp';
import { mkdir, readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (...p) => path.join(root, 'public', ...p);

const ACCENT = '#2dd4bf';
const BG = '#0b0f14';

await mkdir(pub('img'), { recursive: true });

// 1) Profile photo
const photo = path.join(root, 'assets', 'photo-source.jpg');
try {
  await access(photo);
  const base = sharp(photo).resize(400, 400, { fit: 'cover', position: 'attention' });
  await base.clone().webp({ quality: 80 }).toFile(pub('img', 'hugo.webp'));
  await base.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(pub('img', 'hugo.jpg'));
  console.log('✓ photo');
} catch {
  console.warn('! assets/photo-source.jpg not found — skipping photo');
}

// 2) Favicons from the SVG monogram
const favicon = await readFile(pub('favicon.svg'));
await sharp(favicon, { density: 400 }).resize(180, 180).png().toFile(pub('apple-touch-icon.png'));
await sharp(favicon, { density: 400 }).resize(32, 32).png().toFile(pub('favicon-32.png'));
console.log('✓ favicons');

// 3) Open Graph images
const og = {
  en: {
    role: 'Junior Software Engineer',
    line: 'Full-stack · Reliable systems · Data integrity',
    status: 'STATUS: NOMINAL · OPEN TO WORK · MADRID',
  },
  es: {
    role: 'Ingeniero de Software Junior',
    line: 'Full-stack · Sistemas fiables · Integridad de datos',
    status: 'ESTADO: NOMINAL · DISPONIBLE · MADRID',
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

for (const [lang, t] of Object.entries(og)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#16202b" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="${BG}"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect x="0" y="0" width="1200" height="56" fill="#0f151c"/>
  <line x1="0" y1="56" x2="1200" y2="56" stroke="#1e2a36"/>
  <circle cx="64" cy="28" r="7" fill="${ACCENT}"/>
  <text x="84" y="35" font-family="Consolas, 'DejaVu Sans Mono', monospace" font-size="20" fill="#9fb0bf" letter-spacing="2">${esc(t.status)}</text>
  <text x="64" y="270" font-family="'Segoe UI', 'DejaVu Sans', Arial, sans-serif" font-size="76" font-weight="700" fill="#e6edf3">Hugo Cecilia Hellín</text>
  <text x="64" y="345" font-family="'Segoe UI', 'DejaVu Sans', Arial, sans-serif" font-size="44" fill="${ACCENT}">${esc(t.role)}</text>
  <text x="64" y="410" font-family="Consolas, 'DejaVu Sans Mono', monospace" font-size="26" fill="#9fb0bf">${esc(t.line)}</text>
  <rect x="64" y="500" width="72" height="72" rx="14" fill="none" stroke="${ACCENT}" stroke-width="3"/>
  <text x="100" y="548" text-anchor="middle" font-family="Consolas, 'DejaVu Sans Mono', monospace" font-size="32" font-weight="700" fill="${ACCENT}">HC</text>
  <text x="160" y="546" font-family="Consolas, 'DejaVu Sans Mono', monospace" font-size="26" fill="#e6edf3">hugocecilia.com</text>
</svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(pub(`og-${lang}.png`));
}
console.log('✓ og images');
