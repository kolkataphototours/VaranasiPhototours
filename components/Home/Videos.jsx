import React from "react";
import VideoGrid from "@/components/ui/VideoGrid";
import { videos } from "@/data/home/content";
import { site } from "@/data/site";

const Videos = () => (
  <section className="section videos-section">
    <div className="section-inner">
      <p className="sec-tag">Video testimonials</p>
      <h2 className="sec-h">From the <em>streets of Varanasi</em></h2>
      <VideoGrid videos={videos} />
      <div className="sec-more">
        <a href={site.youtube} className="btn-ghost-ink" target="_blank" rel="noopener noreferrer">
          Watch more on YouTube →
        </a>
      </div>
    </div>
  </section>
);

export default Videos;
