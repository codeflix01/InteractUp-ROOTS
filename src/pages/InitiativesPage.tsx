import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Globe,
  HeartHandshake,
  Layers,
  Mic,
  Rocket,
  Sparkles,
  Theater,
  Users,
  X,
} from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { StudioArtifact3D } from '../components/three/StudioArtifact3D';
import { useApp } from '../context/AppContext';
import {
  INITIATIVES,
  Initiative,
  MEDIA_ASSETS,
  RootsPillar,
} from '../data/interactupData';

const PILLAR_FILTERS: Array<'All' | RootsPillar> = [
  'All',
  'Learn',
  'Lead',
  'Build',
  'Collaborate',
  'Create Impact',
];

function renderMotifIcon(motif: Initiative['motif']) {
  const cls = 'h-4 w-4 text-[#343D2B]';
  switch (motif) {
    case 'microphone':
      return <Mic className={cls} />;
    case 'books':
      return <BookOpen className={cls} />;
    case 'theatre':
      return <Theater className={cls} />;
    case 'briefcase':
    case 'portfolio':
      return <Briefcase className={cls} />;
    case 'rocket':
    case 'prototype':
      return <Rocket className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'heart':
      return <HeartHandshake className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'stage':
      return <Sparkles className={cls} />;
    default:
      return <Users className={cls} />;
  }
}

