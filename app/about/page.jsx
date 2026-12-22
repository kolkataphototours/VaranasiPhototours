import React from "react";
import Link from "next/link";
import TeamCards from "@/components/Team/TeamCards";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import VideoGrid from "@/components/ui/VideoGrid";
import { site } from "@/data/site";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs } from "@/data/site/structured";
import { team, teamClosing, teamIntro } from "@/data/team";
import { serviceKeys, tourPath, tours } from "@/data/tours";

const header = { image: "/images/team/varanasi-photo-tours-team-with-cameras-on-the-ghats.jpg", alt: "The Varanasi Photo Tours team smiling with their cameras beside the Ganges, with boats behind them", focus: "50% 0%", group: true };

export const metadata = pageMetadata({
  title: "Our Team of Photographers in Varanasi",
  description:
    "Meet the team behind Varanasi Photo Tours: Shivam Pandey, Arvind Patwal and Shubham Pandey, photographers and filmmakers who know Varanasi from the inside.",
  path: "/about/",
  image: { url: header.image, alt: header.alt },
});

const About = () => (
  <div className="page">
    <JsonLd data={breadcrumbs(["About", "/about/"])} />
    <PageHero tall eyebrow="About us" title="The team behind" em="Varanasi Photo Tours" sub="Photographers, filmmakers and local experts." {...header}>
      <div className="page-hero-actions">
        <a href="#team" className="btn-light">Meet the team</a>
        <Link href="/gallery" className="btn-outline-light">See our photos</Link>
      </div>
    </PageHero>

    <section className="section" id="team">
      <div className="section-inner">
        <div className="team-head">
          <div>
            <p className="sec-tag">Three people, one team</p>
            <h2 className="sec-h">Our <em>team</em></h2>
          </div>
          <p>{teamIntro}</p>
        </div>
        <TeamCards people={team} />
      </div>
    </section>

    <section className="section team-panel">
      <div className="section-inner tour-row">
        <div className="tour-text">
          <p className="sec-tag">Our story</p>
          <h2 className="sec-h">From the holy city to the <em>City of Joy</em></h2>
        </div>
        <div className="tour-text">
          <p>
            Shivam and Shubham are brothers, both born in the holy city of Varanasi. Shubham grew up here. Shivam was
            raised in Kolkata, the “City of Joy”, and it did not take long to fall in love with that city too.
          </p>
          <p>
            As teenagers, photography took hold of them in Varanasi. Shivam pursued it as a profession. Shubham enjoyed
            exploring the city and talking to people, which helped Shivam get his photographs.
          </p>
          <p>
            That is how our first photo tour company began,{" "}
            <a href={site.sisterSite} target="_blank" rel="noopener noreferrer">Kolkata Photo Tours</a>. Today we work
            with photographers and filmmakers from around the world, and our tours cover places throughout India.
          </p>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="section-inner tour-row">
        <div className="tour-text">
          <p className="sec-tag">What we do</p>
          <h2 className="sec-h">How we can <em>help you</em></h2>
          <p>{teamClosing}</p>
        </div>
        <ul className="tour-links">
          {serviceKeys.map((key) => (
            <li key={key}>
              <Link href={tourPath(key)}>
                <span><strong>{tours[key].card.title} {tours[key].card.em}</strong>{tours[key].card.tag}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="section">
      <div className="section-inner playlist-card tour-row">
        <div className="tour-text">
          <p className="sec-tag">On video</p>
          <h2 className="sec-h">See how <em>we work</em></h2>
          <p>A short film about photographing Kolkata, the city where our first photo tours began.</p>
          <div className="tour-end">
            <a href={site.youtube} className="btn-ink" target="_blank" rel="noopener noreferrer">Watch more on YouTube →</a>
          </div>
        </div>
        <VideoGrid videos={[{ id: "5jiSX-V0Kek", title: "Experience Kolkata with your lens" }]} />
      </div>
    </section>

    <CallToAction title="Let us explore and shoot" em="together" />
  </div>
);

export default About;
