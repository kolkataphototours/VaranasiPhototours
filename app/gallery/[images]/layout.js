import { locations } from "@/data/home/content";
import { pageMetadata } from "@/data/site/seo";

export const dynamicParams = false;

export const generateStaticParams = () => locations.map(({ slug }) => ({ images: slug }));

export const generateMetadata = ({ params }) => {
  const { name, text, image } = locations.find(({ slug }) => slug === params.images);
  return pageMetadata({
    title: `${name} Photography in Varanasi`,
    description: `${text} See photographs from our Varanasi photo tours.`,
    path: `/gallery/${params.images}/`,
    image: { url: image, alt: `${name} in Varanasi` },
  });
};

export default function Layout({ children }) {
  return children;
}
