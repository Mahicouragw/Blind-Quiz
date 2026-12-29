-- Migration 026: web push notifications for the website (Firebase Cloud Messaging, project blind-quiz-936e7).
-- Additive only: one column on bq_notifications, one new table, two API functions, one trigger, pg_net.
-- A new notification asks the blind-quiz-api Edge Function to send a push to the player's browsers.
-- The Edge Function reads the service-account key from its own secret FIREBASE_SERVICE_ACCOUNT; without it
-- the push is skipped. A failing webhook never blocks a notification insert.
-- Applied only by .github/workflows/apply-migration-026.yml (manual run).
begin;
do $$ begin create extension if not exists pg_net with schema extensions; exception when others then null; end $$;
alter table public.bq_notifications add column if not exists pushed_at timestamptz;

create table if not exists public.bq_push_tokens (
  token text primary key check (char_length(token) between 20 and 1024),
  profile_id uuid not null references public.bq_profiles(id) on delete cascade,
  platform text not null default 'web' check (platform in ('web')),
  created_at timestamptz not null default now(),
  last_used_at timestamptz not null default now()
);
create index if not exists bq_push_tokens_profile_idx on public.bq_push_tokens (profile_id, created_at desc);
alter table public.bq_push_tokens enable row level security;
revoke all on public.bq_push_tokens from public, anon, authenticated;
grant select, insert, update, delete on public.bq_push_tokens to service_role;

-- Saves this browser's push token for the player. At most 10 browsers per player; tokens unused for 60 days are removed.
-- A token that signs in to another account on the same browser moves to that account.
create or replace function public.bq_push_register(p_profile_id uuid, p_token text, p_platform text default 'web')
returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if p_token is null or char_length(p_token) not between 20 and 1024 or coalesce(p_platform, 'web') <> 'web' then
    return jsonb_build_object('ok', false, 'code', 'invalid_request');
  end if;
  delete from public.bq_push_tokens where last_used_at < now() - interval '60 days';
  insert into public.bq_push_tokens (token, profile_id, platform) values (p_token, p_profile_id, 'web')
    on conflict (token) do update set profile_id = excluded.profile_id, platform = 'web', last_used_at = now();
  delete from public.bq_push_tokens where profile_id = p_profile_id and token in (
    select token from public.bq_push_tokens where profile_id = p_profile_id order by last_used_at desc offset 10);
  return jsonb_build_object('ok', true);
end; $$;

create or replace function public.bq_push_unregister(p_profile_id uuid, p_token text)
returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
begin
  delete from public.bq_push_tokens where token = p_token and profile_id = p_profile_id;
  return jsonb_build_object('ok', true);
end; $$;

revoke all on function public.bq_push_register(uuid, text, text) from public, anon, authenticated;
revoke all on function public.bq_push_unregister(uuid, text) from public, anon, authenticated;
grant execute on function public.bq_push_register(uuid, text, text) to service_role;
grant execute on function public.bq_push_unregister(uuid, text) to service_role;

-- Asks the Edge Function to send the push for a new notification (the publishable key below is public).
create or replace function public.bq_push_notify() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  begin
    perform net.http_post(
      url := 'https://zchircgdkyjnowqcdwvf.supabase.co/functions/v1/blind-quiz-api',
      body := jsonb_build_object('action', 'push-dispatch', 'notificationId', NEW.id),
      headers := jsonb_build_object('Content-Type', 'application/json', 'apikey', 'sb_publishable_raQlRdkDriEGoGj0iZ3ZhQ_e6CofOfM'),
      timeout_milliseconds := 5000);
  exception when others then null;
  end;
  return NEW;
end; $$;
revoke all on function public.bq_push_notify() from public, anon, authenticated;
drop trigger if exists bq_notifications_push on public.bq_notifications;
create trigger bq_notifications_push after insert on public.bq_notifications for each row execute function public.bq_push_notify();
commit;
