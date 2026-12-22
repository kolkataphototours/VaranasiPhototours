import React from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/home/content";

const Services = () => (
  <section className="hc-section">
    <div className="hc-inner">
      <div className="hc-header">
        <p className="hc-tag">Tours &amp; Workshops</p>
        <h2 className="hc-heading">Four ways to shoot<br /><em>Varanasi</em></h2>
      </div>
      <div className="hc-grid">
        {services.map(({ title, subtitle, text, image, alt, focus, href }, i) => (
          <div key={href} className="hc-card">
            <span className="hc-card-num">{String(i + 1).padStart(2, "0")}</span>
            <div className="hc-card-img">
              <Image src={image} alt={alt} width={600} height={450} style={{ objectPosition: focus }} sizes="(max-width:600px) 100vw, (max-width:900px) 50vw, 25vw" />
            </div>
            <div className="hc-card-body">
              <h3 className="hc-card-title">{title}</h3>
              <span className="hc-card-subtitle">{subtitle}</span>
              <p className="hc-card-desc">{text}</p>
              <Link href={href} className="hc-card-link" aria-label={`Learn more about ${title}`}>Learn more →</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
