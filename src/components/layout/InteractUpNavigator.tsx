import React, { useState } from 'react';
import { ArrowRight, Compass, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RoutePath } from '../../data/interactupData';

interface QuickRecommendation {
  title: string;
  reason: string;
  route: RoutePath;
}

const PERSONA_MAP: Record<string, QuickRecommendation[]> = {
  student: [
    {
      title: 'Fluency & Weekend Sessions',
      reason: 'Start with a 30-Second Speaker Booth diagnostic and join weekend cohorts.',
      route: '/communication',
    },
    {
      title: 'Students — Your Next Chapter',
      reason: 'Generate a personalized 7/30/90 ROOTS Journey and LinkedIn proof portfolio.',
      route: '/students',
    },
    {
      title: 'Opportunity Arena',
      reason: 'Explore Signal, Nexus, Live Projects, and bookmark deadlines.',
      route: '/opportunities',
    },
  ],
  builder: [
    {
      title: 'Blueprint Syndicate & Start-Up Group',
      reason: 'Incubate product ideas, match co-founders, and prepare for pitch days.',
      route: '/entrepreneurship',
    },
    {
      title: 'Mind Nutrients (Hard-Skill Peer Track)',
      reason: 'Deepen valuation, strategy, and applied AI execution fluency.',
      route: '/mind-nutrients',
    },
  ],
  college: [
    {
      title: 'Campus Experience Builder',
      reason: 'Assemble an official InteractUp chapter or multi-day university immersion plan.',
      route: '/colleges',
    },
    {
      title: 'Centralized Application Portal',
      reason: 'Submit institutional partnership inquiries with clear deliverables.',
      route: '/apply',
    },
  ],
  company: [
    {
      title: 'Brand Impact Simulator & Audits',
      reason: 'Scope pan-India student market research, corporate audits, and sponsorships.',
      route: '/companies',
    },
    {
      title: 'InteractUp Professionals',
      reason: 'Connect corporate mentors with emerging student talent.',
      route: '/professionals',
    },
  ],
  professional: [
    {
      title: 'InteractUp Professionals & Career Vault',
      reason: 'Join executive networking forums, referrals, and mentorship tables.',
      route: '/professionals',
    },
    {
      title: 'Connect Circle & InspireTalk',
      reason: 'Contribute leadership perspectives or join weekly human-connection circles.',
      route: '/community',
    },
  ],
};

export const InteractUpNavigator: React.FC = () => {
  const { navigatorOpen, setNavigatorOpen, navigate, isArrivalTheme } = useApp();
  const [selectedRole, setSelectedRole] = useState<string>('student');

  const recommendations = PERSONA_MAP[selectedRole] || PERSONA_MAP.student;

  return (
    <div className="fixed right-5 bottom-5 z-[60]">
      {navigatorOpen ? (
        <div
          role="dialog"
          aria-label="InteractUp Guide"
          className="w-[330px] border border-[#191916]/16 bg-[#F6F1E7] p-5 text-[#191916] shadow-2xl sm:w-[365px]"
        >
          <div className="flex items-center justify-between border-b border-[#191916]/12 pb-3">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-[#596344]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#191916]">
                InteractUp Navigator
              </span>
            </div>
            <button
              type="button"
              onClick={() => setNavigatorOpen(false)}
              aria-label="Close navigator"
              className="p-1 text-[#524C44] hover:text-[#191916]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4">
            <p className="text-xs font-medium text-[#524C44]">
              Who are you visiting as today?
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {[
                { id: 'student', label: 'Student' },
                { id: 'builder', label: 'Builder' },
                { id: 'professional', label: 'Professional' },
                { id: 'college', label: 'College' },
                { id: 'company', label: 'Brand' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedRole(opt.id)}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                    selectedRole === opt.id
                      ? 'bg-[#343D2B] text-[#F6F1E7]'
                      : 'border border-[#191916]/15 bg-[#E9DDC9]/60 text-[#191916] hover:border-[#596344]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {recommendations.map((rec) => (
              <button
                key={rec.title}
                type="button"
                onClick={() => {
                  setNavigatorOpen(false);
                  navigate(rec.route, `Opening ${rec.title}`);
                }}
                className="group flex w-full items-start justify-between gap-3 border border-[#191916]/12 bg-[#FBF8F2] p-3 text-left transition-colors hover:border-[#596344] hover:bg-[#E9DDC9]/70"
              >
                <div>
                  <div className="text-xs font-semibold text-[#191916]">{rec.title}</div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#524C44]">
                    {rec.reason}
                  </p>
                </div>
                <ArrowRight
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#596344] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#191916]/12 pt-3 text-[11px] text-[#524C44]">
            <span>Need all 13 initiatives?</span>
            <button
              type="button"
              onClick={() => {
                setNavigatorOpen(false);
                navigate('/initiatives', 'Opening Initiatives Museum');
              }}
              className="font-semibold text-[#A34432] hover:underline"
            >
              Take the Quiz →
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setNavigatorOpen(true)}
          aria-label="Open InteractUp Navigator Guide"
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold tracking-wider uppercase shadow-lg transition-all ${
            isArrivalTheme
              ? 'border-[#E9DDC9]/35 bg-[#101820]/90 text-[#F6F1E7] hover:border-[#C47C45]'
              : 'border-[#343D2B] bg-[#343D2B] text-[#F6F1E7] hover:bg-[#596344] hover:border-[#596344]'
          }`}
        >
          <Compass className="h-4 w-4 text-[#E9DDC9]" aria-hidden="true" />
          <span className="hidden sm:inline">Guide Me</span>
        </button>
      )}
    </div>
  );
};
