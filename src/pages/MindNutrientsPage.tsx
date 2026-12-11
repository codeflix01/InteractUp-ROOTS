import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, CheckCircle2, ExternalLink, Lock } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { StudioArtifact3D } from '../components/three/StudioArtifact3D';
import { useApp } from '../context/AppContext';
import { MEDIA_ASSETS, OFFICIAL_LINKS } from '../data/interactupData';

const TOPICS = [
  {
    id: 'valuations',
    spine: '01 · Financial Valuations',
    title: 'First-Principles Valuation & Unit Economics',
    format: 'Peer Case Sprint · 3 Weeks',
    summary:
      'Analyze real public and private company balance sheets, discounted cash flow logic, and customer acquisition payback periods without textbook jargon.',
    deliverable: '2-Page Investment & Valuation Memo reviewed by peers',
    syllabus: [
      'Reading income statements & cash-flow bridges like an operator',
      'Unit economics teardown: CAC, LTV, gross margin, and working capital',
      'Peer critique roundtable defending a real company valuation thesis',
    ],
  },
  {
    id: 'applied-ai',
    spine: '02 · Applied AI Workflows',
    title: 'Practical AI Toolchains & Workflow Design',
    format: 'Hands-On Lab · 2 Weeks',
    summary:
      'Move past surface prompting into structured research synthesis, document analysis, automated study workflows, and verifiable evaluation habits.',
    deliverable: 'Documented AI workflow playbook tested on a real student or business task',
    syllabus: [
      'Evaluating model reliability, hallucination traps, and verification checklists',
      'Structuring multi-step research and synthesis pipelines',
      'Building domain-specific templates for finance, design, and operations',
    ],
  },
  {
    id: 'strategy',
    spine: '03 · Business Strategy',
    title: 'Competitive Moats & Market Entry Teardowns',
    format: 'Boardroom Case Study · 3 Weeks',
    summary:
      'Dissect why high-growth brands win or stall across Indian and global markets through structured case frameworks and executive writing.',
    deliverable: 'Boardroom strategy deck presented in a 5-minute executive defense',
    syllabus: [
      'Mapping value chains, switching costs, and distribution advantages',
      'Pricing strategy experiments and consumer segmentation',
      'Defending strategic trade-offs during live peer Q&A',
    ],
  },
  {
    id: 'decision',
    spine: '04 · Systems & Reasoning',
    title: 'Mental Models & Structured Decision Making',
    format: 'Reading Circle · Ongoing',
    summary:
      'Develop clear probabilistic thinking, second-order consequence mapping, and concise executive writing grounded in real decisions.',
    deliverable: 'Monthly curated synthesis note archived in the Career Vault',
    syllabus: [
      'First-principles decomposition vs. reasoning by analogy',
      'Pre-mortems and assumption mapping for projects and careers',
      'Writing crisp one-page decision briefs',
    ],
  },
];

