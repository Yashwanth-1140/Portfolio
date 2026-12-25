import { memo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import type { BongoCatState } from '../../data/bongoCatAnimations';

interface BongoCatProps {
  visible: boolean;
  pose: BongoCatState;
  activePaw: 'left' | 'right' | 'both';
  greeting: string | null;
  onDismiss: () => void;
}

const CONFETTI_PIECES = [
  { x: 26, color: '#6C8CFF', rotate: -25, delay: 0 },
  { x: 52, color: '#F472B6', rotate: 42, delay: 0.08 },
  { x: 82, color: '#34D399', rotate: -18, delay: 0.14 },
  { x: 112, color: '#FBBF24', rotate: 60, delay: 0.04 },
  { x: 142, color: '#A78BFA', rotate: -48, delay: 0.1 },
  { x: 170, color: '#38BDF8', rotate: 30, delay: 0.18 },
  { x: 194, color: '#FB7185', rotate: -35, delay: 0.06 },
];

export const BongoCat = memo(function BongoCat({
  visible,
  pose,
  activePaw,
  greeting,
  onDismiss,
}: BongoCatProps) {
  const prefersReduced = useReducedMotion();

  const isTyping = pose === 'typing';
  const isDancing = pose === 'dancing';
  const isWaving = pose === 'waving';
  const isSleeping = pose === 'sleeping';
  const isSurprised = pose === 'surprised';
  const isCelebrating = pose === 'celebrating';
  const isCoffee = pose === 'drinkingCoffee';
  const isAngry = pose === 'angry';

  const leftDown =
    isTyping && (activePaw === 'left' || activePaw === 'both');
  const rightDown =
    isTyping && (activePaw === 'right' || activePaw === 'both');

  // Body physics per animation
  const bodyAnimate = prefersReduced
    ? undefined
    : isDancing
    ? { y: [0, -10, 0, -8, 0], x: [-5, 5, -5, 5, -5], rotate: [-3, 3, -3, 3, -3] }
    : isSurprised
    ? { y: [0, -18, 2, -6, 0], scale: [1, 1.07, 0.98, 1.02, 1] }
    : isCelebrating
    ? { y: [0, -14, 0, -11, 0], scale: [1, 1.05, 0.98, 1.04, 1] }
    : isAngry
    ? { x: [0, -3, 3, -3, 3, 0], y: [0, 1, 0] }
    : isSleeping
    ? { y: [0, 2.5, 0], scaleY: [1, 0.97, 1] }
    : isCoffee
    ? { y: [0, -1.5, 0] }
    : isTyping
    ? { y: [0, 1.5, 0] }
    : { y: [0, -2.5, 0] };

  const bodyTransition = prefersReduced
    ? undefined
    : isDancing
    ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' as const }
    : isSurprised
    ? { duration: 0.55, ease: 'easeOut' as const }
    : isCelebrating
    ? { duration: 0.65, repeat: Infinity, ease: 'easeInOut' as const }
    : isAngry
    ? { duration: 0.28, repeat: Infinity, ease: 'linear' as const }
    : isSleeping
    ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' as const }
    : isTyping
    ? { duration: 0.16 }
    : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' as const };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.aside
          key="bongo-cat-companion"
          aria-label="Interactive Bongo Cat companion"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.85 }}
          transition={
            prefersReduced
              ? { duration: 0.18 }
              : { type: 'spring', stiffness: 310, damping: 24 }
          }
          className="no-print pointer-events-none fixed right-3 bottom-3 z-[60] w-[120px] select-none sm:right-5 sm:bottom-5 sm:w-[200px]"
          style={{
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
            paddingRight: 'env(safe-area-inset-right, 0px)',
          }}
        >
          <div className="group pointer-events-auto relative">
            {/* Speech bubble */}
            <AnimatePresence>
              {greeting ? (
                <motion.div
                  key="bongo-bubble"
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.94 }}
                  transition={{ duration: 0.2 }}
                  role="status"
                  className="mb-1.5 ml-auto max-w-[196px] rounded-2xl rounded-br-sm border border-[var(--accent)]/45 bg-[#0F1627]/95 px-2.5 py-1.5 text-center font-mono text-[9.5px] leading-snug text-[#F5F7FF] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.68)] backdrop-blur-md sm:px-3 sm:py-2 sm:text-[10.5px]"
                >
                  {greeting}
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* Hover/focus dismiss button */}
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss Bongo Cat"
              title="Dismiss (or type exit)"
              className="absolute -top-1 -right-1 z-20 inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-[#0E1422]/92 text-[#9AA6BA] opacity-0 shadow-md transition-opacity duration-200 hover:border-rose-400/60 hover:text-white focus:opacity-100 group-hover:opacity-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            {/* Floating animation badge */}
            <div className="pointer-events-none absolute -top-1 left-1 z-10 rounded-full border border-white/12 bg-[#0E1422]/85 px-2 py-0.5 font-mono text-[8.5px] font-medium text-[#6C8CFF] opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:text-[9px]">
              {pose}
            </div>

            {/* Animated Character SVG */}
            <motion.div
              animate={bodyAnimate}
              transition={bodyTransition}
              className="drop-shadow-[0_14px_26px_rgba(0,0,0,0.5)]"
            >
              <svg
                viewBox="0 -30 220 182"
                className="h-auto w-full overflow-visible"
                role="img"
                aria-label={`Bongo Cat ${pose} animation`}
              >
                <defs>
                  <linearGradient id="bc2-desk" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1B253B" />
                    <stop offset="100%" stopColor="#0F1526" />
                  </linearGradient>
                  <linearGradient id="bc2-kbd" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#263351" />
                    <stop offset="100%" stopColor="#1C263E" />
                  </linearGradient>
                </defs>

                {/* === SPECIAL OVERLAY FX (BEHIND / ABOVE HEAD) === */}

                {/* Celebrating Confetti */}
                {isCelebrating && !prefersReduced ? (
                  <g>
                    {CONFETTI_PIECES.map((c, idx) => (
                      <motion.rect
                        key={idx}
                        x={c.x}
                        y={-18}
                        width="7"
                        height="4.5"
                        rx="1"
                        fill={c.color}
                        initial={{ y: -12, opacity: 0, rotate: 0 }}
                        animate={{
                          y: [-10, 88],
                          x: [c.x, c.x + (idx % 2 === 0 ? 10 : -10)],
                          rotate: [0, c.rotate * 4],
                          opacity: [1, 1, 0],
                        }}
                        transition={{
                          duration: 1.45,
                          delay: c.delay,
                          repeat: Infinity,
                          ease: 'easeIn',
                        }}
                      />
                    ))}
                  </g>
                ) : null}

                {/* Dancing Musical Notes */}
                {isDancing && !prefersReduced ? (
                  <g fontFamily="Inter, system-ui, sans-serif" fontWeight="700">
                    <motion.text
                      x="30"
                      y="18"
                      fontSize="18"
                      fill="#A78BFA"
                      animate={{ y: [24, -8], opacity: [0, 1, 0], rotate: [-12, 12] }}
                      transition={{ duration: 1.3, repeat: Infinity }}
                    >
                      ♪
                    </motion.text>
                    <motion.text
                      x="176"
                      y="12"
                      fontSize="20"
                      fill="#38BDF8"
                      animate={{ y: [20, -14], opacity: [0, 1, 0], rotate: [10, -10] }}
                      transition={{ duration: 1.5, delay: 0.4, repeat: Infinity }}
                    >
                      ♫
                    </motion.text>
                  </g>
                ) : null}

                {/* Sleeping Floating Zzz */}
                {isSleeping && !prefersReduced ? (
                  <g fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#6C8CFF">
                    {[
                      { x: 152, size: 12, delay: 0 },
                      { x: 168, size: 15, delay: 0.65 },
                      { x: 184, size: 19, delay: 1.3 },
                    ].map((z, i) => (
                      <motion.text
                        key={i}
                        x={z.x}
                        y={28}
                        fontSize={z.size}
                        animate={{ y: [36, -18], x: [z.x, z.x + 8], opacity: [0, 0.95, 0] }}
                        transition={{ duration: 2.2, delay: z.delay, repeat: Infinity }}
                      >
                        Z
                      </motion.text>
                    ))}
                  </g>
                ) : null}

                {/* Surprised Shock Lines */}
                {isSurprised ? (
                  <g stroke="#FBBF24" strokeWidth="3.2" strokeLinecap="round">
                    <line x1="110" y1="6" x2="110" y2="-10" />
                    <line x1="72" y1="16" x2="60" y2="4" />
                    <line x1="148" y1="16" x2="160" y2="4" />
                    <text
                      x="175"
                      y="24"
                      fontSize="24"
                      fontWeight="900"
                      fill="#FBBF24"
                      stroke="none"
                      fontFamily="Space Grotesk, sans-serif"
                    >
                      !
                    </text>
                  </g>
                ) : null}

                {/* Angry Steam Puffs + Vein Mark */}
                {isAngry ? (
                  <g>
                    {/* Cute anime anger vein */}
                    <g transform="translate(154, 18)" stroke="#FB7185" strokeWidth="3" fill="none" strokeLinecap="round">
                      <path d="M0 4 Q5 5 4 0" />
                      <path d="M12 4 Q7 5 8 0" />
                      <path d="M0 9 Q5 8 4 13" />
                      <path d="M12 9 Q7 8 8 13" />
                    </g>
                    {/* Steam puffs */}
                    {!prefersReduced ? (
                      <>
                        <motion.circle
                          cx="38"
                          cy="46"
                          r="7"
                          fill="#F1F5F9"
                          animate={{ y: [0, -18], x: [-4, -14], opacity: [0.85, 0], scale: [0.7, 1.4] }}
                          transition={{ duration: 0.9, repeat: Infinity }}
                        />
                        <motion.circle
                          cx="182"
                          cy="46"
                          r="7"
                          fill="#F1F5F9"
                          animate={{ y: [0, -18], x: [4, 14], opacity: [0.85, 0], scale: [0.7, 1.4] }}
                          transition={{ duration: 0.9, delay: 0.25, repeat: Infinity }}
                        />
                      </>
                    ) : null}
                  </g>
                ) : null}

                {/* === CORE CAT BODY === */}
                <g>
                  <ellipse cx="110" cy="122" rx="92" ry="18" fill="rgba(0,0,0,0.34)" />

                  {/* Ears */}
                  <path
                    d="M66 49 L58 20 Q60 15 66 19 L86 35 Z"
                    fill="#FFFFFF"
                    stroke="#1E293B"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path d="M67 40 L63 26 L77 35 Z" fill="#FBCFE8" />

                  <path
                    d="M154 49 L162 20 Q160 15 154 19 L134 35 Z"
                    fill="#FFFFFF"
                    stroke="#1E293B"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path d="M153 40 L157 26 L143 35 Z" fill="#FBCFE8" />

                  {/* Chubby head & torso */}
                  <path
                    d="M46 105 C44 64 62 32 110 32 C158 32 176 64 174 105 Z"
                    fill="#FFFFFF"
                    stroke="#1E293B"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />

                  {/* Forehead stripes */}
                  <path d="M100 35 Q102 44 100 47" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                  <path d="M110 34 Q110 43 110 48" stroke="#CBD5E1" strokeWidth="2.6" strokeLinecap="round" fill="none" />
                  <path d="M120 35 Q118 44 120 47" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" fill="none" />

                  {/* Cheeks */}
                  <ellipse
                    cx="77"
                    cy="72"
                    rx={isAngry ? 10 : 8.5}
                    ry="4.5"
                    fill={isAngry ? '#FDA4AF' : '#FBCFE8'}
                    opacity={isAngry ? 0.95 : 0.8}
                  />
                  <ellipse
                    cx="143"
                    cy="72"
                    rx={isAngry ? 10 : 8.5}
                    ry="4.5"
                    fill={isAngry ? '#FDA4AF' : '#FBCFE8'}
                    opacity={isAngry ? 0.95 : 0.8}
                  />

                  {/* === EYES PER STATE === */}
                  {isSleeping ? (
                    <g stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M80 61 Q87 67 94 61" />
                      <path d="M126 61 Q133 67 140 61" />
                    </g>
                  ) : isCelebrating || isDancing || isCoffee ? (
                    <g stroke="#0F172A" strokeWidth="3" strokeLinecap="round" fill="none">
                      <path d="M81 62 Q87 54 93 62" />
                      <path d="M127 62 Q133 54 139 62" />
                    </g>
                  ) : isSurprised ? (
                    <g>
                      <circle cx="87" cy="59" r="6.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
                      <circle cx="87" cy="59" r="2.6" fill="#0F172A" />
                      <circle cx="133" cy="59" r="6.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
                      <circle cx="133" cy="59" r="2.6" fill="#0F172A" />
                    </g>
                  ) : isAngry ? (
                    <g>
                      <line x1="78" y1="51" x2="96" y2="57" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
                      <line x1="142" y1="51" x2="124" y2="57" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
                      <circle cx="87" cy="61" r="4.2" fill="#0F172A" />
                      <circle cx="133" cy="61" r="4.2" fill="#0F172A" />
                    </g>
                  ) : isWaving ? (
                    <g>
                      <path d="M81 61 Q87 55 93 61" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" fill="none" />
                      <circle cx="133" cy="60" r="4.5" fill="#0F172A" />
                      <circle cx="131.6" cy="58.6" r="1.4" fill="#FFFFFF" />
                    </g>
                  ) : (
                    <g>
                      <circle cx="87" cy="60" r="4.5" fill="#0F172A" />
                      <circle cx="85.6" cy="58.6" r="1.4" fill="#FFFFFF" />
                      <circle cx="133" cy="60" r="4.5" fill="#0F172A" />
                      <circle cx="131.6" cy="58.6" r="1.4" fill="#FFFFFF" />
                    </g>
                  )}

                  {/* Whiskers */}
                  <g stroke="#334155" strokeWidth="1.8" strokeLinecap="round" opacity="0.65">
                    <line x1="50" y1="67" x2="64" y2="69" />
                    <line x1="52" y1="74" x2="65" y2="73" />
                    <line x1="170" y1="67" x2="156" y2="69" />
                    <line x1="168" y1="74" x2="155" y2="73" />
                  </g>

                  {/* === MOUTH PER STATE === */}
                  {isSurprised ? (
                    <ellipse cx="110" cy="74" rx="5.5" ry="7" fill="#FB7185" stroke="#0F172A" strokeWidth="2.4" />
                  ) : isAngry ? (
                    <path
                      d="M101 75 Q105 69 110 73 Q115 69 119 75"
                      fill="none"
                      stroke="#0F172A"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  ) : isCelebrating ? (
                    <path
                      d="M101 69 Q110 83 119 69 Z"
                      fill="#FDA4AF"
                      stroke="#0F172A"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                  ) : isSleeping ? (
                    <ellipse cx="110" cy="73" rx="3" ry="2.2" fill="#94A3B8" />
                  ) : (
                    <path
                      d="M100 70 Q105 76 110 70 Q115 76 120 70"
                      fill="none"
                      stroke="#0F172A"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </g>

                {/* Slanted desk */}
                <path
                  d="M12 104 L208 118 L204 136 L8 122 Z"
                  fill="url(#bc2-desk)"
                  stroke="#334155"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <line x1="12" y1="104" x2="208" y2="118" stroke="#6C8CFF" strokeWidth="1.6" strokeOpacity="0.6" />

                {/* Mechanical keyboard */}
                <g transform="translate(52, 97) rotate(4)">
                  <rect x="0" y="0" width="116" height="24" rx="5" fill="url(#bc2-kbd)" stroke="#475569" strokeWidth="1.6" />
                  <rect x="6" y="4" width="12" height="6" rx="1.5" fill={leftDown ? '#6C8CFF' : '#475569'} />
                  <rect x="21" y="4" width="12" height="6" rx="1.5" fill={leftDown ? '#A78BFA' : '#475569'} />
                  <rect x="36" y="4" width="12" height="6" rx="1.5" fill={isCelebrating ? '#34D399' : '#475569'} />
                  <rect x="51" y="4" width="12" height="6" rx="1.5" fill="#475569" />
                  <rect x="66" y="4" width="12" height="6" rx="1.5" fill={rightDown ? '#A78BFA' : '#475569'} />
                  <rect x="81" y="4" width="12" height="6" rx="1.5" fill={rightDown ? '#6C8CFF' : '#475569'} />
                  <rect x="96" y="4" width="14" height="6" rx="1.5" fill={isCelebrating ? '#34D399' : '#64748B'} />
                  <rect x="8" y="13" width="18" height="6" rx="1.5" fill={leftDown ? '#38BDF8' : '#334155'} />
                  <rect x="29" y="13" width="46" height="6" rx="1.5" fill={isTyping ? '#6C8CFF' : '#334155'} />
                  <rect x="78" y="13" width="16" height="6" rx="1.5" fill={rightDown ? '#38BDF8' : '#334155'} />
                  <rect x="97" y="13" width="13" height="6" rx="1.5" fill="#475569" />
                </g>

                {/* Typing impact bursts */}
                {leftDown ? (
                  <g stroke="#6C8CFF" strokeWidth="2.2" strokeLinecap="round">
                    <line x1="58" y1="98" x2="50" y2="90" />
                    <line x1="69" y1="94" x2="67" y2="85" />
                    <line x1="80" y1="97" x2="86" y2="89" />
                  </g>
                ) : null}
                {rightDown ? (
                  <g stroke="#A78BFA" strokeWidth="2.2" strokeLinecap="round">
                    <line x1="140" y1="102" x2="134" y2="93" />
                    <line x1="152" y1="100" x2="154" y2="91" />
                    <line x1="163" y1="104" x2="171" y2="97" />
                  </g>
                ) : null}

                {/* === COFFEE MUG PROP === */}
                {isCoffee ? (
                  <motion.g
                    style={{ transformOrigin: '110px 85px' }}
                    animate={
                      prefersReduced
                        ? undefined
                        : { y: [8, -10, -10, 8], rotate: [0, -14, -14, 0] }
                    }
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {/* Steam */}
                    <path d="M104 68 Q101 61 105 55" stroke="#E2E8F0" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.8" />
                    <path d="M112 67 Q115 60 111 54" stroke="#E2E8F0" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.8" />
                    {/* Cup body */}
                    <rect x="96" y="72" width="24" height="22" rx="4" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.4" />
                    <path d="M120 77 C128 77 128 89 120 89" fill="none" stroke="#1E293B" strokeWidth="2.4" />
                    <ellipse cx="108" cy="74" rx="9" ry="2.2" fill="#78350F" />
                    <circle cx="108" cy="83" r="3" fill="#6C8CFF" />
                  </motion.g>
                ) : null}

                {/* === LEFT PAW === */}
                <motion.g
                  style={{ transformOrigin: '62px 92px' }}
                  animate={
                    prefersReduced
                      ? undefined
                      : isCelebrating || isSurprised
                      ? { y: -28, rotate: -24 }
                      : isDancing
                      ? { y: [-24, -4, -24], rotate: [-14, 10, -14] }
                      : isSleeping
                      ? { y: 12, rotate: 4 }
                      : isCoffee
                      ? { x: 24, y: -12, rotate: -10 }
                      : isAngry
                      ? { y: [10, 0, 10], rotate: -4 }
                      : leftDown
                      ? { y: 12, rotate: -8 }
                      : { y: -11, rotate: 14 }
                  }
                  transition={
                    isDancing
                      ? { duration: 0.45, repeat: Infinity, ease: 'easeInOut' }
                      : isAngry
                      ? { duration: 0.28, repeat: Infinity }
                      : { duration: 0.1 }
                  }
                >
                  <path
                    d="M46 95 C44 79 62 72 74 82 C81 88 79 102 68 104 C58 106 48 103 46 95 Z"
                    fill="#FFFFFF"
                    stroke="#1E293B"
                    strokeWidth="3"
                  />
                  <circle cx="57" cy="91" r="2.2" fill="#FBCFE8" />
                  <circle cx="63" cy="87" r="2.2" fill="#FBCFE8" />
                  <circle cx="69" cy="91" r="2.2" fill="#FBCFE8" />
                </motion.g>

                {/* === RIGHT PAW === */}
                <motion.g
                  style={{ transformOrigin: '158px 98px' }}
                  animate={
                    prefersReduced
                      ? undefined
                      : isWaving
                      ? { y: -34, rotate: [12, 34, 8, 34, 12] }
                      : isCelebrating || isSurprised
                      ? { y: -28, rotate: 24 }
                      : isDancing
                      ? { y: [-4, -24, -4], rotate: [14, -10, 14] }
                      : isSleeping
                      ? { y: 12, rotate: -4 }
                      : isCoffee
                      ? { x: -24, y: -12, rotate: 10 }
                      : isAngry
                      ? { y: [0, 10, 0], rotate: 4 }
                      : rightDown
                      ? { y: 12, rotate: 8 }
                      : { y: -11, rotate: -14 }
                  }
                  transition={
                    isWaving
                      ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }
                      : isDancing
                      ? { duration: 0.45, repeat: Infinity, ease: 'easeInOut' }
                      : isAngry
                      ? { duration: 0.28, repeat: Infinity }
                      : { duration: 0.1 }
                  }
                >
                  <path
                    d="M174 100 C176 84 158 77 146 87 C139 93 141 107 152 109 C162 111 172 108 174 100 Z"
                    fill="#FFFFFF"
                    stroke="#1E293B"
                    strokeWidth="3"
                  />
                  <circle cx="151" cy="96" r="2.2" fill="#FBCFE8" />
                  <circle cx="157" cy="92" r="2.2" fill="#FBCFE8" />
                  <circle cx="163" cy="96" r="2.2" fill="#FBCFE8" />
                </motion.g>
              </svg>
            </motion.div>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
});
