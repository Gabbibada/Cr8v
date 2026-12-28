import "server-only";
import { z } from "zod";
import { containsPattern } from "@/features/creatives/search";
import { createClient } from "@/lib/supabase/server";
import { USERS_PAGE_SIZE, type UserSearch } from "./search";

// The database only answers admins, whatever page or action asks.
const COLUMNS =
  "id, display_name, email, email_confirmed, account_type, creative_status, is_admin, suspended_at, created_at, last_sign_in_at";

/** Everyone with an account, newest first. */
export async function searchUsers({ q, show, page }: UserSearch) {
  const supabase = await createClient();
  let query = supabase.rpc("admin_users", {}, { count: "exact" }).select(COLUMNS);
  if (q) query = query.ilike("search_text", containsPattern(q));
  if (show === "creatives") query = query.eq("account_type", "creative");
  if (show === "clients") query = query.eq("account_type", "client");
  if (show === "pending") query = query.eq("creative_status", "pending");
  if (show === "suspended") query = query.not("suspended_at", "is", null);

  const from = (page - 1) * USERS_PAGE_SIZE;
  const { data, error, count } = await query
    .order("created_at", { ascending: false })
    .order("id")
    .range(from, from + USERS_PAGE_SIZE - 1);
  // PGRST103: a page past the end.
  if (error && error.code !== "PGRST103") throw new Error("Couldn't load users", { cause: error });
  return { users: data ?? [], total: count ?? 0 };
}

export async function getUser(id: string) {
  if (!z.uuid().safeParse(id).success) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("admin_users").select(COLUMNS).eq("id", id).maybeSingle();
  if (error) throw new Error("Couldn't load the user", { cause: error });
  return data;
}

export type AdminUser = NonNullable<Awaited<ReturnType<typeof getUser>>>;
