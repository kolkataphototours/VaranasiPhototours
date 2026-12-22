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
// (copied word for word from that review). `links` also tell Google who the person is;
// `short` is the name under the button when the full one is too long.
export const team = [
  {
    id: "shivam-pandey",
    name: "Shivam Pandey",
    role: "Founder & Photography Workshop Instructor",
    photo: "/images/team/shivam-pandey-with-sadhus-varanasi.jpg",
    alt: "Shivam Pandey, founder of Varanasi Photo Tours, holding his camera beside sadhus in Varanasi",
    short: "Born in Varanasi and raised in Kolkata, Shivam has been photographing for over a decade and teaches photography workshops across India.",
    header: {
      image: "/images/team/photographer-shivam-pandey-with-sadhus-varanasi.jpg", alt: "Photographer Shivam Pandey with his camera, sitting among sadhus in front of a painting of Ganesh in Varanasi",
      focus: "50% 15%", whole: true, share: "/images/team/shivam-pandey-photographer-varanasi.jpg",
    },
    intro: {
      title: "Born in Varanasi,", em: "raised in Kolkata",
      image: "/images/team/shivam-pandey-showing-photo-to-sadhu-varanasi.jpg", alt: "Shivam Pandey showing a sadhu a photo on his camera beside the Ganges in Varanasi", focus: "50% 30%",
    },
    text: [
      "Shivam Pandey is a street, documentary and travel photographer with more than ten years of experience. He is the founder of Varanasi Photo Tours and Kolkata Photo Tours.",
      "Varanasi and Kolkata taught him to read the street long before he had a camera: how to blend into a crowd, how to feel a moment coming, and how to earn a stranger's trust.",
      "He teaches photography workshops across India, and helps photographers from around the world to improve their skills and develop their own vision. He believes the best learning happens on the street, not in a classroom.",
      "He works with a Leica M11-P and keeps his settings simple, so that his attention stays on the scene in front of him. You can bring any camera.",
    ],
    numbers: [
      { number: "10+", title: "Years", text: "As a photographer" },
      { number: "500+", title: "Photographers", text: "From around the world" },
      { number: "50+", title: "Tours and workshops", text: "Led across India" },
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
      "yellow-ambassador-taxis-in-kolkata",
      "man-in-white-turban-and-shadow-of-smoker-on-yellow-wall",
      "two-sadhus-with-trident-on-boat-and-gulls-varanasi",
      "man-carrying-brass-pots-down-red-stairs-india",
      "boy-in-yellow-robe-leaving-blue-house-varanasi",
      "five-workers-in-truck-cabin-in-sunlight-india",
      "man-looking-up-with-light-on-his-chest-blue-cloth",
      "shadow-of-man-behind-cloth-beside-river-india",
      "sadhus-around-fire-in-tent-at-night",
      "man-leaning-out-of-yellow-taxi-window-kolkata",
      "boatman-rowing-past-varanasi-ghats",
      "vegetable-sellers-at-market-in-backlight-india",
      "varanasi-brick-factory-father-and-child",
      "man-lighting-lamp-in-orange-hanuman-temple-at-night",
      "ganga-aarti-varanasi-seen-from-under-orange-canopy",
      "man-smoking-beside-fire-on-riverbank-at-night",
    ),
    videos: tours.workshops.playlist,
    quote: { id: "24", text: "Shivam has an amazing knowledge of the cities of India and what a photographer is uniquely looking for." },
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
      { icon: "globe", label: "Shivam Photofarm", short: "Photofarm", href: "https://www.shivamphotofarm.com" },
      { icon: "globe", label: "Kolkata Photo Tours", short: "Kolkata", href: site.sisterSite },
      { icon: "instagram", label: "Instagram", href: site.instagram },
      { icon: "youtube", label: "YouTube", href: "https://www.youtube.com/@Shivamphotofarm" },
      { icon: "behance", label: "Behance", href: "https://www.behance.net/shivpandey5" },
      { icon: "substack", label: "Substack", href: "https://substack.com/@shivamphotofarm" },
      { icon: "whatsapp", label: "WhatsApp", href: site.whatsapp },
    ],
  },
  {
    id: "arvind-patwal",
    name: "Arvind Patwal",
    role: "Photography Tour Leader & Workshop Instructor",
    photo: "/images/team/arvind-patwal-with-sadhus-varanasi.jpg",
    alt: "Arvind Patwal, photography tour leader in Varanasi, greeting with folded hands beside sadhus",
    short: "Arvind leads our tours in Varanasi. He has years of experience photographing the city, its people and its everyday life.",
    header: { image: "/images/team/arvind-patwal-photographer-varanasi.jpg", alt: "Photographer Arvind Patwal with folded hands, sitting among sadhus in Varanasi", focus: "44% 40%" },
    intro: {
      title: "He leads our tours", em: "in Varanasi",
      image: "/images/team/arvind-patwal-portrait-with-camera.jpg", alt: "Black and white portrait of photographer Arvind Patwal smiling with a camera in his hands", focus: "50% 20%", tall: true,
    },
    text: [
      "Arvind Patwal is an accomplished photographer who leads our tours in Varanasi. He has years of experience photographing the city, its people and its everyday life.",
      "He also teaches at our workshops. With his local knowledge and his experience behind the camera, he helps visiting photographers discover the city beyond the usual routes and find pictures that mean something.",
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
    photos: pick(
      "older-woman-in-pink-sari-writing-on-slate-in-class-india",
      "two-children-dressed-for-festival-in-front-of-mural-india",
      "old-man-with-stick-across-river-from-taj-mahal",
      "elephant-touching-painted-flower-on-wall-india",
      "performer-with-blue-face-among-fires-at-night-india",
      "sadhu-covering-face-on-boat-with-gulls-varanasi",
      "girl-in-flower-headdress-under-white-blossom",
      "woman-in-red-hat-among-pink-blossom",
      "sadhu-lying-on-cracked-earth-with-trident-india",
      "boatman-with-oar-behind-fires-at-dawn-india",
      "women-working-at-brick-kiln-with-tall-chimney-india",
      "wrestler-sweeping-outside-akhara-india",
      "woman-with-red-headscarf-and-gold-nose-ornament-india",
      "student-in-yellow-walking-past-classmates-on-steps-india",
      "sadhu-with-ash-on-face-close-portrait-india",
      "ascetic-smoking-by-light-of-flame-india",
    ),
    // The shape of this mix of upright and wide photos, so that every row is full.
    photoFit: { wide: 3.64, phone: 2.5 },
    award: "Fujifilm GFX Challenge Grant Program 2025, Regional Grant Award",
    seo: {
      title: "Arvind Patwal, Varanasi Photo Tour Leader",
      description: "Arvind Patwal is a photographer who leads our photo tours and workshops in Varanasi. He won a Fujifilm GFX Challenge Regional Grant Award in 2025.",
    },
    person: {
      jobTitle: ["Photographer", "Photography tour leader", "Photography workshop instructor"],
      knowsAbout: ["Travel photography", "Documentary photography", "Photo tours in Varanasi", "Photography workshops", "Varanasi"],
    },
    links: [
      { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/arvindpatwalphotography/" },
      { icon: "youtube", label: "YouTube", href: "https://www.youtube.com/@arvindpatwalphotography" },
      { icon: "facebook", label: "Facebook", href: "https://www.facebook.com/patwal.77/" },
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
      { icon: "globe", label: "India Travel Photography", short: "India Travel", href: "https://www.indiatravelphotography.com" },
      { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/shubhxfilms/" },
      { icon: "facebook", label: "Facebook", href: "https://www.facebook.com/shubham.pandey.346282" },
      { icon: "youtube", label: "YouTube", href: "https://www.youtube.com/channel/UCPw6vhyryjiINuskiMbe1_Q" },
      { icon: "behance", label: "Behance", href: "https://www.behance.net/shubhampandey88" },
      { icon: "whatsapp", label: "WhatsApp", href: "https://wa.me/919875337430" },
    ],
  },
];

export const personPath = ({ id }) => `/about/${id}`;
export const firstName = ({ name }) => name.split(" ")[0];
