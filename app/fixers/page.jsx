import React from "react";
import TourPage, { tourMetadata } from "@/components/Tours/TourPage";

export const metadata = tourMetadata("fixers");

const Fixers = () => <TourPage id="fixers" />;

export default Fixers;
