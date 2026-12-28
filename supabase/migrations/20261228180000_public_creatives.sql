-- Public creative profiles: approved creatives can be browsed by anyone.

-- Runs with the owner's rights on purpose, so visitors never need access to the
-- tables behind it (which also hold review notes and admin flags). Only the
-- columns listed here are public.
create view public.public_creatives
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
where cp.status = 'approved';

revoke all on public.public_creatives from public, anon, authenticated;
grant select on public.public_creatives to anon, authenticated;

-- Contact details are for signed-in people, one creative at a time, so the
-- whole list can't be read in a single request.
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
  where c.user_id = p_creative_id
    and cp.status = 'approved'
    and (select auth.uid()) is not null;
$$;

revoke execute on function public.get_creative_contact(uuid) from public, anon;
grant execute on function public.get_creative_contact(uuid) to authenticated;

-- As before, but asking for changes also works on an approved profile, which
-- takes it off the site until it's approved again.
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
  where user_id = p_user_id
    and (status = 'pending' or (status = 'approved' and not p_approve));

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
