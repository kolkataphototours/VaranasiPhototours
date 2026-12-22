// Runs after `next build`. Makes the resized WebP copies that image-loader.js asks for.
import { copyFile, mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const { widths } = JSON.parse(await readFile("image-widths.json", "utf8"));
const OUT = "out";
const FOLDERS = ["images", "_next/static/media"];

const makeSizes = async (file) => {
  const source = path.join(OUT, file);
  const target = (width) => path.join(OUT, "_img", `${file.replace(/\.jpe?g$/i, "")}-${width}.webp`);
  await mkdir(path.dirname(target(0)), { recursive: true });
  const original = await sharp(source).metadata();
  // rotate() applies the camera's own rotation note. The credit is for image search. Guests' photos are theirs.
  const credit = file.includes("reviews/") ? {} : { IFD0: { Artist: "Varanasi Photo Tours", Copyright: "Varanasi Photo Tours" } };
  const upright = () => sharp(source).rotate().withExif(credit);
  let full; // The first copy at the photo's own size. Larger widths reuse it.
  for (const width of widths) {
    if (full) {
      await copyFile(full, target(width));
      continue;
    }
    await upright().resize({ width, withoutEnlargement: true }).webp({ quality: 74, effort: 3 }).toFile(target(width));
    if (width >= original.width) full = target(width);
  }
};

const files = [];
for (const folder of FOLDERS) {
  for (const name of await readdir(path.join(OUT, folder), { recursive: true })) {
    if (/\.jpe?g$/i.test(name)) files.push(path.posix.join(folder, name.replaceAll("\\", "/")));
  }
}
const total = files.length;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (files.length) await makeSizes(files.pop());
  })
);
console.log(`Made ${widths.length} sizes of ${total} photos`);
