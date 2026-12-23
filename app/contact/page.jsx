import React from "react";
import ContactForm from "@/components/Contact/ContactForm";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { enquiries } from "@/data/places";
import { site } from "@/data/site";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs } from "@/data/site/structured";

const header = {
  image: "/images/contact-page/sadhu-with-oil-lamps-at-night-varanasi.jpg",
  alt: "Sadhu sitting on stone steps lit by oil lamps at night in Varanasi, as people walk past in a blur",
};

export const metadata = pageMetadata({
  title: "Contact and Bookings",
  description:
    "Plan a photo tour, workshop or shoot in Varanasi. Tell us your dates and what you want to photograph, or reach us by phone, email or WhatsApp.",
  path: "/contact/",
  image: { url: header.image, alt: header.alt },
});

const Contact = () => (
  <>
    <JsonLd data={breadcrumbs(["Contact", "/contact/"])} />
    <PageHero
      tall
      {...header}
      focus="68% 22%"
      eyebrow="Get in touch"
      title="Every journey begins with a"
      em="conversation."
      sub="Get in touch with us for any questions. We are always happy to have you and work with you."
    />
    <section className="section">
      <div className="section-inner contact-grid">
        <div>
          <p className="sec-tag">Send a message</p>
          <h2 className="sec-h">Tell us about your <em>plans.</em></h2>
          <ContactForm enquiries={enquiries} />
        </div>
        <aside>
          <p className="footer-col-title">Reach us directly</p>
          <dl className="contact-details">
            <div><dt>Phone</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>Location</dt><dd>{site.location}</dd></div>
            <div><dt>Instagram</dt><dd><a href={site.instagram} target="_blank" rel="noopener noreferrer">@shivam_photofarm</a></dd></div>
            <div><dt>YouTube</dt><dd><a href={site.youtube} target="_blank" rel="noopener noreferrer">@VaranasiPhotoTours</a></dd></div>
          </dl>
          <a href={site.whatsapp} className="btn-accent" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        </aside>
      </div>
    </section>
  </>
);

export default Contact;
