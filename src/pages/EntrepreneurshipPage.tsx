import React, { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, ExternalLink, Layers, Rocket, Users } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { StudioArtifact3D } from '../components/three/StudioArtifact3D';
import { useApp } from '../context/AppContext';
import { MEDIA_ASSETS, OFFICIAL_LINKS } from '../data/interactupData';

interface CofounderProfile {
  id: string;
  role: 'Engineering' | 'Product & Design' | 'Growth & GTM' | 'Finance & Ops';
  domain: string;
  headline: string;
  seeking: string;
  stage: string;
  hours: string;
}

const DEMO_COFOUNDERS: CofounderProfile[] = [
  {
    id: 'cf-1',
    role: 'Engineering',
    domain: 'EdTech & Student Tools',
    headline: 'Full-Stack CS Student building campus peer-study infrastructure (Prototype Profile)',
    seeking: 'Product & GTM co-founder with campus distribution experience',
    stage: 'Working MVP',
    hours: '10–12 hrs/week',
  },
  {
    id: 'cf-2',
    role: 'Product & Design',
    domain: 'Creator & Community Commerce',
    headline:
      'UX Designer & Blueprint Syndicate fellow designing vernacular portfolio tools (Prototype Profile)',
    seeking: 'Frontend / AI Engineer ready to ship a 14-day beta',
    stage: 'Validated Wireframes',
    hours: '8–10 hrs/week',
  },
  {
    id: 'cf-3',
    role: 'Growth & GTM',
    domain: 'D2C & Campus Consumer Brands',
    headline:
      'Campus Chapter coordinator with field research & B2C launch experience (Prototype Profile)',
    seeking: 'Operations or Technical co-founder for student logistics concept',
    stage: 'Discovery Interviews',
    hours: '6–8 hrs/week',
  },
  {
    id: 'cf-4',
    role: 'Finance & Ops',
    domain: 'FinTech & SME Tools',
    headline: 'Mind Nutrients analyst modeling SME invoicing & working-capital tools (Prototype Profile)',
    seeking: 'Full-stack builder interested in financial automation',
    stage: 'Problem Blueprint',
    hours: '8–10 hrs/week',
  },
];

const PROJECT_LAB_BRIEFS = [
  {
    id: 'pl-1',
    title: 'Open Campus Accessibility Audit Kit',
    track: 'Community Project Lab · Admin-Approved Track',
    rolesNeeded: '2 Researchers · 1 Designer · 1 Frontend Dev',
    summary:
      'Co-create a lightweight audit rubric helping partner colleges evaluate digital and physical event accessibility.',
  },
  {
    id: 'pl-2',
    title: 'Regional Language Speaking Warmup Deck',
    track: 'Community Project Lab · Admin-Approved Track',
    rolesNeeded: '3 Content Facilitators · 1 Educator',
    summary:
      'Translate InteractUp’s PREP speaking exercises into accessible starter booklets for first-generation college students.',
  },
];

