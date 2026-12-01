// מוריד את 8 תמונות המשתלה מאיזי אל src/assets/nursery/. הרצה: npm run photos
import { mkdir, writeFile, access } from 'node:fs/promises';
import { readFile } from 'node:fs/promises';

const src = await readFile(new URL('../src/data/photos.ts', import.meta.url), 'utf8');
const entries = [...src.matchAll(/file: '([^']+)', url: '([^']+)'/g)].map((m) => ({ file: m[1], url: m[2] }));
const dir = new URL('../src/assets/nursery/', import.meta.url);
await mkdir(dir, { recursive: true });

for (const { file, url } of entries) {
  const target = new URL(file, dir);
  try {
    await access(target);
    console.log(`✓ ${file} כבר קיים`);
    continue;
  } catch {}
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0', Referer: 'https://easy.co.il/' } });
  if (!res.ok) {
    console.error(`✗ ${file}: ${res.status} ${res.statusText}`);
    continue;
  }
  await writeFile(target, Buffer.from(await res.arrayBuffer()));
  console.log(`↓ ${file}`);
}
console.log('\nעכשיו עדכנו alt לכל תמונה ב-src/data/photos.ts והריצו npm run build.');
