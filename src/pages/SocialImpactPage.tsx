import React, { useState } from 'react';
import { CheckCircle2, Clock, Download, HeartHandshake } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { useApp } from '../context/AppContext';
import {
  IMPACT_IN_15_MISSIONS,
  MEDIA_ASSETS,
  VERIFIED_METRICS,
} from '../data/interactupData';

export const SocialImpactPage: React.FC = () => {
  const { member, toggleMissionComplete } = useApp();
  const [durationFilter, setDurationFilter] = useState<'All' | 15 | 30 | 60>('All');

  const missions =
    durationFilter === 'All'
      ? IMPACT_IN_15_MISSIONS
      : IMPACT_IN_15_MISSIONS.filter((m) => m.duration === durationFilter);

  const exportImpactReport = () => {
    const report = `# InteractUp ROOTS — Digital Impact Report (Public Summary)

## Verified Organizational Footprint
${VERIFIED_METRICS.map((m) => `- ${m.value} ${m.label}`).join('\n')}

## Guiding Philosophy
Accelerating Potential · Development & Happiness

## Core Civic & Social Pillars (InteractUp Social)
1. Foundational communication & confidence mentorship for local school students.
2. Connect Circle peer mental-wellness and anti-isolation small groups.
3. Micro-volunteering pathways (Impact in 15) enabling busy university students to contribute meaningfully in 15, 30, or 60-minute blocks.

## Your Prototype Workspace Contribution
- Completed Micro-Missions: ${member.completedMissions.length} of ${IMPACT_IN_15_MISSIONS.length}
- Speaking Sessions Logged: ${member.speakerAttempts.length}
- Active Weekend Streak: ${member.streakWeeks} weeks

---
Official Website: https://interactup.in/
Note: Public organizational counts reflect verified InteractUp figures; individual workspace metrics reflect local prototype participation.`;

    const blob = new Blob([report], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'interactup-digital-impact-report.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="InteractUp Social · Human-Centered Civic Impact"
        title="Leadership measured by"
        editorialAccent="who we lift"
        subtitle="InteractUp Social channels youth communication and leadership capabilities into grassroots educational support, school workshops, and accessible Impact in 15 micro-volunteering."
        breadcrumb="Social Impact"
        image={MEDIA_ASSETS.socialImpact}
        imageCaption="Community learning mentorship · Grassroots educational outreach"
        actions={
          <button
            type="button"
            onClick={exportImpactReport}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
          >
            <Download className="h-4 w-4" />
            <span>Export Digital Impact Report</span>
          </button>
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-16 px-5 pt-14 sm:px-8 lg:px-12">
        {/* Field Journal: Impact in 15 Micro-Volunteering */}
        <section className="border border-[#191916]/12 bg-[#FBF8F2] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#191916]/12 pb-6 md:flex-row md:items-end">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                <Clock className="h-3.5 w-3.5 text-[#A34432]" />
                <span>Impact in 15 · Micro-Volunteering Missions</span>
              </div>
              <h2 className="text-2xl font-light text-[#191916] sm:text-3xl">
                Meaningful service that fits{' '}
                <span className="font-editorial italic text-[#654735]">between classes</span>.
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[#524C44]">
                Pick a 15, 30, or 60-minute mission. Completed missions automatically appear inside your Proof of Potential portfolio in the Member Portal.
              </p>
            </div>

            <div className="flex gap-1 border border-[#191916]/14 bg-[#E9DDC9]/75 p-1">
              {(['All', 15, 30, 60] as const).map((d) => (
                <button
                  key={String(d)}
                  type="button"
                  onClick={() => setDurationFilter(d)}
                  className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    durationFilter === d
                      ? 'bg-[#343D2B] text-[#F6F1E7]'
                      : 'text-[#524C44] hover:text-[#191916]'
                  }`}
                >
                  {d === 'All' ? 'All Durations' : `${d} min`}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {missions.map((m) => {
              const completed = member.completedMissions.includes(m.id);
              return (
                <div
                  key={m.id}
                  className={`flex flex-col justify-between border p-6 transition-colors ${
                    completed
                      ? 'border-[#343D2B] bg-[#E9DDC9]/65'
                      : 'border-[#191916]/12 bg-[#F6F1E7]/70 hover:border-[#654735]/45'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-[#191916]/10 pb-2.5 text-xs">
                      <span className="font-mono-tabular font-semibold text-[#A34432]">
                        {m.duration} Minutes
                      </span>
                      <span className="text-[#654735]">{m.domain}</span>
                    </div>
                    <h3 className="text-base font-medium text-[#191916]">{m.title}</h3>
                    <p className="text-xs leading-relaxed text-[#524C44]">{m.description}</p>
                    <div className="border-t border-[#191916]/8 pt-2.5 text-[11px] text-[#654735]">
                      <span className="font-semibold text-[#191916]">Deliverable:</span>{' '}
                      {m.deliverable}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleMissionComplete(m.id)}
                    className={`mt-6 inline-flex h-10 w-full items-center justify-center gap-2 text-xs font-semibold transition-colors ${
                      completed
                        ? 'border border-[#343D2B] bg-[#FBF8F2] text-[#343D2B]'
                        : 'bg-[#343D2B] text-[#F6F1E7] hover:bg-[#596344]'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      {completed ? 'Logged in Proof of Potential' : 'Complete Mission (Prototype)'}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Documentary Evidence Dossier: Digital Impact Report */}
        <section className="grid grid-cols-1 items-center gap-10 border border-[#191916]/14 bg-[#E9DDC9]/70 p-6 sm:p-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
              <HeartHandshake className="h-4 w-4 text-[#A34432]" />
              <span>Digital Impact Report · Verified Footprint</span>
            </div>
            <h2 className="text-2xl font-light text-[#191916] sm:text-3xl">
              Transparent, evidence-grounded youth empowerment.
            </h2>
            <p className="text-sm leading-relaxed text-[#524C44]">
              InteractUp publishes verified ecosystem milestones without inflated vanity projections. Download the accessible Markdown impact brief to share with faculty advisors, CSR reviewers, or student councils.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-2">
              {VERIFIED_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="border border-[#191916]/12 bg-[#FBF8F2] p-4"
                >
                  <div className="font-mono-tabular text-2xl font-semibold text-[#191916]">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs text-[#654735]">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="border border-[#191916]/14 bg-[#FBF8F2] p-2.5">
              <div className="aspect-[4/3] overflow-hidden bg-[#D2C5AC]">
                <img
                  src={MEDIA_ASSETS.socialImpact}
                  alt="Student volunteers mentoring school learners in an open stone courtyard"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-1 pt-2.5 text-[11px] text-[#654735]">
                Field Chronicle · Verified ecosystem footprint published alongside prototype micro-volunteering totals.
              </figcaption>
            </figure>
          </div>
        </section>
      </div>
    </div>
  );
};
