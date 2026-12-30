import React from "react";
import Link from "next/link";
import VideoGrid from "@/components/ui/VideoGrid";
import { episodePath, episodes, series, thumbnail } from "@/data/youtube";

// The newest YouTube video. It plays on the home page, and the button opens its guide.
const Film = () => {
  const [episode] = episodes;
  const { title, em, text } = episode.home;
  return (
    <section className="section" id="youtube">
      <div className="section-inner tour-row film-row">
        <div className="tour-text">
          <p className="sec-tag">New on YouTube</p>
          <h2 className="sec-h">{title} <em>{em}</em></h2>
          {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="tour-end page-hero-actions">
            <Link href={episodePath(episode)} className="btn-ink">Read the guide →</Link>
            <Link href="/youtube" className="btn-ghost-ink">All our videos</Link>
          </div>
        </div>
        <VideoGrid videos={[{ id: episode.id, label: `${series.name}, ${episode.label}`, title: episode.title, image: thumbnail(episode) }]} />
      </div>
    </section>
  );
};

export default Film;
