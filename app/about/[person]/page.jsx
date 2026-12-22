import React from "react";
import Image from "next/image";
import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";
import TeamCards from "@/components/Team/TeamCards";
import Playlist from "@/components/Tours/Playlist";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import PhotoGrid from "@/components/ui/PhotoGrid";
import QuoteBand from "@/components/ui/QuoteBand";
import { withRatios } from "@/data/photoRatios";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs, photoGallery, profilePage } from "@/data/site/structured";
import { firstName, personPath, team, teamIntro } from "@/data/team";

const find = (id) => team.find((person) => person.id === id);

export const dynamicParams = false;
export const generateStaticParams = () => team.map(({ id }) => ({ person: id }));

export const generateMetadata = async ({ params }) => {
  const person = find((await params).person);
  const { image, alt, share = image } = person.header;
  const metadata = pageMetadata({ ...person.seo, path: `${personPath(person)}/`, image: { url: share, alt } });
  const [first, last] = person.name.split(" ");
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "profile", firstName: first, lastName: last } };
};

// Links side by side in equal columns, so they line up with everything else on the page.
const LinkColumns = ({ items }) => (
  <ul className="link-columns" style={{ "--columns": items.length }}>
    {items.map(({ href, title, text }) => {
      const out = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
      return (
        <li key={title}>
          <Link href={href} {...out}>
            <strong>{title}<span aria-hidden="true">→</span></strong>
            {text}
          </Link>
        </li>
      );
    })}
  </ul>
);

const Person = async ({ params }) => {
  const person = find((await params).person);
  const { name, role, header, intro, text, numbers, work, awards, awardText, press, photos, photoFit, videos, quote, links } = person;
  const [first, last] = name.split(" ");
  const path = `${personPath(person)}/`;
  const gallery = photos && (await withRatios(photos));

  return (
    <div className="page">
      <JsonLd data={profilePage(person)} />
      <JsonLd data={breadcrumbs(["About", "/about/"], [name, path])} />
      {photos && <JsonLd data={photoGallery(`Photographs by ${name}`, path, photos, person)} />}
      <PageHero tall eyebrow="Our team" title={first} em={last} sub={role} {...header}>
        <div className="page-hero-actions">
          <Link href="/contact" className="btn-light">Plan with us</Link>
          <Link href="/about" className="btn-outline-light">Meet the team</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="section-inner tour-row">
          <div className="tour-text">
            <p className="sec-tag">About {first}</p>
            <h2 className="sec-h">{intro.title} <em>{intro.em}</em></h2>
            {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <ul className="tour-end person-links" style={{ "--links": links.length }}>
              {links.map(({ icon, label, short = label, href }) => (
                <li key={label}>
                  <a href={href} title={label} aria-label={`${name}: ${label}`} target="_blank" rel="noopener noreferrer me">
                    <span className="person-icon"><BrandIcon name={icon} /></span>
                    <span className={icon === "globe" ? "person-site" : "person-social"}>{short}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={intro.tall ? "tour-photo tall" : "tour-photo"}>
            <Image src={intro.image} alt={intro.alt} fill style={{ objectPosition: intro.focus }} sizes="(max-width:600px) 100vw, (max-width:1280px) 50vw, 610px" />
          </div>
        </div>
      </section>

      <section className="section team-panel">
        <div className="section-inner">
          <h2 className="sec-h">{work.title} <em>{work.em}</em></h2>
          {numbers && (
            <dl className="number-columns">
              {numbers.map(({ number, title, text: detail }) => (
                <div key={title}><dt>{number}</dt><dd><strong>{title}</strong>{detail}</dd></div>
              ))}
            </dl>
          )}
          <LinkColumns items={work.items} />
        </div>
      </section>

      {awards && (
        <section className="section">
          <div className="section-inner">
            {press ? (
              <>
                <h2 className="sec-h">Exhibitions <em>and awards</em></h2>
                <LinkColumns items={awards} />
                <h2 className="sec-h person-press">Interviews <em>and features</em></h2>
                <LinkColumns items={press} />
              </>
            ) : (
              <div className="tour-row">
                <div className="tour-text">
                  <h2 className="sec-h">{first}&apos;s <em>award</em></h2>
                  <p>{awardText}</p>
                </div>
                <LinkColumns items={awards} />
              </div>
            )}
          </div>
        </section>
      )}

      {photos && (
        <section className="section person-photos" style={photoFit && { "--fit": photoFit.wide, "--fit-phone": photoFit.phone }}>
          <div className="section-inner">
            <h2 className="sec-h">Photographs by <em>{name}</em></h2>
            <PhotoGrid photos={gallery} />
          </div>
        </section>
      )}

      {videos && <Playlist {...videos} />}
      {quote && <QuoteBand {...quote} />}

      <section className="section">
        <div className="section-inner team-rest">
          <div className="tour-text">
            <h2 className="sec-h">The rest <em>of the team</em></h2>
            <p>{teamIntro}</p>
            <div className="tour-end"><Link href="/about" className="btn-ghost-ink">About our team →</Link></div>
          </div>
          <TeamCards people={team.filter(({ id }) => id !== person.id)} />
        </div>
      </section>

      <CallToAction title="Come and shoot" em={`with ${firstName(person)}`} />
    </div>
  );
};

export default Person;
