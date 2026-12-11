import React from 'react';
import { ArrowUpRight, Shield } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { StudioArtifact3D } from '../components/three/StudioArtifact3D';
import { useApp } from '../context/AppContext';
import {
  COMMITTEE_CIRCLES,
  MEDIA_ASSETS,
  OFFICIAL_LINKS,
  VERIFIED_METRICS,
} from '../data/interactupData';

export const AboutPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="About InteractUp · Accelerating Potential"
        title="The roots of human"
        editorialAccent="potential"
        subtitle="InteractUp is a youth-led national NGO and global speaking, debate, and leadership community dedicated to Development & Happiness—helping students and professionals build confidence, capability, and real-world impact."
        breadcrumb="About & ROOTS"
        image={MEDIA_ASSETS.portalCampus}
        rightSlot={
          <StudioArtifact3D
            variant="exhibition"
            caption="ROOTS Architectural Crest · Interactive 3D"
          />
        }
        actions={
          <>
            <button
              type="button"
              onClick={() => navigate('/committee', 'Opening Committee Directory')}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
            >
              <span>Committee & Governance</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={OFFICIAL_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#191916]/20 bg-[#FBF8F2] px-5 text-xs font-medium text-[#191916] transition-colors hover:border-[#343D2B]"
            >
              <span>Visit Official interactup.in</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </>
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-16 px-5 pt-14 sm:px-8 lg:px-12">
        {/* Monograph Narrative + Verified Footprint */}
        <section className="grid grid-cols-1 gap-10 border-b border-[#191916]/12 pb-14 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
              Our Philosophy · Development & Happiness
            </div>
            <h2 className="text-3xl font-light text-[#191916]">
              Why InteractUp{' '}
              <span className="font-editorial italic text-[#654735]">roots</span> exists.
            </h2>
            <p className="text-base leading-relaxed text-[#524C44]">
              Too many ambitious young people graduate with theoretical credentials yet hesitate when asked to speak on stage, lead a room, validate a venture, or collaborate with industry. InteractUp bridges that gap as a free, community-led national NGO operating across 45+ campuses.
            </p>
            <p className="text-base leading-relaxed text-[#524C44]">
              <strong className="font-semibold text-[#191916]">ROOTS</strong> symbolizes the deep foundation beneath every visible breakthrough: verbal fluency, critical thinking, peer wellness, analytical rigor, and ethical service. When those roots grow deep, potential accelerates naturally.
            </p>
          </div>

          <div className="space-y-4 lg:col-span-5">
            {VERIFIED_METRICS.map((m) => (
              <div
                key={m.label}
                className="flex items-center justify-between border border-[#191916]/12 bg-[#FBF8F2] px-6 py-5"
              >
                <span className="text-sm text-[#524C44]">{m.label}</span>
                <span className="font-mono-tabular text-2xl font-semibold text-[#191916]">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Four ROOTS Pillars */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Learn',
              body: 'Fluency & Weekend Sessions, Mind Nutrients, Theatre Group, and LinkedIn Personal Branding.',
            },
            {
              title: 'Build',
              body: 'Blueprint Syndicate, Start-Up Group, and real-world Live Projects.',
            },
            {
              title: 'Collaborate',
              body: 'InteractUp Professionals, Connect Circle, university immersion, and corporate research.',
            },
            {
              title: 'Lead & Impact',
              body: 'InspireTalk, Signal national debates, InteractUp Social, and InteractUp International.',
            },
          ].map((pillar, idx) => (
            <div
              key={pillar.title}
              className="space-y-2.5 border border-[#191916]/12 bg-[#E9DDC9]/60 p-6"
            >
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-[#596344]">
                <span>ROOTS Pillar</span>
                <span className="font-mono-tabular text-[#654735]">0{idx + 1}</span>
              </div>
              <h3 className="text-xl font-medium text-[#191916]">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-[#524C44]">{pillar.body}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export const CommitteePage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="Committee & Leadership Directory"
        title="Stewards of the"
        editorialAccent="ecosystem"
        subtitle="InteractUp operates through structured national committees and a core administrative circle overseeing speaking operations, campus chapters, live project R&D, entrepreneurship, and social welfare."
        breadcrumb="Committee Directory"
        parentRoute={{ label: 'About', route: '/about' }}
        image={MEDIA_ASSETS.debateForum}
        imageCaption="National stewardship circles coordinating 45+ campus chapters"
      />

      <div className="mx-auto max-w-[1440px] space-y-10 px-5 pt-12 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border border-[#191916]/14 bg-[#E9DDC9]/75 p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#596344]" />
            <p className="text-xs leading-relaxed text-[#524C44]">
              <strong className="text-[#191916]">Transparency Notice:</strong> This directory preserves InteractUp’s verified committee structure without inventing individual names or private biographies. Official active roster details are maintained on interactup.in.
            </p>
          </div>
          <a
            href={OFFICIAL_LINKS.website}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-xs font-semibold text-[#A34432] transition-colors hover:text-[#191916]"
          >
            Official interactup.in →
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COMMITTEE_CIRCLES.map((circle, idx) => (
            <article
              key={circle.id}
              className="flex flex-col justify-between border border-[#191916]/12 bg-[#FBF8F2] p-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#191916]/10 pb-2.5 text-xs">
                  <span className="font-mono-tabular font-semibold text-[#A34432]">
                    0{idx + 1}
                  </span>
                  <span className="text-[#654735]">{circle.openTenureTrack}</span>
                </div>
                <h2 className="text-lg font-medium text-[#191916]">{circle.circleName}</h2>
                <p className="text-sm leading-relaxed text-[#524C44]">{circle.mandate}</p>
                <div className="space-y-1 border-t border-[#191916]/10 pt-3 text-xs text-[#524C44]">
                  {circle.focusAreas.map((f) => (
                    <div key={f}>· {f}</div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#191916]/10 pt-4">
                <span className="text-[11px] text-[#654735]">{circle.prototypeNote}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={() => navigate('/apply', 'Opening Committee Tenure Application')}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
          >
            <span>Apply for Next Committee Tenure</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
