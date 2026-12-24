import React from "react";
import { site } from "@/data/site";

// Where visitors must agree before cookies are set: the EU, Iceland, Liechtenstein, Norway, the UK and Switzerland.
const COOKIE_CONSENT_REGIONS =
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ");

// Google Analytics. It runs only on the live address, so the preview site is not counted.
// Visits from the regions above are counted without cookies, and advertising features are off everywhere.
// Page changes inside the site are counted by "Enhanced measurement" in the Analytics settings.
const script = `
if (location.hostname === ${JSON.stringify(new URL(site.url).hostname)}) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("consent", "default", { analytics_storage: "denied", region: ${JSON.stringify(COOKIE_CONSENT_REGIONS)} });
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  gtag("js", new Date());
  gtag("config", ${JSON.stringify(site.analyticsId)}, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}";
  document.head.appendChild(tag);
}`;

const Analytics = () => (site.analyticsId ? <script dangerouslySetInnerHTML={{ __html: script }} /> : null);

export default Analytics;
