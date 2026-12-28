-- M1: account types, creative profiles with admin approval, photos and notifications.

-- ---------------------------------------------------------------------------
-- Account type: chosen at sign-up, or on first visit when missing (OAuth, older accounts).
-- ---------------------------------------------------------------------------

alter table public.profiles
  add column account_type text check (account_type in ('creative', 'client'));

grant update (account_type) on public.profiles to authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  name text;
  chosen_type text := new.raw_user_meta_data ->> 'account_type';
begin
  name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''),
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    nullif(trim(new.raw_user_meta_data ->> 'name'), ''),
    split_part(new.email, '@', 1)
  );

  insert into public.profiles (id, display_name, avatar_url, account_type)
  values (
    new.id,
    left(name, 80),
    new.raw_user_meta_data ->> 'avatar_url',
    case when chosen_type in ('creative', 'client') then chosen_type end
  );

  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Creative profiles. Status only changes through the functions below.
-- ---------------------------------------------------------------------------

create table public.creative_profiles (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  about text not null check (char_length(about) between 30 and 1000),
  services text[] not null check (
    cardinality(services) between 1 and 8 and char_length(array_to_string(services, '')) <= 320
  ),
  location text not null check (char_length(location) between 2 and 80),
  video_url text check (video_url ~ '^https://' and char_length(video_url) <= 300),
  status text not null default 'pending' check (status in ('pending', 'approved', 'changes_requested')),
  review_note text check (char_length(review_note) <= 500),
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index creative_profiles_status_submitted_idx on public.creative_profiles (status, submitted_at);

create trigger creative_profiles_set_updated_at
before update on public.creative_profiles
for each row execute function public.set_updated_at();

alter table public.creative_profiles enable row level security;
revoke all on public.creative_profiles from anon, authenticated;
grant select, update (video_url) on public.creative_profiles to authenticated;

create policy "Creatives read their own profile, admins read all"
on public.creative_profiles for select
to authenticated
using (user_id = (select auth.uid()) or (select public.is_admin()));

create policy "Approved creatives can update their own profile"
on public.creative_profiles for update
to authenticated
using (user_id = (select auth.uid()) and status = 'approved')
with check (user_id = (select auth.uid()) and status = 'approved');

-- Kept apart from the profile so it can stay private when profiles become public.
create table public.creative_contacts (
  user_id uuid primary key references public.creative_profiles (user_id) on delete cascade,
  phone text check (char_length(phone) <= 30),
  email text check (char_length(email) <= 254),
  website text check (website ~ '^https?://' and char_length(website) <= 300),
  updated_at timestamptz not null default now()
);

create trigger creative_contacts_set_updated_at
before update on public.creative_contacts
for each row execute function public.set_updated_at();

create or replace function public.is_approved_creative()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.creative_profiles
    where user_id = (select auth.uid()) and status = 'approved'
  );
$$;

alter table public.creative_contacts enable row level security;
revoke all on public.creative_contacts from anon, authenticated;
grant select, insert, update on public.creative_contacts to authenticated;

create policy "Creatives read their own contact details, admins read all"
on public.creative_contacts for select
to authenticated
using (user_id = (select auth.uid()) or (select public.is_admin()));

create policy "Approved creatives can add their contact details"
on public.creative_contacts for insert
to authenticated
with check (user_id = (select auth.uid()) and (select public.is_approved_creative()));

create policy "Approved creatives can update their contact details"
on public.creative_contacts for update
to authenticated
using (user_id = (select auth.uid()) and (select public.is_approved_creative()))
with check (user_id = (select auth.uid()) and (select public.is_approved_creative()));

-- ---------------------------------------------------------------------------
-- Notifications: written only by database functions.
-- ---------------------------------------------------------------------------

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  body text not null,
  href text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index notifications_user_created_idx on public.notifications (user_id, created_at desc);

alter table public.notifications enable row level security;
revoke all on public.notifications from anon, authenticated;
grant select, update (read_at) on public.notifications to authenticated;

