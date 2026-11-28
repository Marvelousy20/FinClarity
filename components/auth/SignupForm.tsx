"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { plans } from "@/lib/data/marketing";
import { useDemo } from "@/lib/demo/store";
import type { PlanId } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Field, controlClass } from "@/components/ui/Field";

function planFromQuery(value: string | null): PlanId | null {
  if (value === "free" || value === "business" || value === "pro") return value;
  return null;
}

export function SignupForm() {
  const demo = useDemo();
  const router = useRouter();
  const params = useSearchParams();
  const plan = planFromQuery(params.get("plan"));
  const planName = plans.find((item) => item.id === plan)?.name;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <div className="grid gap-6">
      <div>
        <p className="eyebrow">Create account</p>
        <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em]">Start a free analysis.</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {planName
            ? `The account lives in this browser only. Your password is not saved. Payment is not collected, including the ${planName} plan you selected.`
            : "The account lives in this browser only. Your password is not saved. Payment is not collected."}
        </p>
      </div>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          const nextErrors: Record<string, string> = {};
          if (!name.trim()) nextErrors.name = "Enter your name.";
          if (!email.includes("@")) nextErrors.email = "Enter a valid email address.";
          if (password.length < 8) nextErrors.password = "Use at least 8 characters.";
          if (password !== confirm) nextErrors.confirm = "Those passwords do not match.";
          setErrors(nextErrors);
          if (Object.keys(nextErrors).length > 0) return;
          demo.signUp({ name: name.trim(), email: email.trim(), plan });
          router.push("/onboarding");
        }}
      >
        <Field label="Full name" htmlFor="signup-name" error={errors.name}>
          <input value={name} onChange={(event) => setName(event.target.value)} className={controlClass} autoComplete="name" />
        </Field>
        <Field label="Email" htmlFor="signup-email" error={errors.email}>
          <input value={email} onChange={(event) => setEmail(event.target.value)} className={controlClass} autoComplete="email" />
        </Field>
        <Field label="Password" htmlFor="signup-password" error={errors.password} hint="Checked on this page only. Not stored.">
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className={controlClass} autoComplete="new-password" />
        </Field>
        <Field label="Confirm password" htmlFor="signup-confirm" error={errors.confirm}>
          <input type="password" value={confirm} onChange={(event) => setConfirm(event.target.value)} className={controlClass} autoComplete="new-password" />
        </Field>
        <Button type="submit">Continue to business setup</Button>
      </form>
      <p className="text-sm text-muted-foreground">
        Already created a demo account?{" "}
        <Link href="/login" className="link-underline text-foreground">
          Sign in
        </Link>
      </p>
    </div>
  );
}
