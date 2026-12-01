"use client";

import { useState } from "react";
import { expertServices } from "@/lib/data/marketing";
import { useDemo } from "@/lib/demo/store";
import { formatMoney } from "@/lib/finance/money";
import { PageHeader } from "@/components/app/PageHeader";
import { Button } from "@/components/ui/Button";
import { Field, controlClass } from "@/components/ui/Field";

export function ExpertsPage() {
  const demo = useDemo();
  const [service, setService] = useState(expertServices[0].name);
  const [name, setName] = useState(demo.account?.name ?? "");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [savedId, setSavedId] = useState<string | null>(null);

  return (
    <div className="grid gap-8">
      <PageHeader
        eyebrow="Experts"
        title="A person, when the briefing is not enough."
        description="Request a financial health review, a second read of the records, or a planning session. We reply from hello@monivvia.com."
      />

      <ul className="divide-y divide-border border border-border bg-surface">
        {expertServices.map((item) => (
          <li key={item.id} className="grid gap-3 px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <h2 className="text-lg font-medium">{item.name}</h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-lg font-medium tabular-nums">{formatMoney(item.price)}</p>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  setService(item.name);
                  setSavedId(null);
                  document.getElementById("expert-enquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                Enquire
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <form
        id="expert-enquiry"
        className="grid max-w-xl gap-4 border border-border bg-surface p-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim()) {
            setError("Enter your name.");
            return;
          }
          setError("");
          const subject = encodeURIComponent(`Expert enquiry: ${service}`);
          const body = encodeURIComponent(`Name: ${name.trim()}\nService: ${service}\n\n${note.trim()}`);
          window.location.href = `mailto:hello@monivvia.com?subject=${subject}&body=${body}`;
          demo.addEnquiry({ name: name.trim(), service, note: note.trim() });
          setSavedId(service);
          setNote("");
        }}
      >
        <h2 className="text-lg font-medium">Enquiry</h2>
        <p className="text-sm text-muted-foreground">
          Tell us what you want covered. Send opens a message to hello@monivvia.com.
        </p>
        <Field label="Your name" htmlFor="expert-name" error={error}>
          <input value={name} onChange={(event) => setName(event.target.value)} className={controlClass} autoComplete="name" />
        </Field>
        <label className="grid gap-2 text-sm">
          <span className="font-medium">Service</span>
          <select value={service} onChange={(event) => setService(event.target.value)} className={controlClass}>
            {expertServices.map((item) => (
              <option key={item.id}>{item.name}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm">
          <span className="font-medium">What do you want to cover?</span>
          <textarea value={note} onChange={(event) => setNote(event.target.value)} className={`${controlClass} h-28 py-2`} />
        </label>
        <Button type="submit">Save enquiry locally</Button>
        {savedId ? (
          <p role="status" className="text-sm text-foreground">
            Your email app is opening a message about {savedId}.
          </p>
        ) : null}
        {demo.enquiries.length > 0 ? (
          <ul className="border-t border-border pt-3 text-sm text-muted-foreground">
            {demo.enquiries.map((enquiry) => (
              <li key={enquiry.id}>
                {enquiry.service} · {enquiry.name}
              </li>
            ))}
          </ul>
        ) : null}
      </form>
    </div>
  );
}
