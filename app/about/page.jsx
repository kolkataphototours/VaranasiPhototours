import React from "react";
import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import VideoGrid from "@/components/ui/VideoGrid";
import { site } from "@/data/site";
import { team, teamClosing, teamIntro } from "@/data/team";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs } from "@/data/site/structured";

export const metadata = pageMetadata({
  title: "Our Team of Photographers in Varanasi",
  description:
    "Meet the team behind Varanasi Photo Tours: Shivam Pandey, Arvind Patwal and Shubham Pandey, photographers and filmmakers who know Varanasi from the inside.",
  path: "/about/",
});

const About = () => (
  <>
    <JsonLd data={breadcrumbs(["About", "/about/"])} />
    <section className="about-hero">
      <div className="about-hero-text">
        <p className="sec-tag">About us</p>
        <h1>Our <em>Team</em></h1>
        <p className="about-hero-role">Photographers, filmmakers and local experts</p>
        <p className="split-hero-text">
          {teamIntro}
        </p>
        <div className="page-hero-actions">
          <Link href="/contact" className="btn-ink">Plan a tour</Link>
          <Link href="/gallery" className="btn-ghost-ink">View our photos</Link>
        </div>
      </div>
      <div className="about-hero-photo">
        <Image src="/images/about/shivam-taj-mahal.jpg" alt="Shivam Pandey beside the Taj Mahal" fill sizes="(max-width:960px) 100vw, 50vw" preload fetchPriority="high" />
      </div>
    </section>

    <section className="section">
      <div className="section-inner">
        <p className="sec-tag">Our story</p>
        <h2 className="sec-h">From the holy city to the <em>City of Joy.</em></h2>
        <div className="story">
          <div>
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
              <a href={site.sisterSite} target="_blank" rel="noopener noreferrer">Kolkata Photo Tours</a>. Over the last
              five years we have worked with more than 200 photographers and filmmakers, and our tours now cover places
              throughout India.
            </p>
          </div>
          <blockquote>
            “It is one thing to photograph people. It is another to make others care about them by revealing the core of
            their humanness.”
            <cite>Paul Strand</cite>
          </blockquote>
        </div>
        <div className="story-photo">
          <Image src="/images/photos/boy-leaping-through-air-against-sunset-sky-india.jpg" alt="A boy leaping through the air with his arms wide open, against a sunset sky full of clouds" fill sizes="(max-width:1200px) 100vw, 1160px" />
        </div>
      </div>
    </section>

    {team.map(({ id, name, role, photo, alt, text, links }) => (
      <section key={id} id={id} className="section person-section">
        <div className="section-inner person">
          <div className="person-photo">
            <Image src={photo} alt={alt} fill sizes="(max-width:600px) 100vw, (max-width:1280px) 50vw, 610px" />
          </div>
          <div>
            <p className="sec-tag">{role}</p>
            <h2 className="sec-h">{name.split(" ")[0]} <em>{name.split(" ")[1]}</em></h2>
            {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {links.length > 0 && <p className="person-links">
              {links.map(({ label, href }) => (
                <a key={label} href={href} className="btn-ghost-ink" aria-label={`${name} on ${label}`} target="_blank" rel="noopener noreferrer">{label}</a>
              ))}
            </p>}
          </div>
        </div>
      </section>
    ))}

    <section className="section team-closing">
      <div className="section-inner"><p>{teamClosing}</p></div>
    </section>

    <section className="section videos-section">
      <div className="section-inner">
        <p className="sec-tag">On video</p>
        <h2 className="sec-h">See how we <em>work.</em></h2>
        <VideoGrid videos={[{ id: "5jiSX-V0Kek", title: "Experience Kolkata with your lens" }]} />
      </div>
    </section>

    <CallToAction title="Let us explore and shoot" em="together." />
  </>
);

export default About;
