import React from "react";
import HeroCarousel from "@/components/Home/HeroCarousel";
import Locations from "@/components/Home/Locations";
import Services from "@/components/Home/Services";
import Brothers from "@/components/Home/Brothers";
import Reviews from "@/components/Home/Reviews";
import Videos from "@/components/Home/Videos";
import CallToAction from "@/components/Home/CallToAction";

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
