import Form from "next/form";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { USER_FILTERS, type UserSearch } from "../search";

export function UserFilters({ q, show }: UserSearch) {
  return (
    <Form
      key={`${q}|${show}`}
      action="/admin/users"
      role="search"
      className="bg-card grid gap-4 rounded-[1.75rem] border p-5 sm:grid-cols-[1fr_14rem_auto] sm:items-end"
    >
      <div className="grid gap-2">
        <Label htmlFor="q">Name or email</Label>
        <Input id="q" name="q" type="search" defaultValue={q} maxLength={100} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="show">Show</Label>
        <select
          id="show"
          name="show"
          defaultValue={show}
          className="border-input bg-card focus-visible:border-ring focus-visible:ring-ring/50 h-11 w-full rounded-xl border px-3 text-base outline-none focus-visible:ring-3 md:text-sm"
        >
          {USER_FILTERS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-2">
        <Button type="submit">Search</Button>
        {(q || show) && (
          <Button variant="ghost" asChild>
            <Link href="/admin/users">Clear</Link>
          </Button>
        )}
      </div>
    </Form>
  );
}
