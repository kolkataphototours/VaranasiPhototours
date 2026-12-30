import React from "react";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Playlist from "@/components/Tours/Playlist";
import VideoCard from "@/components/YouTube/VideoCard";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs } from "@/data/site/structured";
import { tours } from "@/data/tours";
import { episodes, series } from "@/data/youtube";

export const metadata = pageMetadata({
  title: "Varanasi Photography Videos",
  description:
    "Watch our YouTube videos about photographing Varanasi: the ghats, the morning aarti, portraits and street photography, each with a written guide by our team.",
  path: "/youtube/",
});

const YouTube = () => (
  <div className="page">
    <JsonLd data={breadcrumbs(["YouTube", "/youtube/"])} />
    <PageHero
      eyebrow="YouTube"
      title="Photograph Varanasi with us," em="on YouTube"
      sub="We film our photo walks in Varanasi, so that you can see how we work before you come. Each film in the new series gets a written guide with the route, the timing and the camera settings."
    >
      <div className="page-hero-actions">
        <a href={series.channel} className="btn-light" target="_blank" rel="noopener noreferrer">Subscribe on YouTube</a>
      </div>
    </PageHero>
    <section className="section">
      <div className="section-inner">
        <p className="sec-tag">New series</p>
        <h2 className="sec-h">Photographing Varanasi <em>with Shivam</em></h2>
        <p className="sec-intro film-intro">Five films from one of the oldest cities in India. The first one is here, and four more are on the way.</p>
        <div className={episodes.length > 1 ? "videos-grid" : "film-one"}>
          {episodes.map((episode) => <VideoCard key={episode.id} episode={episode} />)}
        </div>
      </div>
    </section>
    <Playlist {...tours.workshops.playlist} />
    <CallToAction title="Walk these ghats" em="with us." />
  </div>
);

export default YouTube;
