# ORIGINAL FEATURE INVENTORY — InteractUp (`https://interactup.in/`) → InteractUp ROOTS V4

Audited directly against the live HTML and linked forms of `https://interactup.in/`. Private production systems (live member database, internal Slack/WhatsApp moderation rooms, private committee rosters) are **not** accessed or replicated; official links route users directly to InteractUp's live endpoints.

---

## 1. Core Brand & Verified Public Metrics

| Original Element | Source on `interactup.in` | Preserved Location in ROOTS V4 | Status |
| --- | --- | --- | --- |
| Official InteractUp Logo | `https://interactup.in/assets/images/logo.png` | `/src/assets/images/interactup_official_logo.png` rendered in `InteractUpLogo.tsx` across header, footer, and navigation | Preserved (exact official asset) |
| Tagline & Philosophy | *Accelerating Potential* · *Development & Happiness* | Arrival Hero, ROOTS Hub, About page, Footer | Preserved |
| Verified Reach Metrics | `6,000+ Members`, `45+ Campuses`, `120+ Speaking & Debate Showcases` | Arrival Hero, ROOTS Hub, Footer, Colleges & About pages | Preserved (zero invented stats) |
| Official Social & Direct Contact | LinkedIn (`linkedin.com/company/interactup/`), Instagram (`instagram.com/interactup/`), WhatsApp (`wa.me/918383848516`), Official Community Invite | `OFFICIAL_LINKS` in `/src/data/interactupData.ts`, Footer, Apply page | Verified & Wired |

---

## 2. All 13 Original InteractUp Initiatives

| # | Original Initiative | ROOTS Pillar | Dedicated ROOTS V4 Route(s) | Official Live Destination |
| --- | --- | --- | --- | --- |
| 01 | Core Student Community | Lead | `/students`, `/initiatives` | `https://interactup.in/#initiatives` |
| 02 | InteractUp Professionals | Collaborate | `/professionals`, `/initiatives` | `https://interactup.in/#initiatives` |
| 03 | Fluency & Weekend Sessions | Learn | `/communication`, `/initiatives` | `https://interactup.in/booth` |
| 04 | Mind Nutrients (Invite-Only) | Learn | `/mind-nutrients`, `/initiatives` | `https://forms.gle/HPDf9FKAobU9k91t7` (`#nutrients`) |
| 05 | Live Projects | Build | `/opportunities`, `/companies`, `/initiatives` | `https://interactup.in/#impact` |
| 06 | InspireTalk | Lead | `/community`, `/initiatives` | `https://interactup.in/#initiatives` |
| 07 | Theatre Group | Learn | `/communication`, `/initiatives` | `https://interactup.in/#initiatives` |
| 08 | LinkedIn Personal Branding | Learn | `/students`, `/initiatives` | `https://interactup.in/#initiatives` |
| 09 | Blueprint Syndicate | Build | `/entrepreneurship`, `/initiatives` | `https://interactup.in/#startup` |
| 10 | Start-Up Group | Build | `/entrepreneurship`, `/initiatives` | `https://forms.gle/HYiU5XBBmQqhFTzx6` (`#startup`) |
| 11 | Connect Circle | Collaborate | `/community`, `/initiatives` | `https://interactup.in/#initiatives` |
| 12 | InteractUp Social | Create Impact | `/social-impact`, `/initiatives` | `https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0` |
| 13 | InteractUp International | Create Impact | `/international`, `/initiatives` | `https://interactup.in/#initiatives` |

---

## 3. Original Interactive Features & Preserved Innovations

| Original / Extended Feature | ROOTS V4 Route | Implementation Reality |
| --- | --- | --- |
| 30-Second Speaker Booth | `/communication` | Real Web Audio API waveform, real `MediaRecorder` recording & playback, Browser Web Speech API live transcription + manual transcript fallback, real WPM, filler-word count, acoustic pause detection, and explicitly labeled heuristic delivery estimates. |
| Certificate Streak System & Simulator | `/communication`, `/portal` | Interactive streak simulator + week-milestone eligibility tracker (2/4/8/12 weeks). |
| Mind Nutrients Eligibility & Invite Desk | `/mind-nutrients` | Preserves invite-only / 4-week streak eligibility gate + links directly to official Google Form (`forms.gle/HPDf9FKAobU9k91t7`). |
| University Immersion & Campus Chapters | `/colleges` | Campus Experience Builder + direct link to official `https://interactup.in/immersion.html`. |
| Start-Up Launchpad & Pitch Readiness | `/entrepreneurship` | Venture readiness diagnostics, Co-Founder Match prototype, Community Project Lab, plus direct link to official Pitch Deck Form (`forms.gle/HYiU5XBBmQqhFTzx6`). |
| LinkedIn Portfolio Builder | `/students` | Live proof-of-work headline & About copy generator with one-click clipboard copy. |
| ROOTS 7/30/90 Journey & Skill for Skill | `/students` | Interactive milestone tracker & mutual-consent skill exchange prototype. |
| Youth Pulse Polls | `/students` | Zero fabricated preset votes; records genuine user vote once per poll in local workspace (ready for Firestore shared tallies once Firebase is provisioned). |
| Opportunity Arena + `.ics` Export | `/opportunities` | Filterable catalog, matchmaker, bookmarks, `.ics` calendar export, and verified official external URLs. |
| Impact in 15 & Report Export | `/social-impact` | Micro-volunteering mission tracker + downloadable impact summary report. |
| Brand Impact Simulator & Corporate Audits | `/companies` | Interactive institutional/corporate collaboration scoping studio. |
| Committee Architecture Directory | `/committee` | Structural overview of InteractUp's six functional committees (transparently pointing to `interactup.in/#committee` for live individual rosters). |
| Centralized Application Desk & Member Portal | `/apply`, `/portal` | Local prototype workspace with Proof of Potential `.md` export; clearly separated from InteractUp's production database, with direct official links. |
| Photographic Gallery Lightbox | `/gallery` | Curated editorial showcase with category filters and accessible modal lightbox. |
| InteractUp Navigator (Recommendation Quiz) | Global modal | Personalized multi-step pathway recommendation routing across all 13 initiatives. |
