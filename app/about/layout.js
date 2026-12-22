import { pageMetadata } from "@/data/site/seo";

export const metadata = pageMetadata({
  title: "About Shivam and Shubham Pandey",
  description:
    "Meet the brothers behind Varanasi Photo Tours. Born in Varanasi, Shivam is a photographer and tour leader, and Shubham a tour guide and filming fixer.",
  path: "/about/",
});

export default function Layout({ children }) {
  return children;
}
