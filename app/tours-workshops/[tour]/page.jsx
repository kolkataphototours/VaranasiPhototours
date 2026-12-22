import React from "react";
import TourPage, { tourMetadata } from "@/components/Tours/TourPage";
import { tourKeys } from "@/data/tours";

export const dynamicParams = false;
export const generateStaticParams = () => tourKeys.map((tour) => ({ tour }));
export const generateMetadata = async ({ params }) => tourMetadata((await params).tour);

const Page = async ({ params }) => <TourPage id={(await params).tour} />;

export default Page;
