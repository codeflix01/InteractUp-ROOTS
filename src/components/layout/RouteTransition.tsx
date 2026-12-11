import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TransitionMotif, useApp } from '../../context/AppContext';
import { InteractUpLogo } from './InteractUpLogo';

const MOTIF_TAG: Record<TransitionMotif, string> = {
  portal: 'ROOTS Spatial Passage',
  microphone: 'Acoustic Studio',
  books: 'Curated Library',
  workbench: 'Builder Atelier',
  globe: 'Global Sphere',
  campus: 'Campus Pavilion',
  exhibition: 'ROOTS Exhibition',
};

/**
 * Spatial architectural image-mask route transition.
 * Expands a bronze-framed destination photographic plate across a deep-olive curtain
 * while native View Transitions API smoothly cross-fades the underlying document.
 */
export const RouteTransition: React.FC = () => {
  const { isTransitioning, transitionLabel, transitionMotif, transitionImage } = useApp();

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key="roots-spatial-transition"
          aria-hidden="true"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.96 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.96 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[#252821]"
        >
          {/* Architectural Destination Preview Plate */}
          <motion.div
            initial={{ scale: 1.08, opacity: 0.35 }}
            animate={{ scale: 1.0, opacity: 0.92 }}
            exit={{ scale: 0.96, opacity: 0.2 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-[min(56vh,420px)] w-[min(84vw,760px)] flex-col justify-between overflow-hidden rounded-[22px] border border-[#B38A5E]/55 bg-[#1C2019] shadow-2xl"
          >
            <img
              src={transitionImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#191916]/90 via-[#252821]/45 to-[#252821]/65" />

            <div className="relative z-10 flex items-center justify-between px-6 py-4">
              <InteractUpLogo showRoots tone="arrival" size="sm" />
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#E9DDC9]/80">
                {MOTIF_TAG[transitionMotif]}
              </span>
            </div>

            <div className="relative z-10 flex items-end justify-between border-t border-[#E9DDC9]/16 px-6 py-5">
              <div>
                <div className="font-editorial italic text-2xl text-[#F6F1E7] sm:text-3xl">
                  {transitionLabel || 'InteractUp ROOTS'}
                </div>
              </div>
              <div className="h-[2px] w-16 bg-gradient-to-r from-[#B38A5E] to-[#A4AD8E]" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
