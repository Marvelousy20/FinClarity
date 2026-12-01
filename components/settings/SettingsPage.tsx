"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { businessGoals, businessSizes, industries } from "@/lib/data/marketing";
import { useDemo } from "@/lib/demo/store";
import type { BusinessProfile } from "@/lib/types";
import { PageHeader } from "@/components/app/PageHeader";
import { Button } from "@/components/ui/Button";
import { Field, controlClass } from "@/components/ui/Field";

export function SettingsPage() {
  const demo = useDemo();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [profile, setProfile] = useState<BusinessProfile>(demo.profile);
  const [accountName, setAccountName] = useState(demo.account?.name ?? "");
  const [email, setEmail] = useState(demo.account?.email ?? "");
  const [profileMessage, setProfileMessage] = useState("");
  const [accountMessage, setAccountMessage] = useState("");
  const [accountError, setAccountError] = useState("");
  const [clearLocal, setClearLocal] = useState(false);

  return (
    <div className="grid max-w-3xl gap-10">
      <PageHeader
        eyebrow="Settings"
        title="Business and account"
        description="Update the business and the person who signs in."
      />

      <form
        className="grid gap-4 border border-border bg-surface p-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (!profile.name.trim() || !profile.industry || !profile.size || !profile.goal) {
            setProfileMessage("Name, industry, size and goal are required.");
            return;
          }
          demo.setProfile({ ...profile, name: profile.name.trim() });
          setProfileMessage("Business profile saved.");
        }}
      >
        <h2 className="text-lg font-medium">Business profile</h2>
        <Field label="Business name" htmlFor="settings-business">
          <input value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} className={controlClass} />
        </Field>
        <Select label="Industry" value={profile.industry} options={industries} onChange={(industry) => setProfile({ ...profile, industry })} />
        <Select label="Business size" value={profile.size} options={businessSizes} onChange={(size) => setProfile({ ...profile, size })} />
        <Field label="Preferred currency" htmlFor="settings-currency" hint="Nigerian naira.">
          <input id="settings-currency" value="Nigerian naira (NGN)" readOnly className={controlClass} />
        </Field>
        <Select label="Primary goal" value={profile.goal} options={businessGoals} onChange={(goal) => setProfile({ ...profile, goal })} />
        <Button type="submit">Save business profile</Button>
        {profileMessage ? <p role="status" className="text-sm">{profileMessage}</p> : null}
      </form>

      <form
        className="grid gap-4 border border-border bg-surface p-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (!demo.account) return;
          if (!accountName.trim()) {
            setAccountError("Enter a name.");
            return;
          }
          if (!email.includes("@")) {
            setAccountError("Enter an email address.");
            return;
          }
          setAccountError("");
          demo.updateAccount({ name: accountName.trim(), email: email.trim() });
          setAccountMessage("Account details saved.");
        }}
      >
        <h2 className="text-lg font-medium">Account</h2>
        <p className="text-sm text-muted-foreground">This is the person who signs in. It is separate from the business profile.</p>
        <Field label="Name" htmlFor="settings-name" error={accountError}>
          <input value={accountName} onChange={(event) => setAccountName(event.target.value)} className={controlClass} autoComplete="name" />
        </Field>
        <Field label="Email" htmlFor="settings-email">
          <input value={email} onChange={(event) => setEmail(event.target.value)} className={controlClass} autoComplete="email" />
        </Field>
        <Button type="submit">Save account details</Button>
        {accountMessage ? <p role="status" className="text-sm">{accountMessage}</p> : null}
      </form>

      <section className="grid gap-3 border border-border bg-surface p-5">
        <h2 className="text-lg font-medium">Security</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Use a password of at least 8 characters. Sign out when you are on a shared computer.
        </p>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            demo.signOut();
            router.push("/");
          }}
        >
          Sign out
        </Button>
      </section>

      <section className="grid gap-3 border border-border bg-surface p-5">
        <h2 className="text-lg font-medium">Data and privacy</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Download a copy of your records, or ask us to delete them. Write to hello@monivvia.com if you want a confirmation.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              const raw = localStorage.getItem("finclarity.demo.v1") ?? "{}";
              const blob = new Blob([raw], { type: "application/json" });
              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = url;
              link.download = "monivvia-records.json";
              link.click();
              URL.revokeObjectURL(url);
            }}
          >
            Download your records
          </Button>
          <Button type="button" variant="ghost" onClick={() => dialogRef.current?.showModal()}>
            Request deletion
          </Button>
        </div>
        {demo.deletionRequest ? (
          <p role="status" className="text-sm">
            {demo.deletionRequest.outcome}
          </p>
        ) : null}
      </section>

      <dialog ref={dialogRef} className="w-[min(100%,32rem)] border border-border bg-surface p-6 text-foreground backdrop:bg-foreground/40">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            demo.requestDeletion(clearLocal);
            dialogRef.current?.close();
          }}
        >
          <h2 className="text-xl font-medium">Request deletion</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            This asks monivvia to delete the records for this account. You can also clear them on this device now.
          </p>
          <label className="mt-4 flex items-start gap-2 text-sm">
            <input type="checkbox" checked={clearLocal} onChange={(event) => setClearLocal(event.target.checked)} className="mt-1 size-4" />
            <span>Also clear the records on this device. Your sign-in stays so you can read the confirmation.</span>
          </label>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button type="submit">Confirm request</Button>
            <Button type="button" variant="secondary" onClick={() => dialogRef.current?.close()}>
              Cancel
            </Button>
          </div>
        </form>
      </dialog>
    </div>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="font-medium">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className={controlClass}>
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
