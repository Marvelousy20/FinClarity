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
        description="Changes stay in this browser. They do not update a server profile."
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
          setProfileMessage("Saved in this browser. No server profile was updated.");
        }}
      >
        <h2 className="text-lg font-medium">Business profile</h2>
        <Field label="Business name" htmlFor="settings-business">
          <input value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} className={controlClass} />
        </Field>
        <Select label="Industry" value={profile.industry} options={industries} onChange={(industry) => setProfile({ ...profile, industry })} />
        <Select label="Business size" value={profile.size} options={businessSizes} onChange={(size) => setProfile({ ...profile, size })} />
        <Field label="Preferred currency" htmlFor="settings-currency" hint="Nigerian naira is the only currency in this version.">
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
          if (!email.includes("@") && email !== "demo-owner") {
            setAccountError("Enter an email address, or keep the demo-owner id.");
            return;
          }
          setAccountError("");
          demo.updateAccount({ name: accountName.trim(), email: email.trim() });
          setAccountMessage("Saved in this browser. Sign-in is still a demo and the password is not stored.");
        }}
      >
        <h2 className="text-lg font-medium">Account</h2>
        <p className="text-sm text-muted-foreground">This is separate from the business profile. It identifies the demo session on this browser.</p>
        <Field label="Name" htmlFor="settings-name" error={accountError}>
          <input value={accountName} onChange={(event) => setAccountName(event.target.value)} className={controlClass} autoComplete="name" />
        </Field>
        <Field label="Email or demo id" htmlFor="settings-email">
          <input value={email} onChange={(event) => setEmail(event.target.value)} className={controlClass} autoComplete="email" />
        </Field>
        <Button type="submit">Save account details</Button>
        {accountMessage ? <p role="status" className="text-sm">{accountMessage}</p> : null}
      </form>

      <section className="grid gap-3 border border-border bg-surface p-5">
        <h2 className="text-lg font-medium">Security</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Passwords are not stored. Sign-in checks that an account exists in this browser and that the password is at least 8 characters. It is not verified against a server. Two-factor authentication is not available until an identity provider is connected.
        </p>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            demo.signOut();
            router.push("/");
          }}
        >
          Sign out of this browser
        </Button>
      </section>

      <section className="grid gap-3 border border-border bg-surface p-5">
        <h2 className="text-lg font-medium">Data and privacy</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Download the demo data stored in this browser, or record a deletion request. A request does not delete a server account, because there is no server account.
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
              link.download = "finclarity-demo-data.json";
              link.click();
              URL.revokeObjectURL(url);
            }}
          >
            Download demo data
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
            This records the request in this browser. It does not contact a server and it does not mean a hosted copy was deleted.
          </p>
          <label className="mt-4 flex items-start gap-2 text-sm">
            <input type="checkbox" checked={clearLocal} onChange={(event) => setClearLocal(event.target.checked)} className="mt-1 size-4" />
            <span>Also clear the demo records stored in this browser. Your sign-in stays so you can read the confirmation.</span>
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
