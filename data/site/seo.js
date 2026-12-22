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
    title: "Varanasi Photo Tours: Ghats, Lanes and Villages",
    description:
      "Guided photo tours of Varanasi with local photographers. Sunrise on the Ganges, sadhu boat shoots, dhobi ghats, markets and wrestling schools, for all skill levels.",
  },
  workshops: {
    title: "Photography Workshops in Varanasi with Shivam Pandey",
    description:
      "Private and group photography workshops in Varanasi. Learn to find a subject, approach people, use light and tell stories, with support on editing and colour.",
  },
  customized: {
    title: "Customized Private Photo Tours in Varanasi and India",
    description:
      "Private photo tours of Varanasi and other places in India, planned around your photography goals and pace, with personal guidance throughout.",
  },
  fixers: {
    title: "Photography and Film Fixers in Varanasi, India",
    description:
      "Local fixers for photographers and filmmakers in Varanasi and across India. Research, permissions, location scouting, translators, drivers and logistics.",
  },
};
