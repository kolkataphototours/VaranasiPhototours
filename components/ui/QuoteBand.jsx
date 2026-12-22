import React from "react";
import Link from "next/link";
import { Avatar } from "@/components/ui/ReviewCard";
import { getReview } from "@/data/reviews";

// One client quote beside a heading. `text` must be copied word for word from that review.
const QuoteBand = ({ id, text, title = "From a photographer", em = "who came with us" }) => {
  const { name, place, photo, href } = getReview(id);
  return (
    <section className="section">
      <div className="section-inner tour-row">
        <h2 className="sec-h">{title} <em>{em}</em></h2>
        <div className="tour-text">
          <blockquote>“{text}”</blockquote>
          <div className="review-person">
            <Avatar name={name} photo={photo} />
            <div>
              <span className="review-name">{name}</span>
              {place && <span className="review-handle">{place}</span>}
            </div>
          </div>
          <div className="tour-end"><Link href={href} className="btn-ghost-ink">Read the full review →</Link></div>
        </div>
      </div>
    </section>
  );
};

export default QuoteBand;
