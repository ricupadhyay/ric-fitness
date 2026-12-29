-- RIC FITNESS database schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null default 'Athlete',
 height_cm numeric(5,1),
 goal_weight_kg numeric(5,1),
 unit text not null default 'metric',
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.food_entries (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 entry_date date not null default current_date,
 name text not null,
 quantity_g numeric(9,2) not null default 0,
 calories numeric(9,2) not null default 0,
 protein_g numeric(9,2) not null default 0,
 carbs_g numeric(9,2) not null default 0,
 fat_g numeric(9,2) not null default 0,
 created_at timestamptz not null default now()
);
create table if not exists public.water_entries (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 entry_date date not null default current_date,
 amount_ml integer not null check(amount_ml > 0),
 created_at timestamptz not null default now()
);
create table if not exists public.daily_activity (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 entry_date date not null default current_date,
 steps integer not null default 0 check(steps >= 0),
 unique(user_id,entry_date)
);
create table if not exists public.weight_entries (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 weight_kg numeric(6,2) not null check(weight_kg > 0),
 measured_at timestamptz not null default now()
);
create table if not exists public.workout_entries (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 workout_date date not null default current_date,
 exercise text not null,
 muscle_group text not null default 'Other',
 sets integer not null default 1 check(sets > 0),
 reps integer not null default 1 check(reps > 0),
 weight_kg numeric(7,2) not null default 0 check(weight_kg >= 0),
 notes text,
 created_at timestamptz not null default now()
);
create table if not exists public.friendships (
 id uuid primary key default gen_random_uuid(),
 requester_id uuid not null references auth.users(id) on delete cascade,
 addressee_id uuid not null references auth.users(id) on delete cascade,
 status text not null default 'pending' check(status in ('pending','accepted','declined')),
 created_at timestamptz not null default now(),
 constraint no_self_friend check(requester_id <> addressee_id),
 constraint unique_friend_pair unique(requester_id,addressee_id)
);

-- Create a profile automatically when a user signs up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=public as $$
begin
 insert into public.profiles(id,display_name)
 values(new.id,coalesce(new.raw_user_meta_data->>'display_name',split_part(new.email,'@',1)))
 on conflict(id) do nothing;
 return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Friend request lookup by email. Only authenticated users can call this.
create or replace function public.send_friend_request(friend_email text)
returns void language plpgsql security definer set search_path=public,auth as $$
declare target_id uuid;
begin
 select id into target_id from auth.users where lower(email)=lower(friend_email) limit 1;
 if target_id is null then raise exception 'No RIC FITNESS account found for that email'; end if;
 if target_id=auth.uid() then raise exception 'You cannot add yourself'; end if;
 insert into public.friendships(requester_id,addressee_id,status)
 values(auth.uid(),target_id,'pending')
 on conflict(requester_id,addressee_id) do update set status='pending';
end; $$;
revoke all on function public.send_friend_request(text) from public;
grant execute on function public.send_friend_request(text) to authenticated;

alter table public.profiles enable row level security;
alter table public.food_entries enable row level security;
alter table public.water_entries enable row level security;
alter table public.daily_activity enable row level security;
alter table public.weight_entries enable row level security;
alter table public.workout_entries enable row level security;
alter table public.friendships enable row level security;

-- Profiles are visible to authenticated users for friend discovery/display.
create policy "authenticated can view profiles" on public.profiles for select to authenticated using(true);
create policy "users insert own profile" on public.profiles for insert to authenticated with check(id=auth.uid());
create policy "users update own profile" on public.profiles for update to authenticated using(id=auth.uid()) with check(id=auth.uid());

create policy "own food select" on public.food_entries for select to authenticated using(user_id=auth.uid());
create policy "own food insert" on public.food_entries for insert to authenticated with check(user_id=auth.uid());
create policy "own food delete" on public.food_entries for delete to authenticated using(user_id=auth.uid());
create policy "own water select" on public.water_entries for select to authenticated using(user_id=auth.uid());
create policy "own water insert" on public.water_entries for insert to authenticated with check(user_id=auth.uid());
create policy "own water delete" on public.water_entries for delete to authenticated using(user_id=auth.uid());
create policy "own activity select" on public.daily_activity for select to authenticated using(user_id=auth.uid());
create policy "own activity insert" on public.daily_activity for insert to authenticated with check(user_id=auth.uid());
create policy "own activity update" on public.daily_activity for update to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "own weight select" on public.weight_entries for select to authenticated using(user_id=auth.uid());
create policy "own weight insert" on public.weight_entries for insert to authenticated with check(user_id=auth.uid());
create policy "own weight delete" on public.weight_entries for delete to authenticated using(user_id=auth.uid());
create policy "own workout select" on public.workout_entries for select to authenticated using(user_id=auth.uid());
create policy "own workout insert" on public.workout_entries for insert to authenticated with check(user_id=auth.uid());
create policy "own workout delete" on public.workout_entries for delete to authenticated using(user_id=auth.uid());

create policy "friendship participants can view" on public.friendships for select to authenticated using(requester_id=auth.uid() or addressee_id=auth.uid());
create policy "users can send friend requests" on public.friendships for insert to authenticated with check(requester_id=auth.uid());
create policy "recipient can respond" on public.friendships for update to authenticated using(addressee_id=auth.uid()) with check(addressee_id=auth.uid());
create policy "participants can remove friendship" on public.friendships for delete to authenticated using(requester_id=auth.uid() or addressee_id=auth.uid());
