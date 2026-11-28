"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { businessGoals, businessSizes, industries, plans } from "@/lib/data/marketing";
import { useDemo } from "@/lib/demo/store";
import type { BusinessProfile, SetupChoice } from "@/lib/types";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Field, controlClass } from "@/components/ui/Field";
import { formatBytes } from "@/lib/finance/money";

const steps = [
  { id: 1, label: "Business profile" },
  { id: 2, label: "Financial setup" },
  { id: 3, label: "Review" },
] as const;

export function OnboardingFlow() {
  const demo = useDemo();
  const router = useRouter();
  const [errors, setErrors] = useState<Partial<Record<keyof BusinessProfile | "setup", string>>>({});

  useEffect(() => {
    if (!demo.ready) return;
    if (!demo.signedIn) router.replace("/signup");
  }, [demo.ready, demo.signedIn, router]);

  if (!demo.ready || !demo.signedIn) {
    return <p className="px-6 py-16 text-sm text-muted-foreground">Preparing setup…</p>;
  }

  function update(partial: Partial<BusinessProfile>) {
    demo.setProfile(partial);
    setErrors((current) => {
      const next = { ...current };
      for (const key of Object.keys(partial) as Array<keyof BusinessProfile>) delete next[key];
      return next;
    });
  }

  function continueFromProfile() {
    const nextErrors: typeof errors = {};
    if (!demo.profile.name.trim()) nextErrors.name = "Enter the business name.";
    if (!demo.profile.industry) nextErrors.industry = "Choose an industry.";
    if (!demo.profile.size) nextErrors.size = "Choose a business size.";
    if (!demo.profile.goal) nextErrors.goal = "Choose a primary goal.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) demo.setStep(2);
  }

  function continueFromSetup() {
    if (!demo.setupChoice) {
      setErrors({ setup: "Choose how you want to start." });
      return;
    }
    setErrors({});
    demo.setStep(3);
  }

  const plan = plans.find((item) => item.id === demo.selectedPlan);

  return (
    <div className="min-h-screen bg-background">
      <header className="flex h-16 items-center justify-between px-5 sm:px-8">
        <Logo />
        <p className="eyebrow">Demo setup</p>
      </header>
      <main id="content" className="mx-auto grid w-full max-w-3xl gap-8 px-5 py-8 sm:px-8">
        <ol className="grid grid-cols-3 gap-2" aria-label="Progress">
          {steps.map((step) => (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => {
                  if (step.id < demo.onboardingStep) demo.setStep(step.id);
                }}
                disabled={step.id > demo.onboardingStep}
                aria-current={demo.onboardingStep === step.id ? "step" : undefined}
                className={`w-full border px-3 py-3 text-left text-sm disabled:opacity-50 ${
                  demo.onboardingStep === step.id ? "border-foreground bg-foreground text-background" : "border-border"
                }`}
              >
                <span className="block font-mono text-[11px] tracking-[0.14em]">0{step.id}</span>
                {step.label}
              </button>
            </li>
          ))}
        </ol>

        {demo.onboardingStep === 1 ? (
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              continueFromProfile();
            }}
          >
            <h1 className="text-3xl font-medium tracking-[-0.03em]">Tell us about the business.</h1>
            <Field label="Business name" htmlFor="ob-name" error={errors.name}>
              <input value={demo.profile.name} onChange={(event) => update({ name: event.target.value })} className={controlClass} />
            </Field>
            <ChoiceField label="Industry" htmlFor="ob-industry" value={demo.profile.industry} error={errors.industry} options={industries} onChange={(industry) => update({ industry })} />
            <ChoiceField label="Business size" htmlFor="ob-size" value={demo.profile.size} error={errors.size} options={businessSizes} onChange={(size) => update({ size })} />
            <Field label="Currency" htmlFor="ob-currency" hint="Nigerian naira is the only currency in this version.">
              <input value="Nigerian naira (NGN)" readOnly className={controlClass} />
            </Field>
            <ChoiceField label="Primary goal" htmlFor="ob-goal" value={demo.profile.goal} error={errors.goal} options={businessGoals} onChange={(goal) => update({ goal })} />
            <Button type="submit">Continue</Button>
          </form>
        ) : null}

        {demo.onboardingStep === 2 ? (
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              continueFromSetup();
            }}
          >
            <h1 className="text-3xl font-medium tracking-[-0.03em]">How do you want to start?</h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Statements, receipts, invoices and spreadsheets are useful because they show sales, costs and cash separately. You can add a file now, use the Bloom Fashion sample, or decide later on the import page.
            </p>
            <fieldset className="grid gap-2">
              <legend className="text-sm font-medium">Setup</legend>
              <SetupOption value="upload" current={demo.setupChoice} title="Add a file now" body="The file stays in this browser. It is not uploaded or extracted." onChange={(choice) => demo.setSetup(choice)} />
              <SetupOption value="sample" current={demo.setupChoice} title="Use the Bloom Fashion sample" body="Open the dashboard with the illustrative November records." onChange={(choice) => demo.setSetup(choice)} />
              <SetupOption value="skip" current={demo.setupChoice} title="Skip for now" body="You can import records after setup." onChange={(choice) => demo.setSetup(choice)} />
            </fieldset>
            {errors.setup ? (
              <p role="alert" className="text-sm text-danger">
                {errors.setup}
              </p>
            ) : null}
            {demo.setupChoice === "upload" ? <OnboardingFiles /> : null}
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="secondary" onClick={() => demo.setStep(1)}>
                Back
              </Button>
              <Button type="submit">Review</Button>
            </div>
          </form>
        ) : null}

        {demo.onboardingStep === 3 ? (
          <div className="grid gap-6">
            <h1 className="text-3xl font-medium tracking-[-0.03em]">Review and finish.</h1>
            <dl className="divide-y divide-border border border-border">
              <SummaryRow label="Business" value={demo.profile.name} onEdit={() => demo.setStep(1)} />
              <SummaryRow label="Industry" value={demo.profile.industry} onEdit={() => demo.setStep(1)} />
              <SummaryRow label="Size" value={demo.profile.size} onEdit={() => demo.setStep(1)} />
              <SummaryRow label="Currency" value="NGN" onEdit={() => demo.setStep(1)} />
              <SummaryRow label="Goal" value={demo.profile.goal} onEdit={() => demo.setStep(1)} />
              <SummaryRow
                label="Records"
                value={
                  demo.setupChoice === "upload"
                    ? demo.files.length
                      ? demo.files.map((file) => file.name).join(", ")
                      : "Upload selected, no file added yet"
                    : demo.setupChoice === "sample"
                      ? "Bloom Fashion sample"
                      : "Skip for now"
                }
                onEdit={() => demo.setStep(2)}
              />
              {plan ? <SummaryRow label="Plan" value={`${plan.name} · proposed, payment is not collected`} /> : null}
            </dl>
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="secondary" onClick={() => demo.setStep(2)}>
                Back
              </Button>
              <Button
                type="button"
                onClick={() => {
                  demo.completeOnboarding();
                  router.push("/dashboard");
                }}
              >
                Finish and open the dashboard
              </Button>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}

function ChoiceField({
  label,
  htmlFor,
  value,
  options,
  error,
  onChange,
}: {
  label: string;
  htmlFor: string;
  value: string;
  options: readonly string[];
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <Field label={label} htmlFor={htmlFor} error={error}>
      <select value={value} onChange={(event) => onChange(event.target.value)} className={controlClass}>
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  );
}

function SetupOption({
  value,
  current,
  title,
  body,
  onChange,
}: {
  value: SetupChoice;
  current: SetupChoice;
  title: string;
  body: string;
  onChange: (value: SetupChoice) => void;
}) {
  return (
    <label className={`block border px-4 py-3 ${current === value ? "border-foreground" : "border-border"}`}>
      <span className="flex items-start gap-3">
        <input type="radio" name="setup" value={value} checked={current === value} onChange={() => onChange(value)} className="mt-1" />
        <span>
          <span className="block text-sm font-medium">{title}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{body}</span>
        </span>
      </span>
    </label>
  );
}

function OnboardingFiles() {
  const demo = useDemo();
  return (
    <div className="grid gap-3 border border-border p-4">
      <label className="text-sm font-medium">
        Select a statement or spreadsheet
        <input
          type="file"
          className="mt-2 block w-full text-sm"
          accept=".pdf,.csv,.xls,.xlsx,.jpg,.jpeg,.png"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            demo.addFiles([
              {
                id: `${file.name}-${file.size}`,
                name: file.name,
                size: file.size,
                typeLabel: file.name.split(".").pop()?.toUpperCase() ?? "FILE",
                status: "selected",
                message: "Selected during setup. Not uploaded.",
              },
            ]);
          }}
        />
      </label>
      <ul className="text-sm text-muted-foreground">
        {demo.files.map((file) => (
          <li key={file.id}>
            {file.name} · {formatBytes(file.size)}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SummaryRow({ label, value, onEdit }: { label: string; value: string; onEdit?: () => void }) {
  return (
    <div className="grid gap-2 px-4 py-3 sm:grid-cols-[8rem_1fr_auto] sm:items-center">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm">{value}</dd>
      {onEdit ? (
        <button type="button" className="text-left text-sm underline" onClick={onEdit}>
          Edit
        </button>
      ) : (
        <span />
      )}
    </div>
  );
}
