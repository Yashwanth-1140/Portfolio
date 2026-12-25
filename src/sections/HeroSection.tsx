import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface HeroSectionProps {
  onOpenResume: () => void;
  onJumpToTerminal: () => void;
}

export function HeroSection({ onOpenResume, onJumpToTerminal }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-5 flex flex-wrap items-center justify-center gap-3"
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full p-[2px]">
            <div aria-hidden="true" className="portrait-ring absolute inset-0 rounded-full" />
            <img
              src={PROFILE.photoUrl}
              alt="Yashwanth G."
              width={48}
              height={48}
              className="relative h-full w-full rounded-full border-2 border-[var(--bg)] bg-white object-cover object-top"
            />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--card)]/85 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-sm backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--emerald)] opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--emerald)]" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>
        </motion.div>

        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.9rem] lg:leading-[1.06]"
        >
          Building ideas into{' '}
          <span className="text-gradient">digital experiences.</span>
        </motion.h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
        >
          {PROFILE.heroSubheadline}
        </motion.p>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-3 font-mono text-xs tracking-wide text-[var(--text-muted)]"
        >
          {PROFILE.roleLine}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={scrollToProjects}
            className="group inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(108,140,255,0.65)] transition-all hover:-translate-y-0.5 hover:brightness-110"
          >
            <span>Explore Projects</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--card)] px-5 text-sm font-semibold text-[var(--text)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/50"
          >
            <FileText className="h-4 w-4 text-[var(--accent)]" />
            <span>Download Resume</span>
          </button>
        </motion.div>

        {/* Social & Quick CLI links */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.34 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
        >
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/70 px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href={PROFILE.linkedinConfigured ? PROFILE.linkedinUrl : '#contact'}
            target={PROFILE.linkedinConfigured ? '_blank' : undefined}
            rel={PROFILE.linkedinConfigured ? 'noreferrer' : undefined}
            onClick={(e) => {
              if (!PROFILE.linkedinConfigured) {
                e.preventDefault();
                scrollToContact();
              }
            }}
            aria-label="LinkedIn profile"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/70 px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>

          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/70 px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </button>

          <button
            type="button"
            onClick={onJumpToTerminal}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--accent)]/25 bg-[var(--accent)]/8 px-3 font-mono text-[11px] font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/15"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>Try CLI</span>
            <ArrowDownRight className="h-3 w-3" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