export const EntrepreneurshipPage: React.FC = () => {
  const { navigate } = useApp();

  const [ventureName, setVentureName] = useState('');
  const [problemBrief, setProblemBrief] = useState('');
  const [checklist, setChecklist] = useState<string[]>(['interviews']);

  const [roleFilter, setRoleFilter] = useState<'All' | CofounderProfile['role']>('All');
  const [requestedIds, setRequestedIds] = useState<string[]>([]);

  const launchpadSteps = [
    { id: 'interviews', label: '15+ structured user discovery interviews completed' },
    { id: 'blueprint', label: 'One-page Blueprint Syndicate business model & risk map' },
    { id: 'beta', label: 'Campus beta test with 25+ early users' },
    { id: 'pitch', label: '5-minute Start-Up Group dry-run pitch deck ready' },
  ];

  const toggleCheck = (id: string) => {
    setChecklist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const readinessPct = Math.round((checklist.length / launchpadSteps.length) * 100);

  const filteredCofounders = useMemo(() => {
    if (roleFilter === 'All') return DEMO_COFOUNDERS;
    return DEMO_COFOUNDERS.filter((c) => c.role === roleFilter);
  }, [roleFilter]);

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="Entrepreneurship · Blueprint Syndicate & Start-Up Group"
        title="The Builder’s"
        editorialAccent="atelier"
        subtitle="Turn raw concepts into tested prototypes and ventures. Preserving InteractUp’s Blueprint Syndicate, Start-Up Group, Startup Launchpad, Co-Founder Matching, and Community Project Lab."
        breadcrumb="Entrepreneurship"
        parentRoute={{ label: 'Initiatives', route: '/initiatives' }}
        image={MEDIA_ASSETS.buildersWorkshop}
        rightSlot={
          <StudioArtifact3D
            variant="workbench"
            caption="Builder Prototype Workbench · Interactive 3D"
          />
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-16 px-5 pt-14 sm:px-8 lg:px-12">
        {/* Startup Launchpad */}
        <section className="arch-grid-light border border-[#191916]/14 bg-[#FBF8F2] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
                <Rocket className="h-3.5 w-3.5 text-[#A34432]" />
                <span>Startup Launchpad · Blueprint Syndicate</span>
              </div>
              <h2 className="text-2xl font-light text-[#191916] sm:text-3xl">
                Prepare your venture for Start-Up Group pitch days.
              </h2>
              <p className="text-sm leading-relaxed text-[#524C44]">
                Track your readiness across discovery, business modeling, campus beta testing, and
                pitch rehearsal before booking a mentor review.
              </p>

              <div className="space-y-3">
                <input
                  type="text"
                  value={ventureName}
                  onChange={(e) => setVentureName(e.target.value)}
                  placeholder="Working venture or project name..."
                  className="h-11 w-full border border-[#191916]/18 bg-[#F6F1E7] px-4 text-sm text-[#191916] placeholder:text-[#654735]/60 focus:border-[#343D2B] focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={problemBrief}
                  onChange={(e) => setProblemBrief(e.target.value)}
                  placeholder="Describe the concrete problem, target users, and your riskiest assumption..."
                  className="w-full border border-[#191916]/18 bg-[#F6F1E7] px-4 py-3 text-sm text-[#191916] placeholder:text-[#654735]/60 focus:border-[#343D2B] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between border border-[#191916]/12 bg-[#E9DDC9]/55 p-6 lg:col-span-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#343D2B]">
                    Launchpad Readiness
                  </span>
                  <span className="font-mono-tabular text-lg font-semibold text-[#A34432]">
                    {readinessPct}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden bg-[#D2C5AC]">
                  <div
                    className="h-full bg-[#343D2B] transition-all"
                    style={{ width: `${readinessPct}%` }}
                  />
                </div>

                <div className="space-y-2 pt-2">
                  {launchpadSteps.map((step) => {
                    const checked = checklist.includes(step.id);
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => toggleCheck(step.id)}
                        className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-xs font-medium transition-colors ${
                          checked
                            ? 'border-[#343D2B] bg-[#343D2B] text-[#F6F1E7]'
                            : 'border-[#191916]/14 bg-[#F6F1E7] text-[#191916] hover:border-[#596344]'
                        }`}
                      >
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            checked ? 'text-[#A4AD8E]' : 'text-[#654735]/40'
                          }`}
                        />
                        <span>{step.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#191916]/12 pt-4">
                <span className="text-xs text-[#524C44]">
                  {ventureName
                    ? `Drafting: ${ventureName}`
                    : 'Submit your blueprint to join the next incubation cycle.'}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        '/apply',
                        'Submitting Startup Launchpad Application',
                        'Blueprint Syndicate / Start-Up Group'
                      )
                    }
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#343D2B] px-5 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
                  >
                    <span>Apply to Start-Up Group</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={OFFICIAL_LINKS.startupPitch}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#191916]/20 bg-[#F6F1E7] px-4 text-xs font-semibold text-[#191916] hover:border-[#343D2B]"
                  >
                    <span>Official Pitch Form</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Co-Founder Matching (Prototype Directory clearly labeled) */}
        <section className="space-y-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#191916]/12 pb-5 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
                <Users className="h-3.5 w-3.5" />
                <span>Co-Founder Matching · Prototype Directory</span>
              </div>
              <h2 className="mt-1 text-2xl font-light text-[#191916]">
                Find complementary builders across InteractUp campuses.
              </h2>
            </div>

            <div className="flex flex-wrap gap-1 border border-[#191916]/12 bg-[#E9DDC9]/75 p-1">
              {(
                ['All', 'Engineering', 'Product & Design', 'Growth & GTM', 'Finance & Ops'] as const
              ).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRoleFilter(r)}
                  className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    roleFilter === r
                      ? 'bg-[#343D2B] text-[#F6F1E7]'
                      : 'text-[#524C44] hover:bg-[#F6F1E7] hover:text-[#191916]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredCofounders.map((cf) => {
              const requested = requestedIds.includes(cf.id);
              return (
                <div
                  key={cf.id}
                  className="flex flex-col justify-between border border-[#191916]/12 bg-[#FBF8F2] p-6"
                >
                  <div className="space-y-2.5">
                    <div className="text-xs text-[#654735]">
                      <span className="font-semibold text-[#A34432]">{cf.role}</span> · {cf.domain}{' '}
                      · {cf.stage}
                    </div>
                    <h3 className="text-base font-semibold text-[#191916]">{cf.headline}</h3>
                    <p className="text-xs leading-relaxed text-[#524C44]">
                      <span className="font-semibold text-[#343D2B]">Looking for: </span>
                      {cf.seeking}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#191916]/10 pt-4">
                    <span className="text-xs font-medium text-[#654735]">{cf.hours}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setRequestedIds((prev) =>
                          prev.includes(cf.id) ? prev : [...prev, cf.id]
                        )
                      }
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                        requested
                          ? 'border border-[#596344] bg-[#E9DDC9] text-[#343D2B]'
                          : 'bg-[#343D2B] text-[#F6F1E7] hover:bg-[#596344]'
                      }`}
                    >
                      {requested ? 'Intro Requested (Demo)' : 'Request Mutual Intro'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Innovation: Community Project Lab */}
        <section className="border border-[#191916]/14 bg-[#E9DDC9]/60 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
            <Layers className="h-3.5 w-3.5" />
            <span>Community Project Lab</span>
          </div>
          <h2 className="mt-2 text-2xl font-light text-[#191916]">
            Administrator-approved collaborative student builds.
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {PROJECT_LAB_BRIEFS.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between border border-[#191916]/12 bg-[#F6F1E7] p-5"
              >
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#596344]">{p.track}</div>
                  <h3 className="text-base font-semibold text-[#191916]">{p.title}</h3>
                  <p className="text-xs leading-relaxed text-[#524C44]">{p.summary}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#191916]/10 pt-3 text-xs">
                  <span className="text-[#654735]">{p.rolesNeeded}</span>
                  <button
                    type="button"
                    onClick={() => navigate('/apply', `Applying for ${p.title}`)}
                    className="font-semibold text-[#343D2B] hover:text-[#A34432]"
                  >
                    Join Sprint →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
