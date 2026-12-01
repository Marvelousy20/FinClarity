"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useDemo } from "@/lib/demo/store";
import { safeNext } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Field, controlClass } from "@/components/ui/Field";

export function LoginForm() {
  const demo = useDemo();
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!demo.ready) return <p className="text-sm text-muted-foreground">Loading your account…</p>;

  return (
    <div className="grid gap-6">
      <div>
        <p className="eyebrow">Sign in</p>
        <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em]">Welcome back.</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Sign in to open your briefing.</p>
      </div>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!demo.account) {
            setError("No account matches that email yet. Create one, or open the Bloom Fashion briefing.");
            return;
          }
          if (email.trim().toLowerCase() !== demo.account.email.toLowerCase()) {
            setError("That email does not match this account.");
            return;
          }
          if (password.length < 8) {
            setError("Use at least 8 characters.");
            return;
          }
          demo.signIn();
          router.push(demo.account.onboarded ? next : "/onboarding");
        }}
      >
        <Field label="Email" htmlFor="login-email" error={error}>
          <input value={email} onChange={(event) => setEmail(event.target.value)} className={controlClass} autoComplete="username" />
        </Field>
        <Field label="Password" htmlFor="login-password" hint="At least 8 characters.">
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className={controlClass} autoComplete="current-password" />
        </Field>
        <Button type="submit">Sign in</Button>
      </form>
      <Button
        type="button"
        variant="secondary"
        onClick={() => {
          demo.signInSample();
          router.push("/dashboard");
        }}
      >
        Open the Bloom Fashion briefing
      </Button>
      <p className="text-sm text-muted-foreground">
        No account yet?{" "}
        <Link href="/signup" className="link-underline text-foreground">
          Create one
        </Link>
      </p>
    </div>
  );
}
