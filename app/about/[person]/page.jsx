import React from "react";
import Image from "next/image";
import Link from "next/link";
import TeamCards from "@/components/Team/TeamCards";
import Playlist from "@/components/Tours/Playlist";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import PhotoGrid from "@/components/ui/PhotoGrid";
import QuoteBand from "@/components/ui/QuoteBand";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs, profilePage } from "@/data/site/structured";
import { firstName, personPath, team, teamIntro } from "@/data/team";

const find = (id) => team.find((person) => person.id === id);

export const dynamicParams = false;
export const generateStaticParams = () => team.map(({ id }) => ({ person: id }));

export const generateMetadata = async ({ params }) => {
  const person = find((await params).person);
  const { image, alt } = person.header;
  const metadata = pageMetadata({ ...person.seo, path: `${personPath(person)}/`, image: { url: image, alt } });
  const [first, last] = person.name.split(" ");
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "profile", firstName: first, lastName: last } };
};

const LinkList = ({ items }) => (
  <ul className="tour-links">
    {items.map(({ href, title, text }) => {
      const out = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
      return (
        <li key={title}>
          <Link href={href} {...out}>
            <span><strong>{title}</strong>{text}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </li>
      );
    })}
  </ul>
);

const Person = async ({ params }) => {
  const person = find((await params).person);
  const { name, role, header, intro, text, numbers, work, awards, awardText, press, photos, videos, quote, links } = person;
  const [first, last] = name.split(" ");
  const path = `${personPath(person)}/`;

  return (
    <div className="page">
      <JsonLd data={profilePage(person)} />
      <JsonLd data={breadcrumbs(["About", "/about/"], [name, path])} />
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
            {links.length > 0 && (
              <div className="tour-end person-links">
                {links.map(({ label, href }) => (
                  <a key={label} href={href} className="btn-ghost-ink" aria-label={`${name}: ${label}`} target="_blank" rel="noopener noreferrer me">{label}</a>
                ))}
              </div>
            )}
          </div>
          <div className="tour-photo">
            <Image src={intro.image} alt={intro.alt} fill style={{ objectPosition: intro.focus }} sizes="(max-width:600px) 100vw, (max-width:1280px) 50vw, 610px" />
          </div>
        </div>
      </section>

      <section className="section team-panel">
        <div className="section-inner tour-row">
          <div className="tour-text">
            <h2 className="sec-h">{work.title} <em>{work.em}</em></h2>
            {numbers && (
              <dl className="facts">
                {numbers.map(({ number, title, text: detail }) => (
                  <div key={title}><dt>{number}</dt><dd><strong>{title}</strong>{detail}</dd></div>
                ))}
              </dl>
            )}
          </div>
          <LinkList items={work.items} />
        </div>
      </section>

      {awards && (
        <section className="section">
          <div className="section-inner tour-row">
            {press ? (
              <>
                <div>
                  <h2 className="sec-h">Exhibitions <em>and awards</em></h2>
                  <LinkList items={awards} />
                </div>
                <div>
                  <h2 className="sec-h">Interviews <em>and features</em></h2>
                  <LinkList items={press} />
                </div>
              </>
            ) : (
              <>
                <div className="tour-text">
                  <h2 className="sec-h">{first}&apos;s <em>award</em></h2>
                  <p>{awardText}</p>
                </div>
                <LinkList items={awards} />
              </>
            )}
          </div>
        </section>
      )}

      {photos && (
        <section className="section person-photos">
          <div className="section-inner">
            <h2 className="sec-h">Photographs by <em>{name}</em></h2>
            <PhotoGrid photos={photos} />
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
