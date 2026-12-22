"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

// `focus` is the part of the photo that stays in view when a narrow screen crops the sides.
const slides = [
  { src: "/images/home/slider/sadhu-on-boat-varanasi.jpg", focus: "50% 50%", alt: "A sadhu in a tall beaded headdress meditating on a boat on the Ganges in Varanasi" },
  { src: "/images/home/slider/ganga-aarti-priest-varanasi.jpg", focus: "48% 50%", alt: "A priest in orange swinging a flaming lamp during the evening Ganga Aarti" },
  { src: "/images/home/slider/children-in-costume-varanasi.jpg", focus: "78% 30%", alt: "Two children in painted faces and festival costumes beside the Ganges" },
  { src: "/images/home/slider/oil-lamps-on-the-ghat-varanasi.jpg", focus: "18% 50%", alt: "A woman holding an offering beside steps lit with oil lamps at night" },
  { src: "/images/home/slider/sadhu-and-camel-varanasi.jpg", focus: "62% 60%", alt: "A sadhu sitting beside a decorated camel on the sandy river bank, with a rearing horse behind" },
  { src: "/images/home/slider/fires-on-the-ghat-varanasi.jpg", focus: "30% 60%", alt: "Fires burning on a Varanasi ghat at night, reflected in the Ganges" },
];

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
      <h1 className="sr-only">Varanasi photo tours and photography workshops</h1>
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
