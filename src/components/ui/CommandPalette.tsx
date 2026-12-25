import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  FileText,
  FolderGit2,
  Github,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  Trophy,
  User,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS, type ProjectItem } from '../../data/projects';
import type { Theme } from '../../hooks/useTheme';

interface CommandAction {
  id: string;
  group: string;
  label: string;
  subtitle?: string;
  icon: typeof Home;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  theme: Theme;
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CommandPalette({
  open,
  theme,
  onClose,
  onToggleTheme,
  onOpenResume,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const scroll = (id: string) => {
      onClose();
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    };

    return [
      { id: 'nav-home', group: 'Navigate', label: 'Navigate to Home', icon: Home, run: () => scroll('home') },
      { id: 'nav-about', group: 'Navigate', label: 'View About', icon: User, run: () => scroll('about') },
      { id: 'nav-projects', group: 'Navigate', label: 'Open Projects', icon: FolderGit2, run: () => scroll('projects') },
      { id: 'nav-skills', group: 'Navigate', label: 'Explore Skills Constellation', icon: Code2, run: () => scroll('skills') },
      { id: 'nav-exp', group: 'Navigate', label: 'View Experience & Milestones', icon: Trophy, run: () => scroll('experience') },
      { id: 'nav-cli', group: 'Navigate', label: 'Open Interactive Terminal', icon: Terminal, run: () => scroll('terminal') },
      { id: 'nav-contact', group: 'Navigate', label: 'Navigate to Contact', icon: Mail, run: () => scroll('contact') },
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'View / Download Resume',
        subtitle: 'Print-ready PDF layout',
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: `Switch Theme to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'action-github',
        group: 'External',
        label: 'Open GitHub Profile',
        subtitle: PROFILE.githubUrl,
        icon: Github,
        run: () => {
          onClose();
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
        },
      },
      ...PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        group: 'Projects',
        label: project.title,
        subtitle: project.subtitle,
        icon: ArrowRight,
        run: () => {
          onClose();
          onSelectProject(project);
        },
      })),
    ];
  }, [onClose, onOpenResume, onSelectProject, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.subtitle?.toLowerCase().includes(q) ?? false)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        filtered[activeIndex]?.run();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, activeIndex, onClose]);

  const grouped = useMemo(() => {
    const groups: Array<{ name: string; items: Array<{ action: CommandAction; index: number }> }> = [];
    filtered.forEach((action, index) => {
      let existing = groups.find((g) => g.name === action.group);
      if (!existing) {
        existing = { name: action.group, items: [] };
        groups.push(existing);
      }
      existing.items.push({ action, index });
    });
    return groups;
  }, [filtered]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="no-print fixed inset-0 z-[80] flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--text-muted)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search projects..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                Esc
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="px-4 py-8 text-center text-xs text-[var(--text-muted)]">
                  No matching commands for “{query}”.
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.name} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                      {group.name}
                    </div>
                    {group.items.map(({ action, index }) => {
                      const Icon = action.icon;
                      const isActive = index === activeIndex;
                      return (
                        <button
                          key={action.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={action.run}
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? 'bg-[var(--accent)]/15 text-[var(--text)]'
                              : 'text-[var(--text-secondary)] hover:bg-[var(--card)]'
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isActive ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-medium">{action.label}</div>
                            {action.subtitle ? (
                              <div className="truncate text-[11px] text-[var(--text-muted)]">
                                {action.subtitle}
                              </div>
                            ) : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
              <span>↑↓ navigate · ↵ select</span>
              <span>Ctrl / Cmd + K</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
