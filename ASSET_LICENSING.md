# ASSET LICENSING & ATTRIBUTION — InteractUp ROOTS V4

This document records the origin, license, and technical format of every visual, cartographic, and brand asset used in the InteractUp ROOTS V4 application.

---

## 1. Official InteractUp Brand Assets

| File Path | Source | License / Rights | Usage |
| --- | --- | --- | --- |
| `/src/assets/images/interactup_official_logo.png` | Fetched directly from `https://interactup.in/assets/images/logo.png` | Official brand mark owned by InteractUp (NGO / Youth Ecosystem) | Rendered in `InteractUpLogo.tsx` (header, mobile drawer, footer) for faithful brand preservation of the original InteractUp website |

---

## 2. Geographic & Cartographic Data (3D ROOTS Globe)

| Package / Dataset | Source | License | Usage |
| --- | --- | --- | --- |
| `world-atlas` (`land-110m.json`, `countries-110m.json`) | Derived from **Natural Earth 1:110m Cultural & Physical Vectors** (`naturalearthdata.com`) via TopoJSON `world-atlas` | **Public Domain** (Natural Earth data) / **ISC License** (`world-atlas` packaging) | Rendered via `topojson-client` onto `2048 × 1024` equirectangular albedo, bump, and roughness canvas textures in `src/components/three/proceduralTextures.ts` for both the Hero ROOTS 3D Globe and the International Studio 3D Globe |
| `topojson-client` | TopoJSON / Mike Bostock | **ISC License** | Converts TopoJSON topology into GeoJSON polygons for exact landmass and country border rendering |

---

## 3. Human Representation & Editorial Visualizations

| Asset Group | Files in `/src/assets/images/` | Format & Honest Technical Disclosure |
| --- | --- | --- |
| Student Cutout Figures | `student_walker_1_*.jpg`, `student_walker_2_*.jpg`, `student_walker_3_*.jpg` | Studio-photographed AI-generated human cutouts processed with an edge-connected background keying pass (`createKeyedCutoutTexture`), grounded contact shadows, and subtle depth parallax in WebGL. **Technical note:** These are 2.5D photographic cutouts rather than rigged volumetric skeletal `.glb` character models; artificial vertical bobbing/rocking was explicitly removed in V4 so figures remain grounded and dignified. |
| Editorial Destination Plates | `portal_campus_vista_*.jpg`, `youth_speaking_stage_*.jpg`, `youth_builders_workshop_*.jpg`, `campus_debate_forum_*.jpg`, `professional_mentorship_lounge_*.jpg`, `social_impact_community_*.jpg`, `warm_library_studio_*.jpg`, `warm_acoustic_studio_*.jpg` | Bespoke editorial architectural & community visualizations generated specifically for this prototype. Explicitly labeled as illustrative editorial visualizations in gallery captions rather than claiming to be real event photography from InteractUp archives. |

---

## 4. Open-Source Libraries & Typography

- **Three.js** (MIT License) — WebGL scene, lighting, `RoomEnvironment`, and interactive 3D studio artifacts.
- **Motion (`motion/react`)** (MIT License) & **GSAP** (Standard No-Charge License) — Spatial route transitions and micro-interactions.
- **Lucide React** (ISC License) — Minimal line icons.
- **Google Fonts (`Manrope`, `Cormorant Garamond`, `JetBrains Mono`)** (SIL Open Font License 1.1) — Editorial typography.
