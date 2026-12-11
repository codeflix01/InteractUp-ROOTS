import React from 'react';
import { ArrowUpRight, ChevronDown, Menu } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RoutePath } from '../../data/interactupData';
import { InteractUpLogo } from './InteractUpLogo';

export const Navbar: React.FC = () => {
  const { route, navigate, discoveryOpen, setDiscoveryOpen, isArrivalTheme } = useApp();

  const navItems: Array<{ label: string; route?: RoutePath; action?: () => void }> = [
    { label: 'Discover', action: () => setDiscoveryOpen(!discoveryOpen) },
    { label: 'Initiatives', route: '/initiatives' },
    { label: 'Community', route: '/community' },
    { label: 'Collaborate', route: '/colleges' },
  ];

  const handleLinkClick = (e: React.MouseEvent, target?: RoutePath, action?: () => void) => {
    e.preventDefault();
    if (action) {
      action();
      return;
    }
    if (target) {
      navigate(target, `Opening ${navItems.find((n) => n.route === target)?.label || ''}`);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        isArrivalTheme
          ? 'bg-gradient-to-b from-[#101820]/85 via-[#101820]/35 to-transparent text-[#F6F1E7]'
          : 'border-b border-[#191916]/10 bg-[#F6F1E7]/96 text-[#191916]'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Brand Logo + Tagline */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/', 'Returning to the Portal');
          }}
          className="group flex items-center gap-4 whitespace-nowrap shrink-0 focus-visible:rounded"
          aria-label="InteractUp ROOTS Home"
        >
          <InteractUpLogo showRoots={!isArrivalTheme} tone={isArrivalTheme ? 'arrival' : 'roots'} />
          <span
            className={`hidden text-[10px] font-medium tracking-[0.26em] uppercase xl:inline-block transition-colors duration-500 ${
              isArrivalTheme ? 'text-[#E9DDC9]/72' : 'text-[#654735]/80'
            }`}
          >
            Accelerating Potential
          </span>
        </a>

        {/* Zone 2: Clean Primary Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {navItems.map((item) => {
            const isActive =
              (item.route && route === item.route) ||
              (item.label === 'Collaborate' && (route === '/colleges' || route === '/companies')) ||
              (item.label === 'Discover' && discoveryOpen);

            return (
              <a
                key={item.label}
                href={item.route || '#discover'}
                onClick={(e) => handleLinkClick(e, item.route, item.action)}
                aria-expanded={item.label === 'Discover' ? discoveryOpen : undefined}
                className={`inline-flex items-center gap-1.5 text-[14px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                  isArrivalTheme
                    ? isActive
                      ? 'text-[#F6F1E7] underline decoration-[#C47C45] decoration-2 underline-offset-8'
                      : 'text-[#E9DDC9]/84 hover:text-[#F6F1E7]'
                    : isActive
                      ? 'text-[#191916] underline decoration-[#596344] decoration-2 underline-offset-8'
                      : 'text-[#524C44] hover:text-[#191916]'
                }`}
              >
                <span>{item.label}</span>
                {item.label === 'Discover' && (
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      discoveryOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Discovery Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/apply"
            onClick={(e) => {
              e.preventDefault();
              navigate('/apply', 'Opening Application Portal');
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0 transition-all ${
              isArrivalTheme
                ? 'border border-[#E9DDC9]/45 bg-[#101820]/40 text-[#F6F1E7] hover:border-[#C47C45] hover:bg-[#E9DDC9] hover:text-[#101820]'
                : 'border border-[#343D2B] bg-[#343D2B] text-[#F6F1E7] hover:bg-[#596344] hover:border-[#596344]'
            }`}
          >
            <span>Apply</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setDiscoveryOpen(!discoveryOpen)}
            aria-label={discoveryOpen ? 'Close ecosystem directory' : 'Open ecosystem directory'}
            aria-expanded={discoveryOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors shrink-0 ${
              isArrivalTheme
                ? 'border-[#E9DDC9]/25 text-[#F6F1E7] hover:border-[#E9DDC9]/70 hover:bg-[#E9DDC9]/10'
                : 'border-[#191916]/16 text-[#191916] hover:border-[#596344] hover:bg-[#E9DDC9]'
            }`}
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
