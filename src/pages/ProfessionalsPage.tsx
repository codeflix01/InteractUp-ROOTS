import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Briefcase, Users } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { useApp } from '../context/AppContext';
import { CAREER_VAULT_RESOURCES, MEDIA_ASSETS } from '../data/interactupData';

export const ProfessionalsPage: React.FC = () => {
  const { navigate } = useApp();
  const [vaultFilter, setVaultFilter] = useState<string>('All');
  const [activeResourceId, setActiveResourceId] = useState<string>(CAREER_VAULT_RESOURCES[0].id);

  const categories = ['All', 'Speaking', 'LinkedIn & Resume', 'Case & Finance', 'Entrepreneurship'];
  const visibleResources =
    vaultFilter === 'All'
      ? CAREER_VAULT_RESOURCES
      : CAREER_VAULT_RESOURCES.filter((r) => r.category === vaultFilter);

  const selectedRes =
    CAREER_VAULT_RESOURCES.find((r) => r.id === activeResourceId) || CAREER_VAULT_RESOURCES[0];

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="InteractUp Professionals · Executive Community & Referrals"
        title="Sharpen executive presence and"
        editorialAccent="mentor forward"
        subtitle="A refined networking and career-acceleration lounge for early- and mid-career professionals—preserving InteractUp Professionals, Connect Circle wellness forums, mentorship tracks, and the Career Vault."
        breadcrumb="Professionals"
        image={MEDIA_ASSETS.mentorshipLounge}
        imageCaption="Executive Boardroom & Intergenerational Mentorship Lounge"
        actions={
          <button
            type="button"
            onClick={() =>
              navigate(
                '/apply',
                'Applying to InteractUp Professionals',
                'InteractUp Professionals Circle'
              )
            }
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
          >
            <span>Apply for Professionals Circle</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-16 px-5 pt-14 sm:px-8 lg:px-12">
        {/* Three Professional Programs */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: <Briefcase className="h-5 w-5 text-[#596344]" />,
              title: 'Executive Speaking & Boardroom Fluency',
              desc: 'High-trust weekend speaking and case-defense sessions tailored for managers, consultants, engineers, and analysts.',
            },
            {
              icon: <Users className="h-5 w-5 text-[#A34432]" />,
              title: 'Peer Referrals & Mentorship Exchange',
              desc: 'Give back as an InspireTalk guest or Live Project reviewer while tapping into verified cross-industry hiring referrals.',
            },
            {
              icon: <BookOpen className="h-5 w-5 text-[#654735]" />,
              title: 'Connect Circle for Working Adults',
              desc: 'Candid small-group peer circles addressing career transitions, burnout prevention, and Development & Happiness.',
            },
          ].map((p) => (
            <div
              key={p.title}
              className="space-y-3 border border-[#191916]/12 bg-[#FBF8F2] p-6"
            >
              {p.icon}
              <h2 className="text-lg font-semibold text-[#191916]">{p.title}</h2>
              <p className="text-sm leading-relaxed text-[#524C44]">{p.desc}</p>
            </div>
          ))}
        </section>

        {/* Preserved Feature: Interactive Career Vault */}
        <section className="border border-[#191916]/14 bg-[#E9DDC9]/60 p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#191916]/12 pb-6 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
                Preserved Resource Hub · Career Vault
              </div>
              <h2 className="mt-1 text-2xl font-light text-[#191916]">
                Structured playbooks for speaking, LinkedIn positioning &amp; valuation.
              </h2>
            </div>

            <div className="flex flex-wrap gap-1 border border-[#191916]/12 bg-[#F6F1E7] p-1">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setVaultFilter(c)}
                  className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    vaultFilter === c
                      ? 'bg-[#343D2B] text-[#F6F1E7]'
                      : 'text-[#524C44] hover:bg-[#E9DDC9] hover:text-[#191916]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              {visibleResources.map((res) => (
                <button
                  key={res.id}
                  type="button"
                  onClick={() => setActiveResourceId(res.id)}
                  className={`w-full border p-4 text-left transition-colors ${
                    selectedRes.id === res.id
                      ? 'border-[#343D2B] bg-[#343D2B] text-[#F6F1E7]'
                      : 'border-[#191916]/12 bg-[#F6F1E7] text-[#191916] hover:border-[#596344]'
                  }`}
                >
                  <div
                    className={`text-xs font-medium ${
                      selectedRes.id === res.id ? 'text-[#E9DDC9]' : 'text-[#596344]'
                    }`}
                  >
                    {res.category} · {res.format}
                  </div>
                  <div className="mt-1 text-sm font-semibold">{res.title}</div>
                </button>
              ))}
            </div>

            <div className="border border-[#191916]/12 bg-[#F6F1E7] p-6 lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#596344]">
                {selectedRes.category} · {selectedRes.format}
              </div>
              <h3 className="mt-2 text-2xl font-light text-[#191916]">{selectedRes.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#524C44]">{selectedRes.summary}</p>
              <div className="mt-6 space-y-3 border-t border-[#191916]/12 pt-5">
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#654735]">
                  Actionable Takeaways
                </div>
                <ul className="space-y-2.5 text-sm text-[#191916]">
                  {selectedRes.keyTakeaways.map((tk, i) => (
                    <li key={tk} className="flex gap-3">
                      <span className="font-mono-tabular text-xs font-semibold text-[#A34432]">
                        0{i + 1}.
                      </span>
                      <span>{tk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
