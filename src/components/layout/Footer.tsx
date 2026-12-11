import React from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OFFICIAL_LINKS, RoutePath, VERIFIED_METRICS } from '../../data/interactupData';
import { InteractUpLogo } from './InteractUpLogo';

export const Footer: React.FC = () => {
  const { navigate } = useApp();

  const columns: Array<{ title: string; links: Array<{ label: string; route: RoutePath }> }> = [
    {
      title: 'Ecosystem',
      links: [
        { label: 'All 13 Initiatives', route: '/initiatives' },
        { label: 'Communication & Fluency', route: '/communication' },
        { label: 'Mind Nutrients', route: '/mind-nutrients' },
        { label: 'Entrepreneurship & Live Projects', route: '/entrepreneurship' },
        { label: 'Opportunity Arena', route: '/opportunities' },
      ],
    },
    {
      title: 'Pathways',
      links: [
        { label: 'Students', route: '/students' },
        { label: 'Professionals', route: '/professionals' },
        { label: 'Colleges & Chapters', route: '/colleges' },
        { label: 'Companies & Brands', route: '/companies' },
        { label: 'InteractUp International', route: '/international' },
        { label: 'InteractUp Social', route: '/social-impact' },
      ],
    },
    {
      title: 'Organization',
      links: [
        { label: 'About InteractUp & ROOTS', route: '/about' },
        { label: 'Community & InspireTalk', route: '/community' },
        { label: 'Photographic Gallery', route: '/gallery' },
        { label: 'Committee Directory', route: '/committee' },
        { label: 'Member Portal (Prototype)', route: '/portal' },
        { label: 'Apply / Get Involved', route: '/apply' },
      ],
    },
  ];

  return (
    <footer className="border-t border-[#191916]/12 bg-[#E9DDC9] text-[#191916]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Identity Column */}
          <div className="space-y-6 lg:col-span-5">
            <InteractUpLogo showRoots tone="roots" size="lg" />
            <p className="max-w-md text-sm leading-relaxed text-[#524C44]">
              InteractUp is a registered student- and youth-focused NGO and collaborative ecosystem
              guided by the philosophy of{' '}
              <span className="font-semibold text-[#191916]">Development &amp; Happiness</span> —
              uniting campuses, emerging builders, professionals, and organizations across India
              and beyond.
            </p>

            {/* Verified Reach Metrics */}
            <div className="flex flex-wrap gap-8 border-t border-[#191916]/12 pt-6">
              {VERIFIED_METRICS.map((m) => (
                <div key={m.label}>
                  <div className="text-xl font-semibold tabular-nums text-[#343D2B]">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#654735]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/apply"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/apply', 'Opening Application Portal');
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#343D2B] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#F6F1E7] transition-colors hover:bg-[#596344]"
              >
                <span>Get Involved</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#654735] hover:text-[#191916]"
              >
                <span>interactup.in</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold tracking-wider uppercase text-[#596344] hover:text-[#191916]"
              >
                LinkedIn
              </a>
              <a
                href={OFFICIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold tracking-wider uppercase text-[#596344] hover:text-[#191916]"
              >
                Instagram
              </a>
              <a
                href={OFFICIAL_LINKS.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold tracking-wider uppercase text-[#596344] hover:text-[#191916]"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right Navigation Columns */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <div key={col.title} className="space-y-4">
                <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#596344]">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.route}>
                      <a
                        href={link.route}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(link.route, `Entering ${link.label}`);
                        }}
                        className="text-sm text-[#3F3A33] transition-colors hover:text-[#191916] hover:underline hover:decoration-[#596344] underline-offset-4"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Transparency Line */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#191916]/12 pt-6 text-xs text-[#524C44] sm:flex-row sm:items-center">
          <div>
            InteractUp ROOTS — Accelerating Potential. Interactive ecosystem experience built around
            verified public programs of InteractUp.
          </div>
          <div className="text-[#654735]">
            Prototype interactive workflows save locally in your browser; official submissions connect via interactup.in.
          </div>
        </div>
      </div>
    </footer>
  );
};
