import Image from "next/image";
import type { Photo } from "../photos";

export function PhotoGrid({ photos, name }: { photos: Photo[]; name: string }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {photos.map((photo, i) => (
        <li key={photo.url} className="bg-muted relative aspect-square overflow-hidden rounded-2xl">
          <a href={photo.url} target="_blank" rel="noopener noreferrer">
            <Image
              src={photo.url}
              alt={`Work by ${name}, photo ${i + 1} (opens full size)`}
              fill
              sizes="(min-width: 768px) 30vw, 45vw"
              className="object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
