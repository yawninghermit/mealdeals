-- Applied to the live database 2026-12-26. Safe to re-run.

-- 1. Profiles: a new profile can only ever be created as a plain user.
drop policy if exists "Users can insert their own profile" on public.profiles;
drop policy if exists profiles_insert_self on public.profiles;
create policy profiles_insert_self on public.profiles
  for insert to authenticated
  with check ((select auth.uid()) = id and role = 'user');

-- 2. "Still running?" confirmations (from add_deal_confirmations.sql).
alter table public.deals add column if not exists last_confirmed_at timestamptz;
alter table public.deals add column if not exists confirm_count int not null default 0;

create table if not exists public.deal_confirmations (
  user_id    uuid not null references auth.users(id) on delete cascade,
  deal_id    uuid not null references public.deals(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, deal_id)
);
create index if not exists deal_confirmations_deal_id_idx on public.deal_confirmations (deal_id);
alter table public.deal_confirmations enable row level security;

-- Readable by everyone; rows are only written by confirm_deal().
drop policy if exists "confirmations are readable" on public.deal_confirmations;
create policy "confirmations are readable" on public.deal_confirmations for select using (true);
drop policy if exists "users manage their own confirmations" on public.deal_confirmations;

create or replace function public.confirm_deal(p_deal_id uuid)
returns timestamptz language plpgsql security definer set search_path to '' as $$
declare v_now timestamptz := now();
begin
  if auth.uid() is null then
    raise exception 'You must be signed in to confirm a deal.';
  end if;
  insert into public.deal_confirmations (user_id, deal_id, created_at)
  values (auth.uid(), p_deal_id, v_now)
  on conflict (user_id, deal_id) do update set created_at = v_now;
  update public.deals
     set last_confirmed_at = v_now,
         confirm_count = (select count(*) from public.deal_confirmations where deal_id = p_deal_id)
   where id = p_deal_id;
  return v_now;
end; $$;
revoke execute on function public.confirm_deal(uuid) from public, anon;
grant execute on function public.confirm_deal(uuid) to authenticated;

-- 3. Deals: votes, the verified badge and confirmations are never taken from the
-- browser. SECURITY INVOKER on purpose: cast_vote and confirm_deal run as their
-- owner, so they pass through, while direct API writes do not.
create or replace function public.protect_deal_fields()
returns trigger language plpgsql security invoker set search_path to '' as $$
begin
  if current_user in ('anon', 'authenticated') then
    if tg_op = 'INSERT' then
      new.votes := 1;
      new.verified := false;
      new.last_confirmed_at := null;
      new.confirm_count := 0;
    else
      new.votes := old.votes;
      new.verified := old.verified;
      new.last_confirmed_at := old.last_confirmed_at;
      new.confirm_count := old.confirm_count;
    end if;
  end if;
  return new;
end; $$;
drop trigger if exists protect_deal_fields_trigger on public.deals;
create trigger protect_deal_fields_trigger
  before insert or update on public.deals
  for each row execute function public.protect_deal_fields();

-- 4. Deal photos: uploads only into the uploader's own folder. The stricter
-- "deal images owner write" policy already exists; this one overrode it.
drop policy if exists "Authenticated users can upload deal images" on storage.objects;
