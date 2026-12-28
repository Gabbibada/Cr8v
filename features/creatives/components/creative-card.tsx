import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import type { PublicCreative } from "../queries";

export function CreativeCard({ creative }: { creative: PublicCreative }) {
  const { id, display_name, about, services, location, photos } = creative;
  const cover = photos.at(0);

  return (
    <article className="group bg-card has-focus-visible:ring-ring/50 relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-3 has-focus-visible:ring-3">
      <div className="bg-muted relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
        {cover ? (
          <Image
            src={cover.url}
            alt=""
            fill
            sizes="(min-width: 1280px) 24vw, (min-width: 640px) 45vw, 95vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <span
            aria-hidden
            className="text-display text-muted-foreground flex h-full items-center justify-center text-6xl"
          >
            {display_name.charAt(0).toUpperCase()}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 px-3 pt-4 pb-3">
        <h2 className="text-lg font-semibold tracking-tight break-words">
          {/* The link covers the whole card. */}
          <Link href={`/creatives/${id}`} className="outline-none after:absolute after:inset-0">
            {display_name}
          </Link>
        </h2>
        <p className="text-muted-foreground flex items-center gap-1.5 text-sm">
          <MapPin className="size-3.5 shrink-0" aria-hidden /> {location}
        </p>
        <p className="line-clamp-2 text-sm break-words">{about}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Services">
          {services.slice(0, 3).map((service) => (
            <li key={service} className="bg-muted rounded-full px-2.5 py-0.5 text-xs font-medium">
              {service}
            </li>
          ))}
          {services.length > 3 && (
            <li className="text-muted-foreground px-1 py-0.5 text-xs">+{services.length - 3} more</li>
          )}
        </ul>
      </div>
    </article>
  );
}
