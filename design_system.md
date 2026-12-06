# Design System & UI Blueprint: Hon. Aisha Jumwa Official Website

## 1. Design Vision & Inspiration Synthesis
This design system transforms the `evans3077/aisha` biographical knowledge base into an executive, statesmanlike public platform. It merges proven layout, editorial, and constituent-engagement patterns from five leading women public figures:
- **Kamala Harris (`kamalaharris.com`):** Long-form editorial storytelling, oversized serif drop-caps, active-voice chapter headers, full-width rounded hero framing, and interleaved action photography with italicized captions.
- **Stacey Abrams (`staceyabrams.com`):** Bold uppercase identity persona tabs, oversized centered pull-quotes with event attributions, and clean initiative/fund highlight cards.
- **Pivotal / Melinda French Gates (`pivotal.com`):** High-contrast mission headlines, a visual 3-pillar "Our Work & Impact" showcase, and scannable press/highlight cards.
- **Brené Brown (`brenebrown.com`):** Featured speeches & media interview strip with duration badges, horizontal sliders, and a dedicated "Research & Press Archive" hub tucked away from the main public landing flow.
- **Nancy Pelosi (`pelosi.house.gov`):** Constituent service quick-action bar ("How We Serve Kilifi"), visual Kilifi/Malindi Liaison Office cards, and live `@HonJumwa` social integration.

---

## 2. Color Palette & Surface Tokens

| Token Name | Hex Value | Usage & Role |
| :--- | :--- | :--- |
| `--bg-primary` | `#FAF9F6` | Warm Alabaster / Editorial Ivory main page background |
| `--bg-surface` | `#FFFFFF` | Pure crisp white cards, modal drawers, and input fields |
| `--bg-accent-soft` | `#F3EFEA` | Warm Sand / Coastal Limestone secondary section background |
| `--bg-footer` | `#161618` | Deep Charcoal / Obsidian editorial footer & media theater |
| `--text-primary` | `#1A1A1A` | Deep Charcoal high-contrast body text and headings |
| `--text-secondary` | `#52525B` | Muted Slate for italicized photo captions, dates, and metadata |
| `--brand-primary` | `#7A1C24` | Deep Coastal Burgundy / Maroon for drop-caps, pull-quotes, and primary CTAs |
| `--brand-accent` | `#D99B26` | Warm Coastal Gold / Amber for subtle underlines, badges, and active indicators |
| `--border-subtle` | `#E4E0D8` | Warm hairline dividers separating editorial chapters and cards |

---

## 3. Typography System

### Font Pairing
- **Display & Editorial Serif (`Playfair Display` or `Lora`):** Used for the hero wordmark, section chapter headers, oversized drop-caps, and centered pull-quotes.
- **UI & Body Sans-Serif (`Plus Jakarta Sans` or `Inter`):** Used for readable long-form prose, uppercase navigation pills, initiative cards, and italicized photo captions.

### Type Scale & Rules
- **Top Wordmark:** `THE OFFICE OF HON. AISHA JUMWA` — `14px`–`16px`, uppercase, `letter-spacing: 0.14em`, semi-bold.
- **Hero Mission Statement:** `24px`–`32px` (Desktop) / `20px` (Mobile), italic serif, `line-height: 1.4`, centered beneath the hero portrait.
- **Chapter Headings (`H2`):** `32px`–`40px`, bold serif, active-voice narrative framing (e.g., *"Fighting for the People of Kilifi is Nothing New for Aisha Jumwa"*).
- **Editorial Drop-Cap:** First letter of major biographical sections styled at `3.75rem` (`60px`), bold serif in `--brand-primary` (`#7A1C24`), floated left across 3 lines of body copy.
- **Body Copy:** `17px`–`18px` sans-serif, `line-height: 1.75`, max reading measure of `68ch` for effortless readability.
- **Photo Captions:** `14px` italic sans-serif in `--text-secondary`, single-line description with location and year directly below every image.

---

## 4. Page Architecture & Component Blueprint

### Section 1: Minimalist Navigation & Rounded Hero (`Kamala Harris` + `Stacey Abrams`)
- **Top Bar:** Sticky translucent ivory header (`backdrop-filter: blur(12px)`) with centered wordmark `THE OFFICE OF HON. AISHA JUMWA`, minimalist `MENU` pill button on the right, and quick jump links (`Biography`, `Our Work`, `Media`, `Kilifi Hub`).
- **Hero Frame:** Wide container (`max-width: 1200px`) featuring a high-resolution official portrait/action photo with `border-radius: 24px` and subtle shadow.
- **Mission Lead-In:** Centered italicized mission statement directly below the hero frame.
- **Identity Persona Pills:** Three interactive uppercase filter/jump pills:
  1. `PUBLIC SERVICE REFORMER`
  2. `LEGISLATOR & COASTAL LEADER`
  3. `WOMEN & YOUTH CHAMPION`

