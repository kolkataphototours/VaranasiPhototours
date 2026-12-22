import testimonialDetails1 from "@/components/Reviews/TestimonialDetail1";
import testimonialDetails2 from "@/components/Reviews/TestimonialDetails2";
import testimonialDetails3 from "@/data/reviews/testimonialDetails/1";
import reviewCardDetails from "@/components/Home/ReviewCardDetails";

// A review address is /reviews/<list number><position in that list>, for example /reviews/30.
const lists = [testimonialDetails1, testimonialDetails2, testimonialDetails3, reviewCardDetails];

export const reviewIds = lists.flatMap((list, n) => list.map((_, i) => `${n}${i}`));

export const getReview = (id) => lists[Number(id[0])]?.[Number(id.slice(1))];
