import { pick } from "@/data/photos";

// The YouTube pages. Each video in `episodes` gets its own page at /youtube/<slug>, a card on /youtube and a place in the sitemap.
// The newest one goes first: the home page shows that one.
// Everything in a guide comes from what Shivam says in the video, or from its description on YouTube.
// `at` is the second in the video where that part starts. `published` and `seconds` are copied from YouTube.
export const series = {
  name: "Photographing Varanasi with Shivam",
  channel: "https://www.youtube.com/@Shivamphotofarm",
};

const photo = (name, focus) => ({ ...pick(name)[0], ...(focus && { focus }) });

export const episodes = [
  {
    slug: "varanasi-ghats-photography-guide",
    id: "WYuaObfQnV0",
    label: "Episode 1",
    title: "Street Photography on the Ghats of Varanasi",
    published: "2026-12-29T03:22:14-08:00",
    seconds: 1942,
    heading: ["Photographing the ghats of Varanasi,", "from 5 am"],
    sub: "Walk with Shivam from Assi Ghat to Dashashwamedh Ghat, from the morning aarti in the dark to the full life of the city. Watch the film, then use the guide below to plan your own morning.",
    home: {
      title: "Walk the ghats of Varanasi", em: "with Shivam",
      text: [
        "Shivam was born in Varanasi, and has walked these ghats with a camera more than a hundred times. In this film he takes you along for one morning, from the 5 am darkness at Assi Ghat to the crowds at Dashashwamedh.",
        "You will see how he looks for light and layers, which settings he uses, and how he meets people before he makes a portrait.",
      ],
    },
    seo: {
      title: "Varanasi Ghats Photography Guide and Video",
      description: "A photographer's morning walk from Assi Ghat to Dashashwamedh Ghat: when to arrive, the route, camera settings, portraits and respect at the cremation ghat.",
    },
    about: "Shivam Pandey walks from Assi Ghat to Dashashwamedh Ghat in Varanasi with his camera, through the morning aarti, the blue hour and sunrise. He shows his settings, how he approaches people, and why respect comes first at Harishchandra Ghat.",
    chapters: [
      [0, "Trailer"],
      [15, "Introduction"],
      [54, "The route"],
      [64, "Assi Ghat, 5:00 am"],
      [126, "Camera and lens"],
      [191, "Photographing the morning aarti"],
      [244, "Using a slower shutter speed"],
      [538, "Switching to 35mm"],
      [719, "Sunrise on the Ganga"],
      [888, "Shivala and Gulariya Ghats"],
      [1085, "Portraits at f/2"],
      [1167, "Gods Out of Place, a long-term project"],
      [1198, "Harishchandra Ghat"],
      [1324, "The cremation rituals explained"],
      [1509, "Kedar Ghat"],
      [1727, "Dashashwamedh Ghat"],
      [1776, "Photo tip: using the foreground"],
      [1914, "Photograph India with us"],
    ],
    facts: [
      ["Start", "Assi Ghat, 5:00 am", "Half an hour before the morning aarti"],
      ["Finish", "Dashashwamedh Ghat", "Just before 10 am, walking north along the river"],
      ["Time", "About 2.5 hours", "At an easy pace. Shivam took 5 hours, with long stops for photos"],
      ["Lenses", "50mm, then 35mm", "50mm for the aarti, 35mm for the walk"],
    ],
    // The walk, in order. A stop without a photo stands on a dark background.
    stops: [
      {
        at: 64, tag: "5:00 am", title: "Assi Ghat and", em: "the morning aarti",
        photo: photo("varanasi-ghats-morning-prayer"),
        text: [
          "The walk starts with the morning Ganga Aarti at Assi Ghat. It is much quieter than the evening one, and the sky turns blue around it. Come at least 30 minutes early, because it gets hard to find a good place once the ceremony begins.",
          "Shivam uses a 50mm lens here, to cut out the busy background. Expose for the lights, and wait for the moment when the flame lights up the faces of the priests. The smoke and the fire together make the picture.",
          "Try a slow shutter speed too, around 1/30 of a second, so that the moving hands blur a little. And turn around. The grandmother praying, the children and the woman selling diyas are as much a part of the story as the priests.",
          "This ceremony is about peace and thanking the river, so keep your voice down.",
        ],
      },
      {
        at: 384, tag: "After the aarti", title: "Twenty minutes of", em: "blue hour",
        photo: photo("woman-lighting-lamps-on-steps-ghat-at-night"),
        text: [
          "These are Shivam's favourite 20 minutes in Varanasi. The whole sky is blue, so all you need is something warm in front of it: a diya, a boat with a light, children around a small fire.",
          "Go low. It cleans up the background, removes distractions and gives you reflections on the wet stone. While you have the 50mm on, make a few detail shots as well, such as the hands of a woman lighting her lamps.",
        ],
      },
      {
        at: 719, tag: "7:00 am", title: "Sunrise, walking north", em: "past Tulsi Ghat",
        photo: photo("lone-boat-on-ganges-at-sunrise-in-varanasi"),
        text: [
          "On this morning the sun came up at about 7 am. That is the sign to change to a 35mm lens and start walking north along the river. Away from the main ghats there are fewer tourists, and more local people going about their morning.",
          "Look for people at work, for shapes and for body posture. Shivam also uses what is around him, such as a mirror and a small fire, to build layers in one picture.",
          "If you want to photograph wrestlers, take the stairs up from Tulsi Ghat at around 7:30 am.",
        ],
      },
      {
        at: 888, tag: "On the way", title: "Shivala and", em: "Gulariya Ghats",
        photo: photo("varanasi-ghats-priest-mirror-tilak"),
        text: [
          "These two ghats stand side by side. Shivam loves them for the painted stairs and the freshly painted temple, which give him beautiful colour.",
          "Pick one ghat and stay. It can be full of action and then empty a second later, but people always keep coming. In a quiet moment, look for a portrait. Here he finds a woman sitting against a pink wall, asks her, and photographs her with the 35mm lens at f/2.",
          "For him, a portrait is about giving value to the person in front of you.",
        ],
      },
      {
        at: 1198, tag: "Respect first", title: "Harishchandra Ghat,", em: "the smaller cremation ghat",
        text: [
          "Varanasi has two cremation ghats. Manikarnika is the main one, and Harishchandra is the smaller one. Families are here in grief, so Shivam does not photograph a cremation without the family's permission.",
          "If you are a photojournalist, or working on a longer story, ask the family first. The man with a freshly shaved head is usually a close family member. Greet him, pay your respects, and accept his answer.",
        ],
        // What the local man in the video says about the rituals.
        list: {
          title: "The rituals, as a local man explains them in the film",
          items: [
            "The family carries the body to the Ganga, washes it in the river and gives it Ganga water five times.",
            "A pyre needs about 360 kg of wood.",
            "A son, or the husband, has his head shaved and bathes in the river.",
            "He takes fire from the sacred flame, which is never allowed to go out, and walks around the body five times.",
            "The cremation takes about three hours. What remains is given to the Ganga.",
            "Young children, pregnant women and holy men are not cremated. They are given to the river, because they are seen as already pure.",
            "Many people come to Varanasi for the last part of their life, because they believe that dying here brings moksha, freedom from being born again.",
          ],
        },
      },
      {
        at: 1509, tag: "Colour", title: "Kedar Ghat and", em: "its pilgrims",
        photo: photo("varanasi-ghats-barefoot-pilgrims"),
        text: [
          "Kedar Ghat is one of Shivam's favourites. Many pilgrims from the south of India come here for their rituals. It is busy most of the time, and that makes it easier to take pictures, because people don't mind the camera so much.",
          "Look for colours that repeat, like a man in yellow reading his newspaper next to a yellow wall. Leaves or cloth in the foreground can hide a busy street behind your subject.",
          "Shivam's trick for eye contact: get your focus and settings ready first, then call out a friendly \"uncle\". He looks up, and you have your picture.",
        ],
      },
      {
        at: 1727, tag: "Almost 10 am", title: "Dashashwamedh Ghat,", em: "order out of chaos",
        photo: photo("varanasi-ghats-street-barber"),
        text: [
          "The walk ends at the main ghat of Varanasi. People bathe, work, sell and get a shave, all in the same place. Put something in the foreground, or build a layer, to bring some order to it.",
          "Shivam stops at the barber with the red wall and the painting, probably one of the most photographed barbers in India. He finds his frame first and then waits, until a candy floss seller walks into it.",
          "He compares it to painting: the scene is your empty canvas, and you decide what goes in and what stays out.",
        ],
      },
    ],
    tips: {
      title: "How Shivam", em: "photographs people",
      items: [
        { title: "Let people see you", text: "Don't hide and don't sneak. Stay in the scene, and after three or four minutes people are comfortable and you can come closer." },
        { title: "Talk to them", text: "Ask where they are coming from. Many of his portraits start with a candid moment and end with a conversation." },
        { title: "Remember why they are here", text: "People are praying, bathing, or bringing the ashes of someone they loved. Stay calm, and never step into a ceremony." },
        { title: "Stay in one place", text: "Find a good background and wait. In Varanasi, someone will always walk into your frame." },
        { title: "Look away from the spectacle", text: "Tourists look at the grand ceremony. A photographer also looks at the people around it." },
        { title: "Support the people you photograph", text: "Buy something from them, or take part in what they offer. It is a good way to say thank you." },
      ],
    },
    gear: {
      title: "Camera, lenses", em: "and settings",
      items: [
        { title: "Morning aarti", text: "50mm lens. Expose for the lights. Around 1/30 of a second to show movement." },
        { title: "Walking the ghats", text: "35mm lens for this film. Shivam often uses 28mm here too." },
        { title: "Portraits", text: "35mm at f/2, close to the person. ISO 200 once the sun is out." },
        { title: "What he used", text: "Leica M11-P and Leica Q, with Summilux-M 35mm f/1.4, Summilux-M 50mm f/1.4 and Summicron-M 28mm f/2 lenses. You can do this walk with any camera." },
      ],
    },
    questions: [
      { question: "What time should I reach Assi Ghat for the morning aarti?", answer: "In the film, Shivam arrives at about 5:00 am, half an hour before the ceremony. The times change with the season, so check the evening before, and always come at least 30 minutes early for a good place." },
      { question: "How long is the walk from Assi Ghat to Dashashwamedh Ghat?", answer: "About 2.5 hours at an easy pace. If you stop often to photograph, keep the whole morning free. Shivam started at 5 am and finished just before 10 am." },
      { question: "Can I photograph the cremation ghats in Varanasi?", answer: "Only with permission from the family. They are in grief, so put respect first. Shivam does not photograph a cremation without it." },
      { question: "Which lens is best for the ghats of Varanasi?", answer: "Shivam uses 50mm for the morning aarti and 35mm for the rest of this walk, and often 28mm. Use what you have, and get close by talking to people." },
    ],
  },
];

export const episodePath = ({ slug }) => `/youtube/${slug}`;
export const thumbnail = ({ id }) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
// 64 becomes 1:04
export const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
