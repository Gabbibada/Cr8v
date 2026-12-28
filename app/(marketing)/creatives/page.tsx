import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CreativeCard } from "@/features/creatives/components/creative-card";
import { CreativeFilters } from "@/features/creatives/components/creative-filters";
import { searchCreatives } from "@/features/creatives/queries";
import { parseSearch, searchHref } from "@/features/creatives/search";

export const metadata: Metadata = {
  title: "Find a creative",
  description: "Browse photographers, designers, illustrators and more. See their work and contact them directly.",
};

async function Results({ searchParams }: Pick<PageProps<"/creatives">, "searchParams">) {
  const search = parseSearch(await searchParams);
  const { creatives, hasMore } = await searchCreatives(search);
  const filtered = Boolean(search.q || search.service || search.location);

  return (
    <div className="grid gap-8">
      <CreativeFilters {...search} />
      {creatives.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {creatives.map((creative) => (
            <li key={creative.id}>
              <CreativeCard creative={creative} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="bg-card grid justify-items-start gap-4 rounded-[1.75rem] border p-8">
          <h2 className="text-xl font-semibold tracking-tight">
            {filtered || search.page > 1 ? "No creatives match that yet." : "Our first creatives are on their way."}
          </h2>
          <p className="text-muted-foreground">
            {filtered || search.page > 1
              ? "Try fewer filters, or a nearby town or city."
              : "We check every profile before it appears here. Are you a creative? Be one of the first."}
          </p>
          <Button variant="outline" asChild>
            {filtered || search.page > 1 ? (
              <Link href="/creatives">See everyone</Link>
            ) : (
              <Link href="/sign-up?as=creative">Join as a creative</Link>
            )}
          </Button>
        </div>
      )}
      {(search.page > 1 || hasMore) && (
        <nav aria-label="Pages" className="flex justify-center gap-3">
          {search.page > 1 && (
            <Button variant="outline" asChild>
              <Link href={searchHref({ ...search, page: search.page - 1 })}>Previous</Link>
            </Button>
          )}
          {hasMore && (
            <Button variant="outline" asChild>
              <Link href={searchHref({ ...search, page: search.page + 1 })}>Next</Link>
            </Button>
          )}
        </nav>
      )}
    </div>
  );
}

export default function CreativesPage({ searchParams }: PageProps<"/creatives">) {
  return (
    <div className="grid w-full gap-8 px-4 pt-14 pb-24 sm:px-6 lg:px-10">
      <div>
        <h1 className="text-display text-5xl sm:text-7xl">Find a creative.</h1>
        <p className="text-muted-foreground mt-4 max-w-xl text-lg">
          See their work, then get in touch directly. Free for the launch.
        </p>
      </div>
      <Suspense
        fallback={
          <div className="grid gap-8">
            <Skeleton className="h-28 rounded-[1.75rem]" />
            <Skeleton className="h-80 rounded-[1.75rem]" />
          </div>
        }
      >
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
