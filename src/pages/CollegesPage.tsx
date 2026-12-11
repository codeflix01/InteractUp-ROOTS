import React, { useState } from 'react';
import { ArrowUpRight, Building2, CheckCircle2, Download, ExternalLink } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { StudioArtifact3D } from '../components/three/StudioArtifact3D';
import { useApp } from '../context/AppContext';
import { MEDIA_ASSETS, OFFICIAL_LINKS } from '../data/interactupData';

const CAMPUS_MODULES = [
  {
    id: 'fluency-lab',
    name: 'Weekly Fluency & Debate Arena',
    duration: 'Semester-Long',
    summary:
      'JAM, Turncoat debate, and 30-Second Speaker Booth diagnostics run directly with student moderators.',
  },
  {
    id: 'immersion',
    name: '2-Day University Immersion Bootcamp',
    duration: '2 Days On-Campus',
    summary:
      'High-energy experiential leadership, mock-press, and career-readiness intensive tailored to freshmen or final-year cohorts.',
  },
  {
    id: 'live-projects',
    name: 'Applied Live Industry Projects Track',
    duration: '6 Weeks',
    summary:
      'Cross-functional student teams execute authentic market research and strategy sprints with deliverable reviews.',
  },
  {
    id: 'entrepreneurship',
    name: 'Blueprint Syndicate Campus Incubator',
    duration: '8 Weeks',
    summary: 'Ideation-to-prototype startup lab culminating in a campus pitch showcase.',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn Personal Branding & Career Vault',
    duration: '2 Workshops',
    summary: 'Structured proof-of-work profile workshops improving internship and placement readiness.',
  },
  {
    id: 'connect-social',
    name: 'Connect Circle & InteractUp Social Chapter',
    duration: 'Ongoing',
    summary: 'Peer mental-wellness circles paired with local school educational outreach drives.',
  },
];

