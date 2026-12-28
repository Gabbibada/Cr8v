"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/field";
import { Separator } from "@/components/ui/separator";
import { brand } from "@/lib/config/brand";
import { legal } from "@/lib/config/legal";
import { signIn, signInWithGoogle, signUp, type AuthFormState } from "../actions";
import { AccountTypeChoice } from "./account-type-choice";

const ERROR_MESSAGES: Record<string, string> = {
  link: "That sign-in link is invalid or has expired. Please try again.",
  expired: "That link has expired or was already used. Sign in below, and we'll send a new one if you need it.",
  oauth: "We couldn't sign you in with Google. Please try again.",
};

const NOTICES: Record<string, string> = {
  confirmed: "Your email is confirmed. Sign in to continue.",
};

const googleEnabled = process.env.NEXT_PUBLIC_AUTH_GOOGLE_ENABLED === "true";

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/dashboard";
  const linkError = ERROR_MESSAGES[searchParams.get("error") ?? ""];
  const notice = NOTICES[searchParams.get("notice") ?? ""];
  const [state, formAction, pending] = useActionState<AuthFormState, FormData>(
    mode === "sign-in" ? signIn : signUp,
    {},
  );

  const isSignUp = mode === "sign-up";
  const otherHref = `${isSignUp ? "/sign-in" : "/sign-up"}${next !== "/dashboard" ? `?next=${encodeURIComponent(next)}` : ""}`;

  if (state.message) {
    return (
      <div className="grid gap-3">
        <h1 className="text-display text-4xl">Check your inbox</h1>
        <p className="text-muted-foreground">{state.message}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-8">
      <div className="grid gap-3">
        <h1 className="text-display text-4xl sm:text-5xl">{isSignUp ? `Join ${brand.name}` : "Welcome back"}</h1>
        <p className="text-muted-foreground">
          {isSignUp
            ? "Free for the launch, whether you're creating or hiring."
            : "Sign in to carry on where you left off."}
        </p>
      </div>
      <div className="grid gap-4">
        {googleEnabled && (
          <>
            <form action={signInWithGoogle}>
              <input type="hidden" name="next" value={next} />
              <Button type="submit" variant="outline" size="lg" className="bg-card w-full">
                Continue with Google
              </Button>
            </form>
            <div className="text-muted-foreground flex items-center gap-3 text-xs">
              <Separator className="flex-1" /> or <Separator className="flex-1" />
            </div>
          </>
        )}
        <form action={formAction} className="grid gap-4" noValidate>
          <input type="hidden" name="next" value={next} />
          {isSignUp && (
            <AccountTypeChoice
              // Remounts so React's form reset after an action keeps the choice.
              key={state.values?.accountType}
              defaultValue={state.values?.accountType || searchParams.get("as")}
              error={state.fieldErrors?.accountType}
            />
          )}
          {isSignUp && (
            <Field
              id="displayName"
              label="Your name"
              autoComplete="name"
              defaultValue={state.values?.displayName}
              error={state.fieldErrors?.displayName}
              required
            />
          )}
          <Field
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            defaultValue={state.values?.email}
            error={state.fieldErrors?.email}
            required
          />
          <Field
            id="password"
            label="Password"
            type="password"
            autoComplete={isSignUp ? "new-password" : "current-password"}
            error={state.fieldErrors?.password}
            required
          />
          {!isSignUp && (
            <Link
              href="/forgot-password"
              className="text-muted-foreground hover:text-foreground justify-self-start text-sm underline underline-offset-4"
            >
              Forgot your password?
            </Link>
          )}
          {isSignUp && (
            <div className="grid gap-2 text-sm">
              <div className="flex items-start gap-3">
                <input
                  // Remounts so React's form reset after an action keeps the tick.
                  key={String(state.values?.agree)}
                  id="agree"
                  name="agree"
                  type="checkbox"
                  defaultChecked={state.values?.agree}
                  aria-invalid={Boolean(state.fieldErrors?.agree)}
                  aria-describedby={state.fieldErrors?.agree ? "agree-error" : undefined}
                  className="accent-foreground focus-visible:ring-ring/50 mt-0.5 size-4 shrink-0 outline-none focus-visible:ring-3"
                  required
                />
                <label htmlFor="agree">
                  I&apos;m {legal.minimumAge} or over and I agree to the{" "}
                  <Link href="/terms" target="_blank" className="underline underline-offset-4">
                    Terms
                  </Link>
                  .
                </label>
              </div>
              {state.fieldErrors?.agree && (
                <p id="agree-error" className="text-destructive">
                  {state.fieldErrors.agree}
                </p>
              )}
              <p className="text-muted-foreground">
                Our{" "}
                <Link href="/privacy" target="_blank" className="underline underline-offset-4">
                  Privacy page
                </Link>{" "}
                explains how we use your details.
              </p>
            </div>
          )}
          {notice && !state.error && (
            <p role="status" className="bg-pop-lime text-pop-ink rounded-xl p-3 text-sm">
              {notice}
            </p>
          )}
          {(state.error ?? linkError) && (
            <p role="alert" className="bg-destructive/10 text-destructive rounded-xl p-3 text-sm">
              {state.error ?? linkError}
            </p>
          )}
          <Button type="submit" size="lg" className="mt-2 w-full" disabled={pending}>
            {pending ? "Please wait…" : isSignUp ? "Create free account" : "Sign in"}
          </Button>
        </form>
      </div>
      <p className="text-muted-foreground text-sm">
        {isSignUp ? "Already have an account?" : `New to ${brand.name}?`}&nbsp;
        <Link href={otherHref} className="text-foreground font-medium underline-offset-4 hover:underline">
          {isSignUp ? "Sign in" : "Join free"}
        </Link>
      </p>
    </div>
  );
}
