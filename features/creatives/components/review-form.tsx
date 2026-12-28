"use client";

import { Button } from "@/components/ui/button";
import { TextareaField } from "@/components/field";
import { reviewCreative } from "../actions";
import { useFormAction } from "./use-form-action";

export function ReviewForm({ userId, name, live = false }: { userId: string; name: string; live?: boolean }) {
  const { state, pending, formProps } = useFormAction(reviewCreative);

  return (
    <form {...formProps} className="grid gap-4 border-t pt-5">
      <input type="hidden" name="userId" value={userId} />
      <TextareaField
        id={`note-${userId}`}
        name="note"
        label="What needs to change?"
        hint={live ? `${name} will see this.` : `Only needed if you're asking for changes. ${name} will see this.`}
        error={state.fieldErrors?.note}
        maxLength={500}
        className="min-h-20"
      />
      <div className="flex flex-wrap gap-3">
        {!live && (
          <Button type="submit" name="decision" value="approve" disabled={pending}>
            Approve
          </Button>
        )}
        <Button type="submit" name="decision" value="changes" variant="outline" disabled={pending}>
          {live ? "Take down and ask for changes" : "Ask for changes"}
        </Button>
      </div>
      {state.error && (
        <p role="alert" className="text-destructive text-sm">
          {state.error}
        </p>
      )}
    </form>
  );
}
