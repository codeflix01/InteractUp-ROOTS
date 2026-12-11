import React from 'react';
import { ArrowUpRight, Compass, Globe, Users } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { StudioArtifact3D } from '../components/three/StudioArtifact3D';
import { useApp } from '../context/AppContext';
import { MEDIA_ASSETS } from '../data/interactupData';

const GLOBAL_PATHWAYS = [
  {
    region: 'Cross-Border Speaking Forums',
    title: 'International Debate & Communication Exchanges',
    desc: 'Joint speaking arenas where Indian campus speakers debate policy, innovation, and ethics alongside international university peers.',
    cadence: 'Quarterly Cohorts',
  },
  {
    region: 'Student Delegations',
    title: 'Global Youth Delegation Readiness',
    desc: 'Structured diplomatic communication, briefing memos, and cross-cultural leadership mentoring for members representing InteractUp abroad.',
    cadence: 'Application & Merit Based',
  },
  {
    region: 'Global Peer Network',
    title: 'Diaspora & International Alumni Circles',
    desc: 'Connect with students and early professionals studying or working internationally for graduate-school clarity and global career context.',
    cadence: 'Monthly Roundtables',
  },
];

export const InternationalPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="InteractUp International · Global Youth Pathways"
        title="Connecting campus potential to"
        editorialAccent="global horizons"
        subtitle="Extending InteractUp’s speaking, leadership, and peer-mentorship ecosystem across borders through international delegations, global forums, and cross-cultural dialogues."
        breadcrumb="International"
        parentRoute={{ label: 'Initiatives', route: '/initiatives' }}
        image={MEDIA_ASSETS.portalCampus}
        rightSlot={
          <StudioArtifact3D
            variant="globe"
            caption="Sunlit Armillary Global Sphere · Interactive 3D"
          />
        }
        actions={
          <button
            type="button"
            onClick={() =>
              navigate(
                '/apply',
                'Opening International Pathway Application',
                'InteractUp International Delegation'
              )
            }
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
          >
            <span>Express Interest in Global Track</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-14 px-5 pt-14 sm:px-8 lg:px-12">
        {/* Sunlit Cartographic Meridian Overview */}
        <section className="grid grid-cols-1 items-center gap-10 border border-[#191916]/14 bg-[#E9DDC9]/70 p-6 sm:p-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
              <Globe className="h-4 w-4 text-[#A34432]" />
              <span>Global Ecosystem Infrastructure</span>
            </div>
            <h2 className="text-2xl font-light text-[#191916] sm:text-3xl">
              From local campus fluency to{' '}
              <span className="font-editorial italic text-[#654735]">international stages</span>.
            </h2>
            <p className="text-sm leading-relaxed text-[#524C44]">
              InteractUp International builds bridges between our pan-India student network and global youth forums. Rather than waiting until graduation to engage internationally, members practice global articulation, cross-cultural teamwork, and collaborative problem-solving inside guided online and delegation tracks.
            </p>
            <div className="flex flex-wrap gap-6 pt-3 text-xs font-medium text-[#191916]">
              <span className="inline-flex items-center gap-2">
                <Compass className="h-4 w-4 text-[#596344]" />
                <span>Cross-Cultural Communication</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-[#A34432]" />
                <span>Global Peer Mentorship</span>
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-5">
            {/* Cartographic Warm Ivory & Bronze Orbital Plate */}
            <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-[#191916]/16 bg-[#FBF8F2] shadow-sm">
              <div className="absolute inset-4 rounded-full border border-[#654735]/35" />
              <div className="absolute inset-10 rounded-full border border-dashed border-[#596344]/40" />
              <svg viewBox="0 0 200 200" className="h-44 w-44" aria-hidden="true">
                <circle cx="100" cy="100" r="72" stroke="#191916" strokeOpacity="0.22" fill="none" />
                <ellipse cx="100" cy="100" rx="34" ry="72" stroke="#596344" strokeOpacity="0.7" fill="none" />
                <ellipse cx="100" cy="100" rx="72" ry="28" stroke="#654735" strokeOpacity="0.45" fill="none" />
                <line x1="28" y1="100" x2="172" y2="100" stroke="#191916" strokeOpacity="0.18" />
                <circle cx="118" cy="84" r="4.5" fill="#A34432" />
                <circle cx="72" cy="68" r="3" fill="#343D2B" />
                <circle cx="144" cy="112" r="3" fill="#654735" />
              </svg>
            </div>
          </div>
        </section>

        {/* Three International Pathways */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {GLOBAL_PATHWAYS.map((p, idx) => (
            <article
              key={p.title}
              className="flex flex-col justify-between border border-[#191916]/12 bg-[#FBF8F2] p-6 sm:p-7 transition-colors hover:border-[#343D2B]/50"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#191916]/10 pb-2.5 text-xs">
                  <span className="font-semibold text-[#596344]">
                    {p.region} · {p.cadence}
                  </span>
                  <span className="font-mono-tabular text-[#654735]">0{idx + 1}</span>
                </div>
                <h3 className="text-lg font-medium text-[#191916]">{p.title}</h3>
                <p className="text-sm leading-relaxed text-[#524C44]">{p.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/opportunities', 'Viewing Global Opportunities')}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A34432] transition-colors hover:text-[#191916]"
              >
                <span>View Related Opportunities</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
};
