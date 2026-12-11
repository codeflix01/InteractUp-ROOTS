import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RoutePath } from '../../data/interactupData';

interface PageHeroProps {
  kicker: string;
  title: string;
  editorialAccent?: string;
  subtitle: string;
  breadcrumb: string;
  image: string;
  parentRoute?: { label: string; route: RoutePath };
  actions?: React.ReactNode;
  rightSlot?: React.ReactNode;
  imageCaption?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  kicker,
  title,
  editorialAccent,
  subtitle,
  breadcrumb,
  image,
  parentRoute,
  actions,
  rightSlot,
  imageCaption,
}) => {
  const { navigate } = useApp();

  return (
    <section className="relative overflow-hidden border-b border-[#191916]/12 bg-[#F6F1E7] pt-24 pb-14 text-[#191916] lg:pt-28 lg:pb-18">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Clean Editorial Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#654735]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/', 'Returning to the Portal');
            }}
            className="transition-colors hover:text-[#191916]"
          >
            InteractUp ROOTS
          </a>
          {parentRoute && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-[#191916]/30" aria-hidden="true" />
              <a
                href={parentRoute.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(parentRoute.route);
                }}
                className="transition-colors hover:text-[#191916]"
              >
                {parentRoute.label}
              </a>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5 text-[#191916]/30" aria-hidden="true" />
          <span className="font-medium text-[#191916]">{breadcrumb}</span>
        </nav>

        {/* Sunlit Asymmetric Architectural Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#596344]">
              <span className="h-px w-6 bg-[#A34432]" aria-hidden="true" />
              <span>{kicker}</span>
            </div>

            <h1 className="text-[clamp(2.2rem,4.4vw,3.65rem)] font-light leading-[1.07] tracking-tight text-[#191916]">
              {title}{' '}
              {editorialAccent && (
                <span className="font-editorial italic font-normal text-[#654735]">
                  {editorialAccent}
                </span>
              )}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#524C44] sm:text-lg">
              {subtitle}
            </p>

            {actions && <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div>}
          </div>

          <div className="lg:col-span-5">
            {rightSlot ? (
              rightSlot
            ) : (
              <figure className="overflow-hidden border border-[#191916]/12 bg-[#E9DDC9] p-2">
                <div className="aspect-[16/10] overflow-hidden bg-[#D2C5AC]">
                  <img
                    src={image}
                    alt={breadcrumb}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                {imageCaption && (
                  <figcaption className="px-2 pt-2.5 pb-1 text-[11px] tracking-wide text-[#654735]">
                    {imageCaption}
                  </figcaption>
                )}
              </figure>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
