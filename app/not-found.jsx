import React from "react";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

export const metadata = { title: "Page not found", robots: { index: false } };

const NotFound = () => (
  <PageHero eyebrow="Page not found" title="This lane leads" em="nowhere." sub="The page you are looking for has moved or does not exist.">
    <div className="page-hero-actions">
      <Link href="/" className="btn-accent">Go to the homepage</Link>
      <Link href="/gallery" className="btn-outline-light">View the gallery</Link>
    </div>
  </PageHero>
);

export default NotFound;
