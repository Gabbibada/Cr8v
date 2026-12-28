"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";
import { resetPassword, type ResetPasswordState } from "../actions";

export function ResetPasswordForm() {
  const tokenHash = useSearchParams().get("token_hash");
  const [state, formAction, pending] = useActionState<ResetPasswordState, FormData>(resetPassword, {});

  if (state.done) {
    return (
      <div role="status" className="grid gap-3">
        <h1 className="text-display text-4xl">Password changed</h1>
        <p className="text-muted-foreground">You&apos;re signed in here, and signed out everywhere else.</p>
        <Button asChild size="lg" className="mt-2 w-full">
          <Link href="/dashboard">Go to your dashboard</Link>
        </Button>
      </div>
    );
  }

  if (!tokenHash || state.linkFailed) {
    return (
      <div role="alert" className="grid gap-3">
        <h1 className="text-display text-4xl">This link doesn&apos;t work any more</h1>
        <p className="text-muted-foreground">
          Links work once, for one hour. If you asked for more than one, only the latest works.
        </p>
        <Button asChild size="lg" className="mt-2 w-full">
          <Link href="/forgot-password">Send me a new link</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-8">
      <h1 className="text-display text-4xl sm:text-5xl">Choose a new password</h1>
      <form action={formAction} className="grid gap-4" noValidate>
        <input type="hidden" name="tokenHash" value={tokenHash} />
        <Field
          id="password"
          label="New password"
          type="password"
          autoComplete="new-password"
          hint="At least 8 characters, with a letter and a number."
          error={state.error}
          required
        />
        <Button type="submit" size="lg" className="mt-2 w-full" disabled={pending}>
          {pending ? "Please wait…" : "Save new password"}
        </Button>
      </form>
    </div>
  );
}
