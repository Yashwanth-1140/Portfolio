import { motion, useReducedMotion } from 'framer-motion';
import { GenesisSymbol } from './GenesisSymbol';
import type { Theme } from '../../hooks/useTheme';

interface NavbarLogoProps {
  theme: Theme;
  onClick: () => void;
}

export function NavbarLogo({ theme, onClick }: NavbarLogoProps) {
  const prefersReduced = useReducedMotion();

  return (
    <a
      href="#home"
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      aria-label="Yashwanth G. — return to homepage"
      className="group inline-flex items-center gap-2.5 rounded-xl px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#50D8FF]"
    >
      <motion.span
        whileHover={prefersReduced ? undefined : { rotate: 8, scale: 1.06 }}
        whileTap={prefersReduced ? undefined : { scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
        className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--card)]/90 shadow-sm transition-colors group-hover:border-[#50D8FF]/50"
      >
        {/* Subtle restrained core halo on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_center,rgba(80,216,255,0.22),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <GenesisSymbol
          size={28}
          variant={theme === 'light' ? 'light' : 'dark'}
          corePulse
        />
      </motion.span>
    </a>
  );
}
