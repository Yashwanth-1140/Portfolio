import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeading({ eyebrow, title, description, action }: SectionHeadingProps) {
  return (
    <Reveal className="mb-6 flex flex-col gap-3 sm:mb-8 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
          <span className="h-px w-5 bg-[var(--accent)]/60" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-[2.45rem] lg:leading-[1.1]">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </Reveal>
  );
}
