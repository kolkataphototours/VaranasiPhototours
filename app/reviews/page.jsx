import React from "react";
import CallToAction from "@/components/ui/CallToAction";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import ReviewCard, { Avatar } from "@/components/ui/ReviewCard";
import VideoGrid from "@/components/ui/VideoGrid";
import { videos } from "@/data/home/content";
import { getReview, reviewIds } from "@/data/reviews";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs } from "@/data/site/structured";

export const metadata = pageMetadata({
  title: "Reviews from Photographers",
  description:
    "Read and watch what photographers and filmmakers from around the world say about working with Shivam and Shubham Pandey in Varanasi and India.",
  path: "/reviews/",
});

const FEATURED = "31";

const Reviews = () => {
  const featured = getReview(FEATURED);
  return (
    <>
      <JsonLd data={breadcrumbs(["Reviews", "/reviews/"])} />
      <PageHero
        eyebrow="Reviews"
        title="What photographers say after shooting"
        em="with us."
        sub="“Our guests are the heroes of our story and their reviews are our reality.” Shivam Pandey"
        image="/images/photos/sadhu-on-boat-surrounded-by-gulls-on-ganges-varanasi.jpg"
        alt="A sadhu on a boat surrounded by gulls on the Ganges"
      />

      <section className="section">
        <div className="section-inner">
          <p className="sec-tag">Written reviews</p>
          <h2 className="sec-h">In their own <em>words.</em></h2>
          <div className="featured-review">
            <div>
              <Avatar name={featured.name} photo={featured.photo} size={96} />
              <p className="review-name">{featured.name}</p>
              <p className="review-handle">{featured.place}</p>
            </div>
            <blockquote>“{featured.full.trim()}”</blockquote>
          </div>
          <div className="reviews-grid">
            {reviewIds.filter((id) => id !== FEATURED).map((id) => <ReviewCard key={id} review={getReview(id)} />)}
          </div>
        </div>
      </section>

      <section className="section videos-section">
        <div className="section-inner">
          <p className="sec-tag">Video reviews</p>
          <h2 className="sec-h">Hear it from <em>them.</em></h2>
          <VideoGrid videos={videos} />
        </div>
      </section>

      <CallToAction title="Ready to write your own" em="review?" />
    </>
  );
};

export default Reviews;
