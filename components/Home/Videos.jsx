"use client";
import React, { useEffect, useRef, useState } from "react";
import { videos } from "@/data/home/content";
import { site } from "@/data/site";

const Videos = () => {
  const [playing, setPlaying] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (playing) dialog.current.showModal();
  }, [playing]);

  return (
    <section className="section videos-section">
      <div className="section-inner">
        <p className="sec-tag">Video testimonials</p>
        <h2 className="sec-h">From the <em>streets of Varanasi</em></h2>
        <div className="videos-grid">
          {videos.map((video) => (
            <button key={video.id} type="button" className="video-item" onClick={() => setPlaying(video)}>
              <span className="video-item-thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" />
                <span className="video-item-play">
                  <span className="video-play-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                </span>
              </span>
              <span className="video-item-ep">{video.label}</span>
              <span className="video-item-title">{video.title}</span>
            </button>
          ))}
        </div>
        <div className="sec-more">
          <a href={site.youtube} className="btn-ghost-ink" target="_blank" rel="noopener noreferrer">
            Watch more on YouTube →
          </a>
        </div>
      </div>

      <dialog
        ref={dialog}
        className="video-dialog"
        aria-label={playing?.title}
        onClose={() => setPlaying(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <button type="button" className="video-dialog-close" onClick={() => dialog.current.close()}>✕ Close</button>
        {playing && (
          <iframe
            src={`https://www.youtube.com/embed/${playing.id}?autoplay=1&rel=0`}
            title={playing.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </dialog>
    </section>
  );
};

export default Videos;
