import React from "react";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import PhotoGrid from "@/components/ui/PhotoGrid";
import { locations } from "@/data/home/content";
import { galleryPhotos } from "@/data/photos";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs, photoGallery } from "@/data/site/structured";

export const metadata = pageMetadata({
  title: "Varanasi Photography Gallery",
  description:
    "Photographs from Varanasi Photo Tours: life on the Ganges, sadhus, streets, rituals and people across Varanasi and India.",
  path: "/gallery/",
});

const Gallery = () => (
  <>
    <JsonLd data={photoGallery("Varanasi and India photo gallery", "/gallery/", galleryPhotos)} />
    <JsonLd data={breadcrumbs(["Gallery", "/gallery/"])} />
    <PageHero
      eyebrow="Photography · Varanasi & India"
      title="River, ritual,"
      em="people."
      sub="Photographs from the places we take photographers to, in Varanasi and across India."
    />
    <section className="gallery-wrap">
      <nav className="chips" aria-label="Galleries by location">
        {locations.map(({ name, slug }) => <Link key={slug} href={`/gallery/${slug}`}>{name}</Link>)}
      </nav>
      <PhotoGrid photos={galleryPhotos} eager={4} />
    </section>
    <CallToAction title="Take your own photos" em="with us." />
  </>
);

export default Gallery;
