import { site } from "@/data/site";
import { team } from "@/data/team";
import { locations } from "@/data/home/content";
import { serviceKeys, tourPath, tours } from "@/data/tours";
import { tourSeo } from "@/data/site/seo";
import imageLoader from "@/image-loader";

const abs = (path) => `${site.url}${path}`;
// The full address of the large WebP copy that the pages show.
export const photoUrl = (src) => abs(imageLoader({ src, width: 1920 }));

export const aboutBusiness =
  "Varanasi Photo Tours is a small team of local photographers and filmmakers in Varanasi, India. We lead photo tours, teach photography workshops, plan private photo tours across India, and work as fixers for photographers and film crews.";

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
      description: aboutBusiness,
      telephone: site.phone,
      email: site.email,
      address: { "@type": "PostalAddress", addressLocality: "Varanasi", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
      areaServed: [{ "@type": "City", name: "Varanasi" }, { "@type": "Country", name: "India" }],
      knowsAbout: ["Photo tours", "Photography workshops", "Street photography", "Travel photography", "Photo and film fixing", ...locations.map(({ name }) => name)],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Photo tours, workshops and services",
        itemListElement: serviceKeys.map((key) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: `${tours[key].hero.title} ${tours[key].hero.em}`, description: tourSeo[key].description, url: abs(`${tourPath(key)}/`) },
        })),
      },
      contactPoint: { "@type": "ContactPoint", telephone: site.phone, email: site.email, contactType: "bookings", url: abs("/contact/") },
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
  image: photos.map(({ src, alt }) => ({
    "@type": "ImageObject",
    contentUrl: photoUrl(src),
    caption: alt,
    creditText: site.name,
    copyrightNotice: site.name,
    acquireLicensePage: abs("/contact/"),
    creator: { "@type": "Organization", "@id": businessId, name: site.name },
  })),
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
