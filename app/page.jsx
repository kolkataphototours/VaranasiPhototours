import React from "react";
import HeroCarousel from "@/components/Home/HeroCarousel";
import Locations from "@/components/Home/Locations";
import Services from "@/components/Home/Services";
import Film from "@/components/Home/Film";
import Team from "@/components/Home/Team";
import Reviews from "@/components/Home/Reviews";
import Videos from "@/components/Home/Videos";
import Faqs from "@/components/Home/Faqs";
import CallToAction from "@/components/ui/CallToAction";
import { pageMetadata } from "@/data/site/seo";

export const metadata = {
  ...pageMetadata({
    title: "Varanasi Photo Tours | Photography Tours and Workshops",
    description:
      "Photo tours, workshops and fixer services in Varanasi, led by a team of local photographers. Photograph the ghats, Ganga Aarti, sadhus and old lanes.",
    path: "/",
  }),
  title: { absolute: "Varanasi Photo Tours | Photography Tours and Workshops" },
};

const Home = () => (
  <div className="page">
    <HeroCarousel />
    <Locations />
    <Services />
    <Film />
    <Team />
    <Reviews />
    <Videos />
    <Faqs />
    <CallToAction form />
  </div>
);

export default Home;
