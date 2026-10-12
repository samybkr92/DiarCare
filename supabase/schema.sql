-- ============================================================
-- DiarCare — PostgreSQL / Supabase Schema
-- Run in Supabase SQL Editor
-- ============================================================

-- Extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ─── ENUMS ───────────────────────────────────────────────────

create type user_role as enum ('client', 'admin', 'partner');
create type wilaya as enum ('Algiers', 'Tizi Ouzou', 'Bejaia');
create type property_type as enum ('apartment', 'villa', 'land', 'commercial');
create type property_status as enum ('healthy', 'renovating', 'renting', 'selling');
create type renovation_phase as enum (
  'demolition', 'structural', 'plumbing_electric', 'tile_paint', 'final_delivery'
);
create type escrow_status as enum ('locked', 'pending_approval', 'released');
create type media_type as enum ('image', 'video', '360_spin');
create type service_category as enum (
  'cleaning', 'gardening', 'plumbing', 'electrical', 'hvac', 'seasonal_prep', 'security_inspection'
);
create type booking_status as enum ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled');
create type legal_case_type as enum ('title_deed', 'inheritance', 'tax', 'power_of_attorney', 'notary');
create type case_status as enum ('open', 'in_progress', 'completed');
create type meeting_status as enum ('scheduled', 'in_progress', 'completed', 'cancelled');
create type listing_type as enum ('sale', 'rent');

-- ─── USERS (extends Supabase auth.users) ──────────────────────

create table public.users (
  id            uuid primary key references auth.users(id) on delete cascade,
  email         text unique not null,
  role          user_role not null default 'client',
  full_name     text not null,
  phone         text,
  country_residence text not null default 'France',
  avatar_url    text,
  created_at    timestamptz not null default now()
);

