import React from "react";
import Link from "next/link";

const CallToAction = ({
  title = "Ready to shoot",
  em = "Varanasi?",
  text = "Whether you are a first-time visitor or a seasoned photographer, get in touch and let us build something meaningful together.",
  second = { href: "/tours-workshops", label: "View all tours" },
}) => (
  <section className="cta-section">
    <h2 className="cta-h">{title}<br /><em>{em}</em></h2>
    <p className="cta-sub">{text}</p>
    <div className="cta-row">
      <Link href="/contact" className="btn-amber">Get in touch</Link>
      <Link href={second.href} className="btn-outline-light">{second.label}</Link>
    </div>
  </section>
);

export default CallToAction;
