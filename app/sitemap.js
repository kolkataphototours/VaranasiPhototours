import { locations, services } from "@/data/home/content";
import { slides } from "@/data/home/slides";
import { galleryHeader, galleryPhotos, locationPhotos } from "@/data/photos";
import { getReview, reviewIds } from "@/data/reviews";
import { reviewsPage } from "@/data/reviews/page";
import { places } from "@/data/places";
import { site } from "@/data/site";
import { photoUrl } from "@/data/site/structured";
import { personPath, team } from "@/data/team";
import { cardPhoto, photosFor, serviceKeys, tourKeys, tourPath, tours } from "@/data/tours";

export const dynamic = "force-static";

// `photos` lists the pictures on the page, so image search finds them all.
const page = (path, photos = []) => ({
  url: `${site.url}${path}/`,
  images: [...new Set(photos)].map(photoUrl),
});
const sources = (photos) => photos.map(({ src }) => src);

export default function sitemap() {
  return [
    page("", [...sources(slides), ...[...locations, ...services].map(({ image }) => image)]),
    page("/tours-workshops", tourKeys.map((key) => cardPhoto(key).src)),
    ...serviceKeys.map((key) => page(tourPath(key), [tours[key].hero.image, tours[key].intro.image, ...(tours[key].places ? places.map(({ image }) => image) : []), ...sources(photosFor(key))])),
    page("/gallery", sources([galleryHeader, ...galleryPhotos])),
    ...locations.map(({ slug }) => page(`/gallery/${slug}`, sources(locationPhotos[slug]))),
    page("/reviews", [reviewsPage.hero.image]),
    ...reviewIds.map((id) => page(`/reviews/${id}`, sources(getReview(id).pics))),
    page("/about", ["/images/team/varanasi-photo-tours-team-with-cameras-on-the-ghats.jpg", ...team.map(({ photo }) => photo)]),
    ...team.map((person) => page(personPath(person), [person.header.image, person.intro.image, person.photo])),
    page("/contact", ["/images/contact-page/sadhu-with-oil-lamps-at-night-varanasi.jpg"]),
    page("/privacy"),
  ];
}
