import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { ExternalLink, Terminal as TerminalIcon } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { TIMELINE_ENTRIES } from '../data/experience';
import { BONGO_ANIMATIONS } from '../data/bongoCatAnimations';
import { TEAM_COMMAND_MAP, TEAM_MEMBERS, type TeamMember } from '../data/teamMembers';
import type { BongoCatController } from '../hooks/useBongoCat';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';

type TerminalLine =
  | {
      id: number;
      kind: 'input' | 'output' | 'accent' | 'error';
      text: string;
    }
  | {
      id: number;
      kind: 'team-list';
    }
  | {
      id: number;
      kind: 'redirect-link';
      member: TeamMember;
    };

const QUICK_COMMANDS = ['help', 'about', 'projects', 'skills', 'github', 'contact', 'clear'];

interface TerminalSectionProps {
  onToggleTheme: () => void;
  onOpenResume: () => void;
  bongoCat: BongoCatController;
}

export function TerminalSection({
  onToggleTheme,
  onOpenResume,
  bongoCat,
}: TerminalSectionProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 1, kind: 'accent', text: 'YG-Portfolio CLI v1.0 — interactive developer shell' },
    { id: 2, kind: 'output', text: "Type 'help' or click a command chip below to inspect Yashwanth's work." },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [pendingRedirect, setPendingRedirect] = useState<string | null>(null);

  const nextId = useRef(3);
  const scrollRef = useRef<HTMLDivElement>(null);
  const redirectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current !== null) {
        window.clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const cancelRedirect = () => {
    if (redirectTimerRef.current !== null) {
      window.clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
    if (pendingRedirect) {
      const name = pendingRedirect;
      setPendingRedirect(null);
      pushLines([{ kind: 'output', text: `Cancelled redirect to ${name}'s portfolio.` }]);
    }
  };

  const pushLines = (
    entries: Array<
      | { kind: 'input' | 'output' | 'accent' | 'error'; text: string }
      | { kind: 'team-list' }
      | { kind: 'redirect-link'; member: TeamMember }
    >
  ) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ id: nextId.current++, ...entry }) as TerminalLine),
    ]);
    window.setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 25);
  };

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    const cmd = trimmed.toLowerCase();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIdx(-1);

    // Clear terminal WITHOUT dismissing or hiding Bongo Cat
    if (cmd === 'clear') {
      setLines([
        { id: nextId.current++, kind: 'accent', text: 'Terminal cleared. Type "help" to list commands.' },
      ]);
      return;
    }

    const outputs: Array<
      | { kind: 'input' | 'output' | 'accent' | 'error'; text: string }
      | { kind: 'team-list' }
      | { kind: 'redirect-link'; member: TeamMember }
    > = [{ kind: 'input', text: `$ ${trimmed}` }];

    // Exact case-insensitive match for teammate portfolio commands (never partial)
    const teamMember = Object.prototype.hasOwnProperty.call(TEAM_COMMAND_MAP, cmd)
      ? TEAM_COMMAND_MAP[cmd]
      : undefined;

    if (teamMember) {
      if (redirectTimerRef.current !== null) {
        window.clearTimeout(redirectTimerRef.current);
      }
      setPendingRedirect(teamMember.name);
      outputs.push(
        { kind: 'accent', text: `Found ${teamMember.name}'s portfolio!` },
        { kind: 'output', text: `Redirecting you to ${teamMember.name}'s personal website...` },
        { kind: 'redirect-link', member: teamMember }
      );
      pushLines(outputs);

      redirectTimerRef.current = window.setTimeout(() => {
        redirectTimerRef.current = null;
        setPendingRedirect(null);
        try {
          window.location.assign(teamMember.url);
        } catch {
          // Clickable link stays visible as fallback
        }
      }, 1500);
      return;
    }

    // Team listing command
    if (cmd === 'team') {
      outputs.push(
        { kind: 'accent', text: 'TEAM PORTFOLIOS' },
        { kind: 'team-list' },
        { kind: 'output', text: "Type a teammate's name to explore their portfolio." }
      );
      pushLines(outputs);
      return;
    }

    // Secret summon command (case-insensitive, prevents duplicate instances)
    if (cmd === 'yashwanth') {
      const { alreadyActive } = bongoCat.summon();
      outputs.push({
        kind: 'accent',
        text: alreadyActive
          ? 'Bongo Cat is already vibing here! Try: dance, wave, sleep, surprised, celebrate, coffee, angry 🐱'
          : 'Secret developer mode activated... 🐱  (Try: help, dance, wave, sleep, surprised, celebrate, coffee, angry)',
      });
      pushLines(outputs);
      return;
    }

    // Companion visibility & greeting commands
    if (cmd === 'exit') {
      if (bongoCat.dismiss()) {
        outputs.push({ kind: 'output', text: 'Bongo Cat dismissed. Type "yashwanth" to summon again! 🐾' });
      } else {
        outputs.push({ kind: 'output', text: 'Nothing to exit right now.' });
      }
      pushLines(outputs);
      return;
    }

    if (cmd === 'hide') {
      if (bongoCat.hide()) {
        outputs.push({ kind: 'output', text: 'Bongo Cat tucked away temporarily. Type "show" to bring it back.' });
      } else {
        outputs.push({ kind: 'output', text: 'Bongo Cat is not active right now.' });
      }
      pushLines(outputs);
      return;
    }

    if (cmd === 'show') {
      if (bongoCat.show()) {
        outputs.push({ kind: 'accent', text: 'Bongo Cat popped back in! 👋' });
      } else {
        outputs.push({ kind: 'output', text: 'Nothing hidden right now. Explore with "help"!' });
      }
      pushLines(outputs);
      return;
    }

    if (cmd === 'hello') {
      if (bongoCat.sayHello()) {
        outputs.push({ kind: 'accent', text: 'Bongo Cat waves a paw back at you! 🐾' });
      } else {
        outputs.push({ kind: 'accent', text: 'Hello! Type "help" to explore projects, skills, and more.' });
      }
      pushLines(outputs);
      return;
    }

    // Check the 8 Bongo Cat animation commands (case-insensitive)
    const animResult = bongoCat.triggerCommand(cmd);
    if (animResult) {
      outputs.push({ kind: 'accent', text: animResult.terminalReply });
      pushLines(outputs);
      return;
    }

    switch (cmd) {
      case 'help':
        outputs.push(
          { kind: 'accent', text: 'Available commands:' },
          { kind: 'output', text: '  about       — Developer summary & positioning' },
          { kind: 'output', text: '  projects    — Featured & verified repositories' },
          { kind: 'output', text: '  skills      — Core stack categories' },
          { kind: 'output', text: '  experience  — Internships, hackathons & certifications' },
          { kind: 'output', text: '  github      — Open GitHub profile details' },
          { kind: 'output', text: '  contact     — Contact channels & availability' },
          { kind: 'output', text: '  resume      — Open the print-ready resume view' },
          { kind: 'output', text: '  theme       — Toggle dark / light theme' },
          { kind: 'output', text: '  hello       — Say hello' },
          { kind: 'output', text: '  clear       — Clear terminal output' },
          { kind: 'accent', text: '\nEaster egg & Bongo Cat:' },
          { kind: 'output', text: '  yashwanth   — Summon Bongo Cat.' },
          ...BONGO_ANIMATIONS.map((a) => ({
            kind: 'output' as const,
            text: `  ${a.command.padEnd(11)} — ${a.description}`,
          })),
          { kind: 'output', text: '  hide / show — Temporarily hide or bring back the cat' },
          { kind: 'output', text: '  exit        — Dismiss Bongo Cat' },
          { kind: 'accent', text: '\nEaster egg — Team portfolios:' },
          { kind: 'output', text: '  team        — View teammate portfolios.' },
          ...TEAM_MEMBERS.map((m) => ({
            kind: 'output' as const,
            text: `  ${m.command.padEnd(11)} — Visit ${m.name}'s portfolio.`,
          }))
        );
        break;

      case 'whoami':
      case 'about':
        outputs.push(
          { kind: 'accent', text: `${PROFILE.name} — ${PROFILE.roleLine}` },
          { kind: 'output', text: PROFILE.positioning },
          { kind: 'output', text: `Location: ${PROFILE.location}` }
        );
        break;

      case 'projects':
        outputs.push({ kind: 'accent', text: 'Portfolio projects (verified status included):' });
        PROJECTS.forEach((p) => {
          outputs.push({
            kind: 'output',
            text: `  • ${p.title.padEnd(26)} [${p.status}]${p.repoName ? ` — github/${p.repoName}` : ''}`,
          });
        });
        break;

      case 'skills':
        outputs.push(
          { kind: 'accent', text: 'Development toolkit:' },
          { kind: 'output', text: '  Frontend : HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Tailwind, Three.js' },
          { kind: 'output', text: '  Mobile   : Flutter, Dart, Provider, React Native (concept)' },
          { kind: 'output', text: '  Backend  : Node.js, Java, C/C++, REST APIs' },
          { kind: 'output', text: '  AI / ML  : Python, TensorFlow, TensorFlow.js, Keras, NumPy' },
          { kind: 'output', text: '  Database : SQLite (sqflite), MySQL, Firebase / Firestore' },
          { kind: 'output', text: '  Tools    : Git, GitHub, VS Code, Figma, Unity, Claude Code, Antigravity' }
        );
        break;

      case 'experience':
        outputs.push({ kind: 'accent', text: 'Verified experience & milestones:' });
        TIMELINE_ENTRIES.forEach((e) => {
          outputs.push({
            kind: 'output',
            text: `  • ${e.organization} — ${e.title} (${e.period})`,
          });
        });
        break;

      case 'github':
        outputs.push(
          { kind: 'accent', text: `GitHub: ${PROFILE.githubUrl}` },
          { kind: 'output', text: '  7 public repositories (SpendMate, ShopSmart, Smartstack-impactx, SMARTSTACK, + 3 empty placeholders).' }
        );
        break;

      case 'contact':
        outputs.push(
          { kind: 'accent', text: 'Reach out:' },
          { kind: 'output', text: `  Email  : ${PROFILE.email}` },
          { kind: 'output', text: `  Phone  : ${PROFILE.phone}` },
          { kind: 'output', text: `  GitHub : ${PROFILE.githubUrl}` },
          { kind: 'output', text: `  Status : ${PROFILE.availability}` }
        );
        break;

      case 'theme':
        onToggleTheme();
        outputs.push({ kind: 'accent', text: 'Theme toggled smoothly.' });
        break;

      case 'resume':
        onOpenResume();
        outputs.push({ kind: 'accent', text: 'Opening print-ready resume view...' });
        break;

      default:
        outputs.push({
          kind: 'error',
          text: `Command not found: "${trimmed}". Try "help" to see available commands.`,
        });
    }

    pushLines(outputs);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next] ?? '');
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next] ?? '');
      }
      return;
    }

    bongoCat.handleTerminalInputKey(e.key);
  };

  return (
    <section id="terminal" className="relative py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Interactive Shell"
          title="Explore via terminal."
          description="Prefer the command line? Run real commands below to query projects, skills, experience, or toggle the portfolio theme."
        />

        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A0F1A] shadow-[0_28px_70px_-30px_rgba(0,0,0,0.75)]">
            {/* Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 bg-[#12192A] px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-xs text-[#9AA6BA]">
                <TerminalIcon className="h-3.5 w-3.5 text-[#34D399]" />
                <span>yashwanth@portfolio:~</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10.5px] text-[#CBD5E1] transition-colors hover:border-[#6C8CFF]/50 hover:text-white"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            {/* Output */}
            <div
              ref={scrollRef}
              className="h-72 overflow-y-auto px-4 py-4 font-mono text-[12px] leading-relaxed sm:px-5"
              aria-live="polite"
            >
              {lines.map((line) => {
                if (line.kind === 'team-list') {
                  return (
                    <div key={line.id} className="my-2 grid max-w-xs gap-1.5">
                      {TEAM_MEMBERS.map((member, idx) => (
                        <button
                          key={member.command}
                          type="button"
                          onClick={() => runCommand(member.command)}
                          className="group flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-left text-xs text-[#F5F7FF] transition-colors hover:border-[#6C8CFF]/55 hover:bg-[#6C8CFF]/15"
                        >
                          <span>
                            <span className="mr-2 text-[#6C8CFF]">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            {member.name}
                          </span>
                          <ExternalLink className="h-3 w-3 text-[#9AA6BA] transition-colors group-hover:text-[#6C8CFF]" />
                        </button>
                      ))}
                    </div>
                  );
                }

                if (line.kind === 'redirect-link') {
                  return (
                    <div key={line.id} className="my-1.5 flex flex-wrap items-center gap-2.5">
                      <a
                        href={line.member.url}
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#34D399]/35 bg-[#34D399]/10 px-2.5 py-1 text-[11.5px] text-[#34D399] underline-offset-2 hover:bg-[#34D399]/20 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3 shrink-0" />
                        <span className="break-all">{line.member.url}</span>
                      </a>
                      {pendingRedirect === line.member.name ? (
                        <button
                          type="button"
                          onClick={cancelRedirect}
                          className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[10.5px] text-[#CBD5E1] hover:border-rose-400/50 hover:text-rose-300"
                        >
                          Cancel
                        </button>
                      ) : null}
                    </div>
                  );
                }

                return (
                  <div
                    key={line.id}
                    className={
                      line.kind === 'input'
                        ? 'mt-2 text-[#F5F7FF] first:mt-0'
                        : line.kind === 'accent'
                        ? 'text-[#6C8CFF]'
                        : line.kind === 'error'
                        ? 'text-rose-400'
                        : 'whitespace-pre-wrap text-[#9AA6BA]'
                    }
                  >
                    {line.text}
                  </div>
                );
              })}
            </div>

            {/* Prompt input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/8 bg-[#0E1422] px-4 py-3 sm:px-5"
            >
              <label htmlFor="portfolio-cli-input" className="font-mono text-xs text-[#34D399]">
                $&gt;
              </label>
              <input
                id="portfolio-cli-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command (help, projects, skills, theme...)"
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent font-mono text-xs text-[#F5F7FF] placeholder-[#64748B] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-md bg-[#6C8CFF]/18 px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#6C8CFF] transition-colors hover:bg-[#6C8CFF]/30"
              >
                Run
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
