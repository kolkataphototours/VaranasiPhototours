import React from "react";
import Image from "next/image";
import Link from "next/link";
import { team, teamIntro } from "@/data/team";

const sizes = "(max-width:600px) 80vw, (max-width:1280px) 31vw, 400px";

const Team = () => (
  <section className="section team-section">
    <div className="section-inner">
      <div className="team-head">
        <div>
          <p className="sec-tag">People behind the tours and workshops</p>
          <h2 className="sec-h">Our <em>Team</em></h2>
        </div>
        <p>{teamIntro}</p>
      </div>
      <div className="team-photos">
        {team.map(({ id, name, role, photo, alt, short }) => (
          <article key={id}>
            <div className="team-photo">
              <Image src={photo} alt={alt} fill sizes={sizes} />
              <h3>{name}</h3>
            </div>
            <p className="team-role">{role}</p>
            <p className="team-short">{short}</p>
          </article>
        ))}
      </div>
      <p className="more-link"><Link href="/about" className="btn-amber">Meet the team →</Link></p>
    </div>
  </section>
);

export default Team;
