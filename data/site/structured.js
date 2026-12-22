import { site } from "@/data/site";

const abs = (path) => `${site.url}${path}`;
export const businessId = abs("/#business");

const people = [
  { "@type": "Person", "@id": abs("/#shivam"), name: "Shivam Pandey", jobTitle: "Photographer and tour leader", url: abs("/about/"), image: abs("/images/about/shivam-profile-picture.jpg"), sameAs: [site.instagram], worksFor: { "@id": businessId } },
  { "@type": "Person", "@id": abs("/#shubham"), name: "Shubham Pandey", jobTitle: "Tour guide and filming fixer", url: abs("/about/"), image: abs("/images/about/shubham-profile-picture.jpg"), sameAs: ["https://www.instagram.com/shubhxfilms/"], worksFor: { "@id": businessId } },
];

// On every page: who runs the business, and where.
export const businessData = {
  "@graph": [
    {
      "@type": ["LocalBusiness", "Organization"],
      "@id": businessId,
      name: site.name,
      alternateName: "Varanasi Photo Tours", // the spelling many people search for
      url: abs("/"),
      logo: abs("/images/logo/varanasi-phototours-logo.png"),
      image: abs("/images/share.jpg"),
      description: "Photo tours, photography workshops and fixer services in Varanasi and across India.",
      telephone: site.phone,
      address: { "@type": "PostalAddress", addressLocality: "Varanasi", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
      areaServed: { "@type": "Country", name: "India" },
      contactPoint: { "@type": "ContactPoint", telephone: site.phone, contactType: "bookings", url: abs("/contact/") },
      founder: people.map((person) => ({ "@id": person["@id"] })),
      sameAs: [site.instagram, site.facebook, site.youtube],
    },
    ...people,
    { "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: site.name, publisher: { "@id": businessId }, inLanguage: "en" },
  ],
};

// `trail` lists the pages above this one and then the page itself, as [name, path].
export const breadcrumbs = (...trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...trail].map(([name, path], i) => ({
    "@type": "ListItem", position: i + 1, name, item: abs(path),
  })),
});

export const photoGallery = (name, path, photos) => ({
  "@type": "ImageGallery",
  name,
  url: abs(path),
  image: photos.map(({ src, alt }) => ({ "@type": "ImageObject", contentUrl: abs(src), caption: alt, creditText: site.name, creator: { "@id": businessId } })),
});

export const tourService = (tour, seo, path) => ({
  "@type": "Service",
  name: tour.name,
  serviceType: tour.name,
  description: seo.description,
  url: abs(path),
  image: abs(tour.hero.image),
  areaServed: ["Varanasi", "India"].map((name) => ({ "@type": "Place", name })),
  provider: { "@id": businessId },
});

export const review = ({ name, full }) => ({
  "@type": "Review",
  author: { "@type": "Person", name },
  reviewBody: full,
  itemReviewed: { "@id": businessId, "@type": "LocalBusiness", name: site.name },
});
