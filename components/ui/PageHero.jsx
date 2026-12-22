import React from "react";
import Image from "next/image";

// The dark opening of an inner page. With `image`, the photo fills the background.
const PageHero = ({ eyebrow, title, em, sub, image, alt = "", tall = false, children }) => (
  <section className={`page-hero ${tall ? "tall" : ""}`}>
    {image && (
      <div className="page-hero-bg">
        <Image src={image} alt={alt} fill sizes="100vw" preload fetchPriority="high" />
      </div>
    )}
    <div className="page-hero-inner">
      <p className="hc-tag">{eyebrow}</p>
      <h1>{title} <em>{em}</em></h1>
      {sub && <p className="page-hero-sub">{sub}</p>}
      {children}
    </div>
  </section>
);

export default PageHero;
