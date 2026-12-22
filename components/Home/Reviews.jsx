import React from "react";
import Image from "next/image";
import Link from "next/link";
import { reviews } from "@/data/home/content";

const Reviews = () => (
  <section className="section reviews-section">
    <div className="section-inner">
      <p className="sec-tag">What clients say</p>
      <h2 className="sec-h">What photographers<br /><em>say</em></h2>
      <div className="reviews-grid">
        {reviews.map(({ name, place, text, photo, href }) => (
          <Link key={href} href={href} className="review-card">
            <span className="review-quote-mark" aria-hidden="true">&quot;</span>
            <p className="review-text">{text}</p>
            <div className="review-person">
              <Image src={photo} alt="" width={44} height={44} className="review-avatar" />
              <div>
                <span className="review-name">{name}</span>
                <span className="review-handle">{place}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div className="sec-more">
        <Link href="/reviews" className="btn-ink">Read all reviews</Link>
      </div>
    </div>
  </section>
);

export default Reviews;
