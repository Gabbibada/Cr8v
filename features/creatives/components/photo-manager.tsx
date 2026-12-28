"use client";

import { useRef, useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ImagePlus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { checkFiles, freeSlots, MAX_PHOTOS, PHOTO_BUCKET, type Photo } from "../photos";
import { preparePhoto } from "./resize-photo";

export function PhotoManager({ userId, photos, canAdd = true }: { userId: string; photos: Photo[]; canAdd?: boolean }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<string | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [refreshing, startRefresh] = useTransition();

  const slots = freeSlots(photos.map((photo) => photo.name));
  const busy = progress !== null || refreshing;

  // Files go straight to storage: they're too big for a Server Action on our host.
  async function upload(files: File[]) {
    setErrors([]);
    const checked = checkFiles(files, slots.length);
    const problems = checked.errors;
    const storage = createClient().storage.from(PHOTO_BUCKET);

    for (const [i, file] of checked.accepted.entries()) {
      setProgress(`Uploading ${i + 1} of ${checked.accepted.length}…`);
      try {
        const blob = await preparePhoto(file);
        const { error } = await storage.upload(`${userId}/${slots[i]}`, blob, { contentType: "image/jpeg" });
        if (error) throw error;
      } catch {
        problems.push(`We couldn't add ${file.name}. Try a JPEG or PNG.`);
      }
    }

    setErrors(problems);
    setProgress(null);
    startRefresh(() => router.refresh());
  }

  async function remove(photo: Photo) {
    setProgress("Removing…");
    const { data, error } = await createClient()
      .storage.from(PHOTO_BUCKET)
      .remove([`${userId}/${photo.name}`]);
    setErrors(error || data.length === 0 ? ["We couldn't remove that photo. Please try again."] : []);
    setProgress(null);
    startRefresh(() => router.refresh());
  }

  return (
    <div className="grid gap-4">
      {photos.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {photos.map((photo, i) => (
            <li key={photo.url} className="bg-muted relative aspect-square overflow-hidden rounded-2xl">
              <Image
                src={photo.url}
                alt={`Your photo ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                className="object-cover"
              />
              <Button
                variant="secondary"
                size="icon"
                className="absolute top-2 right-2"
                aria-label={`Remove photo ${i + 1}`}
                disabled={busy}
                onClick={() => remove(photo)}
              >
                <Trash2 />
              </Button>
            </li>
          ))}
        </ul>
      )}
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(event) => {
          const files = [...(event.target.files ?? [])];
          event.target.value = "";
          if (files.length) void upload(files);
        }}
      />
      <div className="flex flex-wrap items-center gap-4">
        {canAdd && (
          <Button variant="outline" disabled={busy || slots.length === 0} onClick={() => input.current?.click()}>
            <ImagePlus data-icon="inline-start" /> Add photos
          </Button>
        )}
        <p role="status" className="text-muted-foreground text-sm">
          {progress ?? `${photos.length} of ${MAX_PHOTOS} photos. Up to 5 MB each.`}
        </p>
      </div>
      {errors.length > 0 && (
        <ul role="alert" className="bg-destructive/10 text-destructive grid gap-1 rounded-xl p-3 text-sm">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
