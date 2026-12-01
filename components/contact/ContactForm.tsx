"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/config/site";
import { Button } from "@/components/ui/Button";
import { Field, controlClass } from "@/components/ui/Field";

const topics = ["Product", "Pricing", "Support", "Partnerships", "Press", "Something else"] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [topic, setTopic] = useState<(typeof topics)[number]>("Product");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  return (
    <form
      className="grid gap-4 border border-border bg-surface p-6 sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        const nextErrors: Record<string, string> = {};
        if (!name.trim()) nextErrors.name = "Enter your name.";
        if (!email.includes("@")) nextErrors.email = "Enter a valid email address.";
        if (message.trim().length < 10) nextErrors.message = "Tell us a little more, at least a sentence.";
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        const subject = encodeURIComponent(`${topic} — ${name.trim()}`);
        const body = encodeURIComponent(
          [`Name: ${name.trim()}`, `Email: ${email.trim()}`, business.trim() ? `Business: ${business.trim()}` : "", `Topic: ${topic}`, "", message.trim()]
            .filter(Boolean)
            .join("\n"),
        );
        window.location.href = `${siteConfig.contact.href}?subject=${subject}&body=${body}`;
        setSent(true);
      }}
    >
      <Field label="Name" htmlFor="contact-name" error={errors.name}>
        <input value={name} onChange={(event) => setName(event.target.value)} className={controlClass} autoComplete="name" />
      </Field>
      <Field label="Email" htmlFor="contact-email" error={errors.email}>
        <input value={email} onChange={(event) => setEmail(event.target.value)} className={controlClass} autoComplete="email" />
      </Field>
      <Field label="Business" htmlFor="contact-business" hint="Optional">
        <input value={business} onChange={(event) => setBusiness(event.target.value)} className={controlClass} autoComplete="organization" />
      </Field>
      <label className="grid gap-2 text-sm">
        <span className="font-medium">Topic</span>
        <select value={topic} onChange={(event) => setTopic(event.target.value as (typeof topics)[number])} className={controlClass}>
          {topics.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <Field label="Message" htmlFor="contact-message" error={errors.message}>
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} className={`${controlClass} h-36 py-2`} />
      </Field>
      <Button type="submit">Send message</Button>
      {sent ? (
        <p role="status" className="text-sm text-muted-foreground">
          Your email app is opening a message to {siteConfig.contact.email}.
        </p>
      ) : null}
    </form>
  );
}
