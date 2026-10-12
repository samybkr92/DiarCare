-- ============================================================
-- DiarCare — Initial Seed Data (Algiers, Tizi Ouzou, Béjaïa)
-- ============================================================

-- Mock Owner User
INSERT INTO public.users (id, email, role, full_name, phone, country_residence)
VALUES 
  ('a0000000-0000-0000-0000-000000000001', 'karim.diaspora@diarcare.com', 'client', 'Karim Mansouri', '+33 6 12 34 56 78', 'France'),
  ('a0000000-0000-0000-0000-000000000002', 'admin.alger@diarcare.com', 'admin', 'Sofiane Hadj-Ali (Directeur Opérations)', '+213 550 11 22 33', 'Algeria')
ON CONFLICT (id) DO NOTHING;

-- Mock Properties
INSERT INTO public.properties (id, owner_id, title, wilaya, address, property_type, status, thumbnail_url, surface_m2, estimated_value_eur)
VALUES
  (
    'b0000000-0000-0000-0000-000000000001',
    'a0000000-0000-0000-0000-000000000001',
    'Villa Mauresque Moderne — Hydra',
    'Algiers',
    '14 Chemin Doudou Mokhtar, Hydra, Alger',
    'villa',
    'renovating',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    340.0,
    420000.00
  ),
  (
    'b0000000-0000-0000-0000-000000000002',
    'a0000000-0000-0000-0000-000000000001',
    'Appartement F4 Vue Djurdjura',
    'Tizi Ouzou',
    'Boulevard Colonel Amirouche, Tizi Ouzou',
    'apartment',
    'healthy',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    125.0,
    95000.00
  ),
  (
    'b0000000-0000-0000-0000-000000000003',
    'a0000000-0000-0000-0000-000000000001',
    'Propriété Bord de Mer — Tichy / Aokas',
    'Bejaia',
    'Route des Falaises, Tichy, Béjaïa',
    'villa',
    'renting',
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    210.0,
    185000.00
  )
ON CONFLICT (id) DO NOTHING;

-- Active Renovation on Algiers Property
INSERT INTO public.renovations (id, property_id, title, current_phase, total_budget_eur, spent_eur, escrow_status, progress_percent, start_date, estimated_completion)
VALUES
  (
    'c0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    'Rénovation Complète R+1 & Isolation Thermique',
    'plumbing_electric',
    28500.00,
    14200.00,
    'pending_approval',
    55,
    '2025-08-15',
    '2025-12-10'
  )
ON CONFLICT (id) DO NOTHING;

-- Renovation Log Updates (including 360 shots)
INSERT INTO public.renovation_updates (renovation_id, media_url, media_type, notes, field_manager_name)
VALUES
  (
    'c0000000-0000-0000-0000-000000000001',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80',
    'image',
    'Coulage chape fluide et intégration gaines VMC terminé.',
    'Sofiane Hadj-Ali'
  ),
  (
    'c0000000-0000-0000-0000-000000000001',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80',
    '360_spin',
    'Scan cinématique 360° du séjour après fin du câblage.',
    'Sofiane Hadj-Ali'
  ),
  (
    'c0000000-0000-0000-0000-000000000001',
    'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=1600&q=80',
    'image',
    'Pose des collecteurs de distribution plomberie multicouche.',
    'Sofiane Hadj-Ali'
  );

-- Service Bookings
INSERT INTO public.service_bookings (client_id, property_id, service_category, scheduled_date, status, cost_eur, notes)
VALUES
  (
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000003',
    'seasonal_prep',
    '2025-11-01 09:00:00+00',
    'confirmed',
    120.00,
    'Préparation avant arrivée famille : mise en route chauffe-eau, vérification citerne 3000L, aération générale.'
  ),
  (
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000002',
    'security_inspection',
    '2025-10-25 14:00:00+00',
    'pending',
    35.00,
    'Inspection de routine DiarGuard™ trimestrielle avec relevé des compteurs Sonelgaz.'
  );

-- Legal Case
INSERT INTO public.legal_cases (id, client_id, property_id, case_type, status, assigned_notary, description)
VALUES
  (
    'd0000000-0000-0000-0000-000000000001',
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000002',
    'title_deed',
    'in_progress',
    'Maître Meziani (Notaire à Tizi Ouzou)',
    'Dépôt au cadastre pour délivrance du Livret Foncier définitif suite à régularisation Loi 08-15.'
  )
ON CONFLICT (id) DO NOTHING;

-- Legal Document
INSERT INTO public.legal_documents (legal_case_id, name, file_url)
VALUES
  (
    'd0000000-0000-0000-0000-000000000001',
    'Certificat_Conformite_Cadastre_2025.pdf',
    'https://diarcare-vault.eu/docs/certif-cadastre-tzo.pdf'
  ),
  (
    'd0000000-0000-0000-0000-000000000001',
    'Procuration_Notariee_Consulat_Paris.pdf',
    'https://diarcare-vault.eu/docs/procuration-paris.pdf'
  );

-- Upcoming Zoom Meeting
INSERT INTO public.meetings (client_id, admin_id, title, scheduled_at, duration_minutes, meeting_url, status)
VALUES
  (
    'a0000000-0000-0000-0000-000000000001',
    'a0000000-0000-0000-0000-000000000002',
    'Point Chantier Villa Hydra (Revue Jalon 3)',
    '2025-10-18 17:00:00+00',
    45,
    'https://zoom.us/j/88392019284',
    'scheduled'
  );
