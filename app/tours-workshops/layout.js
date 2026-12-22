import { pageMetadata } from "@/data/site/seo";

export const metadata = pageMetadata({
  title: "Photo Tours and Workshops in Varanasi",
  description:
    "Compare photo tours, workshops, customized trips and fixer services in Varanasi and across India, led by brothers Shivam and Shubham Pandey.",
  path: "/tours-workshops/",
});

export default function Layout({ children }) {
  return children;
}
