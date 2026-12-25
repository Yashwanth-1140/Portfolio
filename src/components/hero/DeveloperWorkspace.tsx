import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Code2, Cpu, Smartphone, Terminal } from 'lucide-react';

interface EditorTab {
  id: string;
  label: string;
  tag: string;
  icon: typeof Code2;
  lines: Array<{ num: number; tokens: Array<{ text: string; color: string }> }>;
  footer: string;
}

const EDITOR_TABS: EditorTab[] = [
  {
    id: 'spendmate',
    label: 'settlement.dart',
    tag: 'Flutter · SQLite',
    icon: Smartphone,
    footer: 'Yashwanth-1140/SpendMate · Greedy minimum-transfer solver',
    lines: [
      {
        num: 1,
        tokens: [
          { text: 'class ', color: '#A78BFA' },
          { text: 'SettlementAlgorithm ', color: '#6C8CFF' },
          { text: '{', color: '#CBD5E1' },
        ],
      },
      {
        num: 2,
        tokens: [
          { text: '  static ', color: '#A78BFA' },
          { text: 'List<Transfer> ', color: '#38BDF8' },
          { text: 'minimize(', color: '#F5F7FF' },
          { text: 'Map<String, double> ', color: '#38BDF8' },
          { text: 'bal) {', color: '#CBD5E1' },
        ],
      },
      {
        num: 3,
        tokens: [
          { text: '    while ', color: '#A78BFA' },
          { text: '(remaining.isNotEmpty) {', color: '#CBD5E1' },
        ],
      },
      {
        num: 4,
        tokens: [
          { text: '      final ', color: '#A78BFA' },
          { text: 'debtor ', color: '#F5F7FF' },
          { text: '= largestDebtor(remaining);', color: '#9AA6BA' },
        ],
      },
      {
        num: 5,
        tokens: [
          { text: '      final ', color: '#A78BFA' },
          { text: 'creditor ', color: '#F5F7FF' },
          { text: '= largestCreditor(remaining);', color: '#9AA6BA' },
        ],
      },
      {
        num: 6,
        tokens: [
          { text: '      final ', color: '#A78BFA' },
          { text: 'pay ', color: '#F5F7FF' },
          { text: '= min(debt.abs(), credit);', color: '#34D399' },
        ],
      },
      {
        num: 7,
        tokens: [
          { text: '      suggestions.add(', color: '#CBD5E1' },
          { text: 'Transfer(debtor, creditor, pay)', color: '#FBBF24' },
          { text: ');', color: '#CBD5E1' },
        ],
      },
      {
        num: 8,
        tokens: [{ text: '    }', color: '#CBD5E1' }],
      },
      {
        num: 9,
        tokens: [
          { text: '    return ', color: '#A78BFA' },
          { text: 'suggestions;', color: '#34D399' },
        ],
      },
      {
        num: 10,
        tokens: [{ text: '  }', color: '#CBD5E1' }],
      },
      {
        num: 11,
        tokens: [{ text: '}', color: '#CBD5E1' }],
      },
    ],
  },
  {
    id: 'shopsmart',
    label: 'recommendations.js',
    tag: 'React · Engine',
    icon: Code2,
    footer: 'Yashwanth-1140/ShopSmart · Content + Collaborative hybrid',
    lines: [
      {
        num: 1,
        tokens: [
          { text: 'export function ', color: '#A78BFA' },
          { text: 'rankHybrid', color: '#6C8CFF' },
          { text: '(products, profile) {', color: '#CBD5E1' },
        ],
      },
      {
        num: 2,
        tokens: [
          { text: '  const ', color: '#A78BFA' },
          { text: 'tagFreq ', color: '#F5F7FF' },
          { text: '= buildTagWeights(profile.viewed);', color: '#9AA6BA' },
        ],
      },
      {
        num: 3,
        tokens: [
          { text: '  return ', color: '#A78BFA' },
          { text: 'products', color: '#38BDF8' },
        ],
      },
      {
        num: 4,
        tokens: [
          { text: '    .filter(', color: '#CBD5E1' },
          { text: 'p => !profile.viewed.includes(p.id)', color: '#9AA6BA' },
          { text: ')', color: '#CBD5E1' },
        ],
      },
      {
        num: 5,
        tokens: [
          { text: '    .map(', color: '#CBD5E1' },
          { text: 'p => ({', color: '#F5F7FF' },
        ],
      },
      {
        num: 6,
        tokens: [
          { text: '      ...p,', color: '#CBD5E1' },
        ],
      },
      {
        num: 7,
        tokens: [
          { text: '      score: ', color: '#FBBF24' },
          { text: 'tagOverlap(p, tagFreq) + p.rating * ', color: '#34D399' },
          { text: '0.3', color: '#F472B6' },
        ],
      },
      {
        num: 8,
        tokens: [
          { text: '    }))', color: '#F5F7FF' },
        ],
      },
      {
        num: 9,
        tokens: [
          { text: '    .sort(', color: '#CBD5E1' },
          { text: '(a, b) => b.score - a.score', color: '#6C8CFF' },
          { text: ');', color: '#CBD5E1' },
        ],
      },
      {
        num: 10,
        tokens: [{ text: '}', color: '#CBD5E1' }],
      },
    ],
  },
  {
    id: 'smartstack',
    label: 'cargo_viewport.tsx',
    tag: 'Next.js · Three.js',
    icon: Cpu,
    footer: 'Yashwanth-1140/Smartstack-impactx · 3D container frame',
    lines: [
      {
        num: 1,
        tokens: [
          { text: 'function ', color: '#A78BFA' },
          { text: 'ContainerFrame', color: '#6C8CFF' },
          { text: '({ w = 2.4, h = 2.6, l = 12 }) {', color: '#CBD5E1' },
        ],
      },
      {
        num: 2,
        tokens: [
          { text: '  return ', color: '#A78BFA' },
          { text: '(', color: '#CBD5E1' },
        ],
      },
      {
        num: 3,
        tokens: [
          { text: '    <group>', color: '#38BDF8' },
        ],
      },
      {
        num: 4,
        tokens: [
          { text: '      <mesh ', color: '#38BDF8' },
          { text: 'rotation={[-Math.PI / 2, 0, 0]}', color: '#34D399' },
          { text: '>', color: '#38BDF8' },
        ],
      },
      {
        num: 5,
        tokens: [
          { text: '        <planeGeometry ', color: '#38BDF8' },
          { text: 'args={[w, l]}', color: '#FBBF24' },
          { text: ' />', color: '#38BDF8' },
        ],
      },
      {
        num: 6,
        tokens: [
          { text: '        <meshStandardMaterial ', color: '#38BDF8' },
          { text: 'color="#334155"', color: '#F472B6' },
          { text: ' />', color: '#38BDF8' },
        ],
      },
      {
        num: 7,
        tokens: [{ text: '      </mesh>', color: '#38BDF8' }],
      },
      {
        num: 8,
        tokens: [
          { text: '      <lineSegments>', color: '#38BDF8' },
          { text: ' {/* wireframe edges */}', color: '#64748B' },
        ],
      },
      {
        num: 9,
        tokens: [{ text: '      </lineSegments>', color: '#38BDF8' }],
      },
      {
        num: 10,
        tokens: [{ text: '    </group>', color: '#38BDF8' }],
      },
      {
        num: 11,
        tokens: [{ text: '  );', color: '#CBD5E1' }],
      },
      {
        num: 12,
        tokens: [{ text: '}', color: '#CBD5E1' }],
      },
    ],
  },
];

