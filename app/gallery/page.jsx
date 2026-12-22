import React from "react";
import path from "node:path";
import Link from "next/link";
import sharp from "sharp";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import PhotoGrid from "@/components/ui/PhotoGrid";
import { galleryHeader, galleryPhotos } from "@/data/photos";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs, photoGallery } from "@/data/site/structured";

export const metadata = pageMetadata({
  title: "Varanasi Photography Gallery",
  description:
    "100 photographs from our photo tours and workshops: sadhus, the ghats, Ganga Aarti, old lanes, wrestlers, markets and daily life in Varanasi and India.",
  path: "/gallery/",
  image: { url: galleryHeader.src, alt: galleryHeader.alt },
});

// The shape of each photo, read when the site is built, so every photo shows whole.
const withRatio = async (photo) => {
  const { width, height } = await sharp(path.join(process.cwd(), "public", photo.src)).metadata();
  return { ...photo, ratio: Number((width / height).toFixed(4)) };
};

const Gallery = async () => {
  const photos = await Promise.all(galleryPhotos.map(withRatio));
  return (
    <div className="page">
      <JsonLd data={photoGallery("Varanasi and India photo gallery", "/gallery/", [galleryHeader, ...galleryPhotos])} />
      <JsonLd data={breadcrumbs(["Gallery", "/gallery/"])} />
      <PageHero
        tall
        eyebrow="River, ritual, people"
        title="Varanasi photo"
        em="gallery"
        sub="Photographs from our photo tours and workshops in Varanasi and across India."
        image={galleryHeader.src}
        alt={galleryHeader.alt}
        focus="48% 50%"
      />
      <section className="gallery-wrap">
        <PhotoGrid photos={photos} eager={3}>
          <Link href="/tours-workshops" className="photo-tile">
            <strong>Your photos could be next</strong>
            <span>See tours and workshops →</span>
          </Link>
        </PhotoGrid>
      </section>
      <CallToAction title="Take your own photos" em="with us" />
    </div>
  );
};

export default Gallery;
