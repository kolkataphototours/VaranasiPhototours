import list0 from "./lists/0";
import list1 from "./lists/1";
import list2 from "./lists/2";
import list3 from "./lists/3";

// A review address is /reviews/<list number><position in that list>, for example /reviews/30.
const lists = [list0, list1, list2, list3];

// The order on the reviews page: list 3 first, then 1, 0 and 2.
export const reviewIds = [3, 1, 0, 2].flatMap((n) => lists[n].map((_, i) => `${n}${i}`));

export const getReview = (id) => {
  const { name, place, text, feeling, instagram, profilePic, pics } = lists[Number(id[0])][Number(id.slice(1))];
  return {
    id,
    name,
    place,
    excerpt: text,
    full: feeling,
    instagram,
    // Reviewers without a portrait get their initial instead.
    photo: profilePic === "no_profile" ? null : `/images/reviews/profile-image/${profilePic}.jpg`,
    pics: pics.map(([file, alt]) => ({ src: `/images/reviews/photos/${file}`, alt: `${alt}, photographed by ${name}` })),
    href: `/reviews/${id}`,
  };
};
