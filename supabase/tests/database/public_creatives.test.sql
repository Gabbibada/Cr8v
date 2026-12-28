-- What visitors and signed-in people can see of creatives. Run with `npm run db:test`.
begin;
create extension if not exists pgtap with schema extensions;
select plan(13);

insert into auth.users (id, email, raw_user_meta_data)
values
  ('11111111-1111-1111-1111-111111111111', 'cara@example.com', '{"display_name": "Cara", "account_type": "creative"}'),
  ('22222222-2222-2222-2222-222222222222', 'pat@example.com', '{"display_name": "Pat", "account_type": "creative"}'),
  ('33333333-3333-3333-3333-333333333333', 'ada@example.com', '{"display_name": "Ada", "account_type": "client"}'),
  ('44444444-4444-4444-4444-444444444444', 'clive@example.com', '{"display_name": "Clive", "account_type": "client"}');
update public.profiles set is_admin = true where id = '33333333-3333-3333-3333-333333333333';
insert into public.creative_profiles (user_id, about, services, location, status, reviewed_at)
values
  ('11111111-1111-1111-1111-111111111111', repeat('a', 40), '{Photography}', 'Sheffield', 'approved', now()),
  ('22222222-2222-2222-2222-222222222222', repeat('b', 40), '{Animation}', 'Leeds', 'pending', null);
insert into public.creative_contacts (user_id, phone)
values ('11111111-1111-1111-1111-111111111111', '0114'), ('22222222-2222-2222-2222-222222222222', '0113');
insert into storage.objects (bucket_id, name)
values ('creative-photos', '11111111-1111-1111-1111-111111111111/01.jpg');

create function pg_temp.act_as(id text) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', id, 'role', 'authenticated')::text, true);
$$;
create function pg_temp.others() returns text language sql as $$
  select string_agg(display_name, ',') from public.public_creatives where id::text like '%1111' or id::text like '%2222';
$$;

set local role anon;
select is(pg_temp.others(), 'Cara', 'visitors see approved creatives only');
select is(
  (select photos -> 0 ->> 'name' from public.public_creatives where display_name = 'Cara'), '01.jpg', 'visitors see photos');
select throws_ok('select * from public.creative_profiles', '42501', null, 'visitors cannot read the profile table');
select throws_ok('select * from public.creative_contacts', '42501', null, 'visitors cannot read contact details');
select throws_ok(
  $$ select * from public.get_creative_contact('11111111-1111-1111-1111-111111111111') $$,
  '42501', null, 'visitors cannot ask for contact details');
select throws_ok('delete from public.public_creatives', null, null, 'the public list is read only');

set local role authenticated;
select pg_temp.act_as('44444444-4444-4444-4444-444444444444');
select is(
  (select phone from public.get_creative_contact('11111111-1111-1111-1111-111111111111')), '0114',
  'signed-in people can see an approved creative''s contact details');
select is(
  (select count(*)::int from public.get_creative_contact('22222222-2222-2222-2222-222222222222')), 0,
  'but not those of an unapproved creative');
select is((select count(*)::int from public.creative_contacts), 0, 'contact details cannot be listed');
select throws_ok(
  $$ select public.review_creative_profile('11111111-1111-1111-1111-111111111111', false, 'No') $$,
  '42501', null, 'only admins can take a profile down');

select pg_temp.act_as('33333333-3333-3333-3333-333333333333');
select lives_ok(
  $$ select public.review_creative_profile('11111111-1111-1111-1111-111111111111', false, 'Please replace photo 1') $$,
  'an admin can take an approved profile down');
select is(pg_temp.others(), null, 'a profile that was taken down is no longer public');
select is(
  (select count(*)::int from public.get_creative_contact('11111111-1111-1111-1111-111111111111')), 0,
  'and neither are its contact details');

select * from finish();
rollback;
