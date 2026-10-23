-- supabase/migrations/20261023_owner_admins.sql
-- Only the two owner accounts can ever be administrators. The list is written into the
-- functions themselves, so neither an admin nor a change to admin_emails can add a third.

delete from public.admin_emails
where lower(email) not in ('samyboubekeur92@gmail.com', 'boubekeurcelina43@gmail.com');

create or replace function public.is_owner_email(addr text)
returns boolean language sql immutable set search_path = public as $$
  select lower(coalesce(addr, '')) in ('samyboubekeur92@gmail.com', 'boubekeurcelina43@gmail.com');
$$;

-- refuse any admin row that is not an owner account, whoever writes it
create or replace function public.enforce_admin_emails()
returns trigger language plpgsql set search_path = public as $$
begin
  if new.role = 'admin' and not public.is_owner_email(new.email) then
    raise exception 'Only the two DiarCare owner accounts can be administrators';
  end if;
  return new;
end;
$$;

create trigger enforce_admin_emails
  before insert or update of role, email on public.users
  for each row execute function public.enforce_admin_emails();

-- new sign-ups: admin only for an owner email
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path to 'public' as $$
begin
  insert into public.users (id, email, full_name, phone, role)
  values (
    new.id,
    new.email,
    coalesce(nullif(new.raw_user_meta_data->>'full_name', ''), split_part(new.email, '@', 1)),
    nullif(new.raw_user_meta_data->>'phone', ''),
    case when public.is_owner_email(new.email) then 'admin'::user_role else 'client'::user_role end
  );
  return new;
end;
$$;

-- admin rights need: admin role, an owner email, matching the confirmed sign-in email
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path to 'public' as $$
  select exists (
    select 1
    from public.users u
    join auth.users a on a.id = u.id
    where u.id = auth.uid()
      and u.role = 'admin'
      and public.is_owner_email(u.email)
      and lower(a.email) = lower(u.email)
      and a.email_confirmed_at is not null
  );
$$;
