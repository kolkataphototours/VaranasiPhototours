import { pick } from "@/data/photos";
import { site } from "@/data/site";
import { tours } from "@/data/tours";

export const teamIntro =
  "Behind Varanasi Photo Tours and Kolkata Photo Tours is a team of photographers, filmmakers and local experts who share a deep connection with the places we work in.";

export const teamClosing =
  "Together, we bring photography, filmmaking, local knowledge and years of experience to create meaningful, well-organised experiences for photographers and visual storytellers visiting India.";

// One entry per person, in the order they appear on the site. The page address is /about/<id>.
// `text` is the main part of the page. `work` is what they do, with links to the right pages.
// Optional: `numbers`, `awards` (with `press`, or with `awardText` when there is no press), `photos` (names in data/photos.js), `videos` and `quote`
// (copied word for word from that review). `links` also tell Google who the person is.
export const team = [
  {
    id: "shivam-pandey",
    name: "Shivam Pandey",
    role: "Founder & Photography Workshop Instructor",
    photo: "/images/team/shivam-pandey-with-sadhus-varanasi.jpg",
    alt: "Shivam Pandey, founder of Varanasi Photo Tours, holding his camera beside sadhus in Varanasi",
    short: "Born in Varanasi and raised in Kolkata, Shivam has been photographing for over a decade and teaches photography workshops across India.",
    header: { image: "/images/team/shivam-pandey-photographer-varanasi.jpg", alt: "Photographer Shivam Pandey with his camera, sitting among sadhus in front of a painted wall in Varanasi", focus: "55% 25%" },
    intro: {
      title: "Born in Varanasi,", em: "raised in Kolkata",
      image: "/images/team/shivam-pandey-showing-photo-to-sadhu-varanasi.jpg", alt: "Shivam Pandey showing a sadhu a photo on his camera beside the Ganges in Varanasi", focus: "50% 30%",
    },
    text: [
      "Shivam Pandey is a street, documentary and travel photographer, and the founder of Varanasi Photo Tours and Kolkata Photo Tours. He has been a photographer for over a decade.",
      "He says both cities taught him to read the street long before he had a camera: how to blend into a crowd, how to feel a moment coming, and how to earn the trust of a stranger.",
      "He conducts photography workshops across India, and helps photographers from around the world sharpen their skills, develop their vision and experience India through their cameras. For him, the best learning happens on the street, not in a classroom.",
      "Shivam works with a Leica M11-P and keeps his settings simple, so his attention stays on what is in front of him. You can come with any camera.",
    ],
    numbers: [
      { number: "10+", title: "Years", text: "As a photographer in India" },
      { number: "500+", title: "Photographers", text: "Who have worked with him, from around the world" },
      { number: "50+", title: "Tours and workshops", text: "With groups across India" },
    ],
    work: {
      title: "What Shivam", em: "does",
      items: [
        { href: "/tours-workshops/workshops", title: "Photography workshops", text: "Private and group, in Varanasi and across India" },
        { href: "/tours-workshops/photo-tours", title: "Varanasi photo tours", text: "On the ghats, on the river and in the lanes" },
        { href: "/tours-workshops/customized", title: "Tours across India", text: "Many days and many cities, planned around you" },
      ],
    },
    awards: [
      { title: "Hasselblad Masters 2026", text: "Finalist, Street category", href: "https://www.instagram.com/p/DX3lPFhEgDQ/" },
      { title: "India, From Within, India, From Outside", text: "Exhibition with Laurin Strele, Leica Store Delhi, 2026", href: "https://www.instagram.com/p/DgHSKClH-Xt/" },
      { title: "Leica Akademie Malaysia", text: "Exhibition of his photographs of Kolkata, Leica Store Malaysia, 2026", href: "https://www.instagram.com/p/DdSiTGZzlZx/" },
    ],
    award: "Hasselblad Masters 2026, finalist in the Street category",
    press: [
      { title: "Whitewall", text: "Street and documentary photography from India", href: "https://www.whitewall.com/ca/magazine/inspiration/shivam-pandey-street-documentary-photography" },
      { title: "The Phoblographer", text: "Interview about his series on Indian farmers", href: "https://www.thephoblographer.com/?p=191646" },
      { title: "The Candid Frame", text: "Podcast, episode 661", href: "https://directory.libsyn.com/episode/index/id/41713265" },
      { title: "Prime Lenses", text: "Podcast, episode 144", href: "https://primelensespodcast.com/prime-lenses-podcast/shivam-pandey" },
      { title: "O My Bag", text: "Behind the Lens with Shivam", href: "https://omybagamsterdam.com/blogs/articles/behind-the-lens-with-shivam" },
    ],
    photos: pick(
      "woman-in-red-sari-against-red-cloth",
      "varanasi-sadhu-lying-on-boat-birds",
      "varanasi-ghats-orange-temple-offering",
      "varanasi-aghori-shrine-drum",
      "boy-jumping-between-boats-on-ganges-varanasi",
      "varanasi-ghats-brass-pot-bathing",
      "man-stretching-beside-ganges-early-morning-varanasi",
      "ganga-aarti-varanasi-crowd-on-the-ghat",
      "varanasi-ghats-boat-through-cloth",
    ),
    videos: tours.workshops.playlist,
    quote: { id: "27", text: "Each time I leave challenged by what I’ve learned and delighted by the culture, we and I have the privilege of connecting with through the lens." },
    seo: {
      title: "Shivam Pandey, Photographer in Varanasi",
      description: "Shivam Pandey is a street and documentary photographer, born in Varanasi. He founded Varanasi Photo Tours and teaches photography workshops across India.",
    },
    person: {
      jobTitle: ["Photographer", "Photography workshop instructor", "Founder of Varanasi Photo Tours"],
      birthPlace: "Varanasi, India",
      homeLocation: "Kolkata, India",
      knowsAbout: ["Street photography", "Documentary photography", "Travel photography", "Photography workshops", "Varanasi", "Kolkata"],
    },
    links: [
      { label: "Shivam Photofarm", href: "https://www.shivamphotofarm.com" },
      { label: "Kolkata Photo Tours", href: site.sisterSite },
      { label: "Instagram", href: site.instagram },
      { label: "YouTube", href: "https://www.youtube.com/@Shivamphotofarm" },
      { label: "Behance", href: "https://www.behance.net/shivpandey5" },
      { label: "Substack", href: "https://substack.com/@shivamphotofarm" },
      { label: "WhatsApp", href: site.whatsapp },
    ],
  },
  {
    id: "arvind-patwal",
    name: "Arvind Patwal",
    role: "Photography Tour Leader & Workshop Instructor",
    photo: "/images/team/arvind-patwal-with-sadhus-varanasi.jpg",
    alt: "Arvind Patwal, photography tour leader in Varanasi, greeting with folded hands beside sadhus",
    short: "Based in Varanasi, Arvind has spent more than a decade photographing the city, its people and its everyday life.",
    header: { image: "/images/team/arvind-patwal-photographer-varanasi.jpg", alt: "Photographer Arvind Patwal with folded hands, sitting among sadhus in Varanasi", focus: "44% 40%" },
    intro: {
      title: "More than ten years", em: "in one city",
      image: "/images/team/arvind-patwal-with-sadhus-in-varanasi-temple.jpg", alt: "Arvind Patwal sitting with sadhus under a red arch decorated with flower garlands in Varanasi", focus: "50% 62%",
    },
    text: [
      "Arvind Patwal is an accomplished photographer based in Varanasi. He has spent more than a decade photographing the city, its people and its everyday life.",
      "He leads our photography tours and workshops in Varanasi. With his local knowledge and his experience behind the camera, he helps visiting photographers discover the city beyond the usual routes and find pictures that mean something.",
      "In 2025 he won a Regional Grant Award in Fujifilm's GFX Challenge Grant Program.",
    ],
    work: {
      title: "What Arvind", em: "does",
      items: [
        { href: "/tours-workshops/photo-tours", title: "Varanasi photo tours", text: "He takes you beyond the usual routes" },
        { href: "/tours-workshops/workshops", title: "Photography workshops", text: "He helps you while you shoot in Varanasi" },
        { href: "/gallery", title: "Places in Varanasi", text: "See the city that he photographs" },
      ],
    },
    awards: [
      { title: "GFX Challenge Grant Program 2025", text: "Regional Grant Award, for The School of Second Chances", href: "https://www.fujifilm-x.com/global/gfx-challenge-grant-program/year-2025/regional-grant-award/arvind-patwal/" },
    ],
    awardText: "Fujifilm gave Arvind this grant for a documentary project about Aajibaichi Shala, a school in India for women over sixty. They could not study when they were young, and now they are learning to read, write and sign their names.",
    award: "Fujifilm GFX Challenge Grant Program 2025, Regional Grant Award",
    seo: {
      title: "Arvind Patwal, Photographer in Varanasi",
      description: "Arvind Patwal is a photographer based in Varanasi. He won a Fujifilm GFX Challenge Regional Grant Award in 2025 and leads our photo tours and workshops.",
    },
    person: {
      jobTitle: ["Photographer", "Photography tour leader", "Photography workshop instructor"],
      homeLocation: "Varanasi, India",
      knowsAbout: ["Travel photography", "Documentary photography", "Photo tours in Varanasi", "Photography workshops", "Varanasi"],
    },
    links: [
      { label: "Instagram", href: "https://www.instagram.com/arvindpatwalphotography/" },
      { label: "YouTube", href: "https://www.youtube.com/@arvindpatwalphotography" },
      { label: "Facebook", href: "https://www.facebook.com/patwal.77/" },
    ],
  },
  {
    id: "shubham-pandey",
    name: "Shubham Pandey",
    role: "Operations & Filmmaking Specialist",
    photo: "/images/team/shubham-pandey-with-sadhus-varanasi.jpg",
    alt: "Shubham Pandey, filmmaker and fixer in Varanasi, sitting with sadhus and holding a camera",
    short: "Born and raised in Varanasi, Shubham is a documentary film director and fixer who handles the logistics behind our workshops and productions.",
    header: { image: "/images/team/shubham-pandey-filmmaker-varanasi.jpg", alt: "Filmmaker Shubham Pandey with a camera, sitting among sadhus in front of a painted wall in Varanasi", focus: "49% 40%" },
    intro: {
      title: "Born and raised", em: "in Varanasi",
      image: "/images/team/shubham-pandey-filming-with-camera.jpg", alt: "Shubham Pandey filming in a street with a camera on a stabiliser", focus: "50% 55%",
    },
    text: [
      "Shubham Pandey is a documentary film director, and the person behind the logistics that make our photography workshops and productions happen.",
      "He runs a dedicated logistics company that supports photography workshop hosts who come to India from around the world.",
      "He also works as a fixer. He arranges and manages photography and film productions in Varanasi and across India, from local access and permissions to transport, accommodation and coordination on the ground.",
      "Shubham also runs India Travel Photography with his brother Shivam. He has worked with global brands in visual storytelling, and he supports fair trade organisations and NGOs in Kolkata.",
    ],
    work: {
      title: "What Shubham", em: "does",
      items: [
        { href: "/fixers", title: "Fixer in Varanasi and India", text: "Access, permissions and coordination on the ground" },
        { href: "/contact", title: "Logistics for workshop hosts", text: "Transport, accommodation and planning for your group" },
        { href: "/contact", title: "Documentary films", text: "Directing and managing film productions" },
      ],
    },
    quote: { id: "13", text: "Thanks to Shubham, his expert knowledge, and his warm & friendly demeanour, I had a wonderful time during the photo walk." },
    seo: {
      title: "Shubham Pandey, Filmmaker in Varanasi",
      description: "Shubham Pandey is a documentary film director and fixer from Varanasi. He handles permissions, access and logistics for photo and film shoots across India.",
    },
    person: {
      jobTitle: ["Documentary film director", "Fixer", "Operations and filmmaking specialist"],
      birthPlace: "Varanasi, India",
      homeLocation: "Varanasi, India",
      knowsAbout: ["Documentary filmmaking", "Fixer services in India", "Film production logistics", "Varanasi"],
    },
    links: [
      { label: "India Travel Photography", href: "https://www.indiatravelphotography.com" },
      { label: "Instagram", href: "https://www.instagram.com/shubhxfilms/" },
      { label: "Facebook", href: "https://www.facebook.com/shubham.pandey.346282" },
      { label: "YouTube", href: "https://www.youtube.com/channel/UCPw6vhyryjiINuskiMbe1_Q" },
      { label: "Behance", href: "https://www.behance.net/shubhampandey88" },
      { label: "WhatsApp", href: "https://wa.me/919875337430" },
    ],
  },
];

export const personPath = ({ id }) => `/about/${id}`;
export const firstName = ({ name }) => name.split(" ")[0];
