import React from "react";

// Facts about the page for search engines. "<" is escaped so text can't end the script early.
const JsonLd = ({ data }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
  />
);

export default JsonLd;
