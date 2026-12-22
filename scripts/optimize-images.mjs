// Shrinks oversized photos in place. Run `npm run optimize-images` after adding new ones.
// Photos already within the limits are left alone, so it is safe to run again.
import { readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const FOLDERS = ["public/images", "components"];
const QUALITY = 80;
const maxSide = (file) => {
  if (file.includes("profile-image")) return 400;
  if (/carousel|Home\/assets|contact|assets\/(aboutHeader|bg|review-edit)/.test(file)) return 2400;
  return 2000;
};
// Roughly what a well-compressed photo needs, in bytes per pixel.
const HEAVY = 0.25;

let before = 0;
let after = 0;

const optimize = async (file) => {
  const input = await readFile(file);
  before += input.length;
  const { width, height } = await sharp(input).metadata();
  const limit = maxSide(file);
  const oversized = Math.max(width, height) > limit;
  const heavy = input.length > width * height * HEAVY;
  let output = input;
  if (oversized || heavy) {
    const result = await sharp(input)
      .rotate()
      .resize({ width: limit, height: limit, fit: "inside", withoutEnlargement: true })
      .toColorspace("srgb")
      .jpeg({ quality: QUALITY, progressive: true, mozjpeg: true })
      .toBuffer();
    if (oversized || result.length < input.length * 0.9) {
      output = result;
      await writeFile(file, output);
    }
  }
  after += output.length;
};

const files = [];
for (const folder of FOLDERS) {
  for (const name of await readdir(folder, { recursive: true })) {
    const file = path.join(folder, name);
    if (/\.jpe?g$/i.test(name) && (await stat(file)).isFile()) files.push(file.replaceAll("\\", "/"));
  }
}

const queue = [...files];
await Promise.all(
  Array.from({ length: 3 }, async () => {
    while (queue.length) await optimize(queue.pop());
  })
);
const mb = (n) => (n / 1e6).toFixed(1);
console.log(`${files.length} photos: ${mb(before)} MB before, ${mb(after)} MB after`);
