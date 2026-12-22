import React from "react";
import Link from "next/link";
import ReviewCard from "@/components/ui/ReviewCard";
import { reviews } from "@/data/home/content";

const Reviews = () => (
  <section className="section reviews-section">
    <div className="section-inner">
      <p className="sec-tag">What clients say</p>
      <h2 className="sec-h">What photographers<br /><em>say</em></h2>
      <div className="reviews-grid">
        {reviews.map((review) => <ReviewCard key={review.id} review={review} />)}
      </div>
      <div className="sec-more">
        <Link href="/reviews" className="btn-ink">Read all reviews</Link>
      </div>
    </div>
  </section>
);

export default Reviews;
