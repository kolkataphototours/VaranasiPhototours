import { site } from "@/data/site";

// Search and sharing details for one page. `path` starts and ends with "/".
export const pageMetadata = ({ title, description, path, image }) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [image ?? { url: "/images/share.jpg", width: 1200, height: 630, alt: "Sadhus on a boat in front of the ghats of Varanasi" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image?.url ?? "/images/share.jpg"] },
});

export const tourSeo = {
  "photo-tours": {
    title: "Guided Photo Tours of Varanasi",
    description:
      "Guided photo tours of Varanasi with local photographers. Sunrise on the Ganges, sadhu boat shoots, old lanes and wrestling schools, for all skill levels.",
  },
  workshops: {
    title: "Varanasi Photography Workshops",
    description:
      "Private and group photography workshops in Varanasi. Learn to find a subject, approach people, use light and tell stories, with support on editing and colour.",
  },
  customized: {
    title: "Private Photo Tours in Varanasi & India",
    description:
      "A private Varanasi photography experience, planned around your goals and pace, with personal guidance. Add other places in India if you like.",
  },
  fixers: {
    title: "Photo and Film Fixers in Varanasi",
    description:
      "Local fixers for photographers and filmmakers in Varanasi and across India. Research, permissions, location scouting, translators, drivers and logistics.",
  },
};
