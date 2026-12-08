"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Send } from "lucide-react";

interface ContactFormProps {
  recipientEmail: string;
}

export function ContactForm({ recipientEmail }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildEmailBody = () =>
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const finalSubject = subject.trim() || `Project Inquiry from ${name.trim()}`;
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(buildEmailBody())}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(recipientEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="border border-border-subtle bg-bg-secondary p-5 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <p className="mono-label text-accent">Contact Form</p>
          <h2 className="mt-1 font-display text-xl font-bold uppercase tracking-tight text-text-primary sm:text-2xl">
            Send a Message
          </h2>
        </div>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 border border-border-subtle bg-bg-primary px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary transition-colors hover:border-accent hover:text-accent cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Email Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Email</span>
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Your full name"
              className="w-full border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-accent focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="you@example.com"
              className="w-full border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-subject"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={subject}
            onChange={(event) => {
              setSubject(event.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Web / Mobile Project Collaboration"
            className="w-full border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-accent focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-message"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Tell me about your project, timeline, or collaboration idea..."
            className="w-full resize-y border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-accent focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 border border-accent bg-accent px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-ink transition-colors duration-200 hover:bg-[#e4ff7a] sm:w-auto cursor-pointer"
          >
            <span>Send via Email</span>
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {submitted && (
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
              Email draft opened — or send directly to {recipientEmail}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
