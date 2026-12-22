import React from "react";
import HeroCarousel from "@/components/Home/HeroCarousel";
import Locations from "@/components/Home/Locations";
import Services from "@/components/Home/Services";
import Brothers from "@/components/Home/Brothers";
import Reviews from "@/components/Home/Reviews";
import Videos from "@/components/Home/Videos";
import CallToAction from "@/components/Home/CallToAction";
import { site } from "@/data/site";
import { pageMetadata } from "@/data/site/seo";

export const metadata = {
  ...pageMetadata({
    title: "Varanasi Photo Tours | Photography Tours and Workshops",
    description:
      "Photo tours, workshops and fixer services in Varanasi, led by two brothers born in the city. Photograph the ghats, Ganga Aarti, sadhus and old lanes, at any skill level.",
    path: "/",
  }),
  title: { absolute: "Varanasi Photo Tours | Photography Tours and Workshops" },
};

// Tells search engines who runs the business and where.
const businessData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  image: `${site.url}/images/share.jpg`,
  description: "Photo tours, photography workshops and fixer services in Varanasi and across India.",
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Varanasi",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  founder: [
    { "@type": "Person", name: "Shivam Pandey", jobTitle: "Photographer and tour leader" },
    { "@type": "Person", name: "Shubham Pandey", jobTitle: "Tour guide and filming fixer" },
  ],
  sameAs: [site.instagram, site.facebook, site.youtube],
};

const Home = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }} />
    <HeroCarousel />
    <Locations />
    <Services />
    <Brothers />
    <Reviews />
    <Videos />
    <CallToAction />
  </>
);

export default Home;
