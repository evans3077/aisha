# Repository Rules & Research Guidelines: Aisha Jumwa

## 1. Project Purpose & Scope
- **Objective:** This repository is strictly for research and data collection on **Hon. Aisha Jumwa Katana** (former Cabinet Secretary for Public Service, Gender and Affirmative Action; former Malindi MP; former Kilifi Woman Representative; and prominent Kenyan Coast political leader).
- **End Goal:** All gathered Markdown files, sources, and media will serve as the structured knowledge base to build an official/biographical website.
- **No Application Code:** Do not write website code (HTML, CSS, JS, React, etc.) in this repository. Only `.md` files, raw source articles (`.md` or `.pdf`), and media assets are permitted.

## 2. Repository Directory Structure
Organize all research strictly using the following folder hierarchy. Do not duplicate files across folders.

```text
/
├── rules.md
├── profile_summary.md          # Core bio, timeline, key dates, and quick facts for the website hero/about section
├── public_service/
│   ├── public_service.md       # Tenure as CS, ministerial policies, public appointments, and governance record
│   └── articles/               # Saved news articles and official press releases (in Markdown or PDF)
├── politics/
│   ├── politics.md             # Political career (Councillor, Woman Rep, Malindi MP, ODM to UDA shift, Coast politics)
│   └── articles/
├── academics/
│   ├── academics.md            # Educational background, degrees, certifications, and academic milestones
│   └── articles/
├── philanthropy_advocacy/
│   ├── philanthropy.md         # Community initiatives, foundation work, CDF projects, and charity
│   ├── women_empowerment.md    # Advocacy for women's rights, gender inclusion, and affirmative action
│   └── articles/
└── assets/                     # All images organized strictly by sector (do not store images inside sector folders)
    ├── public_service/
    ├── politics/
    ├── academics/
    ├── philanthropy_advocacy/
    └── portraits/              # High-resolution official portraits for website headers/banners
```

## 3. Research Precision & Sourcing Rules
When researching and generating content for any `.md` file, follow these standards:
1. **Fact-First & Chronological:** Prioritize exact dates, bill/policy names, vote tallies, constituency development milestones, and official titles over vague commentary.
2. **Mandatory Citations:** Every claim, quote, or milestone must include an inline Markdown link to a credible source (e.g., *Daily Nation*, *The Standard*, *Citizen Digital*, *Kenya Gazette*, or official Ministry archives).
3. **Neutral & Biographical Tone:** Write in a polished, objective, and authoritative tone suitable for direct use on a public biographical website. Avoid partisan bias or unverified rumors.
4. **Article Archiving:** When gathering relevant articles, save clean, readable Markdown transcripts (including original headline, publication date, author, and source URL at the top) inside the corresponding `articles/` subfolder.
5. **Asset Logging:** Every image saved in `assets/` must use a descriptive, lowercase, hyphenated filename (e.g., `aisha-jumwa-cs-swearing-in-2022.jpg`) and be accompanied by a `captions.md` file in that subfolder noting the image context, date, and source credit.

## 4. Expansion Protocol
- If new, distinct themes emerge during research (e.g., *Speeches & Quotes*, *Legislative Record*, or *Media Interviews*), create a new dedicated folder following the exact structure in **Section 2** (`<sector_name>/<sector_name>.md`, `<sector_name>/articles/`, and `assets/<sector_name>/`).
