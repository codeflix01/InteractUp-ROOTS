import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ExperienceMode, MEDIA_ASSETS, OFFICIAL_LINKS, RoutePath } from '../../data/interactupData';
import { InteractUpLogo } from './InteractUpLogo';

interface DirectoryGroup {
  title: string;
  items: Array<{
    label: string;
    route: RoutePath;
    note: string;
    image: string;
  }>;
}

const DIRECTORY_GROUPS: DirectoryGroup[] = [
  {
    title: 'ROOTS Ecosystem & Programs',
    items: [
      {
        label: 'Portal & ROOTS Hub',
        route: '/',
        note: 'The architectural entrance & sunlit ecosystem hub',
        image: MEDIA_ASSETS.portalCampus,
      },
      {
        label: 'All 13 Initiatives',
        route: '/initiatives',
        note: 'Curated exhibition & recommendation engine',
        image: MEDIA_ASSETS.debateForum,
      },
      {
        label: 'Communication & Fluency',
        route: '/communication',
        note: '30-second speaking booth, Turncoat & Theatre',
        image: MEDIA_ASSETS.warmAcousticStudio,
      },
      {
        label: 'Mind Nutrients',
        route: '/mind-nutrients',
        note: 'Invite-only valuations, applied AI & strategy',
        image: MEDIA_ASSETS.warmLibrary,
      },
      {
        label: 'Entrepreneurship & Live Projects',
        route: '/entrepreneurship',
        note: 'Blueprint Syndicate, Start-Up Group & sprints',
        image: MEDIA_ASSETS.buildersWorkshop,
      },
      {
        label: 'Opportunity Arena',
        route: '/opportunities',
        note: 'Signal, Nexus, fellowships & calendar export',
        image: MEDIA_ASSETS.speakingStage,
      },
    ],
  },
  {
    title: 'Audience Pathways',
    items: [
      {
        label: 'Students — Your Next Chapter',
        route: '/students',
        note: '7/30/90 Journey, LinkedIn builder & Skill Swap',
        image: MEDIA_ASSETS.debateForum,
      },
      {
        label: 'InteractUp Professionals',
        route: '/professionals',
        note: 'Executive peer network, referrals & mentorship',
        image: MEDIA_ASSETS.mentorshipLounge,
      },
      {
        label: 'Colleges & Chapters',
        route: '/colleges',
        note: '45+ campuses & Campus Experience Builder',
        image: MEDIA_ASSETS.portalCampus,
      },
      {
        label: 'Companies & Brands',
        route: '/companies',
        note: 'Corporate audits, research & Brand Simulator',
        image: MEDIA_ASSETS.buildersWorkshop,
      },
      {
        label: 'InteractUp International',
        route: '/international',
        note: 'Cross-border delegations & global fellowships',
        image: MEDIA_ASSETS.portalCampus,
      },
      {
        label: 'InteractUp Social',
        route: '/social-impact',
        note: 'School mentorship, Impact in 15 & welfare',
        image: MEDIA_ASSETS.socialImpact,
      },
    ],
  },
  {
    title: 'Organization & Member Space',
    items: [
      {
        label: 'Community, InspireTalk & Circle',
        route: '/community',
        note: 'Flagship talks, wellness circles & bulletins',
        image: MEDIA_ASSETS.mentorshipLounge,
      },
      {
        label: 'Photographic Gallery',
        route: '/gallery',
        note: 'Curated editorial stories & stage moments',
        image: MEDIA_ASSETS.speakingStage,
      },
      {
        label: 'About InteractUp & Philosophy',
        route: '/about',
        note: 'Development & Happiness — NGO story & ROOTS',
        image: MEDIA_ASSETS.warmLibrary,
      },
      {
        label: 'Committee Directory',
        route: '/committee',
        note: 'Governance circles & open leadership tenures',
        image: MEDIA_ASSETS.debateForum,
      },
      {
        label: 'Centralized Application Portal',
        route: '/apply',
        note: 'Membership, chapters, initiatives & audits',
        image: MEDIA_ASSETS.buildersWorkshop,
      },
      {
        label: 'Member Portal (Prototype)',
        route: '/portal',
        note: 'Proof of Potential, streaks & Career Vault',
        image: MEDIA_ASSETS.warmAcousticStudio,
      },
    ],
  },
];

