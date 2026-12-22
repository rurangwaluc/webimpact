"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, AlertCircle, LoaderCircle } from "lucide-react";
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
  const submitting = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, setPending] = useState(false);
  const [service, setService] = useState("");
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting.current) return;

    if (!service) {
      setSuccess(false);
      setStatus("Please select a service.");
      formRef.current
        ?.querySelector<HTMLButtonElement>('[role="combobox"]')
        ?.focus();
      return;
    }

    const form = event.currentTarget;
    const payload = Object.fromEntries(
      Array.from(new FormData(form).entries()).map(([key, value]) => [
        key,
        typeof value === "string" ? value.trim() : value,
      ])
    );

    if (
      typeof payload.name !== "string" ||
      !payload.name ||
      typeof payload.company !== "string" ||
      !payload.company ||
      typeof payload.message !== "string" ||
      payload.message.length < 10
    ) {
      setSuccess(false);
      setStatus("Please enter your name, company and a message of at least 10 characters.");
      return;
    }

    submitting.current = true;
    setPending(true);
    setStatus("");
    setSuccess(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result || result.success === false) {
        throw new Error(
          result?.message ||
          "Unable to send your message. Please try again."
        );
      }

      setSuccess(true);
      setStatus("Thank you. Your message has been sent. We look forward to discussing your business needs.");
      form.reset();
      setService("");
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to send your message. Please try again."
      );
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <form
      ref={formRef}
      className="wil-contact-form"
      onSubmit={submit}
      aria-busy={pending}
    >
      <div className="wil-contact-fields">
        <label>
          Full name *
          <input
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            maxLength={120}
            required
          />
        </label>

        <label>
          Email address *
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
          Company or organization *
          <input
            name="company"
            autoComplete="organization"
            placeholder="Your company or organization"
            maxLength={160}
            required
          />
        </label>

        <WilSelect
          label="How can we help?"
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
          Tell us about your project *
          <textarea
            name="message"
            rows={6}
            minLength={10}
            maxLength={5000}
            placeholder="What would you like to improve? Tell us about your goals, challenges or project idea."
            required
          />
        </label>
      </div>

      <button
        className="wil-contact-submit"
        type="submit"
        disabled={pending}
      >
        {pending ? (
          <>
            <LoaderCircle className="wil-e-spinner" size={18} aria-hidden="true" />
            Sending message...
          </>
        ) : (
          <>
            Send message <ArrowRight size={18} aria-hidden="true" />
          </>
        )}
      </button>

      <p className="wil-e-form-note">
        We'll use the information you provide to respond to your enquiry.
      </p>

      {status && (
        <p
          role={success ? "status" : "alert"}
          className={success ? "wil-contact-success" : "wil-contact-error"}
        >
          {success ? (
            <CheckCircle2 size={20} aria-hidden="true" />
          ) : (
            <AlertCircle size={20} aria-hidden="true" />
          )}
          <span>{status}</span>
        </p>
      )}
    </form>
  );
}

export default ContactForm;