export const CollegesPage: React.FC = () => {
  const { navigate } = useApp();
  const [institutionName, setInstitutionName] = useState('Partner University / College');
  const [cohortSize, setCohortSize] = useState('150–300 Students');
  const [termFormat, setTermFormat] = useState('Full Semester Official Chapter');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'fluency-lab',
    'immersion',
    'linkedin',
  ]);

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const chosenList = CAMPUS_MODULES.filter((m) => selectedModules.includes(m.id));

  const proposalText = `# InteractUp Campus Collaboration Proposal (Draft)

Institution: ${institutionName}
Format: ${termFormat}
Expected Student Cohort: ${cohortSize}

## Selected InteractUp Offerings (${chosenList.length} Modules)
${chosenList.map((m, i) => `${i + 1}. ${m.name} (${m.duration}) — ${m.summary}`).join('\n')}

## Institutional Governance & Outcomes
- Co-managed with InteractUp's Institutional & Campus Collaborations Committee (45+ campus network).
- Measurable student outcomes across communication fluency, live project proof-of-work, and peer well-being (Development & Happiness).
- Next Step: Submit official institutional inquiry at https://interactup.in/ or via the Centralized Application Portal.`;

  const downloadProposal = () => {
    const blob = new Blob([proposalText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `interactup-campus-blueprint-${institutionName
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
        kicker="Colleges · Campus of Tomorrow · 45+ Campuses"
        title="Build a living ecosystem inside"
        editorialAccent="your campus"
        subtitle="Partner with InteractUp to launch official college chapters, multi-day university immersion programs, and structured student-development pathways."
        breadcrumb="Colleges"
        image={MEDIA_ASSETS.portalCampus}
        rightSlot={
          <StudioArtifact3D
            variant="campus"
            caption="Architectural Campus Pavilion · Interactive 3D"
          />
        }
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                navigate(
                  '/apply',
                  'Opening College Partnership Inquiry',
                  'Official College Chapter & Immersion MoU'
                )
              }
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
            >
              <span>Request Official Chapter MoU</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={OFFICIAL_LINKS.immersion}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#191916]/20 bg-[#FBF8F2] px-5 text-xs font-semibold text-[#191916] hover:border-[#343D2B]"
            >
              <span>Official Immersion Page</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-16 px-5 pt-14 sm:px-8 lg:px-12">
        {/* Three Core Institutional Pillars */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              num: '01',
              title: 'Official College Chapters',
              desc: 'Student-led campus hubs mentored by InteractUp’s national committees, hosting weekly speaking arenas, debates, and Connect Circles.',
            },
            {
              num: '02',
              title: 'University Immersion Programs',
              desc: 'Experiential multi-day campus intensives covering stage confidence, structured reasoning, mock press, and career storytelling.',
            },
            {
              num: '03',
              title: 'National Delegations & Field R&D',
              desc: 'Direct institutional pathways into Signal national debates, pan-India student research sprints, and international youth forums.',
            },
          ].map((item) => (
            <div
              key={item.num}
              className="space-y-3 border border-[#191916]/12 bg-[#FBF8F2] p-6"
            >
              <div className="font-mono-tabular text-xs font-semibold text-[#A34432]">{item.num}</div>
              <h2 className="text-xl font-semibold text-[#191916]">{item.title}</h2>
              <p className="text-sm leading-relaxed text-[#524C44]">{item.desc}</p>
            </div>
          ))}
        </section>

        {/* Innovation: Campus Experience Builder */}
        <section className="border border-[#191916]/14 bg-[#E9DDC9]/60 p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
                  <Building2 className="h-3.5 w-3.5" />
                  <span>Campus Experience Builder</span>
                </div>
                <h2 className="mt-1.5 text-2xl font-light text-[#191916] sm:text-3xl">
                  Configure your custom student-development program.
                </h2>
                <p className="mt-1.5 text-sm text-[#524C44]">
                  Combine verified InteractUp offerings into a downloadable semester blueprint for
                  Deans, Placement Cells, or Student Councils.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#343D2B]">
                    Institution Name
                  </label>
                  <input
                    type="text"
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    className="h-10 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3 text-xs text-[#191916] focus:border-[#343D2B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#343D2B]">
                    Cohort Size
                  </label>
                  <select
                    value={cohortSize}
                    onChange={(e) => setCohortSize(e.target.value)}
                    className="h-10 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3 text-xs text-[#191916]"
                  >
                    <option>50–150 Students</option>
                    <option>150–300 Students</option>
                    <option>300–800+ Campus-Wide</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#343D2B]">
                    Engagement Horizon
                  </label>
                  <select
                    value={termFormat}
                    onChange={(e) => setTermFormat(e.target.value)}
                    className="h-10 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3 text-xs text-[#191916]"
                  >
                    <option>Full Semester Official Chapter</option>
                    <option>2-Day Immersion Intensive</option>
                    <option>Annual Academic Partnership</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CAMPUS_MODULES.map((m) => {
                  const active = selectedModules.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleModule(m.id)}
                      className={`flex flex-col justify-between border p-4 text-left transition-colors ${
                        active
                          ? 'border-[#343D2B] bg-[#343D2B] text-[#F6F1E7]'
                          : 'border-[#191916]/12 bg-[#F6F1E7] text-[#191916] hover:border-[#596344]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold">{m.name}</span>
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-[#A4AD8E]' : 'text-[#654735]/35'
                          }`}
                        />
                      </div>
                      <div
                        className={`mt-1 text-[11px] font-medium ${
                          active ? 'text-[#E9DDC9]' : 'text-[#596344]'
                        }`}
                      >
                        {m.duration}
                      </div>
                      <p
                        className={`mt-2 text-xs leading-relaxed ${
                          active ? 'text-[#E9DDC9]/85' : 'text-[#524C44]'
                        }`}
                      >
                        {m.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Proposal Output */}
            <div className="flex flex-col justify-between border border-[#191916]/14 bg-[#F6F1E7] p-6 lg:col-span-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#596344]">
                    Editable Blueprint Preview
                  </span>
                  <span className="font-mono-tabular text-xs font-semibold text-[#654735]">
                    {chosenList.length} Modules
                  </span>
                </div>
                <pre className="max-h-[380px] overflow-y-auto whitespace-pre-wrap border border-[#191916]/10 bg-[#FBF8F2] p-4 font-sans text-xs leading-relaxed text-[#191916]">
                  {proposalText}
                </pre>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#191916]/12 pt-4">
                <button
                  type="button"
                  onClick={downloadProposal}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#343D2B] px-5 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Blueprint (.md)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      '/apply',
                      'Sending Institutional Partnership Inquiry',
                      'Official College Chapter & Immersion MoU'
                    )
                  }
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#191916]/22 px-4 text-xs font-semibold text-[#191916] hover:bg-[#E9DDC9]"
                >
                  <span>Submit Inquiry</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
