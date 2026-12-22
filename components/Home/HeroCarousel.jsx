"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import one from "./assets/1.jpg";
import two from "./assets/2.jpg";
import three from "./assets/3.jpg";
import four from "./assets/4.jpg";
import five from "./assets/5.jpg";

const slides = [
  { src: five, alt: "A rowing boat among gulls on the Ganges at dusk" },
  { src: three, alt: "A priest raising a flaming lamp during the Ganga Aarti" },
  { src: four, alt: "Two sadhus in a boat with the lit ghats of Varanasi behind them" },
  { src: two, alt: "A man in a yellow shawl praying beside the Ganges" },
  { src: one, alt: "A sadhu in yellow on a boat in front of the ghats" },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  // Only the first photo loads with the page. Each later one loads just before its turn.
  const [requested, setRequested] = useState([0]);
  const go = (index) => setCurrent((index + slides.length) % slides.length);

  useEffect(() => {
    const upcoming = (current + 1) % slides.length;
    setRequested((list) => [...new Set([...list, current])]);
    const timer = setTimeout(() => setRequested((list) => [...new Set([...list, upcoming])]), 2000);
    return () => clearTimeout(timer);
  }, [current]);

  // Restarts whenever the slide changes, so a click always gets the full interval.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => go(current + 1), 5000);
    return () => clearTimeout(timer);
  }, [current]);

  return (
    <section className="hero" aria-label="Photographs of Varanasi">
      <h1 className="sr-only">Varanasi Photo Tours</h1>
      <div className="carousel">
        {slides.map(({ src, alt }, i) => (
          <div key={alt} className={`carousel-slide ${i === current ? "active" : ""}`} aria-hidden={i !== current}>
            {requested.includes(i) && (
              <Image src={src} alt={alt} fill sizes="100vw" quality={70} priority={i === 0} />
            )}
          </div>
        ))}
      </div>
      <div className="hero-vignette" />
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
