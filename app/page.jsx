import React from "react";
import HeroCarousel from "@/components/Home/HeroCarousel";
import Locations from "@/components/Home/Locations";
import Services from "@/components/Home/Services";
import Brothers from "@/components/Home/Brothers";
import Reviews from "@/components/Home/Reviews";
import Videos from "@/components/Home/Videos";
import CallToAction from "@/components/ui/CallToAction";
import { pageMetadata } from "@/data/site/seo";

export const metadata = {
  ...pageMetadata({
    title: "Varanasi Photo Tours | Photography Tours and Workshops",
    description:
      "Photo tours, workshops and fixer services in Varanasi, led by two brothers born in the city. Photograph the ghats, Ganga Aarti, sadhus and old lanes.",
    path: "/",
  }),
  title: { absolute: "Varanasi Photo Tours | Photography Tours and Workshops" },
};

const Home = () => (
  <>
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
