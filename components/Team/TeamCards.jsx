import React from "react";
import Image from "next/image";
import Link from "next/link";
import { firstName, personPath } from "@/data/team";

const sizes = "(max-width:600px) 80vw, (max-width:1280px) 31vw, 400px";

// A photo card for each person. The whole card opens that person's page.
const TeamCards = ({ people }) => (
  <div className="team-photos">
    {people.map((person) => (
      <Link key={person.id} href={personPath(person)} className="team-card">
        <div className="team-photo">
          <Image src={person.photo} alt={person.alt} fill sizes={sizes} />
          <h3>{person.name}</h3>
        </div>
        <p className="team-role">{person.role}</p>
        <p className="team-short">{person.short}</p>
        <span className="team-more">More about {firstName(person)} →</span>
      </Link>
    ))}
  </div>
);

export default TeamCards;