-- Auto-create user profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.users (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── PROPERTIES ───────────────────────────────────────────────

create table public.properties (
  id                    uuid primary key default uuid_generate_v4(),
  owner_id              uuid not null references public.users(id) on delete cascade,
  title                 text not null,
  wilaya                wilaya not null,
  address               text not null,
  property_type         property_type not null default 'apartment',
  status                property_status not null default 'healthy',
  thumbnail_url         text,
  surface_m2            numeric(8,2),
  estimated_value_eur   numeric(12,2),
  created_at            timestamptz not null default now()
);

-- ─── RENOVATIONS ──────────────────────────────────────────────

create table public.renovations (
  id                    uuid primary key default uuid_generate_v4(),
  property_id           uuid not null references public.properties(id) on delete cascade,
  title                 text not null,
  current_phase         renovation_phase not null default 'demolition',
  total_budget_eur      numeric(12,2) not null default 0,
  spent_eur             numeric(12,2) not null default 0,
  escrow_status         escrow_status not null default 'locked',
  progress_percent      integer not null default 0 check (progress_percent between 0 and 100),
  start_date            date,
  estimated_completion  date,
  assigned_manager_id   uuid references public.users(id),
  created_at            timestamptz not null default now()
);

-- ─── RENOVATION UPDATES (Media Log) ──────────────────────────

create table public.renovation_updates (
  id              uuid primary key default uuid_generate_v4(),
  renovation_id   uuid not null references public.renovations(id) on delete cascade,
  media_url       text not null,
  media_type      media_type not null default 'image',
  notes           text,
  field_manager_name text,
  created_at      timestamptz not null default now()
);

-- ─── SERVICE BOOKINGS ─────────────────────────────────────────

create table public.service_bookings (
  id                  uuid primary key default uuid_generate_v4(),
  client_id           uuid not null references public.users(id) on delete cascade,
  property_id         uuid not null references public.properties(id) on delete cascade,
  service_category    service_category not null,
  scheduled_date      timestamptz not null,
  status              booking_status not null default 'pending',
  cost_eur            numeric(10,2) not null default 0,
  notes               text,
  assigned_partner_id uuid references public.users(id),
  created_at          timestamptz not null default now()
);

-- ─── LEGAL CASES ──────────────────────────────────────────────

create table public.legal_cases (
  id               uuid primary key default uuid_generate_v4(),
  client_id        uuid not null references public.users(id) on delete cascade,
  property_id      uuid references public.properties(id),
  case_type        legal_case_type not null,
  status           case_status not null default 'open',
  assigned_notary  text,
  description      text,
  created_at       timestamptz not null default now()
);

create table public.legal_documents (
  id              uuid primary key default uuid_generate_v4(),
  legal_case_id   uuid not null references public.legal_cases(id) on delete cascade,
  name            text not null,
  file_url        text not null,
  uploaded_at     timestamptz not null default now()
);

-- ─── MEETINGS ─────────────────────────────────────────────────

create table public.meetings (
  id                uuid primary key default uuid_generate_v4(),
  client_id         uuid not null references public.users(id) on delete cascade,
  admin_id          uuid references public.users(id),
  title             text not null,
  scheduled_at      timestamptz not null,
  duration_minutes  integer not null default 30,
  meeting_url       text,
  status            meeting_status not null default 'scheduled',
  notes             text,
  created_at        timestamptz not null default now()
);

-- ─── REAL ESTATE LISTINGS ─────────────────────────────────────

create table public.real_estate_listings (
  id                uuid primary key default uuid_generate_v4(),
  property_id       uuid not null references public.properties(id) on delete cascade,
  listing_type      listing_type not null,
  asking_price_eur  numeric(12,2),
  monthly_rent_eur  numeric(10,2),
  is_active         boolean not null default true,
  tenant_name       text,
  tenant_phone      text,
  lease_start       date,
  lease_end         date,
  created_at        timestamptz not null default now()
);

-- ─── CURRENCY RATES CACHE ─────────────────────────────────────

create table public.currency_rates (
  id          serial primary key,
  eur_to_dzd  numeric(10,4) not null default 147.5,
  updated_at  timestamptz not null default now()
);

insert into public.currency_rates (eur_to_dzd) values (147.5);

-- ═══════════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ═══════════════════════════════════════════════════════════════

-- Enable RLS on all tables
alter table public.users enable row level security;
alter table public.properties enable row level security;
alter table public.renovations enable row level security;
alter table public.renovation_updates enable row level security;
alter table public.service_bookings enable row level security;
alter table public.legal_cases enable row level security;
alter table public.legal_documents enable row level security;
alter table public.meetings enable row level security;
alter table public.real_estate_listings enable row level security;
alter table public.currency_rates enable row level security;

-- Helper: check if current user is admin
create or replace function public.is_admin()
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.users
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ─── USERS policies ───────────────────────────────────────────
create policy "Users can read own profile" on public.users
  for select using (id = auth.uid());

create policy "Admins can read all users" on public.users
  for select using (public.is_admin());

create policy "Users can update own profile" on public.users
  for update using (id = auth.uid());

-- ─── PROPERTIES policies ──────────────────────────────────────
create policy "Clients see own properties" on public.properties
  for select using (owner_id = auth.uid());

create policy "Admins see all properties" on public.properties
  for select using (public.is_admin());

create policy "Clients insert own properties" on public.properties
  for insert with check (owner_id = auth.uid());

create policy "Clients update own properties" on public.properties
  for update using (owner_id = auth.uid());

create policy "Admins update any property" on public.properties
  for update using (public.is_admin());

-- ─── RENOVATIONS policies ─────────────────────────────────────
create policy "Clients see own property renovations" on public.renovations
  for select using (
    exists (
      select 1 from public.properties p
      where p.id = property_id and p.owner_id = auth.uid()
    )
  );

create policy "Admins see all renovations" on public.renovations
  for select using (public.is_admin());

create policy "Admins manage renovations" on public.renovations
  for all using (public.is_admin());

-- ─── RENOVATION UPDATES policies ──────────────────────────────
create policy "Clients see updates for own renovations" on public.renovation_updates
  for select using (
    exists (
      select 1 from public.renovations r
      join public.properties p on p.id = r.property_id
      where r.id = renovation_id and p.owner_id = auth.uid()
    )
  );

create policy "Admins manage all renovation updates" on public.renovation_updates
  for all using (public.is_admin());

-- ─── SERVICE BOOKINGS policies ────────────────────────────────
create policy "Clients see own bookings" on public.service_bookings
  for select using (client_id = auth.uid());

create policy "Clients create bookings" on public.service_bookings
  for insert with check (client_id = auth.uid());

create policy "Admins manage all bookings" on public.service_bookings
  for all using (public.is_admin());

-- ─── LEGAL CASES policies ─────────────────────────────────────
create policy "Clients see own legal cases" on public.legal_cases
  for select using (client_id = auth.uid());

create policy "Clients create legal cases" on public.legal_cases
  for insert with check (client_id = auth.uid());

create policy "Admins manage all legal cases" on public.legal_cases
  for all using (public.is_admin());

-- ─── LEGAL DOCUMENTS policies ─────────────────────────────────
create policy "Clients see own legal docs" on public.legal_documents
  for select using (
    exists (
      select 1 from public.legal_cases lc
      where lc.id = legal_case_id and lc.client_id = auth.uid()
    )
  );

create policy "Admins manage all legal docs" on public.legal_documents
  for all using (public.is_admin());

-- ─── MEETINGS policies ────────────────────────────────────────
create policy "Clients see own meetings" on public.meetings
  for select using (client_id = auth.uid());

create policy "Clients create meetings" on public.meetings
  for insert with check (client_id = auth.uid());

create policy "Admins manage all meetings" on public.meetings
  for all using (public.is_admin());

-- ─── REAL ESTATE LISTINGS policies ───────────────────────────
create policy "Clients see own listings" on public.real_estate_listings
  for select using (
    exists (
      select 1 from public.properties p
      where p.id = property_id and p.owner_id = auth.uid()
    )
  );

create policy "Admins manage all listings" on public.real_estate_listings
  for all using (public.is_admin());

-- ─── CURRENCY RATES (public read) ────────────────────────────
create policy "Public currency rate read" on public.currency_rates
  for select using (true);

-- ═══════════════════════════════════════════════════════════════
-- INDEXES
-- ═══════════════════════════════════════════════════════════════
create index idx_properties_owner on public.properties(owner_id);
create index idx_properties_wilaya on public.properties(wilaya);
create index idx_renovations_property on public.renovations(property_id);
create index idx_renovation_updates_renovation on public.renovation_updates(renovation_id);
create index idx_service_bookings_client on public.service_bookings(client_id);
create index idx_service_bookings_property on public.service_bookings(property_id);
create index idx_legal_cases_client on public.legal_cases(client_id);
create index idx_meetings_client on public.meetings(client_id);
create index idx_meetings_scheduled on public.meetings(scheduled_at);
