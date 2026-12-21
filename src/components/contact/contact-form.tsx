"use client";

import { useState, type FormEvent } from "react";
import { WilSelect } from "@/components/website/wil-select";

const services = [
  "Business systems",
  "Websites & e-commerce",
  "Custom software",
  "Digital platforms",
  "Automation & AI",
  "Technology consulting",
  "Other",
];

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [service, setService] = useState("");
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (pending) return;

    if (!service) {
      setSuccess(false);
      setStatus("Please select a service.");
      return;
    }

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));

    setPending(true);
    setStatus("");
    setSuccess(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send your message.");
      }

      setSuccess(true);
      setStatus("Thank you. Your message has been sent.");
      form.reset();
      setService("");
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to send your message. Please try again."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="wil-contact-form" onSubmit={submit}>
      <div className="wil-contact-fields">
        <label>
          Name *
          <input
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            maxLength={120}
            required
          />
        </label>

        <label>
          Email *
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            maxLength={254}
            required
          />
        </label>

        <label>
          Company *
          <input
            name="company"
            autoComplete="organization"
            placeholder="Your company"
            maxLength={160}
            required
          />
        </label>

        <WilSelect
          label="Service"
          name="service"
          required
          value={service}
          options={services.map(item => ({ value: item, label: item }))}
          placeholder="Select a service"
          onChange={value => {
            setService(value);
            setStatus("");
          }}
        />

        <label className="wil-contact-message">
          Message *
          <textarea
            name="message"
            rows={6}
            minLength={10}
            maxLength={5000}
            placeholder="Tell us about your project, goals or any questions..."
            required
          />
        </label>
      </div>

      <button
        className="wil-contact-submit"
        type="submit"
        disabled={pending}
      >
        {pending ? "Sending..." : "Send message"}
      </button>

      {status && (
        <p
          role={success ? "status" : "alert"}
          className={success ? "wil-contact-success" : "wil-contact-error"}
        >
          {status}
        </p>
      )}
    </form>
  );
}

export default ContactForm;
