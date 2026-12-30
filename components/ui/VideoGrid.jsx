"use client";
import React, { useEffect, useRef, useState } from "react";

// Video thumbnails. `image` is a larger picture for a video that stands alone. YouTube itself only loads when someone presses play.
const VideoGrid = ({ videos }) => {
  const [playing, setPlaying] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (playing) dialog.current.showModal();
  }, [playing]);

  return (
    <>
      <div className={videos.length > 1 ? "videos-grid" : "video-single"}>
        {videos.map((video) => (
          <button key={video.id} type="button" className="video-item" onClick={() => setPlaying(video)}>
            <span className="video-item-thumb">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={video.image ?? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt={`Video: ${video.title}`} loading="lazy" />
              <span className="video-item-play">
                <span className="video-play-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                </span>
              </span>
            </span>
            {video.label && <span className="video-item-ep">{video.label}</span>}
            <span className="video-item-title">{video.title}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="video-dialog"
        aria-label={playing?.title}
        onClose={() => setPlaying(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <button type="button" className="video-dialog-close" onClick={() => dialog.current.close()}>× Close</button>
        {playing && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1&rel=0`}
            title={playing.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
      </dialog>
    </>
  );
};

export default VideoGrid;
