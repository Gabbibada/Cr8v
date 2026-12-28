import Form from "next/form";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CREATIVE_SERVICES } from "../schemas";
import type { CreativeSearch } from "../search";

export function CreativeFilters({ q, service, location }: CreativeSearch) {
  const listed: readonly string[] = CREATIVE_SERVICES;
  // Someone may arrive from a profile's own service that isn't on our list.
  const options = service && !listed.includes(service) ? [service, ...listed] : listed;

  return (
    <Form
      // Remounts when the address changes, so the fields always match the results.
      key={`${q}|${service}|${location}`}
      action="/creatives"
      role="search"
      className="bg-card grid gap-4 rounded-[1.75rem] border p-5 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto] lg:items-end"
    >
      <div className="grid gap-2">
        <Label htmlFor="q">What do you need?</Label>
        <Input id="q" name="q" type="search" placeholder="Wedding photos" defaultValue={q} maxLength={80} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="service">Service</Label>
        <select
          id="service"
          name="service"
          defaultValue={service}
          className="border-input bg-card focus-visible:border-ring focus-visible:ring-ring/50 h-11 w-full rounded-xl border px-3 text-base outline-none focus-visible:ring-3 md:text-sm"
        >
          <option value="">Any service</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="location">Town or city</Label>
        <Input id="location" name="location" placeholder="Sheffield" defaultValue={location} maxLength={80} />
      </div>
      <div className="flex items-center gap-2">
        <Button type="submit">Search</Button>
        {(q || service || location) && (
          <Button variant="ghost" asChild>
            <Link href="/creatives">Clear</Link>
          </Button>
        )}
      </div>
    </Form>
  );
}