export const MindNutrientsPage: React.FC = () => {
  const { member, navigate } = useApp();
  const [selectedId, setSelectedId] = useState(TOPICS[0].id);
  const active = TOPICS.find((t) => t.id === selectedId) || TOPICS[0];

  const streakQualified = member.streakWeeks >= 4;

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="Mind Nutrients · Invite-Only Peer Library"
        title="Hard skills sharpened through"
        editorialAccent="peer rigor"
        subtitle="An invite-only learning studio within InteractUp dedicated to financial valuations, applied AI workflows, business strategy, and structured decision frameworks."
        breadcrumb="Mind Nutrients"
        parentRoute={{ label: 'Initiatives', route: '/initiatives' }}
        image={MEDIA_ASSETS.warmLibrary}
        rightSlot={
          <StudioArtifact3D
            variant="books"
            caption="Curated Curriculum Volumes · Interactive 3D"
          />
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-14 px-5 pt-14 sm:px-8 lg:px-12">
        {/* Interactive Sculptural Floating Books Library Selector */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
              Select a Learning Volume
            </div>
            <p className="text-sm text-[#524C44]">
              Inspect each curriculum spine to see how Mind Nutrients pairs peer accountability with
              real analytical outputs.
            </p>
            <div className="space-y-2.5 pt-2">
              {TOPICS.map((topic, idx) => {
                const isSelected = topic.id === active.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedId(topic.id)}
                    style={{
                      transform: isSelected ? 'translateX(8px)' : `translateX(${(idx % 2) * 3}px)`,
                    }}
                    className={`flex w-full items-center justify-between border px-5 py-4 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-[#343D2B] bg-[#343D2B] text-[#F6F1E7] shadow-md'
                        : 'border-[#191916]/14 bg-[#FBF8F2] text-[#191916] hover:border-[#596344] hover:bg-[#E9DDC9]/70'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <BookOpen
                        className={`h-4 w-4 ${isSelected ? 'text-[#E9DDC9]' : 'text-[#654735]'}`}
                      />
                      <span className="font-editorial text-lg tracking-wide">{topic.spine}</span>
                    </div>
                    <span
                      className={`text-[11px] ${
                        isSelected ? 'text-[#E9DDC9]/80' : 'text-[#654735]'
                      }`}
                    >
                      {topic.format}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Topic Deep Reading Room */}
          <div className="border border-[#191916]/14 bg-[#FBF8F2] p-6 sm:p-8 lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#596344]">
              {active.format}
            </div>
            <h2 className="mt-2 text-2xl font-light text-[#191916] sm:text-3xl">{active.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#524C44]">{active.summary}</p>

            <div className="mt-6 border-y border-[#191916]/12 py-5">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#654735]">
                Cohort Syllabus Modules
              </div>
              <ul className="mt-3 space-y-2.5">
                {active.syllabus.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm text-[#191916]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#596344]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#654735]">
                  Cohort Output Deliverable
                </div>
                <div className="mt-0.5 text-sm font-semibold text-[#191916]">
                  {active.deliverable}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      '/apply',
                      'Opening Mind Nutrients Nomination',
                      'Mind Nutrients (Invite / Nomination Inquiry)'
                    )
                  }
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#343D2B] px-5 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
                >
                  <span>Request Nomination</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href={OFFICIAL_LINKS.mindNutrients}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#191916]/20 bg-[#F6F1E7] px-4 text-xs font-semibold text-[#191916] hover:border-[#343D2B]"
                >
                  <span>Official Form</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contemporary Library Editorial Banner + Preserved Access Conditions */}
        <section className="grid grid-cols-1 gap-6 border border-[#191916]/14 bg-[#E9DDC9]/65 p-6 sm:p-8 lg:grid-cols-12">
          <div className="overflow-hidden border border-[#191916]/12 bg-[#D2C5AC] lg:col-span-4">
            <img
              src={MEDIA_ASSETS.warmLibrary}
              alt="Sunlit Mind Nutrients peer learning library"
              referrerPolicy="no-referrer"
              className="h-full min-h-[200px] w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center lg:col-span-8">
            <div className="max-w-xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#A34432]">
                <Lock className="h-3.5 w-3.5" />
                <span>Preserved Access Conditions · Invite-Only Track</span>
              </div>
              <h3 className="text-xl font-semibold text-[#191916]">
                How members qualify for Mind Nutrients
              </h3>
              <p className="text-sm leading-relaxed text-[#524C44]">
                To keep discussions high-signal, Mind Nutrients operates by invitation or
                nomination. Members qualify by maintaining a{' '}
                <strong className="text-[#191916]">4-week Certificate Streak</strong> in Fluency
                &amp; Weekend Sessions, completing a Live Project sprint, or receiving a Committee
                nomination.
              </p>
            </div>

            <div className="border border-[#191916]/14 bg-[#F6F1E7] p-5 sm:min-w-[250px]">
              <div className="text-xs font-medium text-[#654735]">Your Prototype Streak Status</div>
              <div className="mt-1 font-mono-tabular text-2xl font-semibold text-[#343D2B]">
                {member.streakWeeks} / 4 Weeks
              </div>
              <div className="mt-1 text-xs font-medium text-[#596344]">
                {streakQualified
                  ? 'Eligible for Nomination Inquiry'
                  : 'Complete 4 weeks in Communication Studio to qualify'}
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate(
                    streakQualified ? '/apply' : '/communication',
                    streakQualified ? 'Opening Nomination Portal' : 'Entering Communication Studio',
                    streakQualified ? 'Mind Nutrients (Invite / Nomination Inquiry)' : undefined
                  )
                }
                className="mt-3 text-xs font-semibold text-[#343D2B] underline decoration-[#A34432] underline-offset-4 hover:text-[#A34432]"
              >
                {streakQualified ? 'Submit Nomination Draft' : 'Build Streak in Speaker Booth'}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
