import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ContactPanel } from "@/features/creatives/components/contact-panel";
import { PhotoGrid } from "@/features/creatives/components/photo-grid";
import { ReviewForm } from "@/features/creatives/components/review-form";
import { getPublicCreative } from "@/features/creatives/queries";
import { searchHref } from "@/features/creatives/search";
import { getCurrentUser } from "@/lib/auth";

type Props = Pick<PageProps<"/creatives/[id]">, "params">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const creative = await getPublicCreative((await params).id);
  if (!creative) return { title: "Creative not found", robots: { index: false } };

  const title = `${creative.display_name}, ${creative.services[0]} in ${creative.location}`;
  const description = creative.about.slice(0, 160);
  const images = creative.photos.slice(0, 1).map((photo) => photo.url);
  return { title, description, openGraph: { title, description, images } };
}

async function AdminTools({ id, name }: { id: string; name: string }) {
  const user = await getCurrentUser();
  if (!user?.isAdmin) return null;
  return (
    <section className="bg-card grid gap-4 rounded-[1.75rem] border p-6">
      <h2 className="font-semibold">Admin</h2>
      <ReviewForm userId={id} name={name} live />
    </section>
  );
}

async function CreativeProfile({ params }: Props) {
  const creative = await getPublicCreative((await params).id);
  if (!creative) notFound();
  const { id, display_name: name, about, services, location, video_url, photos } = creative;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <div className="grid gap-10">
        <div className="grid gap-5">
          <h1 className="text-display text-5xl break-words sm:text-7xl">{name}</h1>
          <p className="flex items-center gap-1.5 font-medium">
            <MapPin className="size-4 shrink-0" aria-hidden /> {location}
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Services">
            {services.map((service) => (
              <li key={service}>
                <Link
                  href={searchHref({ service })}
                  className="bg-card hover:bg-muted block rounded-full border px-4 py-1.5 text-sm font-medium transition-colors"
                >
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <section className="grid gap-3">
          <h2 className="text-xl font-semibold tracking-tight">About</h2>
          <p className="max-w-2xl break-words whitespace-pre-line">{about}</p>
        </section>
        <section className="grid gap-4">
          <h2 className="text-xl font-semibold tracking-tight">Work</h2>
          {video_url && (
            <Button variant="outline" className="w-fit" asChild>
              <a href={video_url} target="_blank" rel="noopener noreferrer nofollow ugc">
                <Play data-icon="inline-start" /> Watch videos on {new URL(video_url).hostname.replace(/^www\./, "")}
              </a>
            </Button>
          )}
          {photos.length > 0 ? (
            <PhotoGrid photos={photos} name={name} />
          ) : (
            <p className="text-muted-foreground text-sm">{name} hasn&apos;t added photos yet.</p>
          )}
        </section>
      </div>
      <aside className="grid gap-4 lg:sticky lg:top-24">
        <section className="bg-card grid gap-4 rounded-[1.75rem] border p-6">
          <h2 className="text-xl font-semibold tracking-tight">Contact {name}</h2>
          <Suspense fallback={<Skeleton className="h-24 rounded-xl" />}>
            <ContactPanel creativeId={id} name={name} />
          </Suspense>
        </section>
        <Suspense>
          <AdminTools id={id} name={name} />
        </Suspense>
      </aside>
    </div>
  );
}

export default function CreativePage({ params }: PageProps<"/creatives/[id]">) {
  return (
    <div className="w-full px-4 pt-10 pb-24 sm:px-6 lg:px-10">
      <Link
        href="/creatives"
        className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-1.5 text-sm"
      >
        <ArrowLeft className="size-4" aria-hidden /> All creatives
      </Link>
      <Suspense fallback={<Skeleton className="h-96 rounded-[1.75rem]" />}>
        <CreativeProfile params={params} />
      </Suspense>
    </div>
  );
}
