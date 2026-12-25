import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ParticleField } from './ParticleField';
import { GenesisSymbol } from './GenesisSymbol';

const SESSION_KEY = 'code-genesis-intro-seen-v1';

type Scene = 1 | 2 | 3 | 4 | 5;

function hasSeenIntro(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // ignore storage errors
  }
}

interface GenesisIntroProps {
  onComplete: () => void;
}

export function GenesisIntro({ onComplete }: GenesisIntroProps) {
  const prefersReduced = useReducedMotion();
  const [active, setActive] = useState<boolean>(() => !hasSeenIntro());
  const [scene, setScene] = useState<Scene>(1);

  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  }, []);

  const finishIntro = useCallback(() => {
    markIntroSeen();
    setActive(false);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (!active) {
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishIntro();
    };
    window.addEventListener('keydown', onKeyDown);

    // Hard failsafe ensures the site is always usable even if timers stall
    const failsafe = window.setTimeout(finishIntro, prefersReduced ? 1050 : 5100);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(failsafe);
    };
  }, [active, prefersReduced, finishIntro, onComplete]);

  // 5-scene timeline totaling ~4.55s
  useEffect(() => {
    if (!active) return;

    if (prefersReduced) {
      setScene(4);
      const t = window.setTimeout(finishIntro, 950);
      return () => window.clearTimeout(t);
    }

    const timers = [
      window.setTimeout(() => setScene(2), 680),   // Scene 2: CODE FRAGMENTS
      window.setTimeout(() => setScene(3), 1650),  // Scene 3: GENESIS FORMATION
      window.setTimeout(() => setScene(4), 2550),  // Scene 4: ACTIVATION
      window.setTimeout(() => setScene(5), 3950),  // Scene 5: PORTFOLIO REVEAL
      window.setTimeout(finishIntro, 4520),        // Dismiss overlay
    ];

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [active, prefersReduced, finishIntro]);

  const showFragments = scene >= 2;
  const formed = scene >= 3;
  const activated = scene >= 4;
  const revealing = scene === 5;

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          key="code-genesis-intro"
          role="dialog"
          aria-modal="true"
          aria-label="Code Genesis portfolio intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="no-print fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#080D18] px-5"
        >
          {/* Restrained ambient lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#50D8FF]/14 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-1/4 -bottom-24 h-[26rem] w-[26rem] rounded-full bg-[#A17AFF]/14 blur-[120px]"
          />

          {/* Subtle floating particles (simplified on mobile) */}
          <ParticleField compact={isMobile} />

          {/* Skip Intro */}
          <button
            type="button"
            onClick={finishIntro}
            className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#151F35]/60 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#EAF4FF]/80 backdrop-blur-md transition-colors hover:border-[#50D8FF]/60 hover:text-[#EAF4FF]"
          >
            <span>Skip Intro</span>
            <ArrowRight className="h-3 w-3" />
          </button>

          {/* Subtle scene phase label */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.28em] text-[#71809B] uppercase"
          >
            {scene === 1
              ? '01 · Void'
              : scene === 2
              ? '02 · Convergence'
              : scene === 3
              ? '03 · Genesis'
              : scene === 4
              ? '04 · Activation'
              : '05 · Reveal'}
          </div>

          {/* Center Stage */}
          <motion.div
            animate={
              revealing && !prefersReduced
                ? { scale: 0.34, x: isMobile ? '-34vw' : '-38vw', y: '-38vh', opacity: 0.25 }
                : { scale: 1, x: 0, y: 0, opacity: 1 }
            }
            transition={{ duration: 0.62, ease: [0.65, 0, 0.35, 1] }}
            className="relative flex flex-col items-center justify-center"
          >
            <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
              {/* Scene 1: Tiny cyan origin spark */}
              {!formed ? (
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: scene === 1 ? [0.6, 1.35, 1] : 1.15, opacity: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute h-2.5 w-2.5 rounded-full bg-[#EAF4FF] shadow-[0_0_24px_8px_rgba(80,216,255,0.65)]"
                />
              ) : null}

              {/* Scene 3: Circular expanding energy wave */}
              {formed && !prefersReduced ? (
                <>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.35, opacity: 0.85 }}
                    animate={{ scale: 2.35, opacity: 0 }}
                    transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute h-32 w-32 rounded-full border border-[#50D8FF]/70"
                  />
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.35, opacity: 0.6 }}
                    animate={{ scale: 1.9, opacity: 0 }}
                    transition={{ duration: 0.95, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute h-32 w-32 rounded-full border border-[#A17AFF]/60"
                  />
                </>
              ) : null}

              {/* Scene 2 -> 3: Fine incoming vector lines & geometric fragments assembling */}
              {!prefersReduced && scene >= 2 && scene < 4 ? (
                <svg
                  viewBox="0 0 180 180"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {/* Converging digital lines */}
                  <motion.line
                    x1="12"
                    y1="90"
                    x2="68"
                    y2="90"
                    stroke="#50D8FF"
                    strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: formed ? 0 : 0.65 }}
                    transition={{ duration: 0.55 }}
                  />
                  <motion.line
                    x1="168"
                    y1="90"
                    x2="112"
                    y2="90"
                    stroke="#A17AFF"
                    strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: formed ? 0 : 0.65 }}
                    transition={{ duration: 0.55 }}
                  />
                  <motion.line
                    x1="90"
                    y1="12"
                    x2="90"
                    y2="68"
                    stroke="#697DFF"
                    strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: formed ? 0 : 0.5 }}
                    transition={{ duration: 0.5, delay: 0.08 }}
                  />
                  <motion.line
                    x1="90"
                    y1="168"
                    x2="90"
                    y2="112"
                    stroke="#697DFF"
                    strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: formed ? 0 : 0.5 }}
                    transition={{ duration: 0.5, delay: 0.08 }}
                  />
                </svg>
              ) : null}

              {/* Assembling Genesis Symbol */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 0.65, rotate: -14 }}
                animate={
                  showFragments
                    ? {
                        opacity: 1,
                        scale: activated ? 1.04 : 0.96,
                        rotate: activated ? 0 : -8,
                      }
                    : { opacity: 0, scale: 0.65, rotate: -14 }
                }
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <GenesisSymbol
                  size={isMobile ? 116 : 136}
                  variant="dark"
                  animated={showFragments}
                  corePulse={activated}
                  title="Code Genesis symbol formation"
                />
              </motion.div>
            </div>

            {/* Scene 4: Name + Tagline reveal */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={
                activated && !revealing
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: revealing ? -8 : 14 }
              }
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-center"
            >
              <h1 className="font-display text-2xl font-bold tracking-[0.2em] text-[#EAF4FF] uppercase sm:text-3xl">
                Yashwanth G.
              </h1>
              <p className="mt-2 font-mono text-[10.5px] tracking-[0.22em] text-[#50D8FF] uppercase sm:text-[11.5px]">
                Building ideas into digital experiences
              </p>
              <p className="mt-1.5 font-mono text-[9.5px] tracking-[0.26em] text-[#71809B] uppercase">
                From code to creation
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
