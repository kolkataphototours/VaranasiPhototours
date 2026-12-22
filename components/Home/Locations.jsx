import React from "react";
import Image from "next/image";
import Link from "next/link";
import { locations } from "@/data/home/content";

const Locations = () => (
  <section className="section">
    <div className="section-inner">
      <div className="team-head">
        <div>
          <p className="sec-tag">Where we take you</p>
          <h2 className="sec-h">Varanasi, <em>location by location</em></h2>
        </div>
        <p>
          Every Varanasi photography experience is planned around you. These are the places we know best, and return to
          again and again.
        </p>
      </div>
      <div className="locs-grid">
        {locations.map(({ name, slug, image, alt, text }) => (
          <Link key={slug} href={`/gallery/${slug}`} className="loc-card">
            <div className="loc-img">
              <Image src={image} alt={alt} width={800} height={533} sizes="(max-width:600px) 100vw, (max-width:900px) 50vw, 33vw" />
            </div>
            <h3 className="loc-name">{name}</h3>
            <p className="loc-desc">{text}</p>
          </Link>
        ))}
        <Link href="/tours-workshops/customized" className="loc-card loc-card-more">
          <h3>Somewhere else <em>in mind?</em></h3>
          <p className="loc-desc">Tell us what you want to photograph, and we will plan the days around it.</p>
          <span className="btn-ghost-ink">Customized tours →</span>
        </Link>
      </div>
    </div>
  </section>
);

export default Locations;
