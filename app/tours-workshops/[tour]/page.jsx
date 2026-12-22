import React from "react";
import Image from "next/image";
import Link from "next/link";
import Locations from "@/components/Home/Locations";
import Approach from "@/components/Tours/Approach";
import Places from "@/components/Tours/Places";
import Playlist from "@/components/Tours/Playlist";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import PhotoGrid from "@/components/ui/PhotoGrid";
import QuoteBand from "@/components/ui/QuoteBand";
import VideoGrid from "@/components/ui/VideoGrid";
import { pageMetadata, tourSeo } from "@/data/site/seo";
import { breadcrumbs, photoGallery, tourService } from "@/data/site/structured";
import { photosFor, tourKeys, tours } from "@/data/tours";

export const dynamicParams = false;
export const generateStaticParams = () => tourKeys.map((tour) => ({ tour }));

export const generateMetadata = async ({ params }) => {
  const { tour } = await params;
  const { image, alt } = tours[tour].hero;
  return pageMetadata({ ...tourSeo[tour], path: `/tours-workshops/${tour}/`, image: { url: image, alt } });
};

const TourList = ({ tag, title, em, items }) => (
  <section className="section">
    <div className="section-inner">
      <p className="sec-tag">{tag}</p>
      <h2 className="sec-h">{title} <em>{em}</em></h2>
      <ul className="tour-list">
        {items.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}
      </ul>
    </div>
  </section>
);

const TourPage = async ({ params }) => {
  const { tour: key } = await params;
  const tour = tours[key];
  const { hero, intro, approach, places, list, who, playlist, video, quote, photosTitle } = tour;
  const photos = photosFor(key);
  const path = `/tours-workshops/${key}/`;

  return (
    <div className="page">
      <JsonLd data={tourService(tour, tourSeo[key], path)} />
      <JsonLd data={photoGallery(photosTitle.join(" "), path, photos)} />
      <JsonLd data={breadcrumbs(["Tours & Workshops", "/tours-workshops/"], [tour.name, path])} />
      <PageHero tall eyebrow={hero.eyebrow} title={hero.title} em={hero.em} sub={hero.sub} image={hero.image} alt={hero.alt} focus={hero.focus} textTop={hero.textTop}>
        <div className="page-hero-actions">
          <Link href="/contact" className="btn-light">Plan with us</Link>
          <a href="#photos" className="btn-outline-light">See the photos</a>
        </div>
      </PageHero>

      {approach && <Approach {...approach} />}

      <section className="section">
        <div className={`section-inner tour-row ${intro.wide ? "wide-photo" : ""}`}>
          <div className="tour-text">
            <p className="sec-tag">{intro.tag}</p>
            <h2 className="sec-h">{intro.title} <em>{intro.em}</em></h2>
            {intro.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="tour-end"><Link href="/contact" className="btn-ink">Ask us a question →</Link></div>
          </div>
          <div className="tour-photo">
            <Image src={intro.image} alt={intro.alt} fill style={{ objectPosition: intro.focus }} sizes={`(max-width:${intro.wide ? 1100 : 600}px) 100vw, (max-width:1280px) 50vw, 610px`} />
          </div>
        </div>
      </section>

      {places && <Places />}
      {list ? <TourList {...list} /> : <Locations />}
      {who && <TourList {...who} />}
      {playlist && <Playlist {...playlist} />}

      <section className="section" id="photos">
        <div className="section-inner">
          <p className="sec-tag">Photos</p>
          <h2 className="sec-h">{photosTitle[0]} <em>{photosTitle[1]}</em></h2>
          <PhotoGrid photos={photos} />
        </div>
      </section>

      {video && (
        <section className="section">
          <div className="section-inner tour-row">
            <div className="tour-text">
              <p className="sec-tag">{video.tag}</p>
              <h2 className="sec-h">{video.heading} <em>{video.em}</em></h2>
              <p>{video.text}</p>
            </div>
            <VideoGrid videos={[video]} />
          </div>
        </section>
      )}

      <QuoteBand {...quote} />

      <section className="section">
        <div className="section-inner tour-row">
          <h2 className="sec-h">Our other <em>tours and services</em></h2>
          <ul className="tour-links">
            {tourKeys.filter((other) => other !== key).map((other) => {
              const { card } = tours[other];
              return (
                <li key={other}>
                  <Link href={`/tours-workshops/${other}`}>
                    <span><strong>{card.title} {card.em}</strong>{card.tag}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CallToAction {...tour.cta} />
    </div>
  );
};

export default TourPage;
