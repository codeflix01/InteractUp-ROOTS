import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Calendar,
  Download,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { useApp } from '../context/AppContext';
import { MEDIA_ASSETS, OPPORTUNITIES, OpportunityItem } from '../data/interactupData';

const PILLAR_TO_TRACK: Record<string, string> = {
  Learn: 'Fluency & Weekend Sessions Cohort',
  Lead: 'Core Student Community Membership',
  Build: 'Blueprint Syndicate / Start-Up Group',
  Collaborate: 'InteractUp Professionals Circle',
  'Create Impact': 'InteractUp International Delegation',
};

function trackForOpportunity(opp: OpportunityItem): string {
  if (opp.initiative === 'Mind Nutrients') return 'Mind Nutrients (Invite / Nomination Inquiry)';
  if (opp.initiative === 'InteractUp International') return 'InteractUp International Delegation';
  return PILLAR_TO_TRACK[opp.pillar] || 'Core Student Community Membership';
}

const CATEGORIES: Array<'All' | OpportunityItem['category']> = [
  'All',
  'Competition',
  'Live Project',
  'Speaking',
  'Leadership',
  'Fellowship',
  'Global',
];

function downloadIcsCalendar(items: OpportunityItem[]) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//InteractUp ROOTS//Opportunity Calendar//EN',
  ];
  items.forEach((item) => {
    const dt = item.isoDate.replace(/-/g, '');
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${item.id}@interactup-roots`);
    lines.push(`DTSTART;VALUE=DATE:${dt}`);
    lines.push(`SUMMARY:${item.title}`);
    lines.push(`DESCRIPTION:${item.summary.replace(/,/g, '\\,')} (${item.initiative})`);
    lines.push(`URL:${item.officialUrl}`);
    lines.push('END:VEVENT');
  });
  lines.push('END:VCALENDAR');

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'interactup-roots-opportunities.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const OpportunitiesPage: React.FC = () => {
  const { member, toggleBookmark, navigate } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | OpportunityItem['category']>('All');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  // Opportunity Matchmaker state
  const [interest, setInterest] = useState<
    'Debate & Speaking' | 'Startups & Tech' | 'Research & Strategy' | 'Leadership & Social'
  >('Debate & Speaking');
  const [maxHours, setMaxHours] = useState<'Weekend / Light' | '2–3 hrs/week' | '4–6 hrs/week'>(
    '2–3 hrs/week'
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return OPPORTUNITIES.filter((opp) => {
      if (category !== 'All' && opp.category !== category) return false;
      if (onlyBookmarked && !member.bookmarkedOpportunities.includes(opp.id)) return false;
      if (q) {
        const hay = `${opp.title} ${opp.initiative} ${opp.summary} ${opp.skills.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, category, onlyBookmarked, member.bookmarkedOpportunities]);

  const matchmakerResults = useMemo(() => {
    return OPPORTUNITIES.map((opp) => {
      let score = 60;
      const reasons: string[] = [];

      if (
        interest === 'Debate & Speaking' &&
        (opp.category === 'Speaking' || opp.category === 'Competition')
      ) {
        score += 28;
        reasons.push('Directly strengthens speaking & critical argumentation');
      }
      if (
        interest === 'Startups & Tech' &&
        (opp.initiative === 'Blueprint Syndicate' || opp.category === 'Live Project')
      ) {
        score += 28;
        reasons.push('Hands-on execution & product building track');
      }
      if (
        interest === 'Research & Strategy' &&
        (opp.category === 'Fellowship' || opp.category === 'Live Project')
      ) {
        score += 28;
        reasons.push('Analytical rigor in valuation, AI, or market sprints');
      }
      if (
        interest === 'Leadership & Social' &&
        (opp.category === 'Leadership' || opp.category === 'Global')
      ) {
        score += 28;
        reasons.push('High-impact campus chapter or civic leadership');
      }

      if (
        maxHours === 'Weekend / Light' &&
        (opp.timeCommitment === 'Weekend Event' || opp.timeCommitment === '15–60 mins')
      ) {
        score += 10;
        reasons.push(`Fits your ${maxHours} schedule`);
      } else if (maxHours === '2–3 hrs/week' && opp.timeCommitment === '2–3 hrs/week') {
        score += 10;
        reasons.push('Matches your 2–3 hrs/week cadence');
      } else if (maxHours === '4–6 hrs/week' && opp.timeCommitment === '4–6 hrs/week') {
        score += 10;
        reasons.push('Matches deep weekly commitment');
      }

      if (reasons.length === 0) reasons.push(`Connected to ${opp.pillar} pillar (${opp.mode})`);
      return { opp, score: Math.min(98, score), reasons };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [interest, maxHours]);

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="Opportunity Arena · Competitions, Projects & Fellowships"
        title="Discover real"
        editorialAccent="opportunities"
        subtitle="Explore national competitions like Signal, weekend speaking cohorts, live industry sprints, campus leadership chapters, and international delegations—with Opportunity Matchmaker and exportable Calendar."
        breadcrumb="Opportunities"
        image={MEDIA_ASSETS.debateForum}
        imageCaption="National debate, fellowship, and live-project cycles across InteractUp"
        actions={
          <button
            type="button"
            onClick={() => downloadIcsCalendar(filtered.length ? filtered : OPPORTUNITIES)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
          >
            <Download className="h-4 w-4" />
            <span>Export Opportunity Calendar (.ics)</span>
          </button>
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-14 px-5 pt-12 sm:px-8 lg:px-12">
        {/* Opportunity Matchmaker Editorial Console */}
        <section className="border border-[#191916]/14 bg-[#E9DDC9]/70 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#A34432]" />
                <span>Opportunity Matchmaker</span>
              </div>
              <h2 className="text-2xl font-light text-[#191916]">
                Explainable recommendations matched to your{' '}
                <span className="font-editorial italic text-[#654735]">schedule</span>.
              </h2>
              <div className="space-y-3 pt-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#524C44]">
                    Primary Focus
                  </label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value as typeof interest)}
                    className="h-10 w-full border border-[#191916]/18 bg-[#FBF8F2] px-3 text-xs text-[#191916] focus:border-[#343D2B] focus:outline-none"
                  >
                    <option>Debate & Speaking</option>
                    <option>Startups & Tech</option>
                    <option>Research & Strategy</option>
                    <option>Leadership & Social</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#524C44]">
                    Available Time
                  </label>
                  <select
                    value={maxHours}
                    onChange={(e) => setMaxHours(e.target.value as typeof maxHours)}
                    className="h-10 w-full border border-[#191916]/18 bg-[#FBF8F2] px-3 text-xs text-[#191916] focus:border-[#343D2B] focus:outline-none"
                  >
                    <option>Weekend / Light</option>
                    <option>2–3 hrs/week</option>
                    <option>4–6 hrs/week</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-8">
              {matchmakerResults.map(({ opp, score, reasons }) => (
                <div
                  key={opp.id}
                  className="flex flex-col justify-between border border-[#191916]/12 bg-[#FBF8F2] p-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between border-b border-[#191916]/10 pb-2 text-xs">
                      <span className="text-[#654735]">{opp.category}</span>
                      <span className="font-mono-tabular font-semibold text-[#343D2B]">
                        {score}% Fit
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold leading-snug text-[#191916]">
                      {opp.title}
                    </h3>
                    <ul className="space-y-1 text-[11px] leading-relaxed text-[#524C44]">
                      {reasons.map((r) => (
                        <li key={r}>· {r}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#191916]/10 pt-3">
                    <span className="text-[11px] text-[#654735]">{opp.timeCommitment}</span>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/apply', `Applying for ${opp.title}`, trackForOpportunity(opp))
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#A34432] transition-colors hover:text-[#191916]"
                    >
                      <span>Apply</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Search & Filter Toolbar */}
        <section className="space-y-6">
          <div className="flex flex-col gap-4 border-b border-[#191916]/12 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative max-w-md flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#654735]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search opportunities, skills, or initiatives..."
                aria-label="Search opportunities"
                className="h-11 w-full border border-[#191916]/18 bg-[#FBF8F2] pl-10 pr-4 text-sm text-[#191916] placeholder:text-[#654735]/60 focus:border-[#343D2B] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-1 border border-[#191916]/12 bg-[#E9DDC9]/70 p-1">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      category === c
                        ? 'bg-[#343D2B] text-[#F6F1E7]'
                        : 'text-[#524C44] hover:text-[#191916]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setOnlyBookmarked((v) => !v)}
                className={`inline-flex h-10 items-center gap-1.5 border px-3.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  onlyBookmarked
                    ? 'border-[#343D2B] bg-[#343D2B] text-[#F6F1E7]'
                    : 'border-[#191916]/18 bg-[#FBF8F2] text-[#191916] hover:border-[#343D2B]'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>Saved ({member.bookmarkedOpportunities.length})</span>
              </button>
            </div>
          </div>

          {/* Opportunity Cards */}
          {filtered.length === 0 ? (
            <div className="border border-[#191916]/12 bg-[#FBF8F2] p-12 text-center text-sm text-[#524C44]">
              No opportunities match your current search or filter. Try clearing filters to view all active tracks.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filtered.map((opp) => {
                const saved = member.bookmarkedOpportunities.includes(opp.id);
                return (
                  <article
                    key={opp.id}
                    className="flex flex-col justify-between border border-[#191916]/12 bg-[#FBF8F2] p-6 transition-colors hover:border-[#343D2B]/55"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="text-xs text-[#654735]">
                          <span className="font-semibold text-[#596344]">{opp.category}</span>
                          <span className="mx-2">·</span>
                          <span>{opp.initiative}</span>
                          <span className="mx-2">·</span>
                          <span>{opp.mode}</span>
                          {opp.isPrototypeListing && (
                            <>
                              <span className="mx-2">·</span>
                              <span className="text-[#A34432]">Prototype Cycle</span>
                            </>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleBookmark(opp.id)}
                          aria-label={saved ? `Remove ${opp.title} bookmark` : `Bookmark ${opp.title}`}
                          className={`p-1.5 transition-colors ${
                            saved
                              ? 'text-[#A34432]'
                              : 'text-[#654735]/55 hover:text-[#191916]'
                          }`}
                        >
                          <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      <h3 className="text-lg font-medium text-[#191916]">{opp.title}</h3>
                      <p className="text-sm leading-relaxed text-[#524C44]">{opp.summary}</p>

                      <div className="space-y-1.5 pt-2 text-xs text-[#524C44]">
                        <div>
                          <span className="font-medium text-[#191916]">Eligibility: </span>
                          {opp.eligibility}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#654735]">
                          <span className="inline-flex items-center gap-1 font-medium text-[#191916]">
                            <Calendar className="h-3.5 w-3.5 text-[#596344]" />
                            {opp.deadline}
                          </span>
                          <span>·</span>
                          <span>{opp.timeCommitment}</span>
                          <span>·</span>
                          <span>{opp.skills.join(' / ')}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#191916]/10 pt-4">
                      <a
                        href={opp.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#654735] underline decoration-[#654735]/40 underline-offset-4 hover:text-[#191916]"
                      >
                        Official interactup.in Details
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          navigate('/apply', `Applying for ${opp.title}`, trackForOpportunity(opp))
                        }
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#343D2B] px-4 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
                      >
                        <span>Start Application</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
