import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface GenesisSymbolProps {
  size?: number;
  variant?: 'dark' | 'light';
  animated?: boolean;
  corePulse?: boolean;
  className?: string;
  title?: string;
}

/**
 * CODE GENESIS — Original abstract brand symbol.
 * Opposing bracket-inspired geometric facets converging around a luminous central core.
 */
export function GenesisSymbol({
  size = 40,
  variant = 'dark',
  animated = false,
  corePulse = false,
  className = '',
  title = 'Code Genesis symbol',
}: GenesisSymbolProps) {
  const uid = useId().replace(/:/g, '');
  const prefersReduced = useReducedMotion();

  const gradLeft = `cg-left-${uid}`;
  const gradRight = `cg-right-${uid}`;
  const gradCore = `cg-core-${uid}`;
  const gradRing = `cg-ring-${uid}`;

  const isLight = variant === 'light';
  const strokeBridge = isLight ? '#475569' : '#71809B';
  const coreFill = isLight ? '#0F172A' : '#EAF4FF';
  const cyan = isLight ? '#0284C7' : '#50D8FF';
  const blue = isLight ? '#4F46E5' : '#697DFF';
  const violet = isLight ? '#7C3AED' : '#A17AFF';

  const shouldAnimate = animated && !prefersReduced;
  const shouldPulse = corePulse && !prefersReduced;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
    >
      <defs>
        <linearGradient id={gradLeft} x1="12" y1="20" x2="48" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={cyan} />
          <stop offset="100%" stopColor={blue} />
        </linearGradient>
        <linearGradient id={gradRight} x1="88" y1="80" x2="52" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={violet} />
          <stop offset="100%" stopColor={blue} />
        </linearGradient>
        <radialGradient id={gradCore} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={coreFill} stopOpacity="1" />
          <stop offset="45%" stopColor={cyan} stopOpacity="0.85" />
          <stop offset="100%" stopColor={violet} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={gradRing} x1="14" y1="14" x2="86" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={cyan} stopOpacity="0.55" />
          <stop offset="50%" stopColor={blue} stopOpacity="0.2" />
          <stop offset="100%" stopColor={violet} stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Subtle outer geometric convergence guide */}
      <polygon
        points="50,8 86,29 86,71 50,92 14,71 14,29"
        stroke={`url(#${gradRing})`}
        strokeWidth="1.25"
        opacity={isLight ? 0.5 : 0.42}
      />

      {/* Upper & lower convergence bridges */}
      <motion.g
        initial={shouldAnimate ? { opacity: 0, scaleY: 0.4 } : false}
        animate={shouldAnimate ? { opacity: 1, scaleY: 1 } : undefined}
        transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '50px 50px' }}
      >
        <path
          d="M50 15 L61 28 L50 34 L39 28 Z"
          fill="none"
          stroke={strokeBridge}
          strokeWidth="1.6"
          strokeLinejoin="round"
          opacity={isLight ? 0.6 : 0.72}
        />
        <path
          d="M50 85 L39 72 L50 66 L61 72 Z"
          fill="none"
          stroke={strokeBridge}
          strokeWidth="1.6"
          strokeLinejoin="round"
          opacity={isLight ? 0.6 : 0.72}
        />
      </motion.g>

      {/* Left opposing bracket-inspired sculpted facet */}
      <motion.g
        initial={shouldAnimate ? { x: -16, opacity: 0 } : false}
        animate={shouldAnimate ? { x: 0, opacity: 1 } : undefined}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <path
          d="M41 21 L22 41 L22 59 L41 79 L44 69 L31 55 L31 45 L44 31 Z"
          fill={`url(#${gradLeft})`}
        />
        {/* Inner precision facet highlight */}
        <path
          d="M39 27 L27 40 L27 60 L39 73 L41 68 L31 57 L31 43 L41 32 Z"
          fill={isLight ? '#FFFFFF' : '#EAF4FF'}
          opacity="0.18"
        />
      </motion.g>

      {/* Right opposing bracket-inspired sculpted facet */}
      <motion.g
        initial={shouldAnimate ? { x: 16, opacity: 0 } : false}
        animate={shouldAnimate ? { x: 0, opacity: 1 } : undefined}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <path
          d="M59 79 L78 59 L78 41 L59 21 L56 31 L69 45 L69 55 L56 69 Z"
          fill={`url(#${gradRight})`}
        />
        <path
          d="M61 73 L73 60 L73 40 L61 27 L59 32 L69 43 L69 57 L59 68 Z"
          fill={isLight ? '#FFFFFF' : '#EAF4FF'}
          opacity="0.16"
        />
      </motion.g>

      {/* Central convergence crossbar accents */}
      <line x1="33" y1="50" x2="41" y2="50" stroke={cyan} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
      <line x1="59" y1="50" x2="67" y2="50" stroke={violet} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />

      {/* Luminous central core aura */}
      <motion.circle
        cx="50"
        cy="50"
        r="14"
        fill={`url(#${gradCore})`}
        animate={
          shouldPulse
            ? { scale: [0.85, 1.18, 0.85], opacity: [0.45, 0.85, 0.45] }
            : shouldAnimate
            ? { scale: [0.2, 1.1, 1], opacity: [0, 0.85, 0.6] }
            : undefined
        }
        transition={
          shouldPulse
            ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }
        }
        style={{ transformOrigin: '50px 50px', opacity: shouldPulse || shouldAnimate ? undefined : 0.48 }}
      />

      {/* Precision central diamond / star core */}
      <motion.path
        d="M50 38 L54.8 45.2 L62 50 L54.8 54.8 L50 62 L45.2 54.8 L38 50 L45.2 45.2 Z"
        fill={coreFill}
        initial={shouldAnimate ? { scale: 0, rotate: -45, opacity: 0 } : false}
        animate={
          shouldPulse
            ? { scale: [0.95, 1.08, 0.95], opacity: 1 }
            : shouldAnimate
            ? { scale: 1, rotate: 0, opacity: 1 }
            : undefined
        }
        transition={
          shouldPulse
            ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }
        }
        style={{ transformOrigin: '50px 50px' }}
      />
      {/* Tiny inner core anchor */}
      <circle cx="50" cy="50" r="2.2" fill={cyan} />
    </svg>
  );
}
