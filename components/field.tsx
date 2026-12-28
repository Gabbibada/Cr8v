import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FieldProps = { id: string; label: string; hint?: string; error?: string };

function FieldShell({ id, label, hint, error, children }: FieldProps & { children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-muted-foreground text-sm">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-destructive text-sm">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy({ id, hint, error }: Pick<FieldProps, "id" | "hint" | "error">) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

export function Field({ id, label, hint, error, ...props }: FieldProps & React.ComponentProps<typeof Input>) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <Input
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy({ id, hint, error })}
        {...props}
      />
    </FieldShell>
  );
}

export function TextareaField({
  id,
  label,
  hint,
  error,
  ...props
}: FieldProps & React.ComponentProps<typeof Textarea>) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <Textarea
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy({ id, hint, error })}
        {...props}
      />
    </FieldShell>
  );
}
