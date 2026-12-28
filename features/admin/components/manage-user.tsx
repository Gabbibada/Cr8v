"use client";

import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";
import { useFormAction } from "@/features/creatives/components/use-form-action";
import { deleteUser, setSuspended } from "../actions";

function ErrorText({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <p role="alert" className="text-destructive text-sm">
      {children}
    </p>
  );
}

export function SuspendForm({ userId, name, suspended }: { userId: string; name: string; suspended: boolean }) {
  const { state, pending, formProps } = useFormAction(setSuspended);
  return (
    <form {...formProps} className="grid gap-3">
      <input type="hidden" name="userId" value={userId} />
      <input type="hidden" name="suspend" value={String(!suspended)} />
      <p className="text-muted-foreground text-sm">
        {suspended
          ? `${name} can't sign in and isn't shown on the site. Restoring puts everything back as it was.`
          : `Signs ${name} out, stops them signing in and hides their profile. You can restore them at any time.`}
      </p>
      <Button type="submit" variant="outline" className="w-fit" disabled={pending}>
        {pending ? "Please wait…" : suspended ? "Restore account" : "Suspend account"}
      </Button>
      <ErrorText>{state.error}</ErrorText>
    </form>
  );
}

export function DeleteForm({ userId, name, email }: { userId: string; name: string; email: string }) {
  const { state, pending, formProps } = useFormAction(deleteUser);
  return (
    <details className="border-t pt-4">
      <summary className="text-destructive cursor-pointer text-sm font-medium">Delete account</summary>
      <form {...formProps} className="mt-4 grid gap-4">
        <input type="hidden" name="userId" value={userId} />
        <p className="text-muted-foreground text-sm">
          Permanently deletes {name}&apos;s account, profile, photos and contact details. This can&apos;t be undone.
        </p>
        <Field
          id="confirmEmail"
          label={`Type ${email} to confirm`}
          type="email"
          autoComplete="off"
          error={state.fieldErrors?.confirmEmail}
          required
        />
        <Button type="submit" variant="destructive" className="w-fit" disabled={pending}>
          {pending ? "Deleting…" : "Delete for good"}
        </Button>
        <ErrorText>{state.error}</ErrorText>
      </form>
    </details>
  );
}