const BOOT_LINES = [
  'Initializing developer environment...',
  'Loading creative ideas...',
  'Building applications...',
  'Ready to create something meaningful.',
];

interface DeveloperWorkspaceProps {
  onOpenProject: (id: string) => void;
}

export function DeveloperWorkspace({ onOpenProject }: DeveloperWorkspaceProps) {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<string>('spendmate');
  const [visibleLines, setVisibleLines] = useState<number>(
    prefersReduced ? BOOT_LINES.length : 1
  );

  useEffect(() => {
    if (prefersReduced) {
      setVisibleLines(BOOT_LINES.length);
      return;
    }
    const timers: number[] = [];
    BOOT_LINES.forEach((_, idx) => {
      if (idx === 0) return;
      timers.push(
        window.setTimeout(() => setVisibleLines(idx + 1), idx * 780 + 350)
      );
    });
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [prefersReduced]);

  const currentTab = EDITOR_TABS.find((t) => t.id === activeTab) ?? EDITOR_TABS[0];

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Subtle controlled ambient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 h-56 w-56 rounded-full blur-3xl"
        style={{ background: 'var(--orb-blue)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-10 h-56 w-56 rounded-full blur-3xl"
        style={{ background: 'var(--orb-violet)' }}
      />

      {/* Main Code Editor Panel */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B101B] shadow-[0_32px_70px_-28px_rgba(0,0,0,0.8)]"
      >
        {/* Window Chrome + Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 bg-[#101625] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>

          <div
            role="tablist"
            aria-label="Featured repository snippets"
            className="flex flex-wrap items-center gap-1"
          >
            {EDITOR_TABS.map((tab) => {
              const Icon = tab.icon;
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    selected
                      ? 'bg-[#6C8CFF]/18 text-[#F5F7FF] ring-1 ring-[#6C8CFF]/35'
                      : 'text-[#9AA6BA] hover:bg-white/5 hover:text-[#F5F7FF]'
                  }`}
                >
                  <Icon className="h-3 w-3 text-[#6C8CFF]" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Code Body */}
        <div className="overflow-x-auto px-4 py-4 font-mono text-[11.5px] leading-6 sm:text-[12px]">
          <motion.div
            key={currentTab.id}
            initial={prefersReduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            {currentTab.lines.map((line) => (
              <div key={line.num} className="flex gap-3.5 whitespace-pre">
                <span className="w-4 shrink-0 select-none text-right text-[#475569]">
                  {line.num}
                </span>
                <span>
                  {line.tokens.map((tok, i) => (
                    <span key={i} style={{ color: tok.color }}>
                      {tok.text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Editor Status Bar */}
        <div className="flex items-center justify-between gap-2 border-t border-white/8 bg-[#0E1422] px-4 py-2 font-mono text-[10.5px] text-[#9AA6BA]">
          <span className="truncate">{currentTab.footer}</span>
          <button
            type="button"
            onClick={() =>
              onOpenProject(
                currentTab.id === 'smartstack' ? 'smart-stack' : currentTab.id
              )
            }
            className="shrink-0 text-[#6C8CFF] transition-colors hover:text-[#A78BFA]"
          >
            Open case study →
          </button>
        </div>
      </motion.div>

      {/* Secondary Floating Terminal Panel */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#0A0F1A]/95 shadow-2xl sm:-mt-3 sm:ml-10"
      >
        <div className="flex items-center justify-between border-b border-white/8 bg-[#12192A] px-3.5 py-2">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#9AA6BA]">
            <Terminal className="h-3.5 w-3.5 text-[#34D399]" />
            <span>workspace.sh</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#34D399]">
            <CheckCircle2 className="h-3 w-3" />
            <span>verified build</span>
          </div>
        </div>

        <div className="space-y-1.5 px-4 py-3 font-mono text-[11.5px] leading-relaxed">
          {BOOT_LINES.slice(0, visibleLines).map((line, index) => {
            const isLast = index === BOOT_LINES.length - 1;
            return (
              <motion.p
                key={line}
                initial={prefersReduced ? false : { opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className={isLast ? 'text-[#34D399]' : 'text-[#CBD5E1]'}
              >
                <span className="mr-2 text-[#6C8CFF]">&gt;</span>
                {line}
              </motion.p>
            );
          })}
          {visibleLines < BOOT_LINES.length ? (
            <span
              aria-hidden="true"
              className="inline-block h-3.5 w-2 animate-pulse bg-[#6C8CFF] align-middle"
            />
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
