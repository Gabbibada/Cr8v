export const PHOTO_BUCKET = "creative-photos";
export const MAX_PHOTOS = 10;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export type Photo = { name: string; url: string };

// Storage only accepts these ten names per creative, which is what enforces the limit.
const SLOTS = Array.from({ length: MAX_PHOTOS }, (_, i) => `${String(i + 1).padStart(2, "0")}.jpg`);

export function freeSlots(used: string[]): string[] {
  return SLOTS.filter((slot) => !used.includes(slot));
}

/** Splits a selection into files we can upload and messages about the ones we can't. */
export function checkFiles<T extends { name: string; size: number; type: string }>(files: T[], free: number) {
  const accepted: T[] = [];
  const errors: string[] = [];
  let overLimit = false;
  for (const file of files) {
    if (!file.type.startsWith("image/")) errors.push(`${file.name} isn't a photo.`);
    else if (file.size > MAX_PHOTO_BYTES) errors.push(`${file.name} is over 5 MB.`);
    else if (accepted.length >= free) overLimit = true;
    else accepted.push(file);
  }
  if (overLimit) errors.push(`You can have up to ${MAX_PHOTOS} photos.`);
  return { accepted, errors };
}
