import React, { useState } from 'react';
import { ArrowUpRight, Briefcase, CheckCircle2, Download, ExternalLink } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { useApp } from '../context/AppContext';
import { MEDIA_ASSETS, OFFICIAL_LINKS } from '../data/interactupData';

const COLLAB_SERVICES = [
  {
    id: 'campus-activation',
    name: 'Campus Activation',
    deliverable:
      'Multi-campus experiential workshops, product sampling, and student ambassador sprints',
  },
  {
    id: 'market-research',
    name: 'Market Research',
    deliverable:
      'Pan-India Gen-Z primary interviews, structured survey audits, and insight synthesis decks',
  },
  {
    id: 'corporate-audits',
    name: 'Corporate Audits',
    deliverable: 'Structured student-led UX, retail, and campus-brand perception field audits',
  },
  {
    id: 'student-challenges',
    name: 'Student Challenges',
    deliverable:
      'Branded national case competitions, hackathons, or innovation sprints with talent scouting',
  },
  {
    id: 'social-initiatives',
    name: 'Social Initiatives',
    deliverable: 'Co-branded educational outreach and civic impact drives via InteractUp Social',
  },
];

export const CompaniesPage: React.FC = () => {
  const { navigate } = useApp();

  const [brandName, setBrandName] = useState('Partner Organization');
  const [objective, setObjective] = useState('Youth Market Insights & Campus Brand Trust');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'market-research',
    'campus-activation',
  ]);
  const [campusesCount, setCampusesCount] = useState(12);
  const [timelineWeeks, setTimelineWeeks] = useState(6);
  const [budgetTier, setBudgetTier] = useState('Pilot Tier (Custom Scoping)');
  const [customNotes, setCustomNotes] = useState(
    'Focus on tier-1 and tier-2 engineering & business campuses with weekly insight checkpoints.'
  );

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const activeServices = COLLAB_SERVICES.filter((s) => selectedServices.includes(s.id));

  const generatedProposal = `# InteractUp × ${brandName} — Collaboration Proposal (Editable Draft)

## Campaign Objective
${objective}

## Selected Collaboration Pillars (${activeServices.length})
${activeServices.map((s, i) => `${i + 1}. ${s.name}: ${s.deliverable}`).join('\n')}

## Scope & Planning Assumptions
- Target Reach: Up to ${campusesCount} partner campuses (within InteractUp's 45+ campus network)
- Execution Timeline: ${timelineWeeks} weeks from scoping sign-off
- Budget / Resource Assumption: ${budgetTier} (final commercial/CSR terms confirmed directly with InteractUp leadership)

## Proposed Deliverables
- Dedicated student-support R&D & project lead oversight
- Mid-sprint checkpoint deck & verified field audit documentation
- Final executive readout presentation & impact summary

## Custom Notes
${customNotes}

---
Note: This editable draft is generated in the InteractUp ROOTS Collaboration Studio prototype. To initiate an official partnership, reach InteractUp via https://interactup.in/ or our Centralized Application Portal.`;

  const downloadProposal = () => {
    const blob = new Blob([generatedProposal], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `interactup-brand-collaboration-${brandName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="Companies · Executive Collaboration Studio"
        title="Partner with India’s most engaged"
        editorialAccent="youth network"
        subtitle="Access structured corporate audits, pan-India student market research, campus activations, and national innovation challenges—executed with rigor across 45+ campuses."
        breadcrumb="Companies"
        image={MEDIA_ASSETS.mentorshipLounge}
        imageCaption="Executive Mentorship & Industry Scoping Lounge"
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                navigate(
                  '/apply',
                  'Opening Corporate Collaboration Inquiry',
                  'Corporate Collaboration / Market Research'
                )
              }
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
            >
              <span>Schedule Scoping Discussion</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={OFFICIAL_LINKS.collaborations}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#191916]/20 bg-[#FBF8F2] px-5 text-xs font-semibold text-[#191916] hover:border-[#343D2B]"
            >
              <span>Official Collaborations</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-16 px-5 pt-14 sm:px-8 lg:px-12">
        {/* Innovation: Brand Impact Simulator */}
        <section className="border border-[#191916]/14 bg-[#E9DDC9]/60 p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Configuration Controls */}
            <div className="space-y-6 lg:col-span-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>Brand Impact Simulator</span>
                </div>
                <h2 className="mt-1.5 text-2xl font-light text-[#191916] sm:text-3xl">
                  Configure your collaboration &amp; generate an editable proposal.
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#343D2B]">
                    Company / Brand Name
                  </label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="h-10 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3 text-xs text-[#191916] focus:border-[#343D2B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#343D2B]">
                    Primary Objective
                  </label>
                  <input
                    type="text"
                    value={objective}
                    onChange={(e) => setObjective(e.target.value)}
                    className="h-10 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3 text-xs text-[#191916] focus:border-[#343D2B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#343D2B]">
                  Collaboration Tracks
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {COLLAB_SERVICES.map((svc) => {
                    const active = selectedServices.includes(svc.id);
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => toggleService(svc.id)}
                        className={`flex items-center justify-between border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#343D2B] bg-[#343D2B] text-[#F6F1E7]'
                            : 'border-[#191916]/14 bg-[#F6F1E7] text-[#191916] hover:border-[#596344]'
                        }`}
                      >
                        <span>{svc.name}</span>
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-[#A4AD8E]' : 'text-[#654735]/35'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <div className="mb-1 flex justify-between text-xs text-[#524C44]">
                    <span>Target Campuses</span>
                    <span className="font-mono-tabular font-semibold text-[#191916]">
                      {campusesCount} campuses
                    </span>
                  </div>
                  <input
                    type="range"
                    min={3}
                    max={45}
                    value={campusesCount}
                    onChange={(e) => setCampusesCount(Number(e.target.value))}
                    className="w-full accent-[#343D2B]"
                  />
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-xs text-[#524C44]">
                    <span>Execution Timeline</span>
                    <span className="font-mono-tabular font-semibold text-[#191916]">
                      {timelineWeeks} weeks
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={16}
                    value={timelineWeeks}
                    onChange={(e) => setTimelineWeeks(Number(e.target.value))}
                    className="w-full accent-[#343D2B]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#343D2B]">
                  Budget / CSR Assumption
                </label>
                <select
                  value={budgetTier}
                  onChange={(e) => setBudgetTier(e.target.value)}
                  className="h-10 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3 text-xs text-[#191916]"
                >
                  <option>Pilot Tier (Custom Scoping)</option>
                  <option>Regional Multi-Campus Sprint</option>
                  <option>National Flagship Challenge / CSR Grant</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#343D2B]">
                  Editable Scope Notes
                </label>
                <textarea
                  rows={2}
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  className="w-full border border-[#191916]/18 bg-[#F6F1E7] px-3 py-2 text-xs text-[#191916] focus:border-[#343D2B] focus:outline-none"
                />
              </div>
            </div>

            {/* Editable Proposal Document */}
            <div className="flex flex-col justify-between border border-[#191916]/14 bg-[#F6F1E7] p-6 lg:col-span-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#596344]">
                    Generated Partnership Proposal
                  </span>
                  <span className="text-xs font-medium text-[#654735]">Ready to Export</span>
                </div>
                <pre className="max-h-[450px] overflow-y-auto whitespace-pre-wrap border border-[#191916]/10 bg-[#FBF8F2] p-5 font-sans text-xs leading-relaxed text-[#191916]">
                  {generatedProposal}
                </pre>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#191916]/12 pt-4">
                <button
                  type="button"
                  onClick={downloadProposal}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#343D2B] px-5 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Proposal (.md)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      '/apply',
                      'Submitting Corporate Partnership Brief',
                      'Corporate Collaboration / Market Research'
                    )
                  }
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#191916]/22 px-4 text-xs font-semibold text-[#191916] hover:bg-[#E9DDC9]"
                >
                  <span>Send to Collaboration Desk</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
