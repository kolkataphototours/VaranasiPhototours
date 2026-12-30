"use client";
import React, { useEffect, useRef, useState } from "react";

// The YouTube player on the page of one video. It is on the page from the start, because Google only lists a video it can see there.
// Every link to "?t=64" on the page plays the video from that second, and so does an address that ends that way.
const Player = ({ id, title }) => {
  const [start, setStart] = useState(null);
  const frame = useRef(null);

  useEffect(() => {
    const t = parseInt(new URLSearchParams(window.location.search).get("t"), 10);
    if (t > 0) setStart({ t, play: false });

    const onClick = (e) => {
      const link = e.target.closest?.('a[href^="?t="]');
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      setStart({ t: parseInt(link.getAttribute("href").slice(3), 10), play: true, click: e.timeStamp });
      frame.current.scrollIntoView({ block: "center" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="watch-player" ref={frame}>
      <iframe
        key={start ? `${start.t}-${start.click}` : "start"}
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0${start ? `&start=${start.t}` : ""}${start?.play ? "&autoplay=1" : ""}`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
};

export default Player;
