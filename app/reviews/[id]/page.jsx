import React from "react";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PhotoGrid from "@/components/ui/PhotoGrid";
import { Avatar } from "@/components/ui/ReviewCard";
import { getReview, reviewIds } from "@/data/reviews";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs, review as reviewData } from "@/data/site/structured";

export const dynamicParams = false;
export const generateStaticParams = () => reviewIds.map((id) => ({ id }));

export const generateMetadata = async ({ params }) => {
  const { id } = await params;
  const { name, excerpt } = getReview(id);
  return pageMetadata({ title: `Review by ${name}`, description: excerpt, path: `/reviews/${id}/` });
};

const ReviewPage = async ({ params }) => {
  const { id } = await params;
  const review = getReview(id);
  const next = reviewIds[(reviewIds.indexOf(id) + 1) % reviewIds.length];

  return (
    <>
      <JsonLd data={reviewData(review)} />
      <JsonLd data={breadcrumbs(["Reviews", "/reviews/"], [review.name, `/reviews/${id}/`])} />
      <article className="review-page">
        <Avatar name={review.name} photo={review.photo} size={112} />
        <h1>Review by <em>{review.name}</em></h1>
        {review.place && <p className="review-handle">{review.place}</p>}
        <blockquote>“{review.full.trim()}”</blockquote>
        {review.instagram && (
          <a href={review.instagram} className="btn-ghost-ink" target="_blank" rel="noopener noreferrer">
            {review.name} on Instagram →
          </a>
        )}
        <nav className="review-nav" aria-label="Reviews">
          <Link href="/reviews" className="btn-ink">All reviews</Link>
          <Link href={`/reviews/${next}`} className="btn-ghost-ink">Next: {getReview(next).name} →</Link>
        </nav>
      </article>
      {review.pics.length > 0 && (
        <section className="section reviews-section">
          <div className="section-inner">
            <p className="sec-tag">Photographs</p>
            <h2 className="sec-h">By <em>{review.name}</em></h2>
            <PhotoGrid photos={review.pics.map((src, i) => ({ src, alt: `Photograph ${i + 1} by ${review.name}` }))} />
          </div>
        </section>
      )}
      <CallToAction />
    </>
  );
};

export default ReviewPage;
