import { tourPhotos } from "@/data/photos";

const banner = (folder, n) => `/images/Toursworkshops/${folder}/carousel/${n}.jpg`;

// The four tour pages. The key is the last part of the address, /tours-workshops/<key>.
export const tours = {
  "photo-tours": {
    name: "Photo Tours",
    card: {
      title: "Photo", em: "Tours",
      tag: "Varanasi, for all skill levels",
      text: "Discover the hidden corners and iconic places of Varanasi with guides who are photographers themselves. We take you to the right place at the right time, and help you make the most of the light.",
      points: ["Sadhu boat shoots at dawn", "Ghats, markets and nearby villages", "Personal guidance from start to finish"],
      cta: "Explore photo tours",
    },
    hero: {
      image: banner("Phototours", 2),
      alt: "Pilgrims bathing in the Ganges below the Varanasi ghats",
      eyebrow: "Guided photo tours in Varanasi",
      title: "Varanasi, through", em: "your lens.",
      sub: "The hidden corners and iconic places of the city, with photographers who were born here.",
    },
    intro: {
      tag: "Our birthplace",
      title: "A spiritual city, made for", em: "photographers.",
      image: "/images/Toursworkshops/Phototours/4.jpg",
      alt: "A man in a yellow shawl praying beside the Ganges",
      text: [
        "Our photo tours help you capture the culture and spirituality of Varanasi, both at its best known landmarks and well off the beaten path. As guides and photographers ourselves, we know how much the right spot matters.",
        "We also connect you with the people who live here, so you can photograph their lives with respect. Whether you are a professional or just starting out, you get personal guidance throughout.",
      ],
    },
    list: null, // This page shows the shooting locations here instead.
    quote: { id: "31", text: "Shubham’s captivating storytelling revealed a whole new side of India that I quickly fell in love with" },
    cta: { title: "Ready to photograph", em: "Varanasi?" },
  },
  workshops: {
    name: "Workshops",
    card: {
      title: "Photography", em: "Workshops",
      tag: "Private or group, with Shivam",
      text: "Learn on the streets with Shivam Pandey, who has worked with photographers from all over the world. The focus is on practice in the field, with support on editing afterwards.",
      points: ["Private or group sessions", "Camera technique, light and storytelling", "Editing and colour grading"],
      cta: "Explore workshops",
    },
    hero: {
      image: banner("Workshop", 3),
      alt: "A photography workshop on the sandbank of the Ganges",
      eyebrow: "Photography workshops in Varanasi",
      title: "Learn to shoot India", em: "on its streets.",
      sub: "Private and group workshops with Shivam Pandey, at every skill level.",
    },
    intro: {
      tag: "With Shivam Pandey",
      title: "Learn in the field, not in a", em: "classroom.",
      image: "/images/Toursworkshops/Workshop/9.jpg",
      alt: "A workshop guest photographing a street vendor up close",
      text: [
        "Photographing India is a chance to sharpen your skills and learn new ones. For Shivam, photography is a way to show his appreciation of people, and over the years he has shared what he knows with photographers from all over the world, and learned from them in return.",
        "Alongside the time in the field, you also learn how he works afterwards: editing, colour composition and colour grading.",
      ],
    },
    list: {
      tag: "What you will learn",
      title: "Seven things to", em: "take home.",
      items: [
        { title: "Your camera", text: "Make the most of its manual, automatic and shutter priority modes." },
        { title: "Your subject", text: "Find the right subject and picture the scene before you shoot." },
        { title: "Approaching people", text: "Meet people on Indian streets and make a real connection." },
        { title: "Light", text: "Read the light and use it well." },
        { title: "Spontaneous shots", text: "React quickly to what happens in front of you." },
        { title: "Storytelling", text: "Tell a story through a set of photographs." },
        { title: "Dos and don'ts", text: "Know what to do, and what to avoid, when photographing in India." },
      ],
    },
    quote: { id: "32", text: "Let me tell you, Shivam’s photography workshop is an absolute gem." },
    cta: { title: "Ready to learn", em: "in the field?" },
  },
  customized: {
    name: "Customized Photo Tours",
    card: {
      title: "Customized", em: "Photo Tours",
      tag: "Private, in Varanasi and across India",
      text: "A private tour built around what you want to photograph. Set your own pace in Varanasi, or travel further into India with us.",
      points: ["An itinerary designed with you", "Undivided attention from your guide", "Time to stay longer where it matters"],
      cta: "Plan your own tour",
    },
    hero: {
      image: banner("Customized", 1),
      alt: "A man sweeping the floor with the Taj Mahal framed in the arch behind him",
      eyebrow: "Private photo tours in Varanasi and India",
      title: "Your journey,", em: "your pace.",
      sub: "Private tours of Varanasi and the rest of India, planned around your photography.",
    },
    intro: {
      tag: "Made for you",
      title: "Tell us what you want to", em: "photograph.",
      image: "/images/Toursworkshops/Customized/5.jpg",
      alt: "A herder walking through a line of camels at sunrise",
      text: [
        "Every photographer has their own vision and interests. On a private tour you design the itinerary with us, whether that means the rituals along the Ganges, life in the streets or a festival elsewhere in India.",
        "Your guide stays with you throughout, with advice on composition, light and storytelling when you want it.",
      ],
    },
    list: {
      tag: "Why go private",
      title: "The freedom to", em: "slow down.",
      items: [
        { title: "Flexible", text: "The plan follows your goals and interests, not a fixed programme." },
        { title: "Personal", text: "You get the full attention and guidance of an experienced photographer." },
        { title: "Closer to people", text: "Local guides take you to places that large tour groups rarely see." },
        { title: "Unhurried", text: "Spend as long as you like in one place and try different angles." },
      ],
    },
    quote: { id: "210", text: "It was clear Shivam’s local knowledge of India was invaluable and would help get me to the places I needed to go without wasting any time." },
    cta: { title: "Where in India", em: "shall we go?" },
  },
  fixers: {
    name: "Fixer Services",
    card: {
      title: "Photography and film", em: "Fixers",
      tag: "Varanasi and across India",
      text: "If you are working on a photo series, documentary or commercial shoot, we handle the work on the ground so that you can focus on your creative vision.",
      points: ["Research, permits and permissions", "Location scouting and local contacts", "Translators, drivers, crew and equipment"],
      cta: "Explore fixer services",
    },
    hero: {
      image: banner("Fixers", 2),
      alt: "An assistant holding a reflector over two sadhus at sunset",
      eyebrow: "Photography and film fixers in India",
      title: "Your team on the ground", em: "in India.",
      sub: "Research, permissions, locations and logistics for photographers and filmmakers.",
    },
    intro: {
      tag: "Varanasi and beyond",
      title: "You focus on the story. We handle", em: "the rest.",
      image: "/images/Toursworkshops/Fixers/6.jpg",
      alt: "A clay idol of the goddess Durga in a dim workshop",
      text: [
        "Varanasi is full of life, and a complex place to work in. We know how to find our way through it, whom to talk to, and how to approach people with respect for local customs and traditions.",
        "Our relationships with local communities, artists and craftsmen help us arrange access to places, ceremonies and events that are otherwise hard to reach.",
      ],
    },
    list: {
      tag: "What we take care of",
      title: "From first idea to", em: "final shot.",
      items: [
        { title: "Research", text: "We look into subjects, places and people before you arrive." },
        { title: "Permits", text: "We help obtain the permits and permissions your project needs." },
        { title: "Locations", text: "We scout unusual places and advise on light, timing and weather." },
        { title: "Local contacts", text: "We connect you with communities and act as your cultural link." },
        { title: "Crew", text: "Our network includes translators, drivers and production crew." },
        { title: "Equipment", text: "We can put you in touch with equipment rental services." },
      ],
    },
    video: { id: "pn1oGp-s3uc", title: "Filming Project Review", tag: "In their words", heading: "From a", em: "filming project." },
    quote: { id: "23", text: "From scouting locations to arranging permits and logistics, their professionalism and attention to detail were outstanding." },
    cta: { title: "Planning a shoot", em: "in India?" },
  },
};

export const tourKeys = Object.keys(tours);
export const photosFor = (key) => tourPhotos[key];
