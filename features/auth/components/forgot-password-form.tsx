"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";
import { requestPasswordReset, type AuthFormState } from "../actions";

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState<AuthFormState, FormData>(requestPasswordReset, {});

  if (state.message) {
    return (
      <div role="status" className="grid gap-3">
        <h1 className="text-display text-4xl">Check your inbox</h1>
        <p className="text-muted-foreground">{state.message}</p>
        <p className="text-muted-foreground">
          It can take a few minutes. The link works for one hour. If nothing arrives, check your spam folder.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8">
      <div className="grid gap-3">
        <h1 className="text-display text-4xl sm:text-5xl">Forgot your password?</h1>
        <p className="text-muted-foreground">Enter your email and we&apos;ll send you a link to choose a new one.</p>
      </div>
      <form action={formAction} className="grid gap-4" noValidate>
        <Field
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          defaultValue={state.values?.email}
          error={state.fieldErrors?.email}
          required
        />
        {state.error && (
          <p role="alert" className="bg-destructive/10 text-destructive rounded-xl p-3 text-sm">
            {state.error}
          </p>
        )}
        <Button type="submit" size="lg" className="mt-2 w-full" disabled={pending}>
          {pending ? "Please wait…" : "Send me a link"}
        </Button>
      </form>
      <Link href="/sign-in" className="justify-self-start text-sm font-medium underline-offset-4 hover:underline">
        Back to sign in
      </Link>
    </div>
  );
}
