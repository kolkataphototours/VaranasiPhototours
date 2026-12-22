import React from "react";
import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import QuoteBand from "@/components/ui/QuoteBand";
import { locations } from "@/data/home/content";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs } from "@/data/site/structured";
import { photosFor, tourKeys, tours } from "@/data/tours";

export const metadata = pageMetadata({
  title: "Photo Tours and Workshops in Varanasi",
  description:
    "Varanasi photo tours, photography workshops and private photography experiences across India, led by a team of local photographers and filmmakers.",
  path: "/tours-workshops/",
});

const facts = [
  { number: "200+", title: "Photographers and filmmakers", text: "We have worked with, from all over the world" },
  { number: "3", title: "People", text: "Photographers and a filmmaker, one team" },
  { number: String(locations.length), title: "Favourite locations", text: "From the river at sunrise to the old wrestling schools" },
];

const Tours = () => (
  <>
    <JsonLd data={breadcrumbs(["Tours & Workshops", "/tours-workshops/"])} />
    <section className="split-hero">
      <div className="split-hero-inner">
        <div>
          <p className="sec-tag">Varanasi &amp; India</p>
          <h1>Four ways to experience Varanasi through a <em>lens.</em></h1>
          <p className="split-hero-text">
            Whether you want to photograph with our team, learn on the streets, plan a private journey or get
            support for a shoot, you work directly with people who know this city from the inside.
          </p>
        </div>
        <div className="split-hero-photo">
          <Image src="/images/Shootingsites/Ganges/5.jpg" alt="A rowing boat among gulls on the Ganges at dusk" fill sizes="(max-width:960px) 100vw, 550px" preload fetchPriority="high" />
          <span className="photo-label">Varanasi · The Ganges</span>
        </div>
      </div>
    </section>

    <section className="tour-cards" aria-label="Tours and services">
      {tourKeys.map((key, i) => {
        const { card } = tours[key];
        const photo = photosFor(key)[0];
        return (
          <article key={key} className={`tour-card ${i === 1 ? "dark" : ""}`}>
            <div className="tour-card-photo">
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width:960px) 100vw, 580px" />
              <span className="tour-card-num" aria-hidden="true">0{i + 1}</span>
            </div>
            <div className="tour-card-body">
              <p className="sec-tag">{card.tag}</p>
              <h2>{card.title} <em>{card.em}</em></h2>
              <p>{card.text}</p>
              <ul className="ticks">{card.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <Link href={`/tours-workshops/${key}`} className={i === 1 ? "btn-amber" : "btn-ink"}>{card.cta} →</Link>
            </div>
          </article>
        );
      })}
    </section>

    <section className="section reviews-section">
      <div className="section-inner facts-grid">
        <div>
          <p className="sec-tag">What every experience shares</p>
          <h2 className="sec-h">One team. <em>One city.</em></h2>
          <p className="split-hero-text">
            Shivam and Arvind are photographers who lead our tours and workshops. Shubham is a filmmaker and fixer
            who looks after the logistics. You get an eye for the picture, and someone who knows how to reach the
            people and places in it.
          </p>
          <p className="more-link"><Link href="/about" className="btn-ghost-ink">Meet the team →</Link></p>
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

    <QuoteBand id="10" text="Shivam’s knowledge of Varanasi’s old city is second to none and comes from someone who is intimately familiar with the place." />
    <CallToAction
      title="Not sure which is right"
      em="for you?"
      text="Tell us what you hope to photograph and when you are travelling, and we will suggest what fits."
      second={{ href: "/reviews", label: "Read reviews" }}
    />
  </>
);

export default Tours;
