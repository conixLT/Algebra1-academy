-- Run in the Supabase SQL editor. This creates shared profiles and support tickets.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  role text not null default 'student' check (role in ('student','admin')),
  created_at timestamptz not null default now()
);
create table if not exists public.tickets (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users(id) on delete cascade,
  subject text not null,
  category text not null,
  priority text not null default 'Normal',
  status text not null default 'Open',
  description text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.tickets(id) on delete cascade,
  sender uuid not null references auth.users(id),
  message text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  completed_at timestamptz not null default now(),
  primary key(user_id, lesson_id)
);
alter table public.profiles enable row level security;
alter table public.tickets enable row level security;
alter table public.ticket_messages enable row level security;
alter table public.lesson_progress enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.profiles where id=auth.uid() and role='admin') $$;

create policy "profiles read own or admin" on public.profiles for select using (id=auth.uid() or public.is_admin());
create policy "users update own username" on public.profiles for update using (id=auth.uid()) with check (id=auth.uid() and role='student');
create policy "students create own tickets" on public.tickets for insert with check (owner=auth.uid());
create policy "owners and admins read tickets" on public.tickets for select using (owner=auth.uid() or public.is_admin());
create policy "admins update tickets" on public.tickets for update using (public.is_admin()) with check (public.is_admin());
create policy "ticket messages readable by ticket owner or admin" on public.ticket_messages for select using (
 exists(select 1 from public.tickets t where t.id=ticket_id and (t.owner=auth.uid() or public.is_admin()))
);
create policy "ticket owner or admin sends messages" on public.ticket_messages for insert with check (
 sender=auth.uid() and exists(select 1 from public.tickets t where t.id=ticket_id and (t.owner=auth.uid() or public.is_admin()))
);
create policy "users read own progress" on public.lesson_progress for select using (user_id=auth.uid() or public.is_admin());
create policy "users manage own progress" on public.lesson_progress for all using (user_id=auth.uid()) with check (user_id=auth.uid());

-- Create a profile automatically when a user signs up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=public
as $$
begin
 insert into public.profiles(id, username, role)
 values(new.id, coalesce(new.raw_user_meta_data->>'username', split_part(new.email,'@',1)), 'student');
 return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();
