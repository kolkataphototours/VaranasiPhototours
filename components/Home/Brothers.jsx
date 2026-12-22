import React from "react";
import Image from "next/image";
import Link from "next/link";
import shivam from "@/public/images/about/shivam-profile-picture.jpg";
import shubham from "@/public/images/about/shubham-profile-picture.jpg";

const Brothers = () => (
  <section className="about-strip">
    <div className="about-img-side">
      <Image src={shivam} alt="Shivam Pandey" sizes="(max-width:900px) 50vw, 25vw" />
      <Image src={shubham} alt="Shubham Pandey" sizes="(max-width:900px) 50vw, 25vw" />
    </div>
    <div className="about-text-side">
      <p className="sec-tag">Your guides</p>
      <h2 className="about-quote">
        Capture the essence of Varanasi with a brother duo who knows the city best from the inside out.
      </h2>
      <p className="about-text">
        Shivam and Shubham Pandey were born in Varanasi. Over the last five years, they have worked with over
        200 photographers and filmmakers in Varanasi and across India, at every skill level.
      </p>
      <Link href="/about" className="btn-amber">Read our story →</Link>
    </div>
  </section>
);

export default Brothers;
