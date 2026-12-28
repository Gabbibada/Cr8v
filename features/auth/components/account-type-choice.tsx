import { Palette, Search } from "lucide-react";

export const ACCOUNT_TYPES = [
  { value: "creative", icon: Palette, title: "I'm a creative", body: "Show your work and get found." },
  {
    value: "client",
    icon: Search,
    title: "I want to hire a creative",
    body: "Find the right person for your project.",
  },
] as const;

export function AccountTypeChoice({ defaultValue, error }: { defaultValue?: string | null; error?: string }) {
  return (
    <fieldset className="grid gap-2" aria-describedby={error ? "accountType-error" : undefined}>
      <legend className="mb-2 text-sm font-medium">What brings you here?</legend>
      {ACCOUNT_TYPES.map(({ value, icon: Icon, title, body }) => (
        <label
          key={value}
          className="bg-card has-checked:border-foreground has-checked:ring-foreground has-focus-visible:ring-ring/50 flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-colors has-checked:ring-1 has-focus-visible:ring-3"
        >
          <input
            type="radio"
            name="accountType"
            value={value}
            defaultChecked={defaultValue === value}
            className="sr-only"
            required
          />
          <span className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-xl">
            <Icon className="size-5" aria-hidden />
          </span>
          <span>
            <span className="block text-sm font-semibold">{title}</span>
            <span className="text-muted-foreground block text-sm">{body}</span>
          </span>
        </label>
      ))}
      {error && (
        <p id="accountType-error" className="text-destructive text-sm">
          {error}
        </p>
      )}
    </fieldset>
  );
}
