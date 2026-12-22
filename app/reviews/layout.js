import { pageMetadata } from "@/data/site/seo";

export const metadata = pageMetadata({
  title: "Reviews from Photographers",
  description:
    "Read and watch what photographers and filmmakers from around the world say about working with Shivam and Shubham Pandey in Varanasi and India.",
  path: "/reviews/",
});

export default function Layout({ children }) {
  return children;
}
