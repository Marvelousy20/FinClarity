"use client";

import { useState } from "react";
import { expertServices } from "@/lib/data/marketing";
import { useDemo } from "@/lib/demo/store";
import { formatMoney } from "@/lib/finance/money";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoNote } from "@/components/ui/DemoNote";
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
        description="Proposed services and hypothetical prices for a human review of the same records. No professional is listed, because none have been verified for this product."
      />
      <DemoNote>
        With your permission, organised records could be shared before a consultation. This demo does not share anything. A commission on introductions is not an active arrangement.
      </DemoNote>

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
            setError("Enter your name so the note is identifiable in this browser.");
            return;
          }
          setError("");
          demo.addEnquiry({ name: name.trim(), service, note: note.trim() });
          setSavedId(service);
          setNote("");
        }}
      >
        <h2 className="text-lg font-medium">Enquiry</h2>
        <p className="text-sm text-muted-foreground">
          Coming soon. Submitting saves the note in this browser only. No expert is contacted and no booking is made.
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
            Saved in this browser for {savedId}. Nothing was sent.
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
