import { site } from "@/data/site";
import { team } from "@/data/team";

const abs = (path) => `${site.url}${path}`;
export const businessId = abs("/#business");

const people = team.map(({ id, name, role, photo, links }) => {
  const instagram = links.find(({ label }) => label === "Instagram");
  return {
    "@type": "Person",
    "@id": abs(`/#${id}`),
    name,
    jobTitle: role,
    url: abs(`/about/#${id}`),
    image: abs(photo),
    ...(instagram && { sameAs: [instagram.href] }),
    worksFor: { "@id": businessId },
  };
});

// On every page: who runs the business, and where.
export const businessData = {
  "@graph": [
    {
      "@type": ["LocalBusiness", "Organization"],
      "@id": businessId,
      name: site.name,
      url: abs("/"),
      logo: abs("/images/logo/varanasi-photo-tours-logo.png"),
      image: abs("/images/share.jpg"),
      description: "Photo tours, photography workshops and fixer services in Varanasi and across India.",
      telephone: site.phone,
      address: { "@type": "PostalAddress", addressLocality: "Varanasi", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
      areaServed: { "@type": "Country", name: "India" },
      contactPoint: { "@type": "ContactPoint", telephone: site.phone, contactType: "bookings", url: abs("/contact/") },
      founder: { "@id": abs("/#shivam") },
      employee: people.slice(1).map((person) => ({ "@id": person["@id"] })),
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

export const faqPage = (faqs) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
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
  name: `${tour.hero.title} ${tour.hero.em}`,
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
