"use client";
import React, { useState } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const [status, setStatus] = useState("idle");

  const sendEmail = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm(
        "service_cy3bos6",
        "template_3wd7rr1",
        form,
        "user_XHF86IxgqPH6n4BmCRK2m"
      );
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return (
    <form className="contact-form" onSubmit={sendEmail}>
      <label>
        Full name
        <input type="text" name="name" autoComplete="name" required />
      </label>
      <label>
        Email address
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        Message
        <textarea name="message" rows={6} required />
      </label>
      <button type="submit" className="btn-ink" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message →"}
      </button>
      <p role="status" className="contact-form-status">
        {status === "sent" && "Thank you, your message has been sent."}
        {status === "failed" &&
          "Sorry, your message could not be sent. Please try again or message us on WhatsApp."}
      </p>
    </form>
  );
};

export default ContactForm;
