import "server-only";
import { publicEnv } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import { PHOTO_BUCKET, type Photo } from "./photos";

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

  return data.map((file) => ({
    name: file.name,
    // Names are reused after a delete, so the version stops an old photo being served from a cache.
    url: `${publicEnv.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${PHOTO_BUCKET}/${userId}/${file.name}?v=${file.id}`,
  }));
}

// Row Level Security only returns these to admins; the page checks too.
export async function getPendingCreatives() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("creative_profiles")
    .select(
      "user_id, about, services, location, submitted_at, profile:profiles!creative_profiles_user_id_fkey(display_name)",
    )
    .eq("status", "pending")
    .order("submitted_at", { ascending: true })
    .limit(50);
  if (error) throw new Error("Couldn't load profiles to review", { cause: error });
  return data;
}
