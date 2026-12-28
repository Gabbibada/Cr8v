import type { FormState } from "../actions";

export function SaveStatus({ state, pending }: { state: FormState; pending: boolean }) {
  return (
    <p role="status" className={state.error ? "text-destructive text-sm" : "text-muted-foreground text-sm"}>
      {!pending && (state.error ?? (state.saved ? "Saved" : ""))}
    </p>
  );
}
