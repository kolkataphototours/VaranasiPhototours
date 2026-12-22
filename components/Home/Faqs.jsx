import React from "react";
import Link from "next/link";
import JsonLd from "@/components/ui/JsonLd";
import { faqs } from "@/data/home/faqs";
import { faqPage } from "@/data/site/structured";

const half = Math.ceil(faqs.length / 2);

const Faqs = () => (
  <section className="section">
    <JsonLd data={faqPage(faqs)} />
    <div className="section-inner">
      <div className="team-head">
        <div>
          <p className="sec-tag">Good to know</p>
          <h2 className="sec-h">Questions <em>before you come</em></h2>
        </div>
        <p>These are the things photographers often want to know before a trip to Varanasi. If your question is not here, just ask us.</p>
      </div>
      <div className="faq-columns">
        {[faqs.slice(0, half), faqs.slice(half)].map((column) => (
          <div key={column[0].question}>
            {column.map(({ question, answer, link }) => (
              <details key={question} className="faq">
                <summary><h3>{question}</h3></summary>
                <p>{answer}</p>
                {link && <p><Link href={link.href}>{link.label} →</Link></p>}
              </details>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Faqs;
