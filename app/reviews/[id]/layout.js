import { getReview, reviewIds } from "@/data/reviews";
import { pageMetadata } from "@/data/site/seo";

export const dynamicParams = false;

export const generateStaticParams = () => reviewIds.map((id) => ({ id }));

export const generateMetadata = ({ params }) => {
  const { name, text } = getReview(params.id);
  return pageMetadata({ title: `Review by ${name}`, description: text, path: `/reviews/${params.id}/` });
};

export default function Layout({ children }) {
  return children;
}
