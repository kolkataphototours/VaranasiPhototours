import React from "react";
import Image from "next/image";
import Link from "next/link";
import Locations from "@/components/Home/Locations";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import PhotoGrid from "@/components/ui/PhotoGrid";
import QuoteBand from "@/components/ui/QuoteBand";
import VideoGrid from "@/components/ui/VideoGrid";
import { pageMetadata, tourSeo } from "@/data/site/seo";
import { breadcrumbs, tourService } from "@/data/site/structured";
import { photosFor, tourKeys, tours } from "@/data/tours";

export const dynamicParams = false;
export const generateStaticParams = () => tourKeys.map((tour) => ({ tour }));

export const generateMetadata = async ({ params }) => {
  const { tour } = await params;
  const { image, alt } = tours[tour].hero;
  return pageMetadata({ ...tourSeo[tour], path: `/tours-workshops/${tour}/`, image: { url: image, alt } });
};

const TourPage = async ({ params }) => {
  const { tour: key } = await params;
  const tour = tours[key];
  const { hero, intro, list, video, quote } = tour;
  const photos = photosFor(key);
  const path = `/tours-workshops/${key}/`;

  return (
    <>
      <JsonLd data={tourService(tour, tourSeo[key], path)} />
      <JsonLd data={breadcrumbs(["Tours & Workshops", "/tours-workshops/"], [tour.name, path])} />
      <PageHero tall eyebrow={hero.eyebrow} title={hero.title} em={hero.em} sub={hero.sub} image={hero.image} alt={hero.alt}>
        <div className="page-hero-actions">
          <Link href="/contact" className="btn-light">Plan with us</Link>
          <a href="#photos" className="btn-outline-light">See the photos</a>
        </div>
      </PageHero>

      <section className="section">
        <div className="section-inner intro-block">
          <div className="intro-text">
            <p className="sec-tag">{intro.tag}</p>
            <h2>{intro.title} <em>{intro.em}</em></h2>
            {intro.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <Link href="/contact" className="btn-ink">Ask us a question</Link>
          </div>
          <div className="intro-photo">
            <Image src={intro.image} alt={intro.alt} fill sizes="(max-width:960px) 100vw, 580px" />
          </div>
        </div>
      </section>

      {list ? (
        <section className="section reviews-section">
          <div className="section-inner">
            <p className="sec-tag">{list.tag}</p>
            <h2 className="sec-h">{list.title} <em>{list.em}</em></h2>
            <ol className="steps">
              {list.items.map(({ title, text }) => (
                <li key={title}><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ol>
          </div>
        </section>
      ) : (
        <Locations />
      )}

      <section className="section" id="photos">
        <div className="section-inner">
          <p className="sec-tag">Photographs</p>
          <h2 className="sec-h">From our <em>{tour.name.toLowerCase()}.</em></h2>
          <PhotoGrid photos={photos} />
        </div>
      </section>

      {video && (
        <section className="section reviews-section">
          <div className="section-inner">
            <p className="sec-tag">{video.tag}</p>
            <h2 className="sec-h">{video.heading} <em>{video.em}</em></h2>
            <VideoGrid videos={[video]} />
          </div>
        </section>
      )}

      <QuoteBand {...quote} />
      <CallToAction {...tour.cta} />
    </>
  );
};

export default TourPage;
