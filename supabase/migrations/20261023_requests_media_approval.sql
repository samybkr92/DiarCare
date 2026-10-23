-- Request types, works photo storage and milestone approval.
-- Applied to the DiarCare project on 2026-10-23.

-- requests that are not a classic intervention
alter type service_category add value if not exists 'renovation_quote';
alter type service_category add value if not exists 'rental_management';
alter type service_category add value if not exists 'sale_support';
alter type service_category add value if not exists 'other';

-- Owners approve a milestone through this function; renovations stay admin-only for writes.
-- (A plain client UPDATE on renovations is rejected by RLS, which silently broke /api/escrow/approve.)
create or replace function public.approve_milestone(p_renovation_id uuid)
returns public.renovations language plpgsql security definer set search_path = public as $$
declare r public.renovations;
begin
  select rn.* into r from public.renovations rn
  join public.properties p on p.id = rn.property_id
  where rn.id = p_renovation_id and p.owner_id = auth.uid();
  if not found then raise exception 'Renovation not found' using errcode = 'P0002'; end if;
  if r.escrow_status <> 'pending_approval' then
    raise exception 'No milestone waiting for approval' using errcode = 'P0001';
  end if;
  update public.renovations set escrow_status = 'released' where id = p_renovation_id returning * into r;
  return r;
end; $$;
revoke all on function public.approve_milestone(uuid) from public, anon;
grant execute on function public.approve_milestone(uuid) to authenticated;

-- clients may cancel their own requests while still pending
create policy "Clients cancel own pending bookings" on public.service_bookings
  for update using (client_id = auth.uid() and status = 'pending')
  with check (client_id = auth.uid() and status in ('pending', 'cancelled'));

-- photos for works updates: public read, admin upload and delete
insert into storage.buckets (id, name, public) values ('renovation-media', 'renovation-media', true)
on conflict (id) do nothing;
create policy "Admins upload renovation media" on storage.objects
  for insert to authenticated with check (bucket_id = 'renovation-media' and public.is_admin());
create policy "Admins delete renovation media" on storage.objects
  for delete to authenticated using (bucket_id = 'renovation-media' and public.is_admin());
