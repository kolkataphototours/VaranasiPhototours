import { site } from "@/data/site";
import { personPath, team } from "@/data/team";
import { locations } from "@/data/home/content";
import { serviceKeys, tourPath, tours } from "@/data/tours";
import { tourSeo } from "@/data/site/seo";
import { thumbnail } from "@/data/youtube";
import imageLoader from "@/image-loader";

const abs = (path) => `${site.url}${path}`;
// The full address of the large WebP copy that the pages show.
export const photoUrl = (src) => abs(imageLoader({ src, width: 1920 }));

export const aboutBusiness =
  "Varanasi Photo Tours is a small team of local photographers and filmmakers in Varanasi, India. We lead photo tours, teach photography workshops, plan private photo tours across India, and work as fixers for photographers and film crews.";

export const businessId = abs("/#business");

const personId = (person) => abs(`${personPath(person)}/#person`);
const place = (name) => ({ "@type": "Place", name });

const personData = (person) => {
  const { name, photo, links, seo, award, person: { jobTitle, birthPlace, homeLocation, knowsAbout } } = person;
  const profiles = links.filter(({ label }) => label !== "WhatsApp").map(({ href }) => href);
  return {
    "@type": "Person",
    "@id": personId(person),
    name,
    givenName: name.split(" ")[0],
    familyName: name.split(" ")[1],
    jobTitle,
    description: seo.description,
    url: abs(`${personPath(person)}/`),
    image: photoUrl(photo),
    ...(birthPlace && { birthPlace: place(birthPlace) }),
    ...(homeLocation && { homeLocation: place(homeLocation) }),
    knowsAbout,
    ...(award && { award }),
    ...(profiles.length && { sameAs: profiles }),
    worksFor: { "@id": businessId },
  };
};

const people = team.map(personData);

// On the page of one team member: this page is about that person.
export const profilePage = (person) => ({
  "@type": "ProfilePage",
  url: abs(`${personPath(person)}/`),
  name: person.seo.title,
  mainEntity: personData(person),
  isPartOf: { "@id": abs("/#website") },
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
      founder: { "@id": people[0]["@id"] },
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

export const photoGallery = (name, path, photos, person) => ({
  "@type": "ImageGallery",
  name,
  url: abs(path),
  image: photos.map(({ src, alt }) => ({
    "@type": "ImageObject",
    contentUrl: photoUrl(src),
    caption: alt,
    creditText: person ? person.name : site.name,
    copyrightNotice: person ? person.name : site.name,
    acquireLicensePage: abs("/contact/"),
    creator: person ? { "@type": "Person", "@id": personId(person), name: person.name } : { "@type": "Organization", "@id": businessId, name: site.name },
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

// The page of one video. Each chapter can show as a "key moment" in Google.
export const videoObject = (episode, path) => ({
  "@type": "VideoObject",
  "@id": abs(`${path}#video`),
  name: episode.title,
  description: episode.about,
  thumbnailUrl: [thumbnail(episode)],
  uploadDate: episode.published,
  duration: `PT${Math.floor(episode.seconds / 60)}M${episode.seconds % 60}S`,
  embedUrl: `https://www.youtube-nocookie.com/embed/${episode.id}`,
  sameAs: `https://www.youtube.com/watch?v=${episode.id}`,
  url: abs(path),
  inLanguage: "en",
  creator: { "@id": people[0]["@id"] },
  publisher: { "@id": businessId },
  contentLocation: place("Varanasi, India"),
  hasPart: episode.chapters.map(([start, name], i) => ({
    "@type": "Clip",
    name,
    startOffset: start,
    endOffset: episode.chapters[i + 1]?.[0] ?? episode.seconds,
    url: abs(`${path}?t=${start}`),
  })),
});

export const review = ({ name, full }) => ({
  "@type": "Review",
  author: { "@type": "Person", name },
  reviewBody: full,
  itemReviewed: { "@id": businessId, "@type": "LocalBusiness", name: site.name },
});
