import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

// Row Level Security limits these to the signed-in user's own.
export const getNotifications = cache(async () => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("notifications")
    .select("id, title, body, href, read_at, created_at")
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) throw new Error("Couldn't load notifications", { cause: error });
  return data;
});
