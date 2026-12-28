export const PAGE_SIZE = 24;

export type CreativeSearch = { q: string; service: string; location: string; page: number };

type RawParams = Record<string, string | string[] | undefined>;

/** Reads the browse page's filters from the address bar, ignoring anything odd. */
export function parseSearch(params: RawParams): CreativeSearch {
  const text = (key: string) => {
    const value = params[key];
    return (typeof value === "string" ? value : "").trim().slice(0, 80);
  };
  const page = Number(text("page"));
  return {
    q: text("q"),
    service: text("service"),
    location: text("location"),
    page: Number.isInteger(page) && page > 0 && page <= 1000 ? page : 1,
  };
}

export function searchHref({ q, service, location, page }: Partial<CreativeSearch>): string {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (service) params.set("service", service);
  if (location) params.set("location", location);
  if (page && page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/creatives?${query}` : "/creatives";
}

/** A "contains" pattern that treats what people type as plain text, not wildcards. */
export function containsPattern(text: string): string {
  // `*` is a second wildcard in Supabase's API and can't be escaped there.
  return `%${text.replace(/\*/g, " ").replace(/[\\%_]/g, "\\$&")}%`;
}
