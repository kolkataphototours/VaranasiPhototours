import { pageMetadata } from "@/data/site/seo";

export const metadata = pageMetadata({
  title: "More Reviews from Photographers",
  description:
    "More reviews from photographers who have toured, learned and worked with Shivam and Shubham Pandey in India.",
  path: "/reviews/moreReviews/",
});

export default function Layout({ children }) {
  return children;
}
