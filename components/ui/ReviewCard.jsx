import React from "react";
import Image from "next/image";
import Link from "next/link";

export const Avatar = ({ name, photo, size = 44 }) =>
  photo ? (
    <Image src={photo} alt={`${name}, guest of Varanasi Photo Tours`} width={size} height={size} className="review-avatar" style={{ width: size, height: size }} />
  ) : (
    <span className="review-avatar review-initial" style={{ width: size, height: size }} aria-hidden="true">{name[0]}</span>
  );

export const ReviewPerson = ({ review: { name, place, photo }, size }) => (
  <div className="review-person">
    <Avatar name={name} photo={photo} size={size} />
    <div>
      <span className="review-name">{name}</span>
      {place && <span className="review-handle">{place}</span>}
    </div>
  </div>
);

// The start of a review. The card opens the whole text on its own page.
const ReviewCard = ({ review }) => (
  <Link href={review.href} className="review-card">
    <p className="review-text review-clamp">{review.full.trim()}</p>
    <ReviewPerson review={review} />
  </Link>
);

export default ReviewCard;
