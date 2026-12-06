# Hon. Aisha Jumwa Official Platform — Content & Team Update Guide

This guide explains how Hon. Aisha Jumwa’s communications team or technical maintainers can update content, connect live form webhooks / WhatsApp / M-Pesa channels, and maintain the codebase.

---

## 1. Environment Configuration (`.env` / Hosting Variables)

Copy `.env.example` into `.env` (or configure the variables in Vercel / your hosting dashboard):

| Variable | Purpose |
|---|---|
| `VITE_APP_TITLE` | Default site title fallback |
| `VITE_FORM_WEBHOOK_URL` | Optional `POST` JSON endpoint (Google Apps Script, CRM, Airtable, or Zapier webhook) receiving **Join Movement**, **Ward Priority**, **Town Hall RSVP**, and **Supporter Pledge** submissions |
| `VITE_WHATSAPP_NUMBER` | Official coordinator WhatsApp number in international digits without `+` (e.g., `2547XXXXXXXX`) for direct WhatsApp click-to-chat |
| `VITE_PRESS_EMAIL` | Optional official media accreditation email displayed in the Press & Communications Desk |
| `VITE_MPESA_PAYBILL` | Official M-Pesa Paybill number shown automatically inside the **Support Movement** modal when set |
| `VITE_MPESA_ACCOUNT` | Account reference displayed beside the Paybill (defaults to `AISHA2027`) |

All form submissions also persist locally in `localStorage` (`aisha_jumwa_platform_submissions_v1`) so zero submissions are lost even offline or before `VITE_FORM_WEBHOOK_URL` is configured.

---

## 2. Where to Edit Content (`src/data/biographyData.ts`)

All primary editorial copy, verified statistics, and constituent resources live in `src/data/biographyData.ts`:

- **Hero & Credibility Numbers:** `HERO_PORTRAIT`, `HERO_MOSAIC_PHOTOS`, `LEADERSHIP_NUMBERS`
- **Personal Message:** `PERSONAL_LETTER`
- **Vision & 4 Core Pillars:** `MISSION_VISION_STATEMENT`, `IDEOLOGY_PILLARS`
- **Home Bio Teaser Cards:** `HUMANIZING_MILESTONES`
- **Full Biography Chapters:** `BIOGRAPHY_CHAPTERS`
- **Work & Impact Pillars:** `WORK_PILLARS`, `POLICY_DELIVERY_DETAILS`
- **All 7 Kilifi Sub-Counties:** `KILIFI_SUB_COUNTY_PROFILES`, `KILIFI_SUB_COUNTIES`
- **Town Halls & Checklists:** `UPCOMING_TOWN_HALLS`, `READINESS_CHECKLISTS`, `BURSARY_PROGRAM_GUIDE`
- **Press Kit & Dispatches:** `PRESS_KIT_SECTIONS`, `PRESS_KIT_ASSETS`, `MEDIA_KIT_TEXT`, `FEATURED_SPEECHES`, `ARCHIVED_ARTICLES`
- **Constituent Desks:** `LIAISON_OFFICES`

---

## 3. Social Media Links & SEO Configuration

- **Social Profiles (`src/config/socialLinks.ts`):** Update official URLs, handles (`@HonJumwa`, `@HonAishaJumwaK`, `@aisha_jumwa`, `@aisha_gvn.kilifi_2027`), or brand button styles in one array shared across Footer, Mobile Drawer, and Kilifi Hub.
- **Route Titles, Descriptions & Integrations (`src/config/platformConfig.ts`):** Update `PAGE_SEO_META` for route-level SEO titles/descriptions. Structured Schema.org `Person` + `WebSite` metadata is defined in `/index.html`.

---

## 4. Key Architecture & Conversion Tracking

- **Pages (`src/pages/`):** `HomePage.tsx`, `BiographyPage.tsx`, `WorkImpactPage.tsx`, `SpeechesPressPage.tsx`, `KilifiHubPage.tsx`
- **Core Modules (`src/components/`):**
  - `Navbar.tsx`: Sticky smart-hiding top bar with semantic `<a>` navigation, desktop Work mega-menu, persistent Join CTA, and mobile drawer
  - `GrassrootsSignupBanner.tsx`: Mobile-first Join Movement form (`Volunteer`, `Women & Chama`, `Youth Empowerment`, `Community Mobilizer`, `General Updates`) + WhatsApp mobilization path
  - `VisionIdeologiesSection.tsx`: Equal-weight 4-pillar manifesto selector
  - `SubCountyExplorer.tsx`: Interactive 7 sub-county selector (Malindi, Kilifi North, Kilifi South, Magarini, Ganze, Kaloleni, Rabai)
  - `DonateReadinessModal.tsx`: Supporter pledge & M-Pesa readiness modal
- **Analytics Events (`src/services/submissions.ts` & `src/config/platformConfig.ts`):** Key conversions (`join_movement_submitted`, `ward_priority_submitted`, `town_hall_rsvp_confirmed`, `supporter_pledge_submitted`, `press_kit_downloaded`, `press_photo_downloaded`) emit safely to `window.gtag`, `window.dataLayer`, and `window` `aisha:conversion` custom events.
