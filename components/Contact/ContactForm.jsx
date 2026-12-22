"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const SERVICE = "service_cy3bos6";
const TEMPLATE = "template_3wd7rr1";
const PUBLIC_KEY = "user_XHF86IxgqPH6n4BmCRK2m";
const MIN_SECONDS = 3; // People need longer than this to fill in the form. Bots don't.
const MAX_LINKS = 2; // Spam is usually full of links.

// `short` is the version on the home page: name, email and message only.
const ContactForm = ({ interests = [], short = false }) => {
  const [status, setStatus] = useState("idle");
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const sendEmail = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { name, email, interest, dates, message, website } = Object.fromEntries(new FormData(form));

    // The "website" field is hidden, so only a bot fills it in. It gets the same answer as everyone else.
    if (website) {
      setStatus("sent");
      return;
    }
    if (Date.now() - openedAt.current < MIN_SECONDS * 1000) {
      setStatus("tooFast");
      return;
    }
    if ((message.match(/https?:\/\/|www\./gi) ?? []).length > MAX_LINKS) {
      setStatus("links");
      return;
    }

    setStatus("sending");
    // The email template only has a name, email and message, so the extra answers go in the message.
    const extras = [interest && `Interested in: ${interest}`, dates && `Travel dates: ${dates}`].filter(Boolean);
    try {
      // Loads only when someone sends a message, so the page itself stays light.
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        SERVICE,
        TEMPLATE,
        { name, email, message: [...extras, message].join("\n") },
        { publicKey: PUBLIC_KEY, blockHeadless: true, limitRate: { id: "contact-form", throttle: 30000 } }
      );
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus(error?.status === 429 ? "wait" : "failed");
    }
  };

  const messages = {
    sent: "Thank you, your message has been sent.",
    failed: "Sorry, your message could not be sent. Please try again or message us on WhatsApp.",
    tooFast: "That was quick. Please check your message and press send again.",
    links: `Please use no more than ${MAX_LINKS} links in your message.`,
    wait: "You have just sent a message. Please wait half a minute before sending another.",
  };

  return (
    <form className="contact-form" onSubmit={sendEmail}>
      <label>
        Full name
        <input type="text" name="name" autoComplete="name" maxLength={100} required />
      </label>
      <label>
        Email address
        <input type="email" name="email" autoComplete="email" maxLength={200} required />
      </label>
      {!short && (
        <>
          <label>
            I am interested in (optional)
            <select name="interest" defaultValue="">
              <option value="">Please choose</option>
              {interests.map((name) => <option key={name}>{name}</option>)}
              <option>Something else</option>
            </select>
          </label>
          <label>
            Travel dates (optional)
            <input type="text" name="dates" maxLength={100} placeholder="For example, early March" />
          </label>
        </>
      )}
      <label className="wide">
        Message
        <textarea name="message" rows={short ? 4 : 6} maxLength={5000} placeholder={short ? "Your dates, and what you would love to photograph" : undefined} required />
      </label>
      <div className="form-check" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-actions wide">
        <button type="submit" className={short ? "btn-amber" : "btn-ink"} disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message →"}
        </button>
        {short && <Link href="/contact" className="btn-outline-light">Go to the contact page</Link>}
      </div>
      <p role="status" className="contact-form-status">{messages[status]}</p>
    </form>
  );
};

export default ContactForm;
