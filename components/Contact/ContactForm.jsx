"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/data/site";
import useCaptcha from "@/components/Contact/useCaptcha";

const SEND_URL = "https://api.web3forms.com/submit";
const MIN_SECONDS = 3; // People need longer than this to fill in the form. Bots don't.
const MAX_LINKS = 2; // Spam is usually full of links.

// `dark` is the version on the black panel of the home page.
// `enquiries` are ready first lines, chosen by the ?trip= in the address.
const ContactForm = ({ dark = false, enquiries }) => {
  const [status, setStatus] = useState("idle");
  const openedAt = useRef(0);
  const messageBox = useRef(null);
  const captcha = useCaptcha(site.hcaptchaKey, dark ? "dark" : "light");

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  useEffect(() => {
    const trip = new URLSearchParams(window.location.search).get("trip");
    if (enquiries && Object.hasOwn(enquiries, trip) && !messageBox.current.value) messageBox.current.value = `${enquiries[trip]}\n\n`;
  }, [enquiries]);

  const sendEmail = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { name, email, phone, message, website } = Object.fromEntries(new FormData(form));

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

    const token = captcha.token();
    if (!token) {
      setStatus(captcha.failed ? "blocked" : "captcha");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(SEND_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.formKey,
          subject: `Website enquiry from ${name}`,
          from_name: `${site.name} website`,
          name,
          email, // Pressing reply in the inbox answers the guest at this address.
          ...(phone && { phone }),
          message,
          "h-captcha-response": token,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.success) {
        form.reset();
        setStatus("sent");
      } else {
        console.error("Contact form:", response.status, result.message);
        setStatus(response.status === 429 ? "wait" : "failed");
      }
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
    // Each captcha answer works only once.
    captcha.reset();
  };

  const messages = {
    captcha: "Please tick “I am human” first.",
    blocked: "The robot check could not load. Please refresh the page, or message us on WhatsApp.",
    sent: "Thank you, your message has been sent.",
    failed: `Sorry, your message could not be sent. Please message us on WhatsApp, or write to ${site.email}.`,
    tooFast: "That was quick. Please check your message and press send again.",
    links: `Please use no more than ${MAX_LINKS} links in your message.`,
    wait: "Too many messages were sent just now. Please wait a few minutes and try again.",
  };

  return (
    <form className="contact-form" onSubmit={sendEmail}>
      <div className="form-details">
        <label>
          Full name *
          <input type="text" name="name" autoComplete="name" maxLength={100} placeholder="e.g. Priya Sharma" required />
        </label>
        <label>
          Email address *
          <input type="email" name="email" autoComplete="email" maxLength={200} placeholder="you@example.com" required />
        </label>
        <label>
          Phone (optional)
          <input type="tel" name="phone" autoComplete="tel" maxLength={30} placeholder="+91 98765 43210" />
        </label>
      </div>
      <label className="form-message">
        Message *
        <textarea ref={messageBox} name="message" maxLength={5000} placeholder="Tell us about your photography goals, preferred dates, experience level, or anything you would like to explore in Varanasi." required />
      </label>
      <div className="form-check" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-captcha" ref={captcha.box} />
      <div className="form-actions">
        <button type="submit" className={dark ? "btn-amber" : "btn-ink"} disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message →"}
        </button>
        {dark && <Link href="/contact" className="btn-outline-light">Contact page</Link>}
      </div>
      <p role="status" className="contact-form-status">{messages[status]}</p>
    </form>
  );
};

export default ContactForm;
