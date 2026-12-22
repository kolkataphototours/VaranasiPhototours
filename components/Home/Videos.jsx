import React from "react";
import VideoGrid from "@/components/ui/VideoGrid";
import { videos } from "@/data/home/content";
import { site } from "@/data/site";

const Videos = () => (
  <section className="section videos-section">
    <div className="section-inner">
      <div className="hr-head">
        <h2 className="sec-h">From the <em>streets of Varanasi</em></h2>
        <a href={site.youtube} className="btn-ghost-ink" target="_blank" rel="noopener noreferrer">
          Watch more on YouTube →
        </a>
      </div>
      <VideoGrid videos={videos} />
    </div>
  </section>
);

export default Videos;