export const InitiativesPage: React.FC = () => {
  const { navigate } = useApp();
  const [selectedPillar, setSelectedPillar] = useState<'All' | RootsPillar>('All');
  const [activeInitiative, setActiveInitiative] = useState<Initiative | null>(null);

  // Original Recommendation Quiz State
  const [quizGoal, setQuizGoal] = useState<
    'speaking' | 'building' | 'hard-skills' | 'leadership' | 'impact'
  >('speaking');
  const [quizStage, setQuizStage] = useState<'student' | 'founder' | 'professional'>('student');
  const [quizHours, setQuizHours] = useState<'low' | 'medium' | 'high'>('medium');

  const filtered = useMemo(() => {
    if (selectedPillar === 'All') return INITIATIVES;
    return INITIATIVES.filter((i) => i.pillar === selectedPillar);
  }, [selectedPillar]);

  const quizRecommendations = useMemo(() => {
    const ids: string[] = [];
    if (quizGoal === 'speaking') ids.push('fluency-weekend-sessions', 'theatre-group', 'inspiretalk');
    if (quizGoal === 'building') ids.push('blueprint-syndicate', 'live-projects', 'startup-group');
    if (quizGoal === 'hard-skills') ids.push('mind-nutrients', 'live-projects', 'linkedin-personal-branding');
    if (quizGoal === 'leadership') ids.push('core-student-community', 'inspiretalk', 'interactup-international');
    if (quizGoal === 'impact') ids.push('interactup-social', 'connect-circle', 'interactup-international');

    if (quizStage === 'professional' && !ids.includes('interactup-professionals')) {
      ids.splice(1, 0, 'interactup-professionals');
    }
    if (quizStage === 'founder' && !ids.includes('startup-group')) {
      ids.unshift('startup-group');
    }
    if (quizHours === 'low' && !ids.includes('connect-circle')) {
      ids.push('connect-circle');
    }

    return Array.from(new Set(ids))
      .slice(0, 3)
      .map((id) => INITIATIVES.find((i) => i.id === id)!)
      .filter(Boolean);
  }, [quizGoal, quizStage, quizHours]);

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="Exhibition of Potential · All 13 Original Initiatives"
        title="The complete InteractUp"
        editorialAccent="universe"
        subtitle="Every initiative created by InteractUp—from Fluency & Weekend Sessions and Mind Nutrients to Blueprint Syndicate, InspireTalk, Connect Circle, and InteractUp International—curated inside one sunlit architectural exhibition."
        breadcrumb="Initiatives"
        image={MEDIA_ASSETS.buildersWorkshop}
        rightSlot={
          <StudioArtifact3D
            variant="exhibition"
            caption="ROOTS Exhibition Crest · 13 Initiatives"
          />
        }
        actions={
          <>
            <button
              type="button"
              onClick={() => navigate('/communication', 'Entering Speaking Studio')}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
            >
              <span>Try 30-Second Speaker Booth</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href="#recommendation-quiz"
              className="inline-flex h-11 items-center rounded-full border border-[#191916]/22 bg-[#FBF8F2] px-5 text-xs font-semibold text-[#191916] transition-colors hover:border-[#596344] hover:bg-[#E9DDC9]"
            >
              Take Recommendation Quiz
            </a>
          </>
        }
      />

      <div className="mx-auto max-w-[1440px] px-5 pt-14 sm:px-8 lg:px-12">
        {/* Pillar Filter Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#191916]/12 pb-6 md:flex-row md:items-center">
          <div className="text-sm text-[#524C44]">
            Displaying{' '}
            <span className="font-mono-tabular font-semibold text-[#191916]">
              {filtered.length}
            </span>{' '}
            of <span className="font-mono-tabular font-semibold">13</span> verified InteractUp
            initiatives
          </div>
          <div
            role="tablist"
            aria-label="Filter initiatives by ROOTS pillar"
            className="flex flex-wrap gap-1.5 border border-[#191916]/12 bg-[#E9DDC9]/75 p-1"
          >
            {PILLAR_FILTERS.map((pillar) => (
              <button
                key={pillar}
                type="button"
                role="tab"
                aria-selected={selectedPillar === pillar}
                onClick={() => setSelectedPillar(pillar)}
                className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedPillar === pillar
                    ? 'bg-[#343D2B] text-[#F6F1E7]'
                    : 'text-[#524C44] hover:bg-[#F6F1E7] hover:text-[#191916]'
                }`}
              >
                {pillar}
              </button>
            ))}
          </div>
        </div>

        {/* Architectural Museum Exhibition Grid — All 13 Original Initiatives */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden border border-[#191916]/12 bg-[#FBF8F2] transition-colors hover:border-[#343D2B]"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9DDC9]">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#191916]/72 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2 bg-[#F6F1E7]/95 px-2.5 py-1 text-[11px] font-semibold text-[#191916]">
                    <span className="font-mono-tabular text-[#A34432]">{item.number}</span>
                    <span aria-hidden="true">/</span>
                    <span>{item.pillar}</span>
                  </div>
                  <div className="absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#191916]/12 bg-[#F6F1E7]">
                    {renderMotifIcon(item.motif)}
                  </div>
                </div>

                <div className="space-y-3 p-6">
                  <div className="text-[11px] font-semibold tracking-wider uppercase text-[#596344]">
                    {item.accessType} · {item.cadence}
                  </div>
                  <h2 className="text-xl font-semibold text-[#191916]">{item.name}</h2>
                  <p className="text-sm leading-relaxed text-[#524C44]">{item.summary}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#191916]/10 bg-[#F6F1E7]/65 px-6 py-4">
                <button
                  type="button"
                  onClick={() => setActiveInitiative(item)}
                  className="text-xs font-semibold text-[#343D2B] underline decoration-[#596344]/50 underline-offset-4 transition-colors hover:text-[#A34432]"
                >
                  Inspect Eligibility &amp; Details
                </button>
                <button
                  type="button"
                  onClick={() => navigate(item.route, `Entering ${item.name}`)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#654735] transition-colors hover:text-[#191916]"
                >
                  <span>Enter Track</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Preserved Original Feature: Interactive Recommendation Quiz */}
        <section
          id="recommendation-quiz"
          className="mt-20 border border-[#191916]/14 bg-[#E9DDC9]/70 p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div>
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                  Original Feature · Recommendation Quiz
                </div>
                <h2 className="mt-2 text-2xl font-light text-[#191916] sm:text-3xl">
                  Find your ideal InteractUp starting point in 30 seconds.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#524C44]">
                  Select your primary growth priority, current stage, and weekly availability for
                  an instant explainable match across all 13 initiatives.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#343D2B]">
                    1. Primary Growth Priority
                  </label>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {[
                      { id: 'speaking', label: 'Public Speaking & Stage Fluency' },
                      { id: 'building', label: 'Startups & Live Projects' },
                      { id: 'hard-skills', label: 'Valuations, AI & Personal Brand' },
                      { id: 'leadership', label: 'Campus & Global Leadership' },
                      { id: 'impact', label: 'Social Welfare & Peer Wellness' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setQuizGoal(opt.id as typeof quizGoal)}
                        className={`border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                          quizGoal === opt.id
                            ? 'border-[#343D2B] bg-[#343D2B] text-[#F6F1E7]'
                            : 'border-[#191916]/14 bg-[#F6F1E7] text-[#191916] hover:border-[#596344]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#343D2B]">
                      2. Current Stage
                    </label>
                    <div className="flex flex-col gap-2">
                      {[
                        { id: 'student', label: 'College / University Student' },
                        { id: 'founder', label: 'Student Builder / Early Founder' },
                        { id: 'professional', label: 'Working Professional / Graduate' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setQuizStage(opt.id as typeof quizStage)}
                          className={`border px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
                            quizStage === opt.id
                              ? 'border-[#343D2B] bg-[#343D2B] text-[#F6F1E7]'
                              : 'border-[#191916]/14 bg-[#F6F1E7] text-[#191916] hover:border-[#596344]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#343D2B]">
                      3. Weekly Availability
                    </label>
                    <div className="flex flex-col gap-2">
                      {[
                        { id: 'low', label: '1–2 hours / week (Light Start)' },
                        { id: 'medium', label: '3–5 hours / week (Cohort Active)' },
                        { id: 'high', label: '6+ hours / week (Project / Lead)' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setQuizHours(opt.id as typeof quizHours)}
                          className={`border px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
                            quizHours === opt.id
                              ? 'border-[#343D2B] bg-[#343D2B] text-[#F6F1E7]'
                              : 'border-[#191916]/14 bg-[#F6F1E7] text-[#191916] hover:border-[#596344]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Recommendation Results */}
            <div className="flex flex-col justify-between border border-[#191916]/14 bg-[#F6F1E7] p-6 lg:col-span-6">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A34432]">
                  Recommended Pathway
                </div>
                <div className="mt-4 space-y-3">
                  {quizRecommendations.map((rec, idx) => (
                    <div
                      key={rec.id}
                      className="flex flex-col justify-between gap-3 border border-[#191916]/12 bg-[#FBF8F2] p-4 sm:flex-row sm:items-center"
                    >
                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-[#596344]">
                          Match 0{idx + 1} · {rec.pillar} · {rec.accessType}
                        </div>
                        <div className="text-base font-semibold text-[#191916]">{rec.name}</div>
                        <div className="text-xs text-[#524C44]">{rec.summary}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate(rec.route, `Entering ${rec.name}`)}
                        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#343D2B]/30 px-4 text-xs font-semibold text-[#343D2B] transition-colors hover:bg-[#343D2B] hover:text-[#F6F1E7]"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#191916]/12 pt-5">
                <span className="text-xs text-[#524C44]">
                  Ready to join? Apply through the Centralized Portal.
                </span>
                <button
                  type="button"
                  onClick={() => navigate('/apply', 'Opening Centralized Application Portal')}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#343D2B] px-5 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Sunlit Warm Paper Initiative Detail Modal */}
      {activeInitiative && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeInitiative.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#191916]/65 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#191916]/18 bg-[#F6F1E7] p-6 text-[#191916] shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold tracking-[0.16em] uppercase text-[#596344]">
                  Initiative {activeInitiative.number} · {activeInitiative.pillar}
                </div>
                <h3 className="mt-1 text-2xl font-semibold text-[#191916]">
                  {activeInitiative.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveInitiative(null)}
                aria-label="Close initiative details"
                className="rounded-full border border-[#191916]/18 p-2 text-[#191916] hover:bg-[#E9DDC9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#524C44]">
              {activeInitiative.fullDescription}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#191916]/12 py-5 sm:grid-cols-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#654735]">
                  Audience
                </div>
                <div className="mt-1 text-sm font-medium text-[#191916]">
                  {activeInitiative.audience}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#654735]">
                  Cadence &amp; Access
                </div>
                <div className="mt-1 text-sm font-medium text-[#191916]">
                  {activeInitiative.cadence} · {activeInitiative.accessType}
                </div>
              </div>
              <div className="sm:col-span-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#654735]">
                  Eligibility
                </div>
                <div className="mt-1 text-sm text-[#524C44]">{activeInitiative.eligibility}</div>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#596344]">
                Key Member Outcomes
              </div>
              <ul className="space-y-2">
                {activeInitiative.outcomes.map((o) => (
                  <li key={o} className="flex items-center gap-2 text-sm text-[#191916]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#596344]" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  const target = activeInitiative.route;
                  const name = activeInitiative.name;
                  setActiveInitiative(null);
                  navigate(target, `Entering ${name}`);
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#191916]/22 px-5 text-xs font-semibold text-[#191916] hover:bg-[#E9DDC9]"
              >
                <span>Open Dedicated Page</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveInitiative(null);
                  navigate('/apply', 'Opening Application Portal');
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#343D2B] px-5 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
              >
                <span>Apply for This Track</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
