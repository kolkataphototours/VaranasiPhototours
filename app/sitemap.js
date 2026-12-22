import { tourKeys } from "@/data/tours";
import { locations } from "@/data/home/content";
import { reviewIds } from "@/data/reviews";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap() {
  return [
    "",
    "/tours-workshops",
    ...tourKeys.map((key) => `/tours-workshops/${key}`),
    "/gallery",
    ...locations.map(({ slug }) => `/gallery/${slug}`),
    "/reviews",
    ...reviewIds.map((id) => `/reviews/${id}`),
    "/about",
    "/contact",
  ].map((path) => ({ url: `${site.url}${path}/` }));
}
