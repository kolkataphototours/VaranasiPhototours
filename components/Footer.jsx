import React from "react";
import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";
import { site } from "@/data/site";

const socials = [
  { href: site.instagram, label: "Instagram", icon: "instagram" },
  { href: site.facebook, label: "Facebook", icon: "facebook" },
  { href: site.youtube, label: "YouTube", icon: "youtube" },
  { href: site.whatsapp, label: "WhatsApp", icon: "whatsapp" },
];

const Footer = () => (
  <>
    <div className="contact-strip">
      <p className="contact-strip-text">{site.location}</p>
      <div className="contact-info">
        <span className="contact-item">
          <a href={site.phoneHref}>{site.phone}</a>
        </span>
        <span className="contact-item">
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </span>
        <span className="contact-item">
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        </span>
      </div>
    </div>

    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-col">
          <img className="footer-logo" src="/images/logo/varanasi-photo-tours-logo.svg?v=2" alt={site.name} width={1080} height={556} loading="lazy" />
          <p className="footer-tagline">
            Sister company of{" "}
            <a href={site.sisterSite} target="_blank" rel="noopener noreferrer">Kolkata Photo Tours</a>
          </p>
          <div className="footer-socials">
            {socials.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                className="footer-social-btn"
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <BrandIcon name={icon} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <p className="footer-col-title">Experiences</p>
          <ul className="footer-col-links">
            <li><Link href="/tours-workshops/photo-tours">Photo Tours</Link></li>
            <li><Link href="/tours-workshops/workshops">Workshops</Link></li>
            <li><Link href="/fixers">Fixers</Link></li>
            <li><Link href="/tours-workshops/customized">Customized Tours</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <p className="footer-col-title">Content</p>
          <ul className="footer-col-links">
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/reviews">Reviews</Link></li>
            <li><a href={site.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>
            <li><Link href="/about">About Us</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <p className="footer-col-title">Contact</p>
          <div className="footer-contact-item">
            <span className="footer-contact-label">Phone</span>
            <a className="footer-contact-val" href={site.phoneHref}>{site.phone}</a>
          </div>
          <div className="footer-contact-item">
            <span className="footer-contact-label">Email</span>
            <a className="footer-contact-val" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div className="footer-contact-item">
            <span className="footer-contact-label">Location</span>
            <span className="footer-contact-val">{site.location}</span>
          </div>
          <Link href="/contact" className="btn-accent">Book a Tour →</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">© {new Date().getFullYear()} {site.name}. All rights reserved. <Link href="/privacy">Privacy</Link></p>
      </div>
    </footer>

    <a
      href={site.whatsapp}
      className="wa-float"
      aria-label="Chat on WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
    >
      <BrandIcon name="whatsapp" />
    </a>
  </>
);

export default Footer;
