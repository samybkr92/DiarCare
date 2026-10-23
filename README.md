# DiarCare — Full-Stack Diaspora Property Platform

> **Plateforme premium de gestion patrimoniale et conciergerie en Algérie (Alger, Tizi Ouzou, Béjaïa) pour la diaspora en France.**

---

## 1. Vue d'Ensemble de l'Architecture

```
diarcare/
├── app/
│   ├── layout.tsx & globals.css       # Design System monochrome strict + or discret (#D4AF37)
│   ├── page.tsx                       # Landing page complète (Hero, 360°, Services, Map, Tarifs)
│   ├── auth/                          # Login (Email/Password + Magic Links) & Register
│   ├── dashboard/                     # Portail Client (Expat Owner)
│   │   ├── page.tsx                   # KPI portfolio & vue générale
│   │   ├── renovations/               # Suivi de chantier + DiarEscrow™ (validation jalons)
│   │   ├── services/                  # Marketplace à la demande & réservation
│   │   ├── legal/                     # Coffre-fort documentaire chiffré (Livret Foncier)
│   │   ├── real-estate/               # Brokerage (mise en vente / location + quittances)
│   │   └── meetings/                  # Consultations 1-on-1 (Zoom SDK integration)
│   ├── admin/                         # Portail Opérations Terrain & Dispatch
│   │   ├── page.tsx                   # Overview opérationnelle (bilan 3 wilayas)
│   │   ├── dispatch/                  # Affectation artisans (Alger, Tizi Ouzou, Béjaïa)
│   │   ├── media/                     # Téléversement de masse (photos HD, vidéos, 360°)
│   │   └── ledger/                    # Grand livre DiarEscrow™ & virements BaridiMob/CCP
│   └── api/                           # Routes API (Properties, Bookings, Escrow, Zoom)
├── components/
│   ├── ui/                            # Composants réutilisables (ShowcaseViewer 360°, Badge, Card...)
│   ├── landing/                       # Navbar, Hero, Services, RegionMap, Pricing, Footer
│   └── dashboard/                     # Sidebar rétractable, Topbar avec switch monétaire
├── lib/
│   ├── currency.ts                    # Formateur double devise temps réel (€ EUR / DZD Dinars)
│   ├── payments.ts                    # Intégrations Stripe & ordres de virement BaridiMob / CCP
│   ├── zoom.ts                        # Wrapper OAuth2 Server-to-Server Zoom Meeting API
│   ├── store.ts                       # État global Zustand
│   └── supabase/                      # Clients SSR & Browser Supabase
├── supabase/
│   ├── schema.sql                     # Schéma Postgres complet avec 100% Row-Level Security (RLS)
│   └── seed.sql                       # Données de test réalistes sur Alger, Tizi Ouzou et Béjaïa
└── types/                             # Typages stricts TypeScript de toutes les entités
```

---

## 2. Guide d'Installation Rapide

### Prérequis
* Node.js 18+ ou 20+
* Un compte Supabase (gratuit ou payant)

### Étape 1 : Variables d'environnement
Copiez `.env.local.example` vers `.env.local` :
```bash
cp .env.local.example .env.local
```
Renseignez les clés :
* `NEXT_PUBLIC_SUPABASE_URL`
* `NEXT_PUBLIC_SUPABASE_ANON_KEY`
* `SUPABASE_SERVICE_ROLE_KEY`
* `ZOOM_ACCOUNT_ID`, `ZOOM_CLIENT_ID`, `ZOOM_CLIENT_SECRET` (optionnel pour les appels Zoom)
* `STRIPE_SECRET_KEY` (optionnel pour les dépôts séquestres)

### Étape 2 : Initialisation de la Base de Données
Dans l'onglet **SQL Editor** de votre console Supabase :
1. Exécutez le script [`supabase/schema.sql`](supabase/schema.sql) pour créer les tables, énumérations, index et politiques de sécurité RLS.
2. (Facultatif) Exécutez [`supabase/seed.sql`](supabase/seed.sql) pour injecter les données d'exemple (villas à Hydra, appartements à Tizi Ouzou, villas de plage à Béjaïa).

### Étape 3 : Installation des Dépendances & Lancement
```bash
npm install
npm run dev
```
Accédez ensuite à [http://localhost:3000](http://localhost:3000).

---

## 3. Points Forts des Fonctionnalités

### Higgsfield-Inspired Showcase 360° (`components/ui/ShowcaseViewer.tsx`)
* Simule un survol cinématique orbital et un panoramique de caméra fluide à partir de simples séries de photos de smartphones prises par les chefs de chantier locaux.
* Glisser-déposer sur écran tactile ou souris pour orbiter autour de la pièce, mode plein écran, et effet de profondeur multicouche.

### DiarEscrow™ & Règlements Locaux Algériens
* Les fonds en euros sont consignés par l'expatrié.
* Dès que l'artisan en Algérie téléverse les preuves d'avancement (photos de plomberie, chapes, peinture), le client valide visuellement le jalon.
* La validation déclenche l'ordre de déblocage converti en Dinars Algériens (DZD) avec génération de l'ordre de transfert BaridiMob RIP (20 chiffres) ou reçu CCP.

### Système de Permission & Sécurité (PostgreSQL RLS)
* **Clients :** Ne voient que leurs propres propriétés, chantiers, dossiers juridiques et factures.
* **Admins :** Accès de supervision sur l'ensemble des 3 wilayas, dispatch des artisans partenaires et autorisations financières.

## Identité visuelle

La landing page et l'application partagent un seul système, défini dans
`app/globals.css` et `tailwind.config.ts`.

| Rôle | Valeur |
| --- | --- |
| Police | Archivo (variable), une seule famille |
| Titres | `.font-wide` : Archivo étiré à 125 %, graisse 600 |
| Fond | `zinc-950` `#0b0e1f`, cartes `zinc-900`, texte `paper` `#f3f1ec` |
| Nuit (hero, étapes) | `night` `#1b2160` |
| Accent | `accent` violet `#8b7cf6` (boutons : `accent-600`) |

### Illustrations

Les maisons sont dessinées en SVG dans `components/landing/HouseScene.tsx` :
une villa moderne au crépuscule, en trois palettes (`dusk`, `sunset`, `night`)
et trois décors (`city`, `mountain`, `coast`). Le mot DIARCARE du hero est tracé
entre le ciel et la maison, pour que le bâtiment passe devant les lettres.

`components/landing/WilayaScenes.tsx` dessine un lieu par wilaya : la Casbah et
le Maqam Echahid pour Alger, un village kabyle sous le Djurdjura pour Tizi Ouzou,
le phare du Cap Carbon pour Béjaïa.
