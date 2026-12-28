-- Creative sign-up, approval, notification and photo rules. Run with `npm run db:test`.
begin;
create extension if not exists pgtap with schema extensions;
select plan(23);

insert into auth.users (id, email, raw_user_meta_data)
values
  ('11111111-1111-1111-1111-111111111111', 'cara@example.com', '{"display_name": "Cara", "account_type": "creative"}'),
  ('22222222-2222-2222-2222-222222222222', 'clive@example.com', '{"account_type": "admin"}'),
  ('33333333-3333-3333-3333-333333333333', 'ada@example.com', '{"display_name": "Ada", "account_type": "client"}');
update public.profiles set is_admin = true where id = '33333333-3333-3333-3333-333333333333';

select is((select account_type from public.profiles where display_name = 'Cara'), 'creative', 'sign-up saves the account type');
select is((select account_type from public.profiles where display_name = 'clive'), null, 'unknown account types are ignored');

create function pg_temp.act_as(id text) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', id, 'role', 'authenticated')::text, true);
$$;

-- Cara submits.
set local role authenticated;
select pg_temp.act_as('11111111-1111-1111-1111-111111111111');

select throws_ok(
  $$ insert into public.creative_profiles (user_id, about, services, location, status) values ('11111111-1111-1111-1111-111111111111', repeat('a', 40), '{Photography}', 'Sheffield', 'approved') $$,
  '42501', null, 'a creative cannot insert an approved profile directly');
select throws_ok(
  $$ select public.submit_creative_profile('Too short', '{Photography}', 'Sheffield') $$,
  '23514', null, 'a very short about is refused');
select lives_ok(
  $$ select public.submit_creative_profile(repeat('a', 40), '{Photography}', 'Sheffield') $$, 'a creative can submit');
select is((select status from public.creative_profiles), 'pending', 'a new profile is pending');
select throws_ok(
  $$ select public.submit_creative_profile(repeat('b', 40), '{Photography}', 'Leeds') $$,
  'P0001', null, 'a pending profile cannot be changed');
select throws_ok(
  $$ update public.creative_profiles set status = 'approved' $$, '42501', null, 'a creative cannot approve themselves');
select throws_ok(
  $$ select public.review_creative_profile('11111111-1111-1111-1111-111111111111', true) $$,
  '42501', null, 'only admins can review');
select throws_ok(
  $$ insert into storage.objects (bucket_id, name) values ('creative-photos', '11111111-1111-1111-1111-111111111111/01.jpg') $$,
  '42501', null, 'no photos before approval');
select throws_ok(
  $$ insert into public.creative_contacts (user_id, phone) values ('11111111-1111-1111-1111-111111111111', '0114') $$,
  '42501', null, 'no contact details before approval');

-- Another user sees nothing.
select pg_temp.act_as('22222222-2222-2222-2222-222222222222');
select is((select count(*)::int from public.creative_profiles), 0, 'other users cannot see the profile');

-- Ada reviews.
select pg_temp.act_as('33333333-3333-3333-3333-333333333333');
select is((select title from public.notifications), 'New creative to review', 'admins are told about a submission');
select throws_ok(
  $$ select public.review_creative_profile('11111111-1111-1111-1111-111111111111', false, ' ') $$,
  'P0001', null, 'asking for changes needs a note');
select lives_ok(
  $$ select public.review_creative_profile('11111111-1111-1111-1111-111111111111', false, 'Say more about your work') $$,
  'an admin can ask for changes');

select pg_temp.act_as('11111111-1111-1111-1111-111111111111');
select lives_ok(
  $$ select public.submit_creative_profile(repeat('c', 40), '{Photography}', 'Sheffield') $$, 'a creative can resubmit');
select is((select count(*)::int from public.notifications where read_at is null), 0, 'resubmitting clears the request for changes');

select pg_temp.act_as('33333333-3333-3333-3333-333333333333');
select lives_ok(
  $$ select public.review_creative_profile('11111111-1111-1111-1111-111111111111', true) $$, 'an admin can approve');

select pg_temp.act_as('11111111-1111-1111-1111-111111111111');
select is(
  (select count(*)::int from public.notifications where title = 'Account Approved'), 1, 'the creative is told they are approved');
select lives_ok(
  $$ insert into storage.objects (bucket_id, name) select 'creative-photos', '11111111-1111-1111-1111-111111111111/' || lpad(n::text, 2, '0') || '.jpg' from generate_series(1, 10) n $$,
  'an approved creative can add 10 photos');
select throws_ok(
  $$ insert into storage.objects (bucket_id, name) values ('creative-photos', '11111111-1111-1111-1111-111111111111/11.jpg') $$,
  '42501', null, 'an 11th photo is refused');
select throws_ok(
  $$ insert into storage.objects (bucket_id, name) values ('creative-photos', '22222222-2222-2222-2222-222222222222/01.jpg') $$,
  '42501', null, 'photos cannot go in someone else''s folder');
select throws_ok(
  $$ update public.creative_profiles set video_url = 'javascript:alert(1)' $$, '23514', null, 'video links must be https');

select * from finish();
rollback;
