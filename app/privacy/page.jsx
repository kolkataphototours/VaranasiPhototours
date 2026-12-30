import React from "react";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { site } from "@/data/site";
import { pageMetadata } from "@/data/site/seo";
import { breadcrumbs } from "@/data/site/structured";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "What happens to your details when you visit the Varanasi Photo Tours website, send us a message or watch a video, and how to ask us to delete them.",
  path: "/privacy/",
});

const Out = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;

// Keep this in step with what the site does: ContactForm.jsx, Analytics.jsx, VideoGrid.jsx and Player.jsx.
const Privacy = () => (
  <>
    <JsonLd data={breadcrumbs(["Privacy", "/privacy/"])} />
    <PageHero eyebrow="Privacy" title="How we use your" em="details." sub="A short, plain explanation of what this website collects and why." />
    <section className="section">
      <div className="prose">
        <p>This website belongs to {site.name}, in {site.location}. Last updated on 30 December 2026.</p>

        <h2>When you send us a message</h2>
        <p>
          The contact form asks for your name, your email address and your message. Your phone number is optional. We use these details only to
          answer you and to plan your tour, workshop or shoot. We do not sell them.
        </p>
        <p>
          The form is delivered to our email by <Out href="https://web3forms.com/privacy">Web3Forms</Out>, which also keeps a copy for a limited
          time and checks messages for spam. Our email is with Google. If you write to us on WhatsApp, Instagram, Facebook or YouTube, the privacy
          rules of that service apply too.
        </p>

        <h2>How we count visits</h2>
        <p>
          We use Google Analytics to see how many people visit, which country they come from, which pages they read and which links they tap. This
          helps us improve the website. Google Analytics does not receive what you write in the contact form, and we keep its advertising
          features turned off.
        </p>
        <p>
          Google Analytics saves small files, called cookies, in your browser to recognise a returning visitor. They last for up to two years, and
          you can delete them in your browser at any time. If you visit from the European Union, Iceland, Liechtenstein, Norway, Switzerland or the
          United Kingdom, we do not set these cookies, and Google receives only basic information about the visit.
        </p>
        <p>
          Google explains <Out href="https://policies.google.com/technologies/partner-sites">how it uses information from websites like
          ours</Out>. You can also block Google Analytics on every website with
          Google&apos;s <Out href="https://tools.google.com/dlpage/gaoptout">browser add-on</Out>.
        </p>

        <h2>Videos</h2>
        <p>
          Our videos are on YouTube. The preview pictures come from YouTube when you open a page with videos, and a video itself loads only when
          you press play. The only exception is the page of a single video, where YouTube&apos;s player loads with the page, in
          its privacy-enhanced version. <Out href="https://policies.google.com/privacy">Google&apos;s privacy policy</Out> covers both.
        </p>

        <h2>The company that hosts this website</h2>
        <p>
          <Out href="https://www.hostinger.com/legal/privacy-policy">Hostinger</Out> runs the server for this website. Like every web server, it
          receives your IP address and your browser type in order to send you the pages.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask us what details we have about you, ask us to correct them, or ask us to delete them. Write
          to <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.phoneHref}>{site.phone}</a>.
        </p>
      </div>
    </section>
  </>
);

export default Privacy;
