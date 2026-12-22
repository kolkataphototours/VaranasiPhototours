import { getReview } from "@/data/reviews";

// The places we take photographers to, in the order the cards appear.
// `name` and `text` are the card. `heading` and `about` are the title (second half in
// amber) and the description on the page that opens from it. `seoTitle` is the title in Google.
export const locations = [
  {
    name: "Ghats of Varanasi",
    slug: "ganges",
    seoTitle: "Ghats of Varanasi Photography Tour",
    image: "/images/Shootingsites/Ganges/varanasi-ghats-orange-temple-offering.jpg",
    alt: "A man pouring water from a brass pot beside an orange temple on the ghats of Varanasi",
    text: "A slow walk along the river from first light. People bathing, praying, rowing and drinking chai, all on the same steps.",
    heading: ["Ghats", "of Varanasi"],
    about: [
      "Varanasi has more than 80 ghats, and no two of them feel the same. One is full of people taking their morning bath, the next one is quiet, with just a boatman fixing his boat.",
      "We start before sunrise and walk slowly, because the light changes every few minutes and so does the life on the steps. You will find priests, pilgrims, kids flying kites and old men who have been coming here every day for years. Bring comfortable shoes, and don't be in a hurry.",
    ],
  },
  {
    name: "Ganga Aarti Ceremony",
    slug: "ganga",
    seoTitle: "Ganga Aarti Photography in Varanasi",
    image: "/images/Shootingsites/Ganga/ganga-aarti-varanasi-three-priests-fire-lamps.jpg",
    alt: "Three young priests lifting flaming lamps together during the Ganga Aarti in Varanasi",
    text: "Every evening, priests offer fire to the river Ganga. Big brass lamps, smoke, bells and a crowd that goes quiet.",
    heading: ["Ganga Aarti", "ceremony"],
    about: [
      "Every evening after sunset, young priests stand facing the river and thank Mother Ganga with fire, incense and the sound of the conch. You hear the bells first, and then the lamps come up.",
      "It is a beautiful thing to photograph, but not an easy one. It is dark, there is a lot of movement and there is always a crowd. We go early to find a good place, and help you with your settings so that you get the flames, the smoke and the faces.",
    ],
  },
  {
    name: "Streets and Lanes of Varanasi",
    slug: "streets",
    seoTitle: "Varanasi Street Photography Tour",
    image: "/images/Shootingsites/Streets/varanasi-street-photography-cycle-rickshaw.jpg",
    alt: "A cycle rickshaw and its driver in front of old blue doors in Varanasi",
    text: "Narrow lanes, painted walls, cows, chai shops and open doors. This is where the city really lives.",
    heading: ["Streets and lanes", "of Varanasi"],
    about: [
      "Behind the ghats there is another Varanasi. The lanes are so narrow that sometimes you have to wait for a cow to pass. There are small temples in the corners, old blue and yellow walls, and chai being made on every other turn.",
      "It is easy to get lost here, and honestly that is the best part. We walk without a rush, stop where the light is good and talk to the people. Say hello first, have a chai with them, and the photo comes on its own.",
    ],
  },
  {
    name: "Flower Market of Varanasi",
    slug: "flower-market",
    seoTitle: "Varanasi Flower Market Photography",
    image: "/images/Shootingsites/Flowers/varanasi-flower-market-morning-sellers.jpg",
    alt: "Flower sellers with sacks of roses, marigolds and white flowers in the morning light",
    text: "Heaps of orange and yellow marigolds, sold early in the morning before they reach the temples.",
    heading: ["Flower market", "of Varanasi"],
    about: [
      "No puja in Varanasi is complete without flowers, and this is where they come from. Early in the morning, sellers arrive with marigolds and roses, some in big sacks and some already made into long garlands.",
      "It is loud, crowded and full of colour. People carry garlands on their shoulders, argue over the price and run to the next buyer. Come early, keep your lens wide and be ready to move, because nobody stops for the camera here.",
    ],
  },
  {
    name: "Sadhu and Early Morning Boat Shoot",
    slug: "sadhu",
    seoTitle: "Varanasi Sadhu and Boat Photography",
    image: "/images/Shootingsites/Sadhu/varanasi-sadhu-boat-shoot-gulls.jpg",
    alt: "A sadhu in a tall headdress on a boat, surrounded by gulls on the Ganges in Varanasi",
    text: "A sadhu, a wooden boat and the first light on the Ganges. Quiet, simple and all the time you need for a portrait.",
    heading: ["Sadhu and early morning", "boat shoot"],
    about: [
      "We go out on the river with a sadhu while the city is still waking up. The water is calm, the light is soft and the ghats are behind you. In winter there is mist, and the birds come close to the boat.",
      "This one is not rushed. You have time to try different angles, change your lens and work on a proper portrait. We help with the light and with talking to the sadhu, so you can just think about your picture.",
    ],
  },
  {
    name: "Naga and Aghori Shoot",
    slug: "nagas",
    seoTitle: "Naga and Aghori Photography in Varanasi",
    image: "/images/Shootingsites/Nagas/varanasi-aghori-standing-on-boat-with-skull.jpg",
    alt: "An Aghori standing at the bow of a boat on the Ganges in Varanasi, holding up a skull",
    text: "Holy men who have left normal life behind and given everything to Shiva. Strong faces, and stories to go with them.",
    heading: ["Naga and Aghori", "shoot"],
    about: [
      "Nagas and Aghoris are both followers of Lord Shiva, but their paths are different. Nagas leave everything behind, even their clothes, and cover the body with ash. Aghoris do their practice around the cremation grounds, and are not afraid of the things most of us stay away from.",
      "People have many wrong ideas about them. Sit with them for some time and you will see a different side. We introduce you first, ask before we shoot and take it slowly. Respect comes first here, and the portraits are much better because of it.",
    ],
  },
  {
    name: "Brick Factory",
    slug: "brick",
    seoTitle: "Varanasi Brick Factory Photography",
    image: "/images/Shootingsites/Brick/varanasi-brick-factory-workers-carrying-bricks.jpg",
    alt: "Workers carrying bricks through a brick factory near Varanasi",
    text: "Outside the city, bricks are still made by hand. Dust, smoke, tall walls of brick and very hard-working people.",
    heading: ["Brick factory", "near Varanasi"],
    about: [
      "A short drive from the city, there are brick kilns where most of the work is still done by hand. The clay is shaped, dried in the sun, carried to the kiln and baked. Many of the workers live right here with their families.",
      "For photos you get everything: long lines of bricks, dust in the light, tall chimneys and strong faces. It is hard work, so we go with respect, spend time with the people and never get in their way. The kilns usually close in the monsoon, so ask us about the dates.",
    ],
  },
  {
    name: "Mud Wrestling",
    slug: "mud",
    seoTitle: "Varanasi Mud Wrestling Photography",
    image: "/images/Shootingsites/Mud/1.jpg",
    alt: "A wrestler lifting weights against a red wall in a Varanasi akhara",
    text: "Kushti, the old Indian way of wrestling, in a mud pit called an akhara. Early mornings, sweat and discipline.",
    heading: ["Mud wrestling", "in Varanasi"],
    about: [
      "Kushti is the traditional wrestling of India, and Varanasi still has its old akharas. The wrestlers come early in the morning, pray to Hanuman ji and then step into the mud. For them this soil is holy, it is not just a place to fight.",
      "You can photograph the training, the exercises with heavy wooden clubs and the quiet moments in between. The light inside is low and the action is quick, so we help you with your settings.",
    ],
  },
];

