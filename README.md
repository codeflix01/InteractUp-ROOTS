# INTERACTUP ROOTS (V4) — Accelerating Potential

An architectural, dual-environment web redesign of the **InteractUp** youth ecosystem (`https://interactup.in/`), preserving all 13 original InteractUp initiatives, official branding, verified live links, interactive member tools, and institutional collaboration studios across 18 dedicated routes.

---

## V4 Creative & Engineering Architecture

1. **Dual-Environment Color Architecture**:
   - **Environment A — Cinematic Arrival Opening Scene ONLY (Stages 1–2 on `/`)**: Charcoal (`#101820`), Slate Blue (`#243B50`), Atmospheric Blue (`#526777`), Sunset Amber (`#C47C45`), and Warm Ivory (`#F6F1E7`).
   - **Environment B — Entire Website After Entering the Portal (Stages 4–5 ROOTS Hub, below-the-portal homepage, navigation chrome, and all 17 internal pages)**: Sunlit Warm Ivory (`#F6F1E7`), Warm Beige (`#E9DDC9`), Warm Paper (`#FBF8F2`), Sand (`#D2C5AC`), Olive Green (`#596344`), Deep Olive (`#343D2B`), Sage (`#A4AD8E`), Coffee Brown (`#654735`), restrained Brick Red (`#A34432`), and Warm Black (`#191916`).
   - **Floating 3D ROOTS Destination Cards**: Curved Deep Olive (`#343D2B`) & Warm Charcoal (`#252821`) 3D cards with Bronze (`#B38A5E`) bevel frames, minimal pillar icons, Ivory (`#F6F1E7`) titles, Soft Beige (`#E9DDC9`) descriptions, and interactive hover/click navigation positioned unobstructed in the right 63% of the desktop Stage 4–5 viewport.

2. **Geographically Accurate 3D Globe (Natural Earth 110m)**:
   - Built with **Natural Earth 1:110m Public Domain** landmasses and country borders (`world-atlas` + `topojson-client`) rendered onto `2048 × 1024` equirectangular albedo, bump, and roughness maps for both the Hero ROOTS Globe and the International Studio 3D Globe.

3. **Grounded Human Representation & Spatial Route Transitions**:
   - Photographic student cutouts (`student_walker_1/2/3`) processed through an edge-connected background keying pass (`createKeyedCutoutTexture`) with grounded contact shadows and subtle camera depth parallax — **zero robotic geometric figures and zero artificial vertical bobbing**.
   - Architectural `motion/react` image-mask curtain route transitions paired with native `document.startViewTransition()` where supported (instant cut in `reducedMotion` / `Lightweight` mode).

4. **Genuine Speaking Booth Diagnostics (`/communication`)**:
   - Real Web Audio API live waveform & RMS acoustic pause detection (`>=0.65s`).
   - Real `MediaRecorder` voice capture with playable `<audio controls>` playback and `.webm` download.
   - Browser Web Speech API live transcription where supported + manual spoken-transcript fallback.
   - Real Words Per Minute (WPM), verbal filler-word counts, contextual transcript-grounded coaching, and explicitly labeled **Heuristic Delivery Estimates**.

5. **Original InteractUp Accuracy & Transparent Persistence**:
   - Uses the official InteractUp logo fetched from `https://interactup.in/assets/images/logo.png` and verified live URLs (`interactup.in/booth`, `interactup.in/immersion.html`, Mind Nutrients & Startup Pitch Google Forms, LinkedIn, Instagram, WhatsApp).
   - Preserves all 13 original initiatives and verified public metrics (`6,000+ Members`, `45+ Campuses`, `120+ Speaking & Debate Showcases`).
   - Youth Pulse polls contain zero fabricated preset vote counts and prevent duplicate local voting.
   - See `/ORIGINAL_FEATURE_INVENTORY.md`, `/ASSET_LICENSING.md`, and `/IMPLEMENTATION_STATUS.md` for full audits.

---

## Local Development (macOS / Linux / Windows)

- **Node.js Requirement**: `>=20.19.0` (LTS Node 22 recommended; required by Vite 8).

### macOS / Linux
```bash
npm install
npm run dev      # Starts Vite dev server on http://localhost:3000
npm run lint     # Runs TypeScript typechecking (tsc --noEmit)
npm run build    # Produces production bundle in dist/
```

### Windows (PowerShell / Command Prompt)
```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run lint
npm.cmd run build
```

---

## Environment Configuration

Copy `.env.example` to `.env.local` (for local builds) or configure the following variables in your hosting provider (e.g., Vercel Environment Variables):

- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_API_KEY` (public Firebase Web Client identifier; restrict in Google Cloud Console via HTTP referrers and Firebase-only APIs)
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_FIRESTORE_DATABASE_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
