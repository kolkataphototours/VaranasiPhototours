import React from "react";
import Image from "next/image";
import Link from "next/link";
import { places, routes } from "@/data/places";

// The parts of India we travel to, and routes that join them. Every one leads to the contact form.
const Places = () => (
  <>
    <section className="section" id="places">
      <div className="section-inner">
        <div className="team-head">
          <div>
            <p className="sec-tag">Where we can go</p>
            <h2 className="sec-h">Photo tours <em>across India</em></h2>
          </div>
          <p>Choose one place, or join a few of them into one trip. Click on a place to ask us about it.</p>
        </div>
        <div className="locs-grid">
          {places.map(({ slug, name, image, alt, text }) => (
            <Link key={slug} href={`/contact?trip=${slug}`} className="loc-card">
              <div className="loc-img">
                <Image src={image} alt={alt} width={800} height={533} sizes="(max-width:600px) 100vw, (max-width:900px) 50vw, 33vw" />
              </div>
              <h3 className="loc-name">{name}</h3>
              <p className="loc-desc">{text}</p>
              <span className="loc-ask">Ask about this tour →</span>
            </Link>
          ))}
          <Link href="/contact" className="loc-card loc-card-more">
            <h3>Somewhere else <em>in mind?</em></h3>
            <p className="loc-desc">India is big, and this is not the full list. Tell us where you want to go.</p>
            <span className="btn-ghost-ink">Tell us your idea →</span>
          </Link>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="section-inner tour-row">
        <div className="tour-text">
          <h2 className="sec-h">Many cities, <em>one trip</em></h2>
          <p>
            Guests have already travelled these routes with Shivam. Take one as it is, or use it as a start and
            change the cities and the days to suit you.
          </p>
        </div>
        <ul className="tour-links">
          {routes.map(({ slug, name, text }) => (
            <li key={slug}>
              <Link href={`/contact?trip=${slug}`}>
                <span><strong>{name}</strong>{text}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </>
);

export default Places;
