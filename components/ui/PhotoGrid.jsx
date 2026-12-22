"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

// A grid of photos. Clicking one opens it large, with arrows and arrow keys to browse.
// The descriptions are only for search engines and screen readers, so they never show on the page.
// `eager`: how many photos load at once, for grids near the top of a page.
// Photos with a `ratio` (width divided by height) show whole, in rows of equal height. Others are cropped to 4:3.
// `children` go after the last photo.
const PhotoGrid = ({ photos, eager = 0, children }) => {
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const isOpen = index !== null;
  const step = (by) => setIndex((i) => (i + by + photos.length) % photos.length);

  useEffect(() => {
    if (isOpen && !dialog.current.open) dialog.current.showModal();
  }, [isOpen]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };

  return (
    <>
      <div className={photos[0].ratio ? "photo-rows" : "photo-grid"}>
        {photos.map(({ src, alt, focus, ratio }, i) => (
          <button key={src} type="button" className="photo-item" style={ratio && { "--ratio": ratio }} aria-label={`Enlarge: ${alt}`} onClick={() => setIndex(i)}>
            <Image src={src} alt={alt} width={800} height={ratio ? Math.round(800 / ratio) : 600} style={{ objectPosition: focus }} sizes={ratio > 1 ? "(max-width:600px) 94vw, (max-width:960px) 60vw, 480px" : ratio ? "(max-width:600px) 50vw, 300px" : "(max-width:960px) 50vw, 400px"} loading={i < eager ? "eager" : "lazy"} fetchPriority={i < Math.min(eager, 1) ? "high" : undefined} />
          </button>
        ))}
        {children}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        {isOpen && (
          <>
            <button type="button" className="video-dialog-close" onClick={() => dialog.current.close()}>× Close</button>
            <div className="lightbox-photo">
              <Image key={photos[index].src} src={photos[index].src} alt={photos[index].alt} fill sizes="100vw" />
            </div>
            <div className="lightbox-bar">
              <button type="button" className="carousel-arrow" aria-label="Previous photo" onClick={() => step(-1)}>←</button>
              <p>{index + 1} / {photos.length}</p>
              <button type="button" className="carousel-arrow" aria-label="Next photo" onClick={() => step(1)}>→</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
};

export default PhotoGrid;
