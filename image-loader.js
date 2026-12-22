// Points each photo at a resized copy made by scripts/build-image-sizes.mjs.
export default function imageLoader({ src, width }) {
  if (process.env.NODE_ENV === "development" || !/\.jpe?g$/i.test(src)) return src;
  return `/_img${src.replace(/\.jpe?g$/i, "")}-${width}.webp`;
}
