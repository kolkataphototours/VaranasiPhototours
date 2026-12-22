import React from "react";
import VideoGrid from "@/components/ui/VideoGrid";

// A card with a few videos from a YouTube playlist. They play on the page; the buttons open YouTube.
const Playlist = ({ tag, title, em, text, url, channel, videos }) => (
  <section className="section" id="videos">
    <div className="section-inner playlist-card tour-row">
      <div className="tour-text">
        <p className="sec-tag">{tag}</p>
        <h2 className="sec-h">{title} <em>{em}</em></h2>
        <p>{text}</p>
        <div className="tour-end page-hero-actions">
          <a href={url} className="btn-ink" target="_blank" rel="noopener noreferrer">Watch the full playlist →</a>
          <a href={channel} className="btn-ghost-ink" target="_blank" rel="noopener noreferrer">Shivam on YouTube</a>
        </div>
      </div>
      <VideoGrid videos={videos} />
    </div>
  </section>
);

export default Playlist;
