import React from "react";
import Link from "next/link";
import { getReview } from "@/data/reviews";

// One client quote on a dark band. `text` must be copied word for word from that review.
const QuoteBand = ({ id, text }) => {
  const { name, place, href } = getReview(id);
  return (
    <section className="quote-band">
      <div className="quote-band-inner">
        <blockquote>“{text}”</blockquote>
        <div>
          <p className="review-name">{name}</p>
          {place && <p className="review-handle">{place}</p>}
          <Link href={href} className="hc-card-link">Read the full review →</Link>
        </div>
      </div>
    </section>
  );
};

export default QuoteBand;
