import React from "react";
import Image from "next/image";
import Link from "next/link";
import { personPath, team } from "@/data/team";

// How Shivam teaches, in his own words. The texts are in data/tours.js, under `approach`.
const Approach = ({ intro, slow, share }) => {
  const teacher = team.find(({ id }) => id === "shivam-pandey");
  return (
    <>
      <section className="section" id="approach">
        <div className="section-inner tour-row">
          <div className="tour-photo">
            <Image src={teacher.photo} alt={teacher.alt} fill sizes="(max-width:600px) 100vw, (max-width:1280px) 50vw, 610px" />
          </div>
          <div className="tour-text">
            <p className="sec-tag">{intro.tag}</p>
            <h2 className="sec-h">{intro.title} <em>{intro.em}</em></h2>
            {intro.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="tour-end approach-by">
              <p><strong>{teacher.name}</strong>{teacher.role}</p>
              <Link href={personPath(teacher)} className="btn-ghost-ink">More about Shivam →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner tour-row">
          <h2 className="sec-h">{slow.title} <em>{slow.em}</em></h2>
          <div className="tour-text">
            {slow.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p className="approach-line">{slow.line}</p>
          </div>
        </div>
      </section>

      <section className="section team-panel">
        <div className="section-inner tour-row">
          <div className="tour-text">
            <p className="sec-tag">{share.tag}</p>
            <h2 className="sec-h">{share.title} <em>{share.em}</em></h2>
            <p>{share.text}</p>
          </div>
          <div className="share">
            <div className="share-bar" aria-hidden="true"><span>20%</span><span>80%</span></div>
            <dl>
              <div><dt>20%</dt><dd><strong>{share.technical}</strong></dd></div>
              <div><dt>80%</dt><dd>{share.human.map((part) => <strong key={part}>{part}</strong>)}</dd></div>
            </dl>
          </div>
        </div>
        <p className="section-inner share-line">{share.line}</p>
      </section>
    </>
  );
};

export default Approach;
