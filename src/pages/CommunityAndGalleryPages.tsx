import React, { useState } from 'react';
import { ArrowUpRight, Calendar, Heart, Sparkles, X } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { useApp } from '../context/AppContext';
import {
  ANNOUNCEMENTS,
  GALLERY_ITEMS,
  GalleryItem,
  MEDIA_ASSETS,
} from '../data/interactupData';

export const CommunityPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="Community · Connect Circle, InspireTalk & Announcements"
        title="Belonging that accelerates"
        editorialAccent="potential"
        subtitle="Inside InteractUp, growth never happens in isolation. Explore Connect Circle wellness forums, InspireTalk leadership playbooks, community announcements, and our editorial photo gallery."
        breadcrumb="Community"
        image={MEDIA_ASSETS.mentorshipLounge}
        imageCaption="Sunlit mentorship salons and cross-campus peer dialogue circles"
        actions={
          <button
            type="button"
            onClick={() => navigate('/gallery', 'Opening Community Gallery')}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
          >
            <span>Explore Community Gallery</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-16 px-5 pt-14 sm:px-8 lg:px-12">
        {/* Connect Circle & InspireTalk Architectural Salon Spread */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="flex flex-col justify-between space-y-6 border border-[#191916]/12 bg-[#FBF8F2] p-8 sm:p-10">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#191916]/10 pb-3">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                  <Heart className="h-4 w-4 text-[#A34432]" />
                  <span>Connect Circle · Development & Happiness</span>
                </div>
                <span className="font-mono-tabular text-xs text-[#654735]">01</span>
              </div>
              <h2 className="text-2xl font-light text-[#191916]">
                Supportive small-group circles for real friendship and stress resilience.
              </h2>
              <p className="text-sm leading-relaxed text-[#524C44]">
                University and early-career life can feel hyper-competitive and isolating. Connect Circle gathers 6–10 members weekly in moderated, judgment-free conversations to decompress, share candid lessons, and form genuine cross-campus friendships.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/apply', 'Joining a Connect Circle')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A34432] transition-colors hover:text-[#191916]"
            >
              <span>Join Next Connect Circle</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </article>

          <article className="flex flex-col justify-between space-y-6 border border-[#191916]/14 bg-[#E9DDC9]/75 p-8 sm:p-10">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#191916]/12 pb-3">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                  <Sparkles className="h-4 w-4 text-[#654735]" />
                  <span>InspireTalk · Leadership Playbooks</span>
                </div>
                <span className="font-mono-tabular text-xs text-[#654735]">02</span>
              </div>
              <h2 className="text-2xl font-light text-[#191916]">
                Unfiltered execution lessons from industry veterans, VPs, and founders.
              </h2>
              <p className="text-sm leading-relaxed text-[#524C44]">
                InspireTalk brings seasoned operators into intimate, interactive fireside conversations—unpacking real career pivots, failure recovery, and strategic clarity with open student Q&A.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/opportunities', 'Checking Upcoming InspireTalks')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#343D2B] transition-colors hover:text-[#A34432]"
            >
              <span>View Upcoming Sessions</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </article>
        </section>

        {/* Broadsheet Announcements Board */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#191916]/14 pb-4">
            <div>
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                Dispatch & Cycles
              </div>
              <h2 className="mt-1 text-2xl font-light text-[#191916]">Community Announcements</h2>
            </div>
            <span className="text-xs text-[#654735]">Updated Active Ecosystem Cycles</span>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {ANNOUNCEMENTS.map((ann) => (
              <button
                key={ann.id}
                type="button"
                onClick={() => navigate(ann.route, `Opening ${ann.tag}`)}
                className="group flex flex-col justify-between border border-[#191916]/12 bg-[#FBF8F2] p-6 text-left transition-colors hover:border-[#343D2B]"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#596344]">
                    <Calendar className="h-3.5 w-3.5 text-[#A34432]" />
                    <span>
                      {ann.date} · {ann.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-medium text-[#191916]">{ann.title}</h3>
                  <p className="text-xs leading-relaxed text-[#524C44]">{ann.summary}</p>
                </div>
                <div className="mt-5 text-xs font-semibold text-[#343D2B] transition-colors group-hover:text-[#A34432]">
                  Open Details →
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export const GalleryPage: React.FC = () => {
  const [cat, setCat] = useState<'All' | GalleryItem['category']>('All');
  const [activeStory, setActiveStory] = useState<GalleryItem | null>(null);

  const cats: Array<'All' | GalleryItem['category']> = [
    'All',
    'Speaking',
    'Builders',
    'Campuses',
    'Mentorship',
    'Social Impact',
  ];

  const items = cat === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === cat);

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="Community Gallery · Visual Chronicle"
        title="Moments inside the"
        editorialAccent="ecosystem"
        subtitle="Select any editorial frame to expand the full story behind InteractUp’s speaking arenas, builder studios, campus chapters, and civic mentorship."
        breadcrumb="Gallery"
        parentRoute={{ label: 'Community', route: '/community' }}
        image={MEDIA_ASSETS.speakingStage}
        imageCaption="Exhibition archive of InteractUp program environments"
      />

      <div className="mx-auto max-w-[1440px] space-y-10 px-5 pt-12 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#191916]/12 pb-5">
          <p className="text-xs text-[#654735]">
            Note: Editorial visualizations illustrate InteractUp’s program environments without fabricating real member photography.
          </p>
          <div className="flex flex-wrap gap-1 border border-[#191916]/12 bg-[#E9DDC9]/75 p-1">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  cat === c
                    ? 'bg-[#343D2B] text-[#F6F1E7]'
                    : 'text-[#524C44] hover:text-[#191916]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Exhibition Plate Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveStory(item)}
              className="group flex flex-col border border-[#191916]/12 bg-[#FBF8F2] p-3 text-left transition-colors hover:border-[#343D2B]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#D2C5AC]">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between space-y-2.5 px-2 pt-4 pb-2">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-[#596344]">
                    <span className="font-semibold uppercase tracking-[0.14em]">
                      {item.category} · {item.initiative}
                    </span>
                    <span className="font-mono-tabular text-[#654735]">0{idx + 1}</span>
                  </div>
                  <div className="text-lg font-medium text-[#191916]">{item.title}</div>
                  <p className="text-xs leading-relaxed text-[#524C44]">{item.caption}</p>
                </div>
                <div className="pt-2 text-xs font-semibold text-[#A34432] group-hover:text-[#191916]">
                  Read Exhibition Story →
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeStory.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#191916]/78 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#191916]/18 bg-[#FBF8F2] text-[#191916] shadow-2xl">
            <div className="relative aspect-[16/9] w-full bg-[#D2C5AC]">
              <img
                src={activeStory.image}
                alt={activeStory.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close story modal"
                className="absolute right-4 top-4 rounded-full bg-[#F6F1E7]/95 p-2 text-[#191916] shadow-md transition-colors hover:bg-[#343D2B] hover:text-[#F6F1E7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4 p-6 sm:p-8">
              <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
                {activeStory.category} · {activeStory.initiative}
              </div>
              <h3 className="text-2xl font-light text-[#191916]">{activeStory.title}</h3>
              <p className="text-sm leading-relaxed text-[#524C44]">{activeStory.story}</p>
              <div className="border-t border-[#191916]/12 pt-4 text-xs text-[#654735]">
                {activeStory.editorialNote}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
