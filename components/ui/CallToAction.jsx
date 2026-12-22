import React from "react";
import Link from "next/link";
import ContactForm from "@/components/Contact/ContactForm";

const CallToAction = ({
  title = "Ready to shoot in",
  em = "Varanasi?",
  text = "Tell us when you are coming and what you dream of photographing. First trip to India or tenth, beginner or professional, you are welcome here, and we will help you plan it.",
  second = { href: "/tours-workshops", label: "View all tours" },
  form = false, // Shows a short message form instead of the buttons.
}) => (
  <section className={`cta-section ${form ? "cta-with-form" : ""}`}>
    <h2 className="cta-h">{title}{form ? " " : <br />}<em>{em}</em></h2>
    <p className="cta-sub">{text}</p>
    {form ? (
      <ContactForm short />
    ) : (
      <div className="cta-row">
        <Link href="/contact" className="btn-amber">Get in touch</Link>
        <Link href={second.href} className="btn-outline-light">{second.label}</Link>
      </div>
    )}
  </section>
);

export default CallToAction;
