"use client";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/field";
import { brand } from "@/lib/config/brand";
import { saveContactDetails } from "../actions";
import { SaveStatus } from "./save-status";
import { useFormAction } from "./use-form-action";

type Contact = { phone: string | null; email: string | null; website: string | null };

export function ContactForm({ contact }: { contact: Contact | null }) {
  const { state, pending, formProps } = useFormAction(saveContactDetails);
  const errors = state.fieldErrors ?? {};

  return (
    <form {...formProps} className="grid gap-4">
      <p className="text-muted-foreground text-sm">
        Anyone signed in to {brand.name} can see these on your profile. Leave out anything you&apos;d rather keep
        private.
      </p>
      <Field
        id="phone"
        label="Phone"
        type="tel"
        autoComplete="tel"
        defaultValue={contact?.phone ?? ""}
        error={errors.phone}
      />
      <Field
        id="email"
        label="Contact email"
        type="email"
        autoComplete="email"
        defaultValue={contact?.email ?? ""}
        error={errors.email}
      />
      <Field
        id="website"
        label="Website or social page"
        placeholder="https://yourname.co.uk"
        inputMode="url"
        defaultValue={contact?.website ?? ""}
        error={errors.website}
      />
      <div className="flex items-center gap-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save details"}
        </Button>
        <SaveStatus state={state} pending={pending} />
      </div>
    </form>
  );
}
