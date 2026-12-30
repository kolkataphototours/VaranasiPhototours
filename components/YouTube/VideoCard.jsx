import React from "react";
import Link from "next/link";
import { clock, episodePath, thumbnail } from "@/data/youtube";

// One video as a large picture that opens its page.
const VideoCard = ({ episode }) => (
  <Link href={episodePath(episode)} className="video-item">
    <span className="video-item-thumb">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={thumbnail(episode)} alt={`Video: ${episode.title}`} width={1280} height={720} loading="lazy" />
      <span className="video-item-play">
        <span className="video-play-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
        </span>
      </span>
      <span className="video-item-time">{clock(episode.seconds)}</span>
    </span>
    <span className="video-item-ep">{episode.label}</span>
    <span className="video-item-title">{episode.title}</span>
  </Link>
);

export default VideoCard;
