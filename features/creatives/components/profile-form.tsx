"use client";

import { Button } from "@/components/ui/button";
import { Field, TextareaField } from "@/components/field";
import { submitCreativeProfile } from "../actions";
import { CREATIVE_SERVICES, MAX_SERVICES } from "../schemas";
import { useFormAction } from "./use-form-action";

type ProfileFormProps = { defaults?: { about: string; services: string[]; location: string } };

export function ProfileForm({ defaults }: ProfileFormProps) {
  const { state, pending, formProps } = useFormAction(submitCreativeProfile);
  const errors = state.fieldErrors ?? {};
  const listed: readonly string[] = CREATIVE_SERVICES;
  const other = defaults?.services.find((service) => !listed.includes(service));

  return (
    <form {...formProps} className="grid gap-8">
      <TextareaField
        id="about"
        label="About me"
        hint="Who you are, what you make and who you make it for. 30 to 1,000 characters."
        defaultValue={defaults?.about}
        error={errors.about}
        maxLength={1000}
        required
      />
      <fieldset className="grid gap-3" aria-describedby={errors.services ? "services-error" : "services-hint"}>
        <legend className="mb-1 text-sm font-medium">Services</legend>
        <p id="services-hint" className="text-muted-foreground text-sm">
          Choose up to {MAX_SERVICES}.
        </p>
        <div className="mb-2 flex flex-wrap gap-2">
          {CREATIVE_SERVICES.map((service) => (
            <label
              key={service}
              className="bg-card has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-ring/50 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors has-focus-visible:ring-3"
            >
              <input
                type="checkbox"
                name="services"
                value={service}
                defaultChecked={defaults?.services.includes(service)}
                className="sr-only"
              />
              {service}
            </label>
          ))}
        </div>
        <Field
          id="otherService"
          label="Something else (optional)"
          placeholder="Sign painting"
          defaultValue={other}
          maxLength={40}
        />
        {errors.services && (
          <p id="services-error" className="text-destructive text-sm">
            {errors.services}
          </p>
        )}
      </fieldset>
      <Field
        id="location"
        label="Location"
        hint="Your town or city. We won't ask for your full address."
        placeholder="Sheffield"
        autoComplete="address-level2"
        defaultValue={defaults?.location}
        error={errors.location}
        maxLength={80}
        required
      />
      {state.error && (
        <p role="alert" className="bg-destructive/10 text-destructive rounded-xl p-3 text-sm">
          {state.error}
        </p>
      )}
      <Button type="submit" size="lg" className="w-full sm:w-fit" disabled={pending}>
        {pending ? "Sending…" : "Send for approval"}
      </Button>
    </form>
  );
}
