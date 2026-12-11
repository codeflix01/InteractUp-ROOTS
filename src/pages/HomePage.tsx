import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Globe,
  Layers,
  Lightbulb,
  Mic,
  Share2,
  Users,
} from 'lucide-react';
import { PortalRootsWorld } from '../components/three/PortalRootsWorld';
import { CurvedAudienceSelector } from '../components/home/CurvedAudienceSelector';
import { useApp } from '../context/AppContext';
import {
  ANNOUNCEMENTS,
  AUDIENCE_PATHWAYS,
  INITIATIVES,
  MEDIA_ASSETS,
  ROOTS_DESTINATIONS,
  VERIFIED_METRICS,
} from '../data/interactupData';

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  learn: <BookOpen className="h-3.5 w-3.5" />,
  lead: <Users className="h-3.5 w-3.5" />,
  build: <Lightbulb className="h-3.5 w-3.5" />,
  collaborate: <Share2 className="h-3.5 w-3.5" />,
  'create-impact': <Globe className="h-3.5 w-3.5" />,
};

export const HomePage: React.FC = () => {
  const { navigate, experienceMode, reducedMotion, setPortalBlend } = useApp();

  const sequenceRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);

  const [scrollPct, setScrollPct] = useState(0);
  const [hoveredDestId, setHoveredDestId] = useState<string | null>(null);

  // Synchronize native browser scroll (zero scroll hijacking) to 0..1 portal sequence progress
  useEffect(() => {
    let raf = 0;
    const updateScroll = () => {
      const el = sequenceRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      scrollProgressRef.current = raw;
      setScrollPct(raw);

      const blend = Math.min(1, Math.max(0, (raw - 0.36) / 0.3));
      setPortalBlend(blend);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [setPortalBlend]);

  const jumpToRoots = () => {
    const el = sequenceRef.current;
    if (!el) return;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: el.offsetTop + scrollable * 0.94,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const skipToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const stage1Opacity = Math.max(0, Math.min(1, 1 - (scrollPct - 0.14) / 0.24));
  const stage3BridgeOpacity =
    scrollPct > 0.36 && scrollPct < 0.66
      ? Math.sin(((scrollPct - 0.36) / 0.3) * Math.PI)
      : 0;
  const stage4Opacity = Math.max(0, Math.min(1, (scrollPct - 0.62) / 0.2));
  const arrivalVignetteOpacity = Math.max(0, 1 - Math.max(0, (scrollPct - 0.34) / 0.28));

  const activeStageIndex =
    scrollPct < 0.18 ? 1 : scrollPct < 0.45 ? 2 : scrollPct < 0.68 ? 3 : scrollPct < 0.86 ? 4 : 5;

  const activeDestination =
    ROOTS_DESTINATIONS.find((d) => d.id === hoveredDestId) || ROOTS_DESTINATIONS[0];

  const isLightweight = experienceMode === 'Lightweight';

  return (
    <div className="bg-[#F6F1E7] text-[#191916]">
      {/* ===================================================================== */}
      {/* 5-STAGE SCROLL-CONTROLLED PORTAL (ARRIVAL -> SUNLIT ROOTS COURTYARD) */}
      {/* ===================================================================== */}
      <section
        ref={sequenceRef}
        aria-label="InteractUp ROOTS Interactive 3D Portal"
        className="relative h-[320vh] w-full"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#101820]">
          {/* Continuous Three.js WebGL World (Twilight Arrival -> Warm Sandstone ROOTS) */}
          <div className="absolute inset-0 z-0">
            <PortalRootsWorld
              scrollProgressRef={scrollProgressRef}
              scrollPct={scrollPct}
              experienceMode={experienceMode}
              reducedMotion={reducedMotion}
              hoveredDestinationId={hoveredDestId}
              onHoverDestination={setHoveredDestId}
              onSelectDestination={(id) => {
                const target = ROOTS_DESTINATIONS.find((d) => d.id === id);
                if (target) navigate(target.route, `Entering ${target.pillar}`);
              }}
              onPortalBlend={setPortalBlend}
            />
          </div>

          {/* Environment A Arrival Vignette (fades cleanly to 0 as user enters ROOTS) */}
          <div
            style={{ opacity: arrivalVignetteOpacity }}
            className="vignette-arrival pointer-events-none absolute inset-0 z-10"
          />

          {/* Environment B Restrained Left-Column Readability Scrim (never washes out right 62% globe) */}
          <div
            style={{ opacity: stage4Opacity }}
            className="vignette-roots-sunlit pointer-events-none absolute inset-0 z-10"
          />

          {/* --------------------------------------------------------------- */}
          {/* STAGE 1 & 2 OVERLAY: PORTAL ARRIVAL (Environment A ONLY)        */}
          {/* --------------------------------------------------------------- */}
          <div
            style={{
              opacity: stage1Opacity,
              transform: `translateY(${-scrollPct * 42}px)`,
            }}
            className="theme-arrival pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1440px] flex-col justify-between px-5 pt-24 pb-8 sm:px-8 lg:px-12 lg:pt-28 lg:pb-10"
          >
            <div className="my-auto flex items-center justify-between gap-8">
              <div
                className={`max-w-xl space-y-5 ${
                  stage1Opacity > 0.15 ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <div className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#E9DDC9]/80">
                  Accelerating Potential
                </div>

                <h1 className="text-[clamp(2.4rem,4.8vw,4.25rem)] font-light leading-[1.06] tracking-tight text-[#F6F1E7]">
                  A youth ecosystem for{' '}
                  <span className="block font-medium text-[#F6F1E7]">real-world impact</span>
                </h1>

                <div className="h-px w-14 bg-[#E9DDC9]/45" aria-hidden="true" />

                <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#E9DDC9]/85 sm:text-[13px]">
                  LEARN <span className="mx-2 text-[#C47C45]">/</span> BUILD{' '}
                  <span className="mx-2 text-[#C47C45]">/</span> COLLABORATE{' '}
                  <span className="mx-2 text-[#C47C45]">/</span> LEAD
                </p>

                {/* Mobile & Tablet Direct Audience Strip */}
                <div className="flex flex-wrap items-center gap-2 pt-2 lg:hidden">
                  {AUDIENCE_PATHWAYS.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => navigate(a.route, `Entering ${a.label}`)}
                      className="rounded-md border border-[#E9DDC9]/30 bg-[#101820]/80 px-3 py-1.5 text-xs font-medium text-[#F6F1E7] transition-colors hover:border-[#C47C45]"
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Signature Curved Audience Selector */}
              <div className={stage1Opacity > 0.15 ? 'pointer-events-auto' : 'pointer-events-none'}>
                <CurvedAudienceSelector onJumpToRoots={jumpToRoots} />
              </div>
            </div>

            {/* Bottom Row: Verified Metrics + Scroll to Enter + Skip to Content */}
            <div
              className={`flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end ${
                stage1Opacity > 0.15 ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <div className="flex flex-wrap items-center gap-6 sm:gap-8">
                {VERIFIED_METRICS.map((m, idx) => (
                  <div
                    key={m.label}
                    className={`pr-6 ${
                      idx < VERIFIED_METRICS.length - 1 ? 'border-r border-[#E9DDC9]/22' : ''
                    }`}
                  >
                    <div className="font-mono-tabular text-2xl font-medium tracking-tight text-[#F6F1E7] sm:text-3xl">
                      {m.value}
                    </div>
                    <div className="mt-1 text-[10px] font-medium tracking-[0.16em] uppercase text-[#E9DDC9]/75">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-5 pr-14 sm:pr-40">
                <button
                  type="button"
                  onClick={jumpToRoots}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#E9DDC9]/30 bg-[#101820]/75 px-4 py-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#F6F1E7] transition-colors hover:border-[#C47C45] sm:px-5 sm:py-2.5"
                >
                  <span>Scroll to Enter</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#C47C45] transition-transform group-hover:translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={skipToContent}
                  className="text-xs font-medium text-[#E9DDC9]/80 underline decoration-[#E9DDC9]/35 underline-offset-4 transition-colors hover:text-[#F6F1E7]"
                >
                  Skip to Content
                </button>
              </div>
            </div>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* STAGE 3 BRIEF THRESHOLD TRANSITION CAPTION                      */}
          {/* --------------------------------------------------------------- */}
          {stage3BridgeOpacity > 0.04 && (
            <div
              style={{ opacity: stage3BridgeOpacity }}
              className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
            >
              <div className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#654735]">
                Crossing into Daylight
              </div>
              <div className="mt-2 font-editorial italic text-3xl text-[#191916] sm:text-5xl">
                Welcome to InteractUp Roots
              </div>
            </div>
          )}

          {/* --------------------------------------------------------------- */}
          {/* STAGE 4 & 5 OVERLAY: SUNLIT ROOTS COURTYARD (Environment B)     */}
          {/* Pointer-events-none container so right 62% 3D globe & dark      */}
          {/* floating cards remain 100% unobstructed and directly clickable! */}
          {/* --------------------------------------------------------------- */}
          <div
            style={{ opacity: stage4Opacity }}
            className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1440px] flex-col justify-between px-5 pt-20 pb-5 text-[#191916] sm:px-8 lg:px-10 lg:pt-24 lg:pb-6"
          >
            <div className="my-auto flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              {/* LEFT 36–39% COLUMN: Compact Editorial Copy + Actions + Selected Card Inspector */}
              <div
                className={`w-full max-w-[430px] space-y-4 lg:w-[37%] ${
                  stage4Opacity > 0.25 ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#596344]">
                  <span className="h-px w-5 bg-[#A34432]" aria-hidden="true" />
                  <span>The InteractUp Ecosystem</span>
                </div>

                <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] font-light leading-[1.08] text-[#191916]">
                  A Youth Ecosystem for Real-World{' '}
                  <span className="font-editorial italic font-normal text-[#654735]">Impact</span>
                </h2>

                <p className="max-w-sm text-xs leading-relaxed text-[#524C44] sm:text-sm">
                  Learn, lead, collaborate, and build across campuses and industries. Click any
                  floating card orbiting the ROOTS globe to enter directly.
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                  <button
                    type="button"
                    onClick={() => navigate('/initiatives', 'Opening Exhibition of Potential')}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[#343D2B] px-5 text-xs font-semibold tracking-wide text-[#F6F1E7] transition-colors hover:bg-[#596344]"
                  >
                    <span>Explore Ecosystem</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/communication', 'Entering Acoustic Speaking Studio')}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-[#191916]/22 bg-[#F6F1E7]/95 px-4 text-xs font-semibold text-[#191916] transition-colors hover:border-[#343D2B] hover:bg-[#E9DDC9]"
                  >
                    <Mic className="h-3.5 w-3.5 text-[#A34432]" />
                    <span>30s Speaker Booth</span>
                  </button>
                </div>

                {/* Compact Selected-Destination Inspector + Keyboard-Accessible Pillar Controls (hidden on <sm mobile so 5 cards fit cleanly without clipping) */}
                <div className="hidden border border-[#B38A5E]/40 bg-[#252821]/96 p-4 text-[#F6F1E7] shadow-lg sm:block">
                  {/* Accessible keyboard switcher synced directly to 3D globe cards */}
                  <div
                    role="tablist"
                    aria-label="Inspect ROOTS 3D globe destinations"
                    className="mb-3 flex flex-wrap gap-1.5 border-b border-[#E9DDC9]/15 pb-2.5"
                  >
                    {ROOTS_DESTINATIONS.map((dest) => {
                      const active = activeDestination.id === dest.id;
                      return (
                        <button
                          key={dest.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onMouseEnter={() => setHoveredDestId(dest.id)}
                          onFocus={() => setHoveredDestId(dest.id)}
                          onClick={() => navigate(dest.route, `Entering ${dest.pillar}`)}
                          className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-semibold tracking-wider uppercase transition-colors ${
                            active
                              ? 'bg-[#596344] text-[#F6F1E7]'
                              : 'bg-[#343D2B]/70 text-[#E9DDC9]/80 hover:bg-[#596344]/60 hover:text-[#F6F1E7]'
                          }`}
                        >
                          {PILLAR_ICONS[dest.id]}
                          <span>{dest.pillar}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#B38A5E]">
                        {activeDestination.accentNote}
                      </div>
                      <div className="text-sm font-semibold text-[#F6F1E7]">
                        {activeDestination.pillar} — {activeDestination.subtitle}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        navigate(activeDestination.route, `Entering ${activeDestination.pillar}`)
                      }
                      aria-label={`Enter ${activeDestination.pillar}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B38A5E]/65 bg-[#343D2B] text-[#F6F1E7] transition-colors hover:bg-[#B38A5E] hover:text-[#191916]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#E9DDC9]/82">
                    {activeDestination.description}
                  </p>
                </div>
              </div>

              {/* RIGHT 60% ONLY SHOWS ACCESSIBLE DARK CARDS IN LIGHTWEIGHT MODE OR ON MOBILE */}
              {/* On desktop WebGL mode, right 60% stays 100% open to showcase & click the 3D globe cards */}
              <div
                className={`${isLightweight ? 'block' : 'block lg:hidden'} w-full lg:w-[56%] ${
                  stage4Opacity > 0.25 ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-2">
                  {ROOTS_DESTINATIONS.map((dest, idx) => (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => navigate(dest.route, `Entering ${dest.pillar}`)}
                      className={`group flex flex-col justify-between border border-[#B38A5E]/45 bg-[#343D2B]/96 p-3 text-left text-[#F6F1E7] shadow-md transition-colors hover:border-[#E9DDC9] hover:bg-[#252821] sm:p-3.5 ${
                        idx === ROOTS_DESTINATIONS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[#B38A5E]">{PILLAR_ICONS[dest.id]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#E9DDC9]/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <div className="mt-2">
                        <div className="text-xs font-semibold tracking-wide uppercase">
                          {dest.pillar}
                        </div>
                        <div className="mt-0.5 text-[11px] leading-snug text-[#E9DDC9]/80">
                          {dest.subtitle}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Stage Progress Bar (kept clear of bottom-right Guide Me FAB) */}
            <div
              className={`flex items-center justify-between border-t border-[#191916]/12 pt-3 pr-14 text-xs text-[#654735] sm:pr-40 ${
                stage4Opacity > 0.25 ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-semibold text-[#191916]">Stage {activeStageIndex} of 5</span>
                <span aria-hidden="true">·</span>
                <span className="hidden sm:inline">
                  Click any dark card around the globe or scroll down
                </span>
              </div>
              <button
                type="button"
                onClick={skipToContent}
                className="inline-flex items-center gap-1.5 font-semibold text-[#343D2B] transition-colors hover:text-[#A34432]"
              >
                <span>Continue Exploring Below</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Subtle Left Vertical Scroll Progress Rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed left-4 top-1/2 z-30 hidden h-32 w-[2px] -translate-y-1/2 bg-[#596344]/20 xl:block"
          >
            <div
              className="w-full bg-[#A34432] transition-all duration-100"
              style={{ height: `${Math.max(8, scrollPct * 100)}%` }}
            />
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* BELOW-THE-PORTAL SUNLIT ARCHITECTURAL ECOSYSTEM (100% Warm Ivory/Beige) */}
      {/* ===================================================================== */}
      <div ref={contentRef} className="relative z-20 border-t border-[#191916]/12 bg-[#F6F1E7]">
        {/* Section 1: Philosophy — Development & Happiness Editorial Spread */}
        <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                <span className="h-px w-6 bg-[#A34432]" aria-hidden="true" />
                <span>Philosophy · Development &amp; Happiness</span>
              </div>
              <h2 className="text-3xl font-light leading-tight text-[#191916] sm:text-4xl">
                Confidence, capability, and human belonging — built together in sunlit, supportive
                spaces.
              </h2>
              <p className="text-base leading-relaxed text-[#524C44]">
                InteractUp is a youth-led national NGO and global speaking, debate, and leadership
                community. Guided by{' '}
                <strong className="font-semibold text-[#191916]">Accelerating Potential</strong>,
                every program pairs practical execution—live projects, valuations, pitch arenas,
                public speaking—with genuine peer well-being through Connect Circles.
              </p>

              <div className="grid grid-cols-3 gap-4 border-y border-[#191916]/12 py-6">
                {VERIFIED_METRICS.map((m) => (
                  <div key={m.label}>
                    <div className="font-mono-tabular text-2xl font-semibold text-[#343D2B]">
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs text-[#654735]">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/about', 'Opening About & ROOTS')}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
                >
                  <span>Read Our Story &amp; Heritage</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/committee', 'Opening Committee Directory')}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#191916]/20 px-5 text-xs font-semibold text-[#191916] transition-colors hover:border-[#596344] hover:bg-[#E9DDC9]"
                >
                  <span>Committee &amp; Governance</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[360px] overflow-hidden border border-[#191916]/12 bg-[#E9DDC9] p-2.5">
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src={MEDIA_ASSETS.warmLibrary}
                    alt="Sunlit contemporary InteractUp university library and peer learning studio"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#191916]/80 via-[#191916]/15 to-transparent" />
                  <div className="absolute right-6 bottom-6 left-6 space-y-1">
                    <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E9DDC9]">
                      Pan-India &amp; Global Student Ecosystem
                    </div>
                    <div className="text-lg font-medium text-[#F6F1E7]">
                      From 30-second speaking drills to national stages and live venture execution.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Curated Photographic Architectural Strip */}
        <section className="border-y border-[#191916]/12 bg-[#E9DDC9]/65 py-16">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                  Living Spaces of InteractUp
                </div>
                <h2 className="mt-1.5 text-2xl font-light text-[#191916] sm:text-3xl">
                  Explore the studios, debates, libraries, and outreach rooms.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/gallery', 'Opening Photographic Gallery')}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#343D2B] hover:text-[#A34432]"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: 'Acoustic Speaking Studio',
                  sub: 'Fluency & Weekend Sessions',
                  img: MEDIA_ASSETS.warmAcousticStudio,
                  route: '/communication' as const,
                },
                {
                  title: 'Campus Debate Roundtables',
                  sub: '45+ Partner Campuses',
                  img: MEDIA_ASSETS.debateForum,
                  route: '/students' as const,
                },
                {
                  title: 'Builder Prototyping Lab',
                  sub: 'Blueprint Syndicate & Ventures',
                  img: MEDIA_ASSETS.buildersWorkshop,
                  route: '/entrepreneurship' as const,
                },
                {
                  title: 'Grassroots Mentorship',
                  sub: 'InteractUp Social',
                  img: MEDIA_ASSETS.socialImpact,
                  route: '/social-impact' as const,
                },
              ].map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => navigate(card.route, `Entering ${card.title}`)}
                  className="group overflow-hidden border border-[#191916]/12 bg-[#F6F1E7] text-left transition-all hover:border-[#343D2B]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#D2C5AC]">
                    <img
                      src={card.img}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-[11px] font-semibold tracking-wider uppercase text-[#596344]">
                      {card.sub}
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#191916]">{card.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#654735] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Exhibition of Potential Preview (All 13 Original Initiatives) */}
        <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                Exhibition of Potential
              </div>
              <h2 className="text-3xl font-light text-[#191916] sm:text-4xl">
                Thirteen original initiatives, unified inside ROOTS.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/initiatives', 'Opening Exhibition of Potential')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#343D2B] transition-colors hover:text-[#A34432]"
            >
              <span>View All 13 Initiatives &amp; Recommendation Quiz</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {INITIATIVES.slice(0, 6).map((init) => (
              <button
                key={init.id}
                type="button"
                onClick={() => navigate(init.route, `Entering ${init.name}`)}
                className="group flex flex-col justify-between border border-[#191916]/12 bg-[#FBF8F2] p-6 text-left transition-colors hover:border-[#343D2B] hover:bg-[#E9DDC9]/55"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#654735]">
                    <span className="font-mono-tabular font-semibold text-[#A34432]">
                      {init.number}
                    </span>
                    <span>
                      {init.pillar} · {init.accessType}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#191916]">{init.name}</h3>
                  <p className="text-sm leading-relaxed text-[#524C44]">{init.summary}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#191916]/10 pt-4 text-xs text-[#654735]">
                  <span>{init.cadence}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#596344] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Section 4: Signature Interactive Studios & Announcements */}
        <section className="border-t border-[#191916]/12 bg-[#E9DDC9]/45 py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                Interactive Studios &amp; Innovations
              </div>
              <h2 className="text-3xl font-light text-[#191916] sm:text-4xl">
                Practical tools engineered for students, campuses, and partners.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: '30-Second Speaker Booth',
                  meta: 'Communication Studio',
                  desc: 'Real audio recording, playback, speech-to-text WPM & filler analysis, and Certificate Streak Simulator.',
                  route: '/communication' as const,
                  icon: <Mic className="h-5 w-5 text-[#A34432]" />,
                },
                {
                  title: 'ROOTS 7/30/90 Journey',
                  meta: 'Students · Growth Engine',
                  desc: 'Build a personalized roadmap plus LinkedIn Portfolio Builder and Skill for Skill exchange.',
                  route: '/students' as const,
                  icon: <Compass className="h-5 w-5 text-[#596344]" />,
                },
                {
                  title: 'Campus Experience Builder',
                  meta: 'Colleges · Immersion',
                  desc: 'Assemble official chapter and university immersion programs with downloadable briefs.',
                  route: '/colleges' as const,
                  icon: <Layers className="h-5 w-5 text-[#654735]" />,
                },
                {
                  title: 'Brand Impact Simulator',
                  meta: 'Companies · Collaborations',
                  desc: 'Configure corporate audits, market research, and campus activations with editable proposals.',
                  route: '/companies' as const,
                  icon: <Globe className="h-5 w-5 text-[#343D2B]" />,
                },
              ].map((tool) => (
                <button
                  key={tool.title}
                  type="button"
                  onClick={() => navigate(tool.route, `Opening ${tool.title}`)}
                  className="group flex flex-col justify-between border border-[#191916]/12 bg-[#F6F1E7] p-6 text-left transition-colors hover:border-[#343D2B]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      {tool.icon}
                      <span className="text-xs text-[#654735]">{tool.meta}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#191916]">{tool.title}</h3>
                    <p className="text-sm leading-relaxed text-[#524C44]">{tool.desc}</p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#343D2B] group-hover:text-[#A34432]">
                    <span>Launch Studio</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </button>
              ))}
            </div>

            {/* Latest Community Announcements Strip */}
            <div className="mt-14 border border-[#191916]/14 bg-[#F6F1E7] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#191916]/12 pb-5 sm:flex-row sm:items-center">
                <div>
                  <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
                    Community Announcements
                  </div>
                  <h3 className="mt-1 text-xl font-semibold text-[#191916]">
                    Active Cohorts &amp; Ecosystem Updates
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/opportunities', 'Opening Opportunity Arena')}
                  className="text-xs font-semibold text-[#343D2B] underline decoration-[#A34432] underline-offset-4 hover:text-[#A34432]"
                >
                  Explore Opportunity Arena &amp; Calendar
                </button>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {ANNOUNCEMENTS.map((ann) => (
                  <button
                    key={ann.id}
                    type="button"
                    onClick={() => navigate(ann.route, `Opening ${ann.tag}`)}
                    className="group space-y-2 text-left"
                  >
                    <div className="text-xs font-medium text-[#654735]">
                      {ann.date} · {ann.tag}
                    </div>
                    <div className="text-sm font-semibold text-[#191916] transition-colors group-hover:text-[#596344]">
                      {ann.title}
                    </div>
                    <p className="text-xs leading-relaxed text-[#524C44]">{ann.summary}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
