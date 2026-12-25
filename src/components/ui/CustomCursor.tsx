import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 360, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor="pointer"]'
      );
      setHoveringInteractive(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReduced, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]"
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: hoveringInteractive ? 0.4 : 1, opacity: hoveringInteractive ? 0.9 : 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[89] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent)]/50 bg-[var(--accent)]/5"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hoveringInteractive ? 40 : 28,
          height: hoveringInteractive ? 40 : 28,
          borderColor: hoveringInteractive
            ? 'rgba(167, 139, 250, 0.7)'
            : 'rgba(108, 140, 255, 0.45)',
        }}
        transition={{ duration: 0.18 }}
      />
    </>
  );
}
