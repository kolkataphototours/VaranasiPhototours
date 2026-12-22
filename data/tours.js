import { tourPhotos } from "@/data/photos";

// The three tours, at /tours-workshops/<key>, and the fixer service, at /fixers.
export const tours = {
  "photo-tours": {
    name: "Photo Tours",
    card: {
      title: "Varanasi", em: "Photo Tours",
      tag: "For all skill levels",
      text: "We take you to the right place at the right time, from the famous ghats to lanes that most visitors never see. You take the photos, and we help you with the light and the people.",
      points: ["Sadhu boat shoots at sunrise", "Ghats, lanes, markets and nearby villages", "Personal help from start to finish"],
      cta: "See photo tours",
    },
    hero: {
      image: "/images/tours/photo-tours/pilgrims-bathing-in-ganges-below-varanasi-ghats-wide.jpg",
      alt: "Pilgrims bathing in the Ganges below the Varanasi ghats",
      eyebrow: "Varanasi, through your lens",
      title: "Photo tours in", em: "Varanasi",
      sub: "Guided walks and boat rides with local photographers, from the famous ghats to lanes that most visitors never see.",
    },
    intro: {
      tag: "How it works",
      title: "The right place", em: "at the right time",
      image: "/images/photos/varanasi-streets-barber-and-sadhu.jpg",
      alt: "A bearded sadhu with beads sitting behind a street barber and his customer in Varanasi",
      text: [
        "In Varanasi, a few minutes and a few steps can change the whole picture. We are photographers ourselves, so we know where the light falls in the morning, and where to stand when the evening prayers begin.",
        "We also know many of the people who live and work here. We introduce you to them, so you can photograph their lives with respect. If you are a beginner, we help you with the camera. If you are a professional, we help you find the picture you came for.",
      ],
    },
    list: null, // This page shows the shooting locations here instead.
    quote: { id: "31", text: "From our initial interaction via email to the conclusion of my journey, their grasp of my desired experience was spot-on, and they ensured everything was perfectly arranged." },
    photosTitle: ["Photos from our", "Varanasi photo tours"],
    cta: { title: "Ready to photograph", em: "Varanasi?" },
  },
  workshops: {
    name: "Workshops",
    card: {
      title: "Photography", em: "Workshops",
      tag: "Private or group",
      text: "Learn on the streets with Shivam Pandey, who has worked with photographers from all over the world. You practise in the field first, and then learn how to edit what you shot.",
      points: ["Camera technique and settings", "Light, people and storytelling", "Editing and colour grading"],
      cta: "See workshops",
      photo: {
        src: "/images/photos/photographer-with-boys-in-orange-robes-varanasi-ghat.jpg",
        alt: "A photographer holding a camera, sitting among boys in orange robes on the steps of a Varanasi ghat",
      },
    },
    hero: {
      image: "/images/tours/workshops/sadhu-walking-past-fire-beside-ganges-varanasi-wide.jpg",
      alt: "A sadhu in red robes walking past a fire beside the Ganges in Varanasi at dusk, with lit boats on the river",
      focus: "76% 8%",
      eyebrow: "Learn on the streets",
      title: "Photography workshops in", em: "Varanasi",
      sub: "Private and group workshops with Shivam Pandey, for beginners and for experienced photographers.",
    },
    intro: {
      tag: "With Shivam Pandey",
      title: "Learn in the field,", em: "not in a classroom",
      image: "/images/photos/workshop-guest-photographing-street-vendor-up-close.jpg",
      alt: "A workshop guest photographing a street vendor up close",
      text: [
        "On a workshop, you learn by taking photos. Shivam walks with you, shows you how he sees a scene, and helps you while you shoot. He has worked with photographers from all over the world, and he teaches each person at their own level.",
        "After the shoot, he shows you how he works on his own photos, from the first edit to the final colours, so you can do the same at home.",
      ],
    },
    // Shivam's own words, so this part says "I".
    approach: {
      intro: {
        tag: "My approach",
        title: "How I teach street photography", em: "in Varanasi",
        text: [
          "When you travel all the way to India for photography, whether it is street, documentary or travel photography, you are investing a great deal of your time, money and effort. When you choose to work with me, I want to make sure you get the very best out of it.",
          "My goal is to take you beyond the obvious ghats and lanes of Varanasi, to places and situations where you have the access, freedom and space to explore your creativity and make meaningful photographs.",
        ],
      },
      slow: {
        title: "Slow down, and", em: "stay with a scene",
        text: [
          "I have always believed that being in the right place, at the right time, with the right person can elevate your photography. But just as importantly, I encourage photographers to slow down. Don’t rush from one ghat to the next.",
          "Spend enough time in a place until your presence becomes familiar, almost as if you belong there. Eventually, people become comfortable with you, and your camera no longer feels like an intrusion.",
        ],
        line: "And trust me, this is very much possible. Sometimes, all it takes is observation, patience and a genuine smile.",
      },
      share: {
        tag: "What matters most",
        title: "The camera is only", em: "20% of it",
        text: "The technical side of photography is perhaps only 20% of the process. The remaining 80% is about your approach, your perspective, your understanding of people, and your ability to connect with the subject and the scene.",
        technical: "Technical side",
        human: ["Approach", "Perspective", "Understanding of people", "Connection"],
        line: "Great photography is not just about knowing how to use your camera. It is about knowing how to see, observe and connect.",
      },
    },
    list: {
      tag: "What you will learn",
      title: "Eight things", em: "to take home",
      items: [
        { title: "Your camera", text: "Use the manual, automatic and shutter priority modes with confidence." },
        { title: "Your subject", text: "Find a subject and picture the scene before you press the button." },
        { title: "Approaching people", text: "Meet people on the street and make a real connection." },
        { title: "Light", text: "Read the light, and know when to wait for it." },
        { title: "Quick moments", text: "React fast when something happens in front of you." },
        { title: "Storytelling", text: "Tell one story through a set of photos." },
        { title: "Dos and don'ts", text: "Know what to do, and what to avoid, when you photograph in India." },
        { title: "Editing", text: "Edit your photos, and use colour to finish them." },
      ],
    },
    who: {
      tag: "Who it is for",
      title: "Come as", em: "you are",
      items: [
        { title: "Any level", text: "You can be picking up a camera for the first time, or already work as a professional." },
        { title: "Alone or together", text: "Come solo, with a friend or with your partner." },
        { title: "One to one", text: "A private workshop is only you and Shivam, so all his attention is on your photos." },
        { title: "In a group", text: "Group workshops run on pre-booking. You shoot with people who share your goals, and learn from each other too." },
      ],
    },
    playlist: {
      tag: "On YouTube",
      title: "Start learning", em: "before you come",
      text: "In his YouTube series, Mastering Street Photography Via Indian Streets, Shivam shares how he works on the streets of India. Here are four of the videos.",
      url: "https://www.youtube.com/playlist?list=PLSMrYtaOv1-pl2OMzhGqBfh7wycp_kw77",
      channel: "https://www.youtube.com/@Shivamphotofarm",
      videos: [
        { id: "njhliq5LjPM", label: "Approaching people", title: "Too shy to photograph in India" },
        { id: "jsdAbhTukLA", label: "Light", title: "All about street photography light" },
        { id: "_0_fBrQGfWo", label: "Colour", title: "How I use colour to compose better street photographs" },
        { id: "l7q0jfuP8uc", label: "Storytelling", title: "How to tell stories through your photographs" },
      ],
    },
    quote: { id: "32", text: "Let me tell you, Shivam’s photography workshop is an absolute gem." },
    photosTitle: ["Photos from our", "photography workshops"],
    cta: { title: "Ready to learn", em: "in the field?", text: "Tell us when you are coming, how long you have been taking photos and what you want to learn, and we will plan the workshop with you." },
  },
  customized: {
    name: "Customized Photo Tours",
    card: {
      title: "Customized", em: "Photo Tours",
      tag: "Varanasi and all of India",
      text: "A private multi-day tour made around what you want to photograph. Stay in Varanasi, or travel through many cities with us, from Rajasthan to Ladakh and Nagaland. You set the pace, so you never have to hurry.",
      points: ["An itinerary planned with you", "Full attention from your tour leader", "More time in the places you like"],
      cta: "See customized tours",
    },
    hero: {
      image: "/images/tours/customized/man-standing-in-front-of-field-fire-at-night-wide.jpg",
      alt: "A man standing in front of a fire in a field after sunset, with smoke rising into the dark blue sky",
      focus: "50% 85%",
      textTop: true, // The man stands low in the photo, so the text goes on the sky.
      eyebrow: "Multi-day and multi-city",
      title: "Customized photo tours in", em: "Varanasi and India",
      sub: "Private tours of many days and many cities, planned around what you want to photograph.",
    },
    intro: {
      tag: "Made for you",
      title: "Tell us what you want", em: "to photograph",
      image: "/images/photos/boy-leaping-through-air-against-sunset-sky-india.jpg",
      alt: "A boy leaping through the air with his arms wide open, against a sunset sky full of clouds",
      text: [
        "Our customized tours are multi-day, multi-city trips all across India. It can be the rituals on the Ganges, the camels of Pushkar, or a festival in another part of the country. Tell us what you have in mind and how many days you have, and we plan the route with you.",
        "Your tour leader stays with you from start to finish. You can ask for help with light, composition and storytelling, or simply take your time and shoot.",
      ],
    },
    places: true, // Shows the places in data/places.js.
    list: {
      tag: "Why go private",
      title: "More freedom,", em: "more time",
      items: [
        { title: "Flexible", text: "The plan follows your interests, not a fixed programme." },
        { title: "Personal", text: "You get the full attention of an experienced photographer." },
        { title: "Closer to people", text: "Our local team takes you to places that large groups rarely see." },
        { title: "No hurry", text: "Stay in one place as long as you like, and try different angles." },
      ],
    },
    quote: { id: "210", text: "It was clear Shivam’s local knowledge of India was invaluable and would help get me to the places I needed to go without wasting any time." },
    photosTitle: ["Photos from our", "tours across India"],
    cta: { title: "Where in India", em: "shall we go?", text: "Tell us what you want to photograph, where, and how many days you have, and we will plan the trip with you." },
  },
  fixers: {
    name: "Fixer Services",
    card: {
      title: "Photo and Film", em: "Fixers",
      tag: "For photographers and filmmakers",
      text: "Working on a documentary, a photo series or a commercial shoot? We do the work on the ground, in Varanasi and across India, so that you can keep your mind on the story.",
      points: ["Research, permits and permissions", "Locations and local contacts", "Translators, drivers, crew and equipment"],
      cta: "See fixer services",
    },
    hero: {
      image: "/images/tours/fixers/assistant-holding-reflector-over-two-sadhus-at-sunset-wide.jpg",
      alt: "An assistant holding a reflector over two sadhus at sunset",
      focus: "15% 50%",
      eyebrow: "Your team on the ground",
      title: "Photo and film fixers in", em: "Varanasi and India",
      sub: "Research, permissions, locations and logistics for photographers and filmmakers.",
    },
    intro: {
      tag: "Varanasi and beyond",
      title: "You focus on the story,", em: "we handle the rest",
      image: "/images/photos/woman-in-red-sari-by-river-near-taj-mahal-agra.jpg",
      alt: "A woman in a red sari washing her hands in the river, with the Taj Mahal and a buffalo in the water behind her",
      focus: "39% 50%",
      wide: true, // The Taj Mahal and the woman are far apart, so tablets show the whole photo below the text.
      text: [
        "Varanasi is full of life, but it is not an easy place to work in. We know how to get around, whom to talk to, and how to approach people with respect for local customs.",
        "Over the years we have built good relationships with local communities, artists and craftsmen. They help us arrange access to places, ceremonies and events that are hard to reach on your own.",
      ],
    },
    list: {
      tag: "What we take care of",
      title: "From the first idea", em: "to the final shot",
      items: [
        { title: "Research", text: "We look into subjects, places and people before you arrive." },
        { title: "Permits", text: "We help you get the permits and permissions your project needs." },
        { title: "Locations", text: "We scout locations and advise you on light, timing and weather." },
        { title: "Local contacts", text: "We introduce you to communities and help both sides understand each other." },
        { title: "Crew", text: "We bring in translators, drivers and production crew." },
        { title: "Equipment", text: "We put you in touch with equipment rental services." },
      ],
    },
    video: { id: "pn1oGp-s3uc", title: "Filming Project Review", tag: "In their words", heading: "From a", em: "filming project", text: "Hear from a team that filmed with us, in their own words." },
    quote: { id: "23", title: "From a photographer", em: "we worked with", text: "From scouting locations to arranging permits and logistics, their professionalism and attention to detail were outstanding." },
    photosTitle: ["Photos from our", "work across India"],
    cta: { title: "Planning a shoot", em: "in India?", text: "Tell us about your project, your dates and what you need, and we will tell you how we can help." },
  },
};

export const serviceKeys = Object.keys(tours);
// The ones on the Tours & Workshops page. Fixers has its own page in the menu.
export const tourKeys = serviceKeys.filter((key) => key !== "fixers");
export const tourPath = (key) => (key === "fixers" ? "/fixers" : `/tours-workshops/${key}`);
export const photosFor = (key) => tourPhotos[key];
// The photo on the Tours & Workshops page: the card's own, or the first one from the tour page.
export const cardPhoto = (key) => tours[key].card.photo ?? photosFor(key)[0];
