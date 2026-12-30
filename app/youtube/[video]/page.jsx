import React from "react";
import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Player from "@/components/YouTube/Player";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs, videoObject } from "@/data/site/structured";
import { clock, episodePath, episodes, series, thumbnail } from "@/data/youtube";

const find = (slug) => episodes.find((episode) => episode.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => episodes.map(({ slug }) => ({ video: slug }));
export const generateMetadata = async ({ params }) => {
  const episode = find((await params).video);
  return pageMetadata({
    ...episode.seo,
    path: `${episodePath(episode)}/`,
    image: { url: thumbnail(episode), width: 1280, height: 720, alt: episode.title },
  });
};

const Watch = ({ at }) => <a href={`?t=${at}`} className="btn-ghost-ink">Watch this part, {clock(at)}</a>;

const Tips = ({ tag, title, em, items }) => (
  <section className="section">
    <div className="section-inner">
      <p className="sec-tag">{tag}</p>
      <h2 className="sec-h">{title} <em>{em}</em></h2>
      <ul className="tour-list">
        {items.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}
      </ul>
    </div>
  </section>
);

const Stop = ({ at, tag, title, em, text, photo, list }) => (
  <section className={`section ${photo ? "" : "team-panel"}`}>
    <div className="section-inner tour-row">
      <div className="tour-text">
        <p className="sec-tag">{tag}</p>
        <h2 className="sec-h">{title} <em>{em}</em></h2>
        {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <div className="tour-end"><Watch at={at} /></div>
      </div>
      {photo && (
        <div className="tour-photo">
          <Image src={photo.src} alt={photo.alt} fill style={{ objectPosition: photo.focus }} sizes="(max-width:960px) 100vw, 610px" />
        </div>
      )}
      {list && (
        <div className="ritual">
          <h3>{list.title}</h3>
          <ol>{list.items.map((item) => <li key={item}>{item}</li>)}</ol>
        </div>
      )}
    </div>
  </section>
);

const VideoPage = async ({ params }) => {
  const episode = find((await params).video);
  const { id, label, title, heading, sub, chapters, facts, stops, tips, gear, questions } = episode;
  const path = `${episodePath(episode)}/`;

  return (
    <div className="page">
      <JsonLd data={videoObject(episode, path)} />
      <JsonLd data={breadcrumbs(["YouTube", "/youtube/"], [title, path])} />
      <PageHero eyebrow={`${series.name}, ${label}`} title={heading[0]} em={heading[1]} sub={sub}>
        <div className="watch">
          <Player id={id} title={title} />
          <nav className="watch-chapters" aria-label="Chapters of the video">
            <h2>In this video</h2>
            <ol>
              {chapters.map(([at, name]) => (
                <li key={at}><a href={`?t=${at}`}><span>{clock(at)}</span>{name}</a></li>
              ))}
            </ol>
          </nav>
        </div>
      </PageHero>

      <section className="section">
        <div className="section-inner">
          <p className="sec-tag">The walk</p>
          <h2 className="sec-h">Your morning <em>at a glance</em></h2>
          <dl className="walk-facts">
            {facts.map(([name, value, text]) => (
              <div key={name}><dt>{name}</dt><dd><strong>{value}</strong>{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      {stops.map((stop) => <Stop key={stop.at} {...stop} />)}
      <Tips tag="With people" {...tips} />
      <Tips tag="Equipment" {...gear} />
      <Tips tag="Good to know" title="Questions about" em="this walk" items={questions.map(({ question, answer }) => ({ title: question, text: answer }))} />

      <section className="section">
        <div className="section-inner tour-row">
          <h2 className="sec-h">Do this walk <em>with our team</em></h2>
          <ul className="tour-links">
            {[
              ["/tours-workshops/photo-tours", "Varanasi photo tours", "The ghats, the river and the old lanes with a local photographer"],
              ["/tours-workshops/workshops", "Photography workshops", "Learn light, people and storytelling with Shivam"],
              ["/gallery/ganges", "Photos of the ghats", "What you can photograph along the river"],
              ["/youtube", "More videos", "Everything we have filmed so far"],
            ].map(([href, name, text]) => (
              <li key={href}>
                <Link href={href}><span><strong>{name}</strong>{text}</span><span aria-hidden="true">→</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction title="Walk these ghats" em="with us." />
    </div>
  );
};

export default VideoPage;
