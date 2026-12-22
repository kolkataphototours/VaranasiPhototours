import { tourPages } from "@/components/Tours/Data";
import { locations } from "@/data/home/content";
import { reviewIds } from "@/data/reviews";
import { site } from "@/data/site";

export default function sitemap() {
  return [
    "",
    "/tours-workshops",
    ...Object.keys(tourPages).map((key) => `/tours-workshops/${key}`),
    "/gallery",
    ...locations.map(({ slug }) => `/gallery/${slug}`),
    "/reviews",
    "/reviews/moreReviews",
    ...reviewIds.map((id) => `/reviews/${id}`),
    "/about",
    "/contact",
  ].map((path) => ({ url: `${site.url}${path}/` }));
}
