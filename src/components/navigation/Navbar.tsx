import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import type { Theme } from '../../hooks/useTheme';
import { NavbarLogo } from '../branding/NavbarLogo';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeId: string;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
}

export function Navbar({
  activeId,
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenResume,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="no-print fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-3.5 py-2 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'surface-glass shadow-[0_14px_40px_-20px_rgba(0,0,0,0.55)]'
              : 'border border-transparent bg-[var(--bg)]/55 backdrop-blur-md'
          }`}
        >
          {/* Abstract Code Genesis Navbar Logo */}
          <div className="flex items-center gap-2.5">
            <NavbarLogo theme={theme} onClick={() => handleNavClick('home')} />
            <span className="hidden items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-secondary)]/80 px-2 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] sm:inline-flex">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)] shadow-[0_0_8px_var(--emerald)]"
                aria-hidden="true"
              />
              <span>~/dev</span>
              <span
                className="inline-block h-3 w-[5px] animate-pulse bg-[#50D8FF]/80"
                aria-hidden="true"
              />
            </span>
          </div>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`relative isolate rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[var(--text)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-lg border border-[var(--border-strong)] bg-[var(--card)]"
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette (Ctrl+K)"
              className="hidden h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/80 px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] md:inline-flex"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="font-mono text-[11px]">Ctrl K</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)]/80 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden h-9 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110 sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)]/80 text-[var(--text)] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="no-print fixed inset-0 z-40 bg-black/55 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-[82vw] max-w-xs flex-col border-l border-[var(--border)] bg-[var(--bg-secondary)] p-6 pt-20 shadow-2xl"
            >
              <div className="mb-4 font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                Navigation
              </div>
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'border border-[var(--accent)]/30 bg-[var(--accent)]/12 text-[var(--accent)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--card)] hover:text-[var(--text)]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                        ) : null}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex flex-col gap-2.5 border-t border-[var(--border)] pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-white"
                >
                  <FileText className="h-4 w-4" />
                  View / Print Resume
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 text-sm font-medium text-[var(--text-secondary)]"
                >
                  <Command className="h-4 w-4" />
                  Command Palette
                </button>
              </div>

              <div className="mt-auto text-xs text-[var(--text-muted)]">
                {PROFILE.shortRole} · {PROFILE.location}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
