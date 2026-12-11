import React from 'react';
import { MEDIA_ASSETS } from '../../data/interactupData';

interface InteractUpLogoProps {
  showRoots?: boolean;
  tone?: 'arrival' | 'roots';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10 sm:h-11 sm:w-11',
  lg: 'h-12 w-12 sm:h-14 sm:w-14',
};

export const InteractUpLogo: React.FC<InteractUpLogoProps> = ({
  showRoots = false,
  tone = 'roots',
  size = 'md',
  className = '',
}) => {
  const isArrival = tone === 'arrival';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <img
        src={isArrival ? MEDIA_ASSETS.officialLogoLight : MEDIA_ASSETS.officialLogo}
        alt="InteractUp official logo"
        className={`${SIZE_CLASSES[size]} shrink-0 object-contain transition-opacity duration-300`}
      />
      {showRoots && (
        <>
          <span
            className={`h-5 w-px transition-colors duration-300 ${
              isArrival ? 'bg-[#E9DDC9]/35' : 'bg-[#191916]/22'
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-editorial italic text-[20px] leading-none tracking-wide transition-colors duration-300 ${
              isArrival ? 'text-[#E9DDC9]' : 'text-[#654735]'
            }`}
          >
            roots
          </span>
        </>
      )}
    </span>
  );
};
