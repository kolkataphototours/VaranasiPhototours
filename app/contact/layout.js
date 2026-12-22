import { pageMetadata } from "@/data/site/seo";

export const metadata = pageMetadata({
  title: "Contact and Bookings",
  description:
    "Plan a photo tour, workshop or shoot in Varanasi. Send us a message or reach us on WhatsApp.",
  path: "/contact/",
});

export default function Layout({ children }) {
  return children;
}
