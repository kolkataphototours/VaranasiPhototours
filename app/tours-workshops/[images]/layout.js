import { tourPages } from "@/components/Tours/Data";
import { pageMetadata, tourSeo } from "@/data/site/seo";

export const dynamicParams = false;

export const generateStaticParams = () => Object.keys(tourPages).map((images) => ({ images }));

export const generateMetadata = ({ params }) =>
  pageMetadata({ ...tourSeo[params.images], path: `/tours-workshops/${params.images}/` });

export default function Layout({ children }) {
  return children;
}
