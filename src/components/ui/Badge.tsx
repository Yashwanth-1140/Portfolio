import type { ReactNode } from 'react';

type BadgeTone = 'neutral' | 'accent' | 'violet' | 'emerald' | 'amber';

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONES: Record<BadgeTone, string> = {
  neutral:
    'border-[var(--border)] bg-[var(--bg-secondary)]/80 text-[var(--text-secondary)]',
  accent:
    'border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]',
  violet:
    'border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]',
  emerald:
    'border-[var(--emerald)]/30 bg-[var(--emerald)]/10 text-[var(--emerald)]',
  amber:
    'border-[var(--amber)]/35 bg-[var(--amber)]/10 text-[var(--amber)]',
};

export function Badge({ children, tone = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
