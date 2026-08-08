#!/usr/bin/env node
/**
 * Copy brand assets from the parent Flutter repo into public/brand/.
 * Run from karpanai_website/: node scripts/sync-assets.mjs
 */
import { cpSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const appRoot = join(root, '..');
const dest = join(root, 'public', 'brand');

const sources = [
  {
    src: join(appRoot, 'assets/store/app-store-connect/iap-promo-1024x1024/00_full_kamba_ramayanam_1024x1024.jpg'),
    dest: 'hero-kamba.jpg',
  },
  {
    src: join(appRoot, 'assets/store/app-store-connect/iap-promo-1024x1024/00_full_kamba_ramayanam_1024x1024.png'),
    dest: 'book-kamba.png',
  },
  {
    src: join(appRoot, 'assets/store/app-store-connect/iap-review-1242x2688/00_full_kamba_ramayanam_1242x2688.jpg'),
    dest: 'screenshot-player.jpg',
  },
];

mkdirSync(dest, { recursive: true });

for (const { src, dest: name } of sources) {
  if (!existsSync(src)) {
    console.warn(`skip (missing): ${src}`);
    continue;
  }
  cpSync(src, join(dest, name));
  console.log(`copied → public/brand/${name}`);
}

console.log('Done.');
