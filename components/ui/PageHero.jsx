import React from "react";
import Image from "next/image";

// The dark opening of an inner page. With `image`, the photo fills the background.
// `focus`, such as "15% 50%", is the part to keep in view on a narrow screen.
// `textTop` puts the text at the top of a tall photo instead of the bottom.
// `whole` makes the header taller for an upright photo, so that its full width shows.
// `group` keeps every face in view: the text stands on the sky, or below the photo on smaller screens.
// `sub` is one paragraph, or a list of them.
const PageHero = ({ eyebrow, title, em, sub, image, alt = "", focus, tall = false, textTop = false, whole = false, group = false, children }) => (
  <section className={`page-hero ${tall ? "tall" : ""} ${textTop ? "text-top" : ""} ${whole ? "whole-photo" : ""} ${group ? "group-photo" : ""}`}>
    {image && (
      <div className="page-hero-bg">
        <Image src={image} alt={alt} fill sizes="100vw" preload fetchPriority="high" style={{ objectPosition: focus }} />
      </div>
    )}
    <div className="page-hero-inner">
      <p className="hc-tag">{eyebrow}</p>
      <h1>{title} <em>{em}</em></h1>
      {sub && [sub].flat().map((text) => <p key={text} className="page-hero-sub">{text}</p>)}
      {children}
    </div>
  </section>
);

export default PageHero;
