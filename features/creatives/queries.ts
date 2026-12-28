import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { z } from "zod";
import { publicEnv } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import { PHOTO_BUCKET, type Photo } from "./photos";
import { containsPattern, PAGE_SIZE, type CreativeSearch } from "./search";

// Names are reused after a delete, so the version stops an old photo being served from a cache.
function photoUrl(userId: string, name: string, version: string | null) {
  return `${publicEnv.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${PHOTO_BUCKET}/${userId}/${name}?v=${version}`;
}

export async function getCreativeProfile(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("creative_profiles")
    .select("about, services, location, video_url, status, review_note")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error("Couldn't load the creative profile", { cause: error });
  return data;
}

export type CreativeProfile = NonNullable<Awaited<ReturnType<typeof getCreativeProfile>>>;

export async function getCreativeContact(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("creative_contacts")
    .select("phone, email, website")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error("Couldn't load contact details", { cause: error });
  return data;
}

export async function getPhotos(userId: string): Promise<Photo[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.storage
    .from(PHOTO_BUCKET)
    .list(userId, { sortBy: { column: "created_at", order: "asc" } });
  if (error) throw new Error("Couldn't load photos", { cause: error });

  return data.map((file) => ({ name: file.name, url: photoUrl(userId, file.name, file.id) }));
}

// Row Level Security only returns these to admins; the page checks too.
export async function getPendingCreatives() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("creative_profiles")
    .select(
      "user_id, about, services, location, video_url, submitted_at, profile:profiles!creative_profiles_user_id_fkey!inner(display_name, suspended_at)",
    )
    .eq("status", "pending")
    .is("profile.suspended_at", null)
    .order("submitted_at", { ascending: true })
    .limit(50);
  if (error) throw new Error("Couldn't load profiles to review", { cause: error });
  // Someone sent back after approval may already have photos to check.
  return Promise.all(data.map(async (creative) => ({ ...creative, photos: await getPhotos(creative.user_id) })));
}

const PUBLIC_COLUMNS = "id, display_name, about, services, location, video_url, photos";
const photosSchema = z.array(z.object({ id: z.string(), name: z.string() }));

function withPhotoUrls<T extends { id: string; photos: unknown }>({ photos, ...creative }: T) {
  return {
    ...creative,
    photos: photosSchema.parse(photos).map(({ id, name }): Photo => ({ name, url: photoUrl(creative.id, name, id) })),
  };
}

/** Approved creatives, newest first. Open to visitors. */
export async function searchCreatives({ q, service, location, page }: CreativeSearch) {
  // The Supabase client reads the clock, which isn't allowed while prerendering.
  await connection();
  const supabase = await createClient();
  let query = supabase.from("public_creatives").select(PUBLIC_COLUMNS);
  if (q) query = query.ilike("search_text", containsPattern(q));
  if (service) query = query.contains("services", [service]);
  if (location) query = query.ilike("location", containsPattern(location));

  // One extra row tells us whether there's another page.
  const from = (page - 1) * PAGE_SIZE;
  const { data, error } = await query
    .order("approved_at", { ascending: false })
    .order("id")
    .range(from, from + PAGE_SIZE);
  if (error) throw new Error("Couldn't load creatives", { cause: error });

  return { creatives: data.slice(0, PAGE_SIZE).map(withPhotoUrls), hasMore: data.length > PAGE_SIZE };
}

export type PublicCreative = Awaited<ReturnType<typeof searchCreatives>>["creatives"][number];

/** One approved creative, or null. Open to visitors. */
export const getPublicCreative = cache(async (id: string): Promise<PublicCreative | null> => {
  if (!z.uuid().safeParse(id).success) return null;
  await connection();
  const supabase = await createClient();
  const { data, error } = await supabase.from("public_creatives").select(PUBLIC_COLUMNS).eq("id", id).maybeSingle();
  if (error) throw new Error("Couldn't load the creative", { cause: error });
  return data && withPhotoUrls(data);
});

/** Contact details of an approved creative. The database only answers signed-in people. */
export async function getPublicContact(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("get_creative_contact", { p_creative_id: id }).maybeSingle();
  if (error) throw new Error("Couldn't load contact details", { cause: error });
  return data;
}
