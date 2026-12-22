import React from "react";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import PhotoGrid from "@/components/ui/PhotoGrid";
import { locations } from "@/data/home/content";
import { locationPhotos } from "@/data/photos";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs, photoGallery } from "@/data/site/structured";

const inVaranasi = (name) => (name.includes("Varanasi") ? name : `${name} in Varanasi`);
const find = (slug) => locations.find((location) => location.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => locations.map(({ slug }) => ({ location: slug }));

export const generateMetadata = async ({ params }) => {
  const { name, slug, seoTitle, text, image } = find((await params).location);
  return pageMetadata({
    title: seoTitle,
    description: `${text} Photograph it on our Varanasi photo tours.`,
    path: `/gallery/${slug}/`,
    image: { url: image, alt: inVaranasi(name) },
  });
};

const LocationGallery = async ({ params }) => {
  const { name, slug, heading, about } = find((await params).location);
  const photos = locationPhotos[slug];
  const path = `/gallery/${slug}/`;

  return (
    <>
      <JsonLd data={photoGallery(inVaranasi(name), path, photos)} />
      <JsonLd data={breadcrumbs(["Gallery", "/gallery/"], [name, path])} />
      <PageHero eyebrow="Varanasi, location by location" title={heading[0]} em={heading[1]} sub={about}>
        <div className="page-hero-actions">
          <Link href="/tours-workshops/photo-tours" className="btn-light">Varanasi photo tours</Link>
          <Link href="/tours-workshops/workshops" className="btn-outline-light">Photography workshops</Link>
        </div>
      </PageHero>
      <section className="gallery-wrap">
        <PhotoGrid photos={photos} eager={4} />
        <h2 className="chips-title">More places to photograph</h2>
        <nav className="chips" aria-label="Other locations">
          {locations.filter((other) => other.slug !== slug).map((other) => (
            <Link key={other.slug} href={`/gallery/${other.slug}`}>{other.name}</Link>
          ))}
          <Link href="/gallery">Full gallery</Link>
        </nav>
      </section>
      <CallToAction title="Photograph this" em="yourself." />
    </>
  );
};

export default LocationGallery;
