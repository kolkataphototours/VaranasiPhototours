import reviewCardDetails from "@/components/Home/ReviewCardDetails";
import testimonialDetails1 from "@/components/Reviews/TestimonialDetail1";
import testimonialDetails2 from "@/components/Reviews/TestimonialDetails2";

export const locations = [
  {
    name: "Sadhu Boat Shoot",
    slug: "sadhu",
    image: "/images/Shootingsites/Sadhu/2.jpg",
    text: "Out on the Ganges with a sadhu in a wooden boat. Open water, soft light and time to work on a portrait.",
  },
  {
    name: "Ganga Aarti",
    slug: "ganga",
    image: "/images/Shootingsites/Ganga/4.jpg",
    text: "Priests, fire and smoke on the ghats after dark. A ritual full of gesture, movement and strong light.",
  },
  {
    name: "Ganges Shore Line",
    slug: "ganges",
    image: "/images/Shootingsites/Ganges/2.jpg",
    text: "Boats, birds and bathers along the river. Daily rituals unfold here against wide, quiet water.",
  },
  {
    name: "Nagas and Aghoris",
    slug: "nagas",
    image: "/images/Shootingsites/Nagas/1.jpg",
    text: "Portraits of the ascetics who live by the river, approached with patience and respect.",
  },
  {
    name: "Streets and Lanes",
    slug: "streets",
    image: "/images/Shootingsites/Streets/1.jpg",
    text: "Painted walls, open doorways and everyday life in the narrow lanes of the old city.",
  },
  {
    name: "Brick Factory",
    slug: "brick",
    image: "/images/Shootingsites/Brick/2.jpg",
    text: "Workers, dust and towering stacks of brick. Strong shapes and hard physical work.",
  },
  {
    name: "Dhobi Ghat",
    slug: "dhobi",
    image: "/images/Shootingsites/Dhobi/4.jpg",
    text: "Washermen at work on the river's edge, with long lines of cloth drying across the steps.",
  },
  {
    name: "Mud Wrestling",
    slug: "mud",
    image: "/images/Shootingsites/Mud/1.jpg",
    text: "Inside a traditional wrestling school, where training, colour and low light meet.",
  },
];

export const services = [
  {
    title: "Photo Tours",
    subtitle: "Guided photo tours through the ghats, lanes and villages of Varanasi.",
    text: "Discover hidden gems and iconic locations with guides who know the city from the inside out.",
    image: "/images/Toursworkshops/Phototours/1.jpg",
    href: "/tours-workshops/photo-tours",
  },
  {
    title: "Workshops",
    subtitle: "Private or group photography workshops with Shivam.",
    text: "From camera technique and choosing a subject to telling stories through your photographs.",
    image: "/images/Toursworkshops/Workshop/1.jpg",
    href: "/tours-workshops/workshops",
  },
  {
    title: "Fixer Services",
    subtitle: "Your team on the ground for shoots in Varanasi and across India.",
    text: "Research, permissions, location scouting and logistics for photographers and filmmakers.",
    image: "/images/Toursworkshops/Fixers/1.jpg",
    href: "/tours-workshops/fixers",
  },
  {
    title: "Customized Photo Tours",
    subtitle: "Varanasi and the rest of India, at your own pace.",
    text: "A private itinerary designed around your photography goals and interests.",
    image: "/images/Toursworkshops/Customized/1.jpg",
    href: "/tours-workshops/customized",
  },
];

// The first digit of a review URL picks the list, the rest is the id in it.
// See app/reviews/[id]/page.jsx.
const review = (list, listNumber, id) => {
  const { name, place, text, profilePic } = list.find((r) => r.id === id);
  return {
    name,
    place,
    text,
    photo: `/images/reviews/profile-image/${profilePic}.jpg`,
    href: `/reviews/${listNumber}${id}`,
  };
};

export const reviews = [
  review(testimonialDetails2, 1, 0),
  review(reviewCardDetails, 3, 0),
  review(reviewCardDetails, 3, 1),
  review(reviewCardDetails, 3, 2),
  review(testimonialDetails1, 0, 1),
  review(testimonialDetails2, 1, 4),
];

export const videos = [
  { id: "lCX9fgo5y-I", label: "Review 01", title: "Simon Lister" },
  { id: "V0k-VQsrmZU", label: "Review 02", title: "Matt and Piet" },
  { id: "pn1oGp-s3uc", label: "Review 03", title: "Filming Project" },
];
