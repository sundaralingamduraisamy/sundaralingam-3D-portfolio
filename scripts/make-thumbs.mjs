// Generates downscaled JPEG thumbnails used as WebGL textures in the 3D scenes.
// Originals are kept untouched for the full-size viewer.
import sharp from 'sharp';
import { readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, relative, dirname, parse } from 'node:path';

const root = 'public/assets';
const out = 'public/assets/thumbs';
const dirs = ['certificates', 'profile', 'projects'];

function walk(d) {
  return readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

for (const d of dirs) {
  for (const file of walk(join(root, d))) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
    const rel = relative(root, file);
    const { dir, name } = parse(rel);
    const target = join(out, dir, `${name}.jpg`);
    mkdirSync(dirname(target), { recursive: true });
    const isProfile = d === 'profile';
    await sharp(file)
      .rotate()
      .resize({ width: isProfile ? 900 : 1024, withoutEnlargement: true })
      .flatten({ background: '#0a0a0a' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(target);
    const meta = await sharp(target).metadata();
    console.log(`${target}  ${meta.width}x${meta.height}  ${(statSync(target).size / 1024).toFixed(0)}KB`);
  }
}