### Section 2: "Our Work & Impact" 3-Pillar Grid (`Pivotal` / Melinda French Gates)
- **Layout:** 3-column responsive grid (`1 column` on mobile, `3 columns` on desktop) with real photography from `assets/`, category tags, and impact metrics:
  1. **Public Service Modernization:** Spotlighting the 100-day Huduma Kenya 7:00 AM–7:00 PM extended hours, *Huduma Mashinani* rural clinics in Malindi and Gongoni, and GHRIS civil service digitization.
  2. **Kilifi & Malindi Development:** Highlighting Malindi NG-CDF school bursaries, classroom/laboratory expansions, REREC electrification, and Coastal road infrastructure stewardship.
  3. **Women & Youth Empowerment:** Showcasing the Women Enterprise Fund (*Tuinuke Loan*), NGAAF grassroots grants, the Two-Thirds Gender Principle Working Group, and the IGAD Regional Action Plan for Women, Peace, and Security.

### Section 3: Long-Form Narrative Biography (`Kamala Harris`)
- **Structure:** Single-column editorial reading layout (`max-width: 760px` text column with `960px` breakout photos).
- **Interleaved Action Photography:** Never trap photos in a separate gallery grid at the bottom. Place a crisp, rounded (`border-radius: 16px`) candid photograph from `assets/` every 2–3 paragraphs—alternating between podium addresses, diplomatic/State House Mombasa engagements, grassroots women's *chama* visits, and Takaungu family roots.
- **Pull-Quote Callouts:** Full-width centered serif blockquotes framed by thin horizontal rules (`1px solid #E4E0D8`) with uppercase event attribution underneath.

### Section 4: Speeches, Media & Press Highlights (`Brené Brown` + `Pivotal`)
- **Featured Speeches & Broadcasts:** Horizontal 3-card media row highlighting her Parliamentary Vetting Address, IGAD Ministerial Remarks, and Kilifi Town Hall speeches with topic tags and key takeaways.
- **Press Highlights Grid:** Clean editorial news cards sourced directly from `politics/articles/`, `public_service/articles/`, and `philanthropy_advocacy/articles/` displaying outlet badge (*People Daily*, *Citizen Digital*, *Kenya News Agency*), publication date, headline, summary, and a slide-over **Article Reader Drawer**.

### Section 5: Constituent Services & Grassroots Connection (`Nancy Pelosi` + `Kamala Harris`)
- **"How We Serve Kilifi" Quick-Action Bar:** Three high-contrast action tiles:
  - `Bursary & Empowerment Programs`
  - `Share Your Vision for Kilifi 2027`
  - `Download Press & Media Kit`
- **"Stay Connected" Grassroots Sign-Up Block:** Warm sand (`#F3EFEA`) card with inline inputs (`First Name`, `Last Name`, `Email / Phone`, `Kilifi Sub-County / Ward`) and primary burgundy CTA button (`JOIN THE MOVEMENT`).
- **Liaison Offices & Social Feed:** Two visual office location cards (**Malindi Constituency Liaison Office** & **Kilifi County Coordinating Office**) paired with direct links to `@HonJumwa` (X/Twitter, Facebook, YouTube).

### Section 6: Editorial Footer & Archive Access
- **Background:** `--bg-footer` (`#161618`) with warm ivory typography.
- **Navigation Columns:** `Biography`, `Key Initiatives`, `Press & Speeches`, `Constituent Desk`, and a discreet link to the **Biographical Research & Dossier Explorer** (rendering the underlying `.md` files from `rules.md` for researchers and journalists without cluttering the main public visitor flow).
- **Persistent UX Utility:** Subtle floating `↑ Top` button fixed at bottom-left (`opacity: 0.85`) appearing after `400px` of scroll.

---

## 5. Photography & Asset Rules
1. **Zero Generic Stock Scenery:** Use exclusively verified photographs of Hon. Aisha Jumwa stored in `/assets/` (`assets/portraits/`, `assets/politics/`, `assets/public_service/`, `assets/philanthropy_advocacy/`).
2. **Aspect Ratios & Framing:**
   - Hero image: `16:9` or `3:2` landscape with `object-position: center 20%` so faces and subjects are never cropped at the top.
   - Editorial interleaved photos: `4:3` or natural aspect ratio with `border-radius: 16px` and `16px` bottom margin above the italicized caption.
3. **Positive & Dignified Framing:** All captions, headlines, and summaries must reflect her constructive public service legacy, resilience, and leadership milestones.
