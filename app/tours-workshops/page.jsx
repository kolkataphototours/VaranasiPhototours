import React from "react";
import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import { Avatar } from "@/components/ui/ReviewCard";
import { locations } from "@/data/home/content";
import { getReview } from "@/data/reviews";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs } from "@/data/site/structured";
import { photosFor, tourKeys, tours } from "@/data/tours";

export const metadata = pageMetadata({
  title: "Photo Tours and Workshops in Varanasi",
  description:
    "Varanasi photo tours, photography workshops and private photography experiences across India, led by a team of local photographers and filmmakers.",
  path: "/tours-workshops/",
});

// Copied word for word from the review.
const review = getReview("10");
const QUOTE = "Shivam’s knowledge of Varanasi’s old city is second to none and comes from someone who is intimately familiar with the place.";

const facts = [
  { number: "200+", title: "Photographers and filmmakers", text: "People we have worked with, from all over the world" },
  { number: "3", title: "Team members", text: "Two photographers and a filmmaker" },
  { number: String(locations.length), title: "Favourite locations", text: "From the river at sunrise to the old wrestling schools" },
];

// Everything here starts on one of two lines: the left edge or the middle of the page.
const Tours = () => (
  <div className="page">
    <JsonLd data={breadcrumbs(["Tours & Workshops", "/tours-workshops/"])} />
    <section className="section">
      <div className="section-inner tour-row">
        <div className="tour-text">
          <p className="sec-tag">Tours &amp; Workshops</p>
          <h1>Four ways to photograph <em>Varanasi</em></h1>
          <p>
            Join a photo tour, learn in a photography workshop, plan a private trip or get help with your shoot.
            Whatever you choose, you work directly with people who know this city from the inside.
          </p>
          <div className="tour-end page-hero-actions">
            <Link href="/contact" className="btn-ink">Plan your trip</Link>
            <Link href="/gallery" className="btn-ghost-ink">See our photos</Link>
          </div>
        </div>
        <div className="tour-photo">
          <Image src="/images/Shootingsites/Ganges/5.jpg" alt="A rowing boat among gulls on the Ganges at dusk" fill sizes="(max-width:600px) 100vw, (max-width:1280px) 50vw, 610px" preload fetchPriority="high" />
        </div>
      </div>
    </section>

    <section className="section tour-rows" aria-label="Tours and services">
      {tourKeys.map((key) => {
        const { card } = tours[key];
        const photo = photosFor(key)[0];
        return (
          <article key={key} className="section-inner tour-row">
            <div className="tour-photo">
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width:600px) 100vw, (max-width:1280px) 50vw, 610px" />
            </div>
            <div className="tour-text">
              <p className="sec-tag">{card.tag}</p>
              <h2 className="sec-h">{card.title} <em>{card.em}</em></h2>
              <p>{card.text}</p>
              <div className="tour-end">
                <ul className="tour-points">{card.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <Link href={`/tours-workshops/${key}`} className="btn-ink">{card.cta} →</Link>
              </div>
            </div>
          </article>
        );
      })}
    </section>

    <section className="section team-panel">
      <div className="section-inner tour-row">
        <div className="tour-text">
          <p className="sec-tag">Who you work with</p>
          <h2 className="sec-h">One team, <em>one city</em></h2>
          <p>
            Shivam and Arvind are photographers who lead our tours and workshops. Shubham is a filmmaker and fixer who
            looks after the logistics. So you get an eye for the picture, and someone who can take you to the right people.
          </p>
          <div className="tour-end"><Link href="/about" className="btn-outline-light">Meet the team →</Link></div>
        </div>
        <dl className="facts">
          {facts.map(({ number, title, text }) => (
            <div key={title}>
              <dt>{number}</dt>
              <dd><strong>{title}</strong>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="section">
      <div className="section-inner tour-row">
        <h2 className="sec-h">From a photographer <em>who came with us</em></h2>
        <div className="tour-text">
          <blockquote>“{QUOTE}”</blockquote>
          <div className="review-person">
            <Avatar name={review.name} photo={review.photo} />
            <div>
              <span className="review-name">{review.name}</span>
              <span className="review-handle">{review.place}</span>
            </div>
          </div>
          <div className="tour-end"><Link href={review.href} className="btn-ghost-ink">Read the full review →</Link></div>
        </div>
      </div>
    </section>

    <CallToAction
      title="Not sure which one is"
      em="right for you?"
      text="Tell us what you hope to photograph and when you are travelling, and we will suggest what fits you best."
      second={{ href: "/reviews", label: "Read reviews" }}
    />
  </div>
);

export default Tours;