create policy "Users can read their own notifications"
on public.notifications for select
to authenticated
using (user_id = (select auth.uid()));

create policy "Users can mark their own notifications as read"
on public.notifications for update
to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

-- ---------------------------------------------------------------------------
-- Submitting and reviewing
-- ---------------------------------------------------------------------------

-- First submission, or a resubmission after changes were requested. A profile
-- can't change while it's pending, so admins approve exactly what they read.
create or replace function public.submit_creative_profile(p_about text, p_services text[], p_location text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
begin
  if me is null then
    raise exception 'Not signed in' using errcode = '42501';
  end if;

  insert into public.creative_profiles as cp (user_id, about, services, location)
  values (me, trim(p_about), p_services, trim(p_location))
  on conflict (user_id) do update
    set about = excluded.about,
        services = excluded.services,
        location = excluded.location,
        status = 'pending',
        review_note = null,
        submitted_at = now()
    where cp.status = 'changes_requested';

  if not found then
    raise exception 'This profile has already been submitted' using errcode = 'P0001';
  end if;

  update public.profiles set account_type = 'creative', is_provider = true where id = me;

  -- The request for changes has been dealt with.
  update public.notifications set read_at = now()
  where user_id = me and href = '/onboarding' and read_at is null;

  insert into public.notifications (user_id, title, body, href)
  select a.id, 'New creative to review', p.display_name || ' is waiting for approval.', '/admin'
  from public.profiles a, public.profiles p
  where a.is_admin and p.id = me;
end;
$$;

create or replace function public.review_creative_profile(p_user_id uuid, p_approve boolean, p_note text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  note text := nullif(trim(p_note), '');
begin
  if not public.is_admin() then
    raise exception 'Admins only' using errcode = '42501';
  end if;
  if p_approve is null or (not p_approve and note is null) then
    raise exception 'Say what needs to change' using errcode = 'P0001';
  end if;

  update public.creative_profiles
  set status = case when p_approve then 'approved' else 'changes_requested' end,
      review_note = case when p_approve then null else note end,
      reviewed_at = now(),
      reviewed_by = auth.uid()
  where user_id = p_user_id and status = 'pending';

  if not found then
    raise exception 'This profile is not waiting for review' using errcode = 'P0001';
  end if;

  insert into public.notifications (user_id, title, body, href)
  values (
    p_user_id,
    case when p_approve then 'Account Approved' else 'Your profile needs a small change' end,
    case when p_approve
      then 'You''re in. Add your photos, video link and contact details to finish your profile.'
      else note
    end,
    case when p_approve then '/dashboard' else '/onboarding' end
  );
end;
$$;

revoke execute on function public.submit_creative_profile(text, text[], text) from public, anon;
revoke execute on function public.review_creative_profile(uuid, boolean, text) from public, anon;
revoke execute on function public.is_approved_creative() from public, anon;
grant execute on function public.submit_creative_profile(text, text[], text) to authenticated;
grant execute on function public.review_creative_profile(uuid, boolean, text) to authenticated;
grant execute on function public.is_approved_creative() to authenticated;

-- ---------------------------------------------------------------------------
-- Photos: up to 10 per creative, 5 MB each. Files must be named 01.jpg to 10.jpg
-- inside the creative's own folder, so the limit holds even with parallel uploads.
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('creative-photos', 'creative-photos', true, 5242880, array['image/jpeg']);

create policy "Creatives list their own photos, admins list all"
on storage.objects for select
to authenticated
using (
  bucket_id = 'creative-photos'
  and ((storage.foldername(name))[1] = (select auth.uid())::text or (select public.is_admin()))
);

create policy "Approved creatives can upload up to 10 photos"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'creative-photos'
  and name ~ ('^' || (select auth.uid())::text || '/(0[1-9]|10)\.jpg$')
  and (select public.is_approved_creative())
);

create policy "Creatives can delete their own photos, admins can delete any"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'creative-photos'
  and ((storage.foldername(name))[1] = (select auth.uid())::text or (select public.is_admin()))
);
