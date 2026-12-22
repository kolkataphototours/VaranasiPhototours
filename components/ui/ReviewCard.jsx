import React from "react";
import Image from "next/image";
import Link from "next/link";

export const Avatar = ({ name, photo, size = 44 }) =>
  photo ? (
    <Image src={photo} alt={`${name}, guest of Varanasi Photo Tours`} width={size} height={size} className="review-avatar" style={{ width: size, height: size }} />
  ) : (
    <span className="review-avatar review-initial" style={{ width: size, height: size }} aria-hidden="true">{name[0]}</span>
  );

const ReviewCard = ({ review: { name, place, excerpt, photo, href } }) => (
  <Link href={href} className="review-card">
    <span className="review-quote-mark" aria-hidden="true">&quot;</span>
    <p className="review-text">{excerpt}</p>
    <div className="review-person">
      <Avatar name={name} photo={photo} />
      <div>
        <span className="review-name">{name}</span>
        {place && <span className="review-handle">{place}</span>}
      </div>
    </div>
  </Link>
);

export default ReviewCard;