export const DiscoveryMenu: React.FC = () => {
  const { discoveryOpen, setDiscoveryOpen, route, navigate, experienceMode, setExperienceMode } =
    useApp();
  const [previewItem, setPreviewItem] = useState(DIRECTORY_GROUPS[0].items[0]);

  useEffect(() => {
    if (!discoveryOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDiscoveryOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [discoveryOpen, setDiscoveryOpen]);

  if (!discoveryOpen) return null;

  const modes: ExperienceMode[] = ['Cinematic', 'Balanced', 'Lightweight'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="InteractUp Ecosystem Directory"
      className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-[#F6F1E7] text-[#191916]"
    >
      {/* Top Bar */}
      <div className="mx-auto flex h-20 w-full max-w-[1440px] shrink-0 items-center justify-between border-b border-[#191916]/12 px-5 sm:px-8 lg:px-12">
        <InteractUpLogo showRoots tone="roots" />
        <div className="flex items-center gap-4">
          <a
            href={OFFICIAL_LINKS.website}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#654735] hover:text-[#191916] sm:inline-flex"
          >
            <span>interactup.in</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setDiscoveryOpen(false)}
            aria-label="Close directory"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#191916]/18 text-[#191916] transition-colors hover:border-[#343D2B] hover:bg-[#E9DDC9]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Directory Grid */}
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 gap-10 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:col-span-8">
          {DIRECTORY_GROUPS.map((group) => (
            <div key={group.title} className="space-y-4">
              <div className="border-b border-[#191916]/12 pb-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#596344]">
                {group.title}
              </div>
              <ul className="space-y-1.5">
                {group.items.map((item) => {
                  const active = route === item.route;
                  return (
                    <li key={item.route}>
                      <a
                        href={item.route}
                        onMouseEnter={() => setPreviewItem(item)}
                        onFocus={() => setPreviewItem(item)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(item.route, `Entering ${item.label}`);
                        }}
                        className={`group flex items-start justify-between gap-2 rounded-sm px-3 py-2.5 transition-colors ${
                          active
                            ? 'bg-[#343D2B] text-[#F6F1E7]'
                            : 'hover:bg-[#E9DDC9]/80 text-[#191916]'
                        }`}
                      >
                        <div>
                          <div className="text-[14px] font-medium leading-snug">{item.label}</div>
                          <div
                            className={`mt-0.5 text-[11px] leading-snug ${
                              active ? 'text-[#E9DDC9]/80' : 'text-[#524C44]'
                            }`}
                          >
                            {item.note}
                          </div>
                        </div>
                        <ArrowUpRight
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            active ? 'text-[#E9DDC9]' : 'text-[#654735]/55 group-hover:text-[#343D2B]'
                          }`}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Right Editorial Preview Panel + Experience Mode Selector */}
        <div className="flex flex-col justify-between gap-6 border-t border-[#191916]/12 pt-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <div className="space-y-4">
            <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#654735]">
              Destination Preview
            </div>
            <div className="relative aspect-[4/3] overflow-hidden border border-[#191916]/14 bg-[#E9DDC9]">
              <img
                src={previewItem.image}
                alt={previewItem.label}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#191916]/85 via-[#191916]/15 to-transparent" />
              <div className="absolute right-5 bottom-5 left-5">
                <div className="text-lg font-medium text-[#F6F1E7]">{previewItem.label}</div>
                <p className="mt-1 text-xs text-[#E9DDC9]/88">{previewItem.note}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3 border border-[#191916]/12 bg-[#E9DDC9]/65 p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#343D2B]">
                Experience Mode
              </span>
              <span className="text-[11px] font-medium text-[#654735]">{experienceMode}</span>
            </div>
            <p className="text-xs leading-relaxed text-[#524C44]">
              Choose full interactive 3D architecture, balanced lighting, or fast lightweight editorial mode.
            </p>
            <div className="grid grid-cols-3 gap-2 pt-1">
              {modes.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setExperienceMode(m)}
                  className={`py-2 text-xs font-semibold transition-colors ${
                    experienceMode === m
                      ? 'bg-[#343D2B] text-[#F6F1E7]'
                      : 'border border-[#191916]/15 bg-[#F6F1E7] text-[#191916] hover:border-[#596344]'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
