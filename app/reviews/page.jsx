import React from "react";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import ReviewCard, { ReviewPerson } from "@/components/ui/ReviewCard";
import VideoGrid from "@/components/ui/VideoGrid";
import { videos } from "@/data/home/content";
import { getReview } from "@/data/reviews";
import { reviewsPage } from "@/data/reviews/page";
import { site } from "@/data/site";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs } from "@/data/site/structured";

const { hero, featured, tours, workshops, fixers, trust, walks } = reviewsPage;

export const metadata = pageMetadata({
  title: "Photo Tour and Workshop Reviews",
  description:
    "Read and watch what photographers from around the world say about our photo tours, photography workshops and fixer work in Varanasi and India.",
  path: "/reviews/",
  image: { url: hero.image, alt: hero.alt },
});

const Heading = ({ tag, title, em, link }) => (
  <>
    <p className="sec-tag">{tag}</p>
    <div className="hr-head review-heading">
      <h2 className="sec-h">{title} <em>{em}</em></h2>
      {link && <Link href={link.href} className="btn-ghost-ink">{link.label} →</Link>}
    </div>
  </>
);

// Six equal cards on a light section.
const Cards = ({ ids, ...heading }) => (
  <section className="section">
    <div className="section-inner">
      <Heading {...heading} />
      <div className="reviews-grid">
        {ids.map((id) => <ReviewCard key={id} review={getReview(id)} />)}
      </div>
    </div>
  </section>
);

// Reviews side by side on a coloured block, with a thin line between them.
const Panel = ({ ids, accent = false, ...heading }) => (
  <section className={`section reviews-section home-reviews ${accent ? "accent" : ""}`}>
    <div className="section-inner">
      <Heading {...heading} />
      <div className={`hr-row ${ids.length === 2 ? "two" : ""}`}>
        {ids.map((id) => {
          const review = getReview(id);
          return (
            <Link key={id} href={review.href} className="hr-item">
              <blockquote className="review-clamp">{review.full.trim()}</blockquote>
              <ReviewPerson review={review} />
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);

const Reviews = () => {
  const lead = getReview(featured.id);
  return (
    <div className="page">
      <JsonLd data={breadcrumbs(["Reviews", "/reviews/"])} />
      <PageHero tall {...hero}>
        <div className="page-hero-actions">
          <a href="#reviews" className="btn-light">Read reviews</a>
          <a href="#videos" className="btn-outline-light">Watch videos</a>
        </div>
      </PageHero>

      <section className="section team-panel" id="reviews">
        <div className="section-inner tour-row">
          <div className="tour-text">
            <p className="sec-tag">{featured.tag}</p>
            <h2 className="sec-h">{featured.title} <em>{featured.em}</em></h2>
            <div className="tour-end"><ReviewPerson review={lead} size={72} /></div>
          </div>
          <blockquote className="review-lead">“{lead.full.trim()}”</blockquote>
        </div>
      </section>

      <Cards {...tours} />
      <Panel {...workshops} />
      <Cards {...fixers} />
      <Panel {...trust} accent />
      <Cards {...walks} />

      <section className="section review-videos" id="videos">
        <div className="section-inner playlist-card">
          <p className="sec-tag">Video reviews</p>
          <div className="hr-head">
            <h2 className="sec-h">Hear it <em>from them</em></h2>
            <a href={site.youtube} className="btn-ghost-ink" target="_blank" rel="noopener noreferrer">Watch more on YouTube →</a>
          </div>
          <VideoGrid videos={videos} />
        </div>
      </section>

      <CallToAction title="Ready to write your own" em="review?" />
    </div>
  );
};

export default Reviews;
