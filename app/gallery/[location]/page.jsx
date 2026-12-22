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

const find = (slug) => locations.find((location) => location.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => locations.map(({ slug }) => ({ location: slug }));

export const generateMetadata = async ({ params }) => {
  const { name, slug, text, image } = find((await params).location);
  return pageMetadata({
    title: `${name} Photography in Varanasi`,
    description: `${text} See photographs from our Varanasi photo tours.`,
    path: `/gallery/${slug}/`,
    image: { url: image, alt: `${name} in Varanasi` },
  });
};

const LocationGallery = async ({ params }) => {
  const { name, slug, text } = find((await params).location);
  const photos = locationPhotos[slug];
  const path = `/gallery/${slug}/`;

  return (
    <>
      <JsonLd data={photoGallery(`${name} in Varanasi`, path, photos)} />
      <JsonLd data={breadcrumbs(["Gallery", "/gallery/"], [name, path])} />
      <PageHero eyebrow="Varanasi, location by location" title={name} em="in Varanasi" sub={text}>
        <div className="page-hero-actions">
          <Link href="/tours-workshops/photo-tours" className="btn-light">See our photo tours</Link>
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
