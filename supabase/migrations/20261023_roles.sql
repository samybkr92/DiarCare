-- Roles: admins come from an allowlist of emails, everyone else is a client.
-- Applied to the DiarCare project on 2026-10-23.

create table if not exists public.admin_emails (
  email      text primary key check (email = lower(email)),
  added_at   timestamptz not null default now()
);
alter table public.admin_emails enable row level security;
-- No policies on purpose: only the SQL editor and the service role can read or change it.

insert into public.admin_emails (email) values ('s_boubekeur@estin.dz')
on conflict (email) do nothing;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.users where id = auth.uid() and role = 'admin');
$$;

-- New accounts get a profile; allowlisted emails get the admin role
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.users (id, email, full_name, phone, role)
  values (
    new.id,
    new.email,
    coalesce(nullif(new.raw_user_meta_data->>'full_name', ''), split_part(new.email, '@', 1)),
    nullif(new.raw_user_meta_data->>'phone', ''),
    case
      when exists (select 1 from public.admin_emails a where a.email = lower(new.email)) then 'admin'::user_role
      else 'client'::user_role
    end
  );
  return new;
end;
$$;

-- Clients may edit their profile but never their own role or email.
-- Security invoker on purpose: API calls run as 'authenticated', the SQL editor is unrestricted.
create or replace function public.guard_user_privileged_columns()
returns trigger language plpgsql set search_path = public as $$
begin
  if (new.role is distinct from old.role or new.email is distinct from old.email)
     and current_user in ('authenticated', 'anon')
     and not public.is_admin() then
    raise exception 'Only an administrator can change a role or an email'
      using errcode = '42501';
  end if;
  return new;
end;
$$;

drop trigger if exists guard_user_privileged_columns on public.users;
create trigger guard_user_privileged_columns
  before update on public.users
  for each row execute function public.guard_user_privileged_columns();

drop policy if exists "Admins can update all users" on public.users;
create policy "Admins can update all users" on public.users
  for update using (public.is_admin());

-- To add another admin (for example a team member), run:
--   insert into public.admin_emails (email) values ('member@example.com');
--   update public.users set role = 'admin' where email = 'member@example.com';
