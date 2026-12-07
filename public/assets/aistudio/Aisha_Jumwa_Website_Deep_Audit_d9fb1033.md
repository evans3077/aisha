# Deep UI/UX, Content & Messaging Audit  
**Hon. Aisha Jumwa Leadership Platform**  
`https://aisha-alpha-ashy.vercel.app/`

**Auditor role**: Senior UI/UX Developer with extensive experience building political campaign sites, personal brands for elected officials, and high-stakes PR platforms.  
**Date of audit**: 7 December 2026  
**Scope**: Full site (Homepage, Biography, Our Work/Impact, Highlights & Press, Kilifi Hub) + responsive behaviour (mobile & tablet) + content/messaging integrity + flow & conversion.  
**Method**: Client-side navigation from homepage (required due to Vercel routing configuration), systematic section-by-section review, mobile viewport inspection, interaction testing of CTAs, forms, and chapter navigation.

---

## 1. Executive Summary

This is a high-ambition, design-mature political leadership platform. The visual system is distinctive and serious. The narrative architecture (origin → resilience → delivery → 2027 vision) is coherent and above average for Kenyan political digital properties. The Kilifi Hub attempt to function as both campaign and constituent service portal is strategically smart.

However, several structural, interaction, content-accuracy, and responsive issues currently prevent the site from feeling fully production-ready for a serious 2027 gubernatorial effort. The most critical technical debt is the **client-side-only routing** (direct URLs 404). Content risks around the 2025 KRB Chairperson claim and the silence on recent party realignments are politically sensitive. Mobile experience is functional but has hierarchy, spacing, and form usability friction. Several interactive patterns (chapter progress, “Paused · Reading”, join form) feel unfinished or under-explained.

**Overall readiness**: Strong alpha / early beta. Not yet campaign-launch ready.

---

## 2. Critical Technical Issue (Must Fix First)

### 2.1 Client-Side Routing / Direct URL 404s
- **Observation**: All primary routes (`/biography`, `/impact`, `/speeches-press`, `/kilifi-hub`) return Vercel 404 on direct access or hard refresh. They only resolve when navigated via client-side links from the homepage.
- **Impact**: 
  - Shareability destroyed (WhatsApp, X, email, press links break).
  - SEO severely damaged.
  - Professional credibility hit — opponents or journalists will screenshot the 404.
  - Accessibility and analytics tools that do not execute full JS will fail.
- **Root cause**: Missing or incomplete Vercel rewrites / Next.js `trailingSlash` / catch-all configuration for SPA-style or App Router routes.
- **Remediation**:
  1. Implement proper `vercel.json` rewrites or Next.js middleware / `app` directory catch-all so every route serves the main HTML shell.
  2. Test hard refresh, direct paste, and social crawlers.
  3. Add proper `<link rel="canonical">` and Open Graph per route once resolved.
  4. Priority: **P0 – fix before any public promotion**.

---

## 3. Page-by-Page Findings

### 3.1 Homepage

**Strengths**
- Hero is strong: clear value proposition, good photo hierarchy (authority + action), solid CTAs.
- Stats bar (29+ Years / 87,288 Votes / 7AM–7PM / 5 Wards) is scannable and effective.
- Personal message section has authentic voice.
- Four vision pillars are well differentiated.
- Footer is comprehensive and professionally structured.

**Problems & Observations**

| Area | Issue | Severity | Notes |
|------|-------|----------|-------|
| Hero CTAs | “JOIN 2027 MOVEMENT” is primary, “EXPLORE TRACK RECORD” secondary. Good priority, but both lead to pages that currently require client navigation. | Medium | After routing fix this improves. |
| Personal message | “Read full personal message” expands or links, but the truncated version already feels complete. Risk of under-delivery when expanded. | Low | |
| Vision pillars | Interactive selection works, but the detailed panel below does not feel tightly coupled on first interaction. | Low-Medium | |
| “Paused · Reading (Biography)” bar near footer | Appears as an incomplete story progress widget. On homepage it feels orphaned and confusing. | Medium | Either remove from homepage or make it a proper “Continue your story” entry point that actually resumes. |
| Join form (lower homepage) | Sub-county selector + interest chips + CTA. Functional but the form does not clearly communicate what happens after submission (SMS? Email? WhatsApp group?). | Medium | Conversion trust issue. |
| Latest Press section | Appears under-populated or with placeholder-like empty cards in some views. | Medium | Looks incomplete. |
| Image treatment | Hero secondary images are good; some lower cards have heavy letterboxing or inconsistent aspect ratios. | Low | |

**Mobile / Tablet specific**
- Hero text is large and readable.
- Stats bar stacks reasonably.
- Join form on mobile becomes long and requires significant scrolling; interest chips wrap but lose visual grouping.
- Sticky header (JOIN + MENU) is good, but MENU hamburger behaviour and overlay quality need verification for focus traps and escape key.
- Bottom “Paused · Reading” bar competes with the sticky back-to-top button.

