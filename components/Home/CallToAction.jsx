import React from "react";
import Link from "next/link";

const CallToAction = () => (
  <section className="cta-section">
    <h2 className="cta-h">Ready to shoot<br /><em>Varanasi</em>?</h2>
    <p className="cta-sub">
      Whether you are a first-time visitor or a seasoned photographer, get in touch and let us build something
      meaningful together.
    </p>
    <div className="cta-row">
      <Link href="/contact" className="btn-amber">Get in touch</Link>
      <Link href="/tours-workshops" className="btn-outline-light">View all tours</Link>
    </div>
  </section>
);

export default CallToAction;
