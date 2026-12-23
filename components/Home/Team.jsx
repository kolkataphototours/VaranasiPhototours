import React from "react";
import Link from "next/link";
import TeamCards from "@/components/Team/TeamCards";
import { team, teamIntro } from "@/data/team";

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
      <TeamCards people={team} />
      <p className="sec-more"><Link href="/about" className="btn-accent">Meet the team →</Link></p>
    </div>
  </section>
);

export default Team;