export const services = [
  {
    title: "Photo Tours",
    subtitle: "Guided photo tours through the ghats, lanes and villages of Varanasi.",
    text: "Discover hidden gems and iconic locations with a team that knows the city from the inside out.",
    image: "/images/home/services/photo-tour-hands-in-red-cloth.jpg",
    alt: "Close view of a woman's hand and sleeve in deep red cloth",
    focus: "50% 65%", // the part to keep in view when the card crops the photo
    href: "/tours-workshops/photo-tours",
  },
  {
    title: "Workshops",
    subtitle: "Private or group photography workshops with Shivam.",
    text: "From camera technique and choosing a subject to telling stories through your photographs.",
    image: "/images/home/services/photography-workshop-family-under-tree.jpg",
    alt: "A woman in a yellow sari and three children standing under a large tree in evening light",
    focus: "50% 85%", // the part to keep in view when the card crops the photo
    href: "/tours-workshops/workshops",
  },
  {
    title: "Fixer Services",
    subtitle: "Your team on the ground for shoots in Varanasi and across India.",
    text: "Research, permissions, location scouting and logistics for photographers and filmmakers.",
    image: "/images/home/services/photo-fixer-side-lit-portrait.jpg",
    alt: "Tight portrait of a man with grey stubble, lit from one side against black",
    focus: "50% 10%", // the part to keep in view when the card crops the photo
    href: "/tours-workshops/fixers",
  },
  {
    title: "Customized Photo Tours",
    subtitle: "Varanasi and the rest of India, at your own pace.",
    text: "A private itinerary designed around your photography goals and interests.",
    image: "/images/home/services/custom-photo-tour-monk-by-fire.jpg",
    alt: "A monk in a red robe beside a small fire in a painted monastery hall",
    focus: "72% 50%", // the part to keep in view when the card crops the photo
    href: "/tours-workshops/customized",
  },
];

// Review addresses to feature on the homepage, in order. See data/reviews/index.js.
// Whole sentences, copied word for word from the full review. The build stops if one doesn't match.
export const reviews = [
  ["31", "With complete confidence, I can say that entrusting your trip to these talented brothers guarantees an extraordinary adventure in Varanasi and beyond in India."],
  ["01", "As a woman traveller, it is truly comforting to have someone who not only understands my preferences but also goes above and beyond to ensure my comfort and safety throughout the trip."],
  ["24", "They help you get the shot you want, help you navigate the language and culture, and what’s more, they are super enjoyable guys to be around."],
].map(([id, quote]) => {
  const review = getReview(id);
  if (!review.full.includes(quote)) throw new Error(`Quote is not in review ${id}`);
  return { ...review, quote };
});

export const videos = [
  { id: "lCX9fgo5y-I", label: "Review 01", title: "Simon Lister" },
  { id: "V0k-VQsrmZU", label: "Review 02", title: "Matt and Piet" },
  { id: "pn1oGp-s3uc", label: "Review 03", title: "Filming Project" },
];
