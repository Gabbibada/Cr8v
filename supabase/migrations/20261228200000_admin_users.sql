-- Admin area: list users, and suspend or restore them.

-- Set and cleared only by set_user_suspended. The app also blocks sign-in through Supabase Auth.
alter table public.profiles add column suspended_at timestamptz;

-- Everyone with an account, for admins only. Emails live in auth.users, which
-- the API can't read, so this is the one way to them.
create or replace function public.admin_users()
returns table (
  id uuid,
  display_name text,
  email text,
  email_confirmed boolean,
  account_type text,
  creative_status text,
  is_admin boolean,
  suspended_at timestamptz,
  created_at timestamptz,
  last_sign_in_at timestamptz,
  search_text text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Admins only' using errcode = '42501';
  end if;

  return query
  select
    p.id, p.display_name, u.email::text, u.email_confirmed_at is not null, p.account_type, cp.status,
    p.is_admin, p.suspended_at, p.created_at, u.last_sign_in_at, concat_ws(' ', p.display_name, u.email)
  from public.profiles p
  join auth.users u on u.id = p.id
  left join public.creative_profiles cp on cp.user_id = p.id;
end;
$$;

create or replace function public.set_user_suspended(p_user_id uuid, p_suspended boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Admins only' using errcode = '42501';
  end if;

  -- Admins can't be suspended, so nobody can lock themselves or each other out.
  update public.profiles
  set suspended_at = case when p_suspended then coalesce(suspended_at, now()) end
  where id = p_user_id and not is_admin;

  if not found then
    raise exception 'This account can''t be suspended' using errcode = 'P0001';
  end if;
end;
$$;

revoke execute on function public.admin_users() from public, anon;
revoke execute on function public.set_user_suspended(uuid, boolean) from public, anon;
grant execute on function public.admin_users() to authenticated;
grant execute on function public.set_user_suspended(uuid, boolean) to authenticated;

-- ---------------------------------------------------------------------------
-- Suspended people disappear from the site and lose access at once, even if
-- they're still holding a session that hasn't run out.
-- ---------------------------------------------------------------------------

create or replace view public.public_creatives
with (security_invoker = false, security_barrier = true)
as
select
  cp.user_id as id,
  p.display_name,
  cp.about,
  cp.services,
  cp.location,
  cp.video_url,
  cp.reviewed_at as approved_at,
  coalesce(
    (
      select jsonb_agg(jsonb_build_object('id', o.id, 'name', storage.filename(o.name)) order by o.created_at, o.name)
      from storage.objects o
      where o.bucket_id = 'creative-photos' and (storage.foldername(o.name))[1] = cp.user_id::text
    ),
    '[]'::jsonb
  ) as photos,
  concat_ws(' ', p.display_name, array_to_string(cp.services, ' '), cp.about) as search_text
from public.creative_profiles cp
join public.profiles p on p.id = cp.user_id
where cp.status = 'approved' and p.suspended_at is null;

create or replace function public.get_creative_contact(p_creative_id uuid)
returns table (phone text, email text, website text)
language sql
stable
security definer
set search_path = ''
as $$
  select c.phone, c.email, c.website
  from public.creative_contacts c
  join public.creative_profiles cp on cp.user_id = c.user_id
  join public.profiles p on p.id = c.user_id
  where c.user_id = p_creative_id
    and cp.status = 'approved'
    and p.suspended_at is null
    and exists (select 1 from public.profiles me where me.id = (select auth.uid()) and me.suspended_at is null);
$$;

create or replace function public.is_approved_creative()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.creative_profiles cp
    join public.profiles p on p.id = cp.user_id
    where cp.user_id = (select auth.uid()) and cp.status = 'approved' and p.suspended_at is null
  );
$$;
