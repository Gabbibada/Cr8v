-- Listing and suspending users. Run with `npm run db:test`.
begin;
create extension if not exists pgtap with schema extensions;
select plan(15);

insert into auth.users (id, email, raw_user_meta_data)
values
  ('11111111-1111-1111-1111-111111111111', 'cara@example.com', '{"display_name": "Cara", "account_type": "creative"}'),
  ('33333333-3333-3333-3333-333333333333', 'ada@example.com', '{"display_name": "Ada", "account_type": "client"}'),
  ('44444444-4444-4444-4444-444444444444', 'clive@example.com', '{"display_name": "Clive", "account_type": "client"}');
update public.profiles set is_admin = true where id = '33333333-3333-3333-3333-333333333333';
insert into public.creative_profiles (user_id, about, services, location, status, reviewed_at)
values ('11111111-1111-1111-1111-111111111111', repeat('a', 40), '{Photography}', 'Sheffield', 'approved', now());
insert into public.creative_contacts (user_id, phone) values ('11111111-1111-1111-1111-111111111111', '0114');

create function pg_temp.act_as(id text) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', id, 'role', 'authenticated')::text, true);
$$;
create function pg_temp.contact_count() returns int language sql as $$
  select count(*)::int from public.get_creative_contact('11111111-1111-1111-1111-111111111111');
$$;
create function pg_temp.is_public() returns boolean language sql as $$
  select exists (select 1 from public.public_creatives where id = '11111111-1111-1111-1111-111111111111');
$$;

set local role anon;
select throws_ok('select * from public.admin_users()', '42501', null, 'visitors cannot list users');
select throws_ok(
  $$ select public.set_user_suspended('11111111-1111-1111-1111-111111111111', true) $$,
  '42501', null, 'visitors cannot suspend anyone');

set local role authenticated;
select pg_temp.act_as('44444444-4444-4444-4444-444444444444');
select throws_ok('select * from public.admin_users()', '42501', null, 'ordinary users cannot list users');
select throws_ok(
  $$ select public.set_user_suspended('11111111-1111-1111-1111-111111111111', true) $$,
  '42501', null, 'ordinary users cannot suspend anyone');
select is(pg_temp.contact_count(), 1, 'a client can see contact details before a suspension');

select pg_temp.act_as('33333333-3333-3333-3333-333333333333');
select is(
  (select email || ' ' || creative_status from public.admin_users() where display_name = 'Cara'),
  'cara@example.com approved', 'admins see emails and status');
select throws_ok(
  $$ select public.set_user_suspended('33333333-3333-3333-3333-333333333333', true) $$,
  'P0001', null, 'admins cannot be suspended');
select lives_ok(
  $$ select public.set_user_suspended('11111111-1111-1111-1111-111111111111', true) $$, 'admins can suspend a user');
select is(pg_temp.is_public(), false, 'a suspended creative is not public');
select is(pg_temp.contact_count(), 0, 'and neither are their contact details');

select pg_temp.act_as('11111111-1111-1111-1111-111111111111');
select is(public.is_approved_creative(), false, 'a suspended creative cannot upload or edit');
select throws_ok(
  'update public.profiles set suspended_at = null', '42501', null, 'people cannot lift their own suspension');

select pg_temp.act_as('33333333-3333-3333-3333-333333333333');
select public.set_user_suspended('11111111-1111-1111-1111-111111111111', false);
select is(pg_temp.is_public(), true, 'a restored creative is public again');
select public.set_user_suspended('44444444-4444-4444-4444-444444444444', true);
select pg_temp.act_as('44444444-4444-4444-4444-444444444444');
select is(pg_temp.contact_count(), 0, 'suspended people cannot look up contact details');
select is((select count(*)::int from public.profiles where suspended_at is null), 0, 'or see anyone else');

select * from finish();
rollback;
