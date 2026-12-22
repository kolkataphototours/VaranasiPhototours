import React from "react";
import Link from "next/link";
import { Avatar } from "@/components/ui/ReviewCard";
import { reviews } from "@/data/home/content";

const Reviews = () => (
  <section className="section reviews-section home-reviews">
    <div className="section-inner">
      <div className="hr-head">
        <h2 className="sec-h">What photographers <em>say</em></h2>
        <Link href="/reviews" className="btn-ghost-ink">Read all reviews →</Link>
      </div>
      <div className="hr-row">
        {reviews.map(({ id, name, place, photo, quote, href }) => (
          <Link key={id} href={href} className="hr-item">
            <blockquote>“{quote}”</blockquote>
            <div className="review-person">
              <Avatar name={name} photo={photo} />
              <div>
                <span className="review-name">{name}</span>
                <span className="review-handle">{place}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;