**Remediation plan – Homepage**
1. Fix routing (P0).
2. Either fully implement or remove the “Paused · Reading” widget on homepage.
3. Strengthen post-submit messaging on the join form (“You will receive a confirmation WhatsApp within 24 hrs” or similar).
4. Ensure Latest Press cards always show real content or collapse the section if empty.
5. Tighten vertical rhythm on mobile between hero → stats → personal message.
6. Test tablet (768–1024px) specifically for the four-pillar grid — it often breaks into awkward 2×2 or 1-column.

---

### 3.2 Biography (`/biography`)

**Strengths**
- Best-executed page on the site.
- “Official Monograph · 1975 – Present” framing elevates it above typical politician bios.
- Timeline is elegant and scannable.
- Chapter 1 writing is strong, human, and locally grounded without excessive sentimentality.
- Progress indicators and “Chapter 1/4” create a sense of a guided reading experience.

**Problems & Observations**

| Area | Issue | Severity | Notes |
|------|-------|----------|-------|
| Timeline end point | Ends at “2025 · KRB Chairperson”. Public record shows the High Court nullified the Kenya Roads Board appointment in May 2026. | **High** | Accuracy risk. Opponents will use this. |
| Chapter navigation | Clicking Chapter II / III / IV cards does not always reliably switch content in current testing (or feedback is weak). | Medium | |
| Content depth | Only Chapter 1 is fully expanded in the reviewed state. Other chapters appear as stubs or require additional interaction that is not obvious. | Medium | Incomplete monograph experience. |
| Quote attribution | Strong quote, but “Kilifi Youth & Education Mentorship Address” needs date/context for credibility. | Low | |
| Visual balance | Left column (title + progress + quote) vs right column (body + image) works on desktop; on mobile the image can push important text down. | Medium | |

**Mobile / Tablet**
- Timeline becomes a horizontal scroll or compressed dots — test carefully for touch targets.
- Chapter selector cards stack; active state must remain obvious.
- Long-form text needs comfortable measure (line length) and slightly increased leading on small screens.

**Remediation plan – Biography**
1. Update timeline and any KRB references to reflect current accurate status (or remove the 2025 node and reframe as “2022–2024 Cabinet” + later roles).
2. Ensure all four chapters have complete, published content before launch.
3. Make chapter switching more explicit (URL hash or query param + clear visual feedback).
4. Add subtle “Last updated” or “Official record as of [date]” for political risk management.
5. On mobile, consider a sticky chapter progress bar.

---

### 3.3 Our Work / Impact (`/impact`)

