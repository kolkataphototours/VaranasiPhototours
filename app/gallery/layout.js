import { pageMetadata } from "@/data/site/seo";

export const metadata = pageMetadata({
  title: "Photo Gallery",
  description:
    "Photographs from Varanasi Photo Tours: life on the Ganges, sadhus, streets, rituals and people across Varanasi and India.",
  path: "/gallery/",
});

export default function Layout({ children }) {
  return children;
}
