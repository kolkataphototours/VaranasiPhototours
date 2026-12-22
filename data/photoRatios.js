import path from "node:path";
import sharp from "sharp";

// The shape of each photo, read when the site is built, so every photo shows whole.
const withRatio = async (photo) => {
  const { width, height } = await sharp(path.join(process.cwd(), "public", photo.src)).metadata();
  return { ...photo, ratio: Number((width / height).toFixed(4)) };
};

export const withRatios = (photos) => Promise.all(photos.map(withRatio));
