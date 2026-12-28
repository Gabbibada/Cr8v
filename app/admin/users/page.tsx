import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { UserBadges } from "@/features/admin/components/user-badges";
import { UserFilters } from "@/features/admin/components/user-filters";
import { requireAdmin } from "@/features/admin/guard";
import { searchUsers } from "@/features/admin/queries";
import { parseUserSearch, userSearchHref, USERS_PAGE_SIZE } from "@/features/admin/search";

export const metadata: Metadata = { title: "Users", robots: { index: false } };

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "Europe/London" });

async function Users({ searchParams }: Pick<PageProps<"/admin/users">, "searchParams">) {
  const search = parseUserSearch(await searchParams);
  await requireAdmin(userSearchHref(search));
  const { users, total } = await searchUsers(search);
  const { page } = search;

  return (
    <div className="grid gap-6">
      <UserFilters {...search} />
      <p className="text-muted-foreground text-sm">{total === 1 ? "1 person" : `${total} people`}</p>
      {users.length > 0 && (
        <ul className="bg-card divide-y overflow-hidden rounded-[1.75rem] border">
          {users.map((user) => (
            <li key={user.id}>
              <Link
                href={`/admin/users/${user.id}`}
                className="hover:bg-muted/60 focus-visible:ring-ring/50 grid gap-3 px-5 py-4 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-inset sm:grid-cols-[1fr_auto] sm:items-center"
              >
                <span className="grid min-w-0">
                  <span className="truncate font-medium">{user.display_name}</span>
                  <span className="text-muted-foreground truncate text-sm">{user.email}</span>
                </span>
                <span className="grid gap-1.5 sm:justify-items-end">
                  <UserBadges {...user} />
                  <span className="text-muted-foreground text-xs">
                    Joined {dateFormat.format(new Date(user.created_at))}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {(page > 1 || page * USERS_PAGE_SIZE < total) && (
        <nav aria-label="Pages" className="flex justify-between gap-3">
          {page > 1 ? (
            <Button variant="outline" asChild>
              <Link href={userSearchHref({ ...search, page: page - 1 })}>Previous</Link>
            </Button>
          ) : (
            <span />
          )}
          {page * USERS_PAGE_SIZE < total && (
            <Button variant="outline" asChild>
              <Link href={userSearchHref({ ...search, page: page + 1 })}>Next</Link>
            </Button>
          )}
        </nav>
      )}
    </div>
  );
}

export default function UsersPage({ searchParams }: PageProps<"/admin/users">) {
  return (
    <div className="grid gap-8">
      <h1 className="text-display text-4xl sm:text-5xl">Users</h1>
      <Suspense fallback={<Skeleton className="h-96 rounded-[1.75rem]" />}>
        <Users searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
