import React from "react";
import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import VideoGrid from "@/components/ui/VideoGrid";
import { site } from "@/data/site";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs } from "@/data/site/structured";

export const metadata = pageMetadata({
  title: "About Shivam and Shubham Pandey",
  description:
    "Meet the brothers behind Varanasi Photo Tours. Born in Varanasi, Shivam is a photographer and tour leader, and Shubham a tour guide and filming fixer.",
  path: "/about/",
});

const brothers = [
  {
    name: "Shivam Pandey",
    role: "Photographer and tour leader",
    photo: "/images/about/shivam-profile-picture.jpg",
    text: [
      "Shivam is a photographer based in Kolkata, inquisitive and daring, who loves discovering new places and cultures and photographing the people in them.",
      "He grew up in a society that did not see photography as a career, and followed his instincts anyway. He has no formal training in it, but had the chance to work with some of the finest professionals in the industry, who sharpened his skills and his eye.",
      "He is a natural storyteller who connects with people from all walks of life. As a tour leader he enjoys sharing his knowledge and techniques, and encourages other photographers to follow their dreams, just as he did.",
    ],
    links: [
      { label: "Instagram", href: site.instagram },
      { label: "Behance", href: "https://www.behance.net/shivpandey5" },
      { label: "YouTube", href: "https://www.youtube.com/@shivamphotofarm5707" },
      { label: "WhatsApp", href: site.whatsapp },
    ],
  },
  {
    name: "Shubham Pandey",
    role: "Tour guide and filming fixer",
    photo: "/images/about/shubham-profile-picture.jpg",
    text: [
      "Shubham is a communicator and aspiring documentary filmmaker, known for connecting with people of every nationality and making their time in India memorable.",
      "He loves visual storytelling, from curating content to editing film, and has been a photography tour guide and filming fixer since our first company began.",
      "He has worked with global brands, and is passionate about promoting fair trade organisations and NGOs around the world. His perspective and attention to detail help you capture the essence of a subject and tell its story.",
    ],
    links: [
      { label: "Instagram", href: "https://www.instagram.com/shubhxfilms/" },
      { label: "Behance", href: "https://www.behance.net/shubhampandey88" },
      { label: "YouTube", href: "https://www.youtube.com/channel/UCPw6vhyryjiINuskiMbe1_Q" },
      { label: "WhatsApp", href: "https://wa.me/919875337430" },
    ],
  },
];

const About = () => (
  <>
    <JsonLd data={breadcrumbs(["About", "/about/"])} />
    <section className="about-hero">
      <div className="about-hero-text">
        <p className="sec-tag">About your guides</p>
        <h1>Shivam &amp; Shubham <em>Pandey</em></h1>
        <p className="about-hero-role">Two brothers, born in Varanasi</p>
        <p className="split-hero-text">
          One is a photographer, the other a guide and filming fixer. Together we help photographers and filmmakers
          see Varanasi, and India, from the inside.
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
              We spent our early childhood in the holy city of Varanasi, where we were both born. Our family later moved
              to Kolkata, the “City of Joy”, in search of better opportunities, and it did not take long for us to fall
              in love with that city too.
            </p>
            <p>
              As teenagers we spent much of our time back in Varanasi, and photography took hold. Shivam pursued it as a
              profession. Shubham enjoyed exploring the city and talking to people, which helped Shivam get his photographs.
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
          <Image src="/images/about/story.jpg" alt="A boy in mid-jump against a sunset sky" fill sizes="(max-width:1200px) 100vw, 1160px" />
        </div>
      </div>
    </section>

    {brothers.map(({ name, role, photo, text, links }) => (
      <section key={name} className="section person-section">
        <div className="section-inner person">
          <div className="person-photo">
            <Image src={photo} alt={name} fill sizes="(max-width:960px) 100vw, 420px" />
          </div>
          <div>
            <p className="sec-tag">{role}</p>
            <h2 className="sec-h">Meet <em>{name.split(" ")[0]}</em></h2>
            {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p className="person-links">
              {links.map(({ label, href }) => (
                <a key={label} href={href} className="btn-ghost-ink" aria-label={`${name} on ${label}`} target="_blank" rel="noopener noreferrer">{label}</a>
              ))}
            </p>
          </div>
        </div>
      </section>
    ))}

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
