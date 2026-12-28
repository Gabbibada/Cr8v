export const USERS_PAGE_SIZE = 25;

export const USER_FILTERS = [
  { value: "", label: "Everyone" },
  { value: "creatives", label: "Creatives" },
  { value: "clients", label: "Clients" },
  { value: "pending", label: "Awaiting approval" },
  { value: "suspended", label: "Suspended" },
] as const;

export type UserFilter = (typeof USER_FILTERS)[number]["value"];
export type UserSearch = { q: string; show: UserFilter; page: number };

export function parseUserSearch(params: Record<string, string | string[] | undefined>): UserSearch {
  const text = (key: string) => {
    const value = params[key];
    return (typeof value === "string" ? value : "").trim().slice(0, 100);
  };
  const page = Number(text("page"));
  return {
    q: text("q"),
    show: USER_FILTERS.find(({ value }) => value === text("show"))?.value ?? "",
    page: Number.isInteger(page) && page > 0 && page <= 10_000 ? page : 1,
  };
}

export function userSearchHref({ q, show, page }: Partial<UserSearch>): string {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (show) params.set("show", show);
  if (page && page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/admin/users?${query}` : "/admin/users";
}