**Strengths**
- Quantitative scorecard is clear and confident.
- Pillar structure (Huduma / NG-CDF / Women & Youth Capital) maps well to the homepage vision.
- Specific claims (7AM–7PM, Mashinani, Tuinuke *222#*, named wards) create credibility when true.

**Problems & Observations**

| Area | Issue | Severity | Notes |
|------|-------|----------|-------|
| Proof density | Claims are specific but visual/ documentary evidence (project photos with captions, official letters, before/after, IEBC or ministry data) is still thin on the page. | **High** | Political sites live or die on verifiability. |
| “Record Progress” bars | Decorative progress percentages (25%, 54% etc.) have no clear meaning to the user. | Medium | Either explain or remove. |
| Cross-linking | “Read Biography Chapter” and “Access Kilifi Programs” are good, but the connection between national Huduma work and Kilifi-specific delivery could be tighter. | Low-Medium | |
| 2025/2026 dating | Some cards reference 2025–2026 activity that needs alignment with real timeline. | Medium | |

**Mobile**
- Scorecard grid collapses; ensure the four key metrics remain prominent above the fold or in a sticky summary.
- Long pillar text + side media can create uneven scrolling.

**Remediation plan – Impact**
1. Add a “Evidence & Sources” pattern: small “View supporting documents / photos” expanders or a dedicated evidence gallery per pillar.
2. Remove or redefine decorative progress bars.
3. For each major claim, aim for at least one concrete, named, location-specific proof point that a journalist can check.
4. Consider a downloadable one-page “Delivery Record PDF” for offline sharing.

---

### 3.4 Highlights & Press (`/speeches-press`)

**Strengths**
- Professional media desk approach (short bio, long bio, press kit download, WhatsApp media desk).
- “Verified Dispatches” and “Cleared Press Photos” language is smart for controlled messaging.
- Useful for actual journalists and coordinators.

**Problems & Observations**
- Content volume appears limited (few keynotes, few dispatches).
- Download Press Kit (.txt) is unusual — most media kits are PDF or ZIP with high-res images + bios. A plain .txt feels under-produced.
- No clear date filtering or “most recent first” emphasis.
- On-record remarks desk is good but could use play duration or transcript availability indicators more prominently.

**Remediation**
1. Upgrade press kit to a proper PDF or multi-file ZIP (high-res portraits + short/long bio + key facts + approved quotes).
2. Add at least 4–6 recent, real press items with source links.
3. Make the media WhatsApp a clear, dedicated number or pre-filled message for accreditation.

---

### 3.5 Kilifi Hub (`/kilifi-hub`)

**Strengths**
- Most operationally interesting page.
- Sub-county directory with ward counts is excellent for a county race.
- Bursary checklist + Tuinuke guide + “Submit Ward Priority” create a service orientation.
- Potential to become a living constituent tool.

**Problems & Observations**

| Area | Issue | Severity | Notes |
|------|-------|----------|-------|
| Form clarity | “Submit Ward Priority” and join flows do not clearly state response time, data use, or next step. | Medium | Trust & conversion. |
| Sub-county interaction | Clicking a sub-county (Malindi, Ganze, etc.) should load a richer dossier. Depth of those dossiers is currently limited. | Medium | |
| Town Hall scheduling | “Schedule Town Halls” is promising but needs real upcoming dates or a clear “request a baraza” flow. | Medium | |
| Mobile forms | Multi-step or multi-field forms on small screens need careful progressive disclosure. Current chips + dropdowns can feel cramped. | Medium | |

**Remediation**
1. Make every sub-county click produce a meaningful, distinct page or panel (even if short).
2. Add explicit privacy / data-use note and expected response window on all forms.
3. Surface 2–3 real upcoming or recent town halls to make the hub feel alive.
4. On mobile, consider a bottom-sheet pattern for sub-county selection and form completion.

---

## 4. Cross-Cutting UI/UX & Content Issues

### 4.1 Messaging & Political Risk
- Strong origin and delivery story.
- Complete silence on 2026 party movements (UDA exit → Wiper → return to UDA). For a sophisticated audience this creates a credibility gap. Decision needed: address lightly, or keep pure “public service” frame.
- KRB Chairperson claim is the clearest factual vulnerability on the current site.

### 4.2 Interaction Patterns
- Several “progress” and “chapter” metaphors are introduced but not fully paid off.
- “Paused · Reading” widget feels like an unfinished feature.
- Primary conversion (Join 2027 Movement) appears in multiple places with slightly different surrounding context — needs consistent post-submit experience.

### 4.3 Responsive Behaviour (Mobile & Tablet)
- **Mobile (≤640px)**: Generally competent. Hero works. Long pages create fatigue. Forms and multi-column cards need more breathing room and clearer grouping. Sticky header is useful.
- **Tablet (768–1024px)**: Often the weakest breakpoint for this design. Four-pillar grids, timeline, and scorecard cards can sit in awkward intermediate layouts. Test and adjust specifically.
- Touch targets on chips, timeline dots, and chapter selectors should be verified (≥44px).
- Horizontal scroll risks on timeline and some card rows.

### 4.4 Accessibility Signals
- Colour contrast on burgundy + gold is generally good.
- Heading hierarchy appears logical.
- Full keyboard, screen-reader, and focus-visible audit still required (not fully performed in this pass).
- Decorative progress bars and non-semantic interactive cards need proper ARIA if retained.

### 4.5 Performance & Polish
- Large hero and content images — ensure modern formats, proper `sizes`, and lazy loading.
- No major layout shift observed, but image loading should be monitored.
- Font loading strategy (serif display + body) should be checked for FOIT/FOUT.

---

## 5. Prioritised Remediation Roadmap

### P0 – Before any public push
1. Fix Vercel/Next.js routing so every route resolves on direct access and hard refresh.
2. Correct or remove the 2025 KRB Chairperson timeline node and related claims.
3. Ensure all four Biography chapters have complete content.

### P1 – High impact, short timeline
4. Add verifiable evidence (photos, locations, documents) to Impact pillars.
5. Clarify and strengthen all form post-submit experiences and data-use messaging.
6. Upgrade press kit to professional PDF/ZIP format.
7. Resolve or remove the orphaned “Paused · Reading” homepage widget.
8. Mobile form and tablet grid refinements.

### P2 – Polish & depth
9. Make Kilifi Hub sub-county dossiers meaningfully different and useful.
10. Add real town-hall / activity signals so the Hub feels alive.
11. Full accessibility audit + keyboard navigation pass.
12. Decide and implement a light, controlled framing for current political positioning if the site is actively supporting a 2027 run.
13. Performance pass (images, fonts, Core Web Vitals).

---

## 6. Closing Assessment

The foundation is genuinely strong. The visual language, the origin story, the attempt to combine biography + delivery record + constituent service, and the seriousness of the design system put this ahead of most comparable political sites.

The current gaps are fixable and mostly fall into three buckets:
1. **Technical configuration** (routing)
2. **Content accuracy & proof density**
3. **Interaction completeness and mobile/tablet refinement**

Address the P0 items and the site becomes credible. Address P1 and it becomes competitive. With P2 it can become a reference-quality digital platform for a serious coastal political figure.

I am available to review specific fixes, wireframe alternative form flows, or audit the post-routing version in detail.

---

*End of audit report*
