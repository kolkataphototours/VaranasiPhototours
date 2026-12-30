import { faqs } from "@/data/home/faqs";
import { locations } from "@/data/home/content";
import { places } from "@/data/places";
import { site } from "@/data/site";
import { tourSeo } from "@/data/site/seo";
import { aboutBusiness } from "@/data/site/structured";
import { personPath, team } from "@/data/team";
import { episodePath, episodes } from "@/data/youtube";
import { serviceKeys, tourPath, tours } from "@/data/tours";

export const dynamic = "force-static";

const link = (name, path, text) => `- [${name}](${site.url}${path}): ${text}`;

// A plain text summary of the website, for AI assistants that look for /llms.txt.
export function GET() {
  return new Response(`# ${site.name}

> ${aboutBusiness}

- Location: ${site.location}
- Phone and WhatsApp: ${site.phone}
- Email: ${site.email}
- Tour hours: 6:00 to 9:30 am and 2:00 to 5:30 pm, with a break in between. For the Ganga Aarti, after sunset, we stay later.
- Best months: September to April
- Tours: private, or in a group by pre-booking
- Price: on request
- Contact and bookings: ${site.url}/contact/

## Tours and services

${serviceKeys.map((key) => link(tours[key].name, `${tourPath(key)}/`, tourSeo[key].description)).join("\n")}

## Places to photograph in Varanasi

${locations.map(({ name, slug, text }) => link(name, `/gallery/${slug}/`, text)).join("\n")}

## Multi-day photo tours across India

${places.map(({ name, text }) => `- ${name}: ${text}`).join("\n")}

## Videos with a written guide

${episodes.map((episode) => link(episode.title, `${episodePath(episode)}/`, episode.about)).join("\n")}

## The team

${team.map((person) => link(person.name, `${personPath(person)}/`, person.seo.description)).join("\n")}

## Reviews

${link("Reviews from photographers", "/reviews/", "What guests say about working with us, in their own words")}

## Questions and answers

${faqs.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n")}
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
