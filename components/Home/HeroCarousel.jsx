"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { slides } from "@/data/home/slides";

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  // Only the first photo loads with the page. Each later one loads just before its turn.
  const [requested, setRequested] = useState([0]);
  const go = (index) => setCurrent((index + slides.length) % slides.length);

  useEffect(() => {
    const upcoming = (current + 1) % slides.length;
    setRequested((list) => [...new Set([...list, current])]);
    const timer = setTimeout(() => setRequested((list) => [...new Set([...list, upcoming])]), 1000);
    return () => clearTimeout(timer);
  }, [current]);

  // Restarts whenever the slide changes, so a click always gets the full interval.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => go(current + 1), 3500);
    return () => clearTimeout(timer);
  }, [current]);

  return (
    <section className="hero" aria-label="Photographs of Varanasi">
      <div className="carousel">
        {slides.map(({ src, alt, focus }, i) => (
          <div key={alt} className={`carousel-slide ${i === current ? "active" : ""}`} aria-hidden={i !== current}>
            {requested.includes(i) && (
              <Image src={src} alt={alt} fill sizes="100vw" style={{ objectPosition: focus }} quality={70} preload={i === 0} fetchPriority={i === 0 ? "high" : undefined} />
            )}
          </div>
        ))}
      </div>
      <div className="hero-vignette" />
      {/* Stays on every photo, so the button never disappears while someone reads. */}
      <div className="hero-text">
        <h1>Photo tours and workshops in Varanasi</h1>
        <Link href="/contact" className="btn-light">Plan your trip</Link>
      </div>
      <button type="button" className="carousel-arrow prev" aria-label="Previous photo" onClick={() => go(current - 1)}>←</button>
      <button type="button" className="carousel-arrow next" aria-label="Next photo" onClick={() => go(current + 1)}>→</button>
      <div className="carousel-dots">
        {slides.map(({ alt }, i) => (
          <button
            key={alt}
            type="button"
            className={`carousel-dot ${i === current ? "active" : ""}`}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === current}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
