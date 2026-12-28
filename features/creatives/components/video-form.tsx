"use client";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/field";
import { saveVideoLink } from "../actions";
import { SaveStatus } from "./save-status";
import { useFormAction } from "./use-form-action";

export function VideoForm({ videoUrl }: { videoUrl: string | null }) {
  const { state, pending, formProps } = useFormAction(saveVideoLink);

  return (
    <form {...formProps} className="grid gap-4">
      <Field
        id="videoUrl"
        label="Link to your videos"
        hint="A YouTube, Vimeo, TikTok or Instagram page works well."
        placeholder="https://youtube.com/@yourname"
        inputMode="url"
        defaultValue={videoUrl ?? ""}
        error={state.fieldErrors?.videoUrl}
      />
      <div className="flex items-center gap-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save link"}
        </Button>
        <SaveStatus state={state} pending={pending} />
      </div>
    </form>
  );
}
