// The multi-day tours on /tours-workshops/customized. `slug` fills in the message on the contact page.
const photo = (name) => `/images/photos/${name}.jpg`;

export const places = [
  {
    slug: "varanasi", name: "Varanasi",
    image: photo("painted-walls-moored-boats-on-varanasi-riverfront-at-sunset"),
    alt: "Painted walls and moored boats on the Varanasi riverfront at sunset",
    text: "Sunrise on the Ganges, the ghats, the old lanes and the evening Ganga Aarti. This is our home, and a good place to start.",
  },
  {
    slug: "kolkata", name: "Kolkata",
    image: photo("traveller-on-ferry-looking-at-howrah-bridge-kolkata"),
    alt: "A person on a ferry looking out at Howrah Bridge in Kolkata",
    text: "Yellow taxis, the flower market, clay idol makers and Howrah Bridge. Our sister company works here.",
  },
  {
    slug: "delhi", name: "Delhi",
    image: photo("boy-praying-by-window-facing-mosque-delhi"),
    alt: "A boy praying beside a window that looks out at a mosque in Delhi",
    text: "Old monuments, crowded bazaars and quiet corners of prayer, all in one city.",
  },
  {
    slug: "agra", name: "Agra",
    image: photo("people-resting-on-grass-taj-mahal-in-distance"),
    alt: "People resting on the grass with the Taj Mahal in the distance",
    text: "The Taj Mahal is only the beginning. The people and the old city around it have their own stories.",
  },
  {
    slug: "rajasthan", name: "Rajasthan",
    image: photo("shepherd-in-red-turban-holding-lamb-rajasthan"),
    alt: "A shepherd in a red turban holding a lamb in Rajasthan",
    text: "Forts, royal cities and small villages, with colour everywhere you look.",
  },
  {
    slug: "pushkar-camel-fair", name: "Pushkar Camel Fair",
    image: photo("camels-and-herder-under-flying-birds-pushkar-camel-fair"),
    alt: "Camels and their herder under a sky full of birds at the Pushkar Camel Fair",
    text: "Camels, herders and dust in the early light. The fair comes once a year, so plan this one early.",
  },
  {
    slug: "ladakh", name: "Ladakh",
    image: photo("two-smiling-young-monks-in-red-robes-ladakh"),
    alt: "Two smiling young monks in red robes and caps in Ladakh",
    text: "High mountains, old monasteries and cold desert valleys, with the culture of the Himalayas.",
  },
  {
    slug: "mumbai", name: "Mumbai",
    image: photo("fish-dock-with-egrets-and-trays-of-fish-mumbai"),
    alt: "A man beside trays of fish at a Mumbai dock, with white egrets all around",
    text: "A fast city that never waits for you. Early mornings at the docks, and trains full of people.",
  },
  {
    slug: "nagaland", name: "Nagaland",
    image: photo("elder-in-feathered-headdress-with-spear-nagaland"),
    alt: "An elder in a feathered headdress holding a spear in a village house in Nagaland",
    text: "Tribal villages in the hills of the north-east, and traditions that people are proud of.",
  },
  {
    slug: "chennai", name: "Chennai",
    image: photo("man-sleeping-below-painted-wall-poster-chennai"),
    alt: "A man sleeping on a bench below a large colourful poster in Chennai",
    text: "The south at its own speed. Old traditions, strong colours and slow afternoons.",
  },
  {
    slug: "festivals", name: "Festivals of India",
    image: photo("women-offering-prayers-at-dusk-river-festival-india"),
    alt: "Women in red and orange saris offering prayers in the river at dusk during a festival",
    text: "Holi, Durga Puja and many more. Tell us which festival you want to see, and we plan the trip around its dates.",
  },
];

// Routes that guests have already travelled with Shivam.
export const routes = [
  { slug: "varanasi-kolkata", name: "Varanasi and Kolkata", text: "The holy river first, and then the City of Joy" },
  { slug: "delhi-jodhpur", name: "Delhi and Jodhpur", text: "From the old bazaars to the blue city of Rajasthan" },
  { slug: "delhi-jodhpur-kolkata-varanasi", name: "Delhi, Jodhpur, Kolkata and Varanasi", text: "Four very different cities in one long trip" },
];

// What the contact form writes for each of them.
export const enquiries = Object.fromEntries([
  ...places.map(({ slug, name }) => [slug, `I would like to know more about a photo tour to ${name === "Festivals of India" ? "a festival in India" : name === "Pushkar Camel Fair" ? "the Pushkar Camel Fair" : name}.`]),
  ...routes.map(({ slug, name }) => [slug, `I would like to know more about a photo tour through ${name}.`]),
]);
