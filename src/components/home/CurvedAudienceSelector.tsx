import React, { useState } from 'react';
import { AUDIENCE_PATHWAYS } from '../../data/interactupData';
import { useApp } from '../../context/AppContext';

interface CurvedAudienceSelectorProps {
  onJumpToRoots: () => void;
}

export const CurvedAudienceSelector: React.FC<CurvedAudienceSelectorProps> = ({
  onJumpToRoots,
}) => {
  const { navigate } = useApp();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Curved arc offsets matching Reference Image 1's delicate right-side orbital curve
  const arcOffsets = [
    { x: -18, y: 0 },
    { x: 10, y: 0 },
    { x: 24, y: 0 },
    { x: 22, y: 0 },
    { x: 6, y: 0 },
  ];

  return (
    <aside
      aria-label="Audience pathways"
      className="pointer-events-auto relative hidden flex-col items-end justify-center lg:flex"
    >
      {/* Delicate SVG orbital arc behind circular thumbnails */}
      <svg
        width="180"
        height="490"
        viewBox="0 0 180 490"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-[108px] top-1/2 -translate-y-1/2 opacity-35"
      >
        <path
          d="M28 10 C 128 115, 134 365, 22 480"
          stroke="#E9DDC9"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 flex flex-col gap-5 pr-2">
        {AUDIENCE_PATHWAYS.map((aud, idx) => {
          const offset = arcOffsets[idx] || { x: 0, y: 0 };
          const isHovered = hoveredId === aud.id;
          return (
            <button
              key={aud.id}
              type="button"
              onMouseEnter={() => setHoveredId(aud.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(aud.id)}
              onBlur={() => setHoveredId(null)}
              onClick={() => navigate(aud.route, `Entering ${aud.label}`)}
              style={{ transform: `translateX(${offset.x}px)` }}
              className="group flex items-center gap-4 text-left transition-transform duration-200 focus-visible:rounded-full"
            >
              <div
                className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-full border transition-all duration-200 ${
                  isHovered
                    ? 'scale-110 border-[#C47C45] shadow-[0_0_24px_rgba(196,124,69,0.35)]'
                    : 'border-[#E9DDC9]/45'
                }`}
              >
                <img
                  src={aud.image}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="w-[126px]">
                <div
                  className={`text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors ${
                    isHovered ? 'text-[#F6F1E7]' : 'text-[#E9DDC9]/80'
                  }`}
                >
                  {aud.label}
                </div>
                <div
                  className={`mt-0.5 text-[11px] leading-snug transition-opacity duration-150 ${
                    isHovered ? 'text-[#C47C45] opacity-100' : 'text-[#E9DDC9]/45 opacity-80'
                  }`}
                >
                  {aud.tagline}
                </div>
              </div>
            </button>
          );
        })}

        {/* Anchor ring: Explore the Ecosystem */}
        <button
          type="button"
          onClick={onJumpToRoots}
          style={{ transform: 'translateX(-26px)' }}
          className="group mt-3 flex items-center gap-4 text-left"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E9DDC9]/35 transition-colors group-hover:border-[#C47C45]">
            <span className="h-2 w-2 rounded-full bg-[#C47C45]" />
          </span>
          <span className="w-[126px] text-[10px] font-semibold leading-relaxed tracking-[0.2em] uppercase text-[#E9DDC9]/75 transition-colors group-hover:text-[#F6F1E7]">
            Explore
            <br />
            The Ecosystem
          </span>
        </button>
      </div>
    </aside>
  );
};
