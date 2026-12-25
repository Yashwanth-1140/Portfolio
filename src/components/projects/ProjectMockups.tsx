import { useState } from 'react';
import {
  Activity,
  Box,
  CreditCard,
  HeartPulse,
  MapPin,
  ShieldAlert,
  Sparkles,
  Thermometer,
  Volume2,
  Wallet,
} from 'lucide-react';
import type { ProjectItem } from '../../data/projects';

interface ProjectMockupProps {
  type: ProjectItem['mockupType'];
  compact?: boolean;
}

function SpendMateMockup({ compact }: { compact?: boolean }) {
  const [view, setView] = useState<'overview' | 'split'>('overview');

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0F172A] via-[#131C31] to-[#1A1634] p-4 sm:p-5">
      {/* Subtle glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[#8B5CF6]/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#2DD4BF]/15 blur-2xl"
      />

      {/* Phone shell */}
      <div
        className={`relative w-full max-w-[270px] rounded-[24px] border border-white/15 bg-[#0F0F1A] p-3 shadow-2xl ${
          compact ? 'scale-95' : ''
        }`}
      >
        <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-white/15" />

        <div className="mb-2.5 flex items-center justify-between">
          <div>
            <div className="font-mono text-[9px] text-[#9AA6BA] uppercase">SpendMate · Offline</div>
            <div className="text-xs font-semibold text-white">Local SQLite Wallet</div>
          </div>
          <div className="flex rounded-md border border-white/10 bg-white/5 p-0.5 font-mono text-[9px]">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setView('overview');
              }}
              className={`rounded px-1.5 py-0.5 transition-colors ${
                view === 'overview' ? 'bg-[#8B5CF6] text-white' : 'text-[#9AA6BA]'
              }`}
            >
              Charts
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setView('split');
              }}
              className={`rounded px-1.5 py-0.5 transition-colors ${
                view === 'split' ? 'bg-[#2DD4BF] text-[#0F172A]' : 'text-[#9AA6BA]'
              }`}
            >
              Split
            </button>
          </div>
        </div>

        {view === 'overview' ? (
          <div className="space-y-2.5">
            <div className="rounded-xl border border-white/10 bg-gradient-to-r from-[#8B5CF6]/20 to-[#2DD4BF]/15 p-2.5">
              <div className="flex items-center justify-between text-[9px] text-[#CBD5E1]">
                <span>Sample Monthly View</span>
                <Wallet className="h-3 w-3 text-[#2DD4BF]" />
              </div>
              <div className="mt-1 font-display text-lg font-bold text-white">₹18,450</div>
              <div className="mt-1.5 flex gap-1.5 font-mono text-[8.5px]">
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[#2DD4BF]">UPI</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[#FBBF24]">Cash</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[#A78BFA]">Card</span>
              </div>
            </div>

            {/* Bar chart mockup */}
            <div className="rounded-xl border border-white/8 bg-[#171A2B] p-2.5">
              <div className="mb-2 flex items-center justify-between font-mono text-[8.5px] text-[#9AA6BA]">
                <span>fl_chart · Weekly</span>
                <span className="text-[#2DD4BF]">Demo UI</span>
              </div>
              <div className="flex h-12 items-end justify-between gap-1.5">
                {[38, 65, 48, 82, 54, 70, 44].map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-sm"
                      style={{
                        height: `${h}%`,
                        background:
                          i === 3
                            ? 'linear-gradient(to top, #8B5CF6, #2DD4BF)'
                            : 'rgba(139, 92, 246, 0.45)',
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-white/8 bg-white/5 px-2.5 py-1.5 text-[9.5px]">
              <span className="flex items-center gap-1.5 text-[#CBD5E1]">
                <CreditCard className="h-3 w-3 text-[#8B5CF6]" />
                CSV / JSON Backup
              </span>
              <span className="font-mono text-[9px] text-[#34D399]">Ready</span>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="rounded-xl border border-white/10 bg-[#171A2B] p-2.5">
              <div className="mb-1.5 font-mono text-[9px] text-[#2DD4BF]">
                SettlementAlgorithm.minimize()
              </div>
              <div className="space-y-1.5 text-[10px] text-[#CBD5E1]">
                <div className="flex items-center justify-between rounded bg-white/5 px-2 py-1">
                  <span>Member A → Member C</span>
                  <span className="font-mono text-[#2DD4BF]">₹420</span>
                </div>
                <div className="flex items-center justify-between rounded bg-white/5 px-2 py-1">
                  <span>Member B → Member C</span>
                  <span className="font-mono text-[#2DD4BF]">₹180</span>
                </div>
              </div>
            </div>
            <p className="px-1 font-mono text-[8.5px] leading-relaxed text-[#9AA6BA]">
              Illustrative preview matching largest debtor ↔ largest creditor to cut redundant
              transfers.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function SmartStackMockup() {
  const [wireframe, setWireframe] = useState(false);

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0A1120] via-[#0E182D] to-[#111B33] p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#9AA6BA]">
          <Box className="h-3.5 w-3.5 text-[#6C8CFF]" />
          <span>ThreeJSViewport · Conceptual Stack</span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setWireframe((w) => !w);
          }}
          className="rounded-md border border-white/12 bg-white/5 px-2 py-0.5 font-mono text-[9.5px] text-[#CBD5E1] transition-colors hover:border-[#6C8CFF]/50 hover:text-white"
        >
          {wireframe ? 'Solid' : 'Wireframe'}
        </button>
      </div>

      {/* Isometric SVG Container Grid */}
      <div className="my-2 flex items-center justify-center">
        <svg
          viewBox="0 -18 280 175"
          className="h-36 w-full max-w-[290px]"
          role="img"
          aria-label="Isometric shipping container cargo arrangement illustration"
        >
          {/* Base grid */}
          <polygon
            points="140,145 258,92 140,42 22,92"
            fill={wireframe ? 'none' : 'rgba(51,65,85,0.4)'}
            stroke="rgba(108,140,255,0.38)"
            strokeWidth="1"
            strokeDasharray={wireframe ? '4 3' : undefined}
          />
          {/* Container outer wireframe */}
          <path
            d="M22,92 L22,38 L140,-10 L258,38 L258,92 M140,42 L140,-10"
            fill="none"
            stroke="rgba(148,163,184,0.3)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Cargo Box 1 - Blue */}
          <g>
            <polygon points="88,118 134,98 134,64 88,84" fill={wireframe ? 'rgba(108,140,255,0.12)' : '#3b82f6'} stroke="#0f172a" strokeWidth="1" />
            <polygon points="48,98 88,118 88,84 48,64" fill={wireframe ? 'rgba(108,140,255,0.08)' : '#2563eb'} stroke="#0f172a" strokeWidth="1" />
            <polygon points="48,64 94,44 134,64 88,84" fill={wireframe ? 'rgba(108,140,255,0.18)' : '#60a5fa'} stroke="#0f172a" strokeWidth="1" />
          </g>

          {/* Cargo Box 2 - Violet */}
          <g>
            <polygon points="140,95 190,74 190,48 140,69" fill={wireframe ? 'rgba(167,139,250,0.12)' : '#8b5cf6'} stroke="#0f172a" strokeWidth="1" />
            <polygon points="104,76 140,95 140,69 104,50" fill={wireframe ? 'rgba(167,139,250,0.08)' : '#7c3aed'} stroke="#0f172a" strokeWidth="1" />
            <polygon points="104,50 154,29 190,48 140,69" fill={wireframe ? 'rgba(167,139,250,0.18)' : '#a78bfa'} stroke="#0f172a" strokeWidth="1" />
          </g>

          {/* Cargo Box 3 - Emerald */}
          <g>
            <polygon points="184,124 228,104 228,74 184,94" fill={wireframe ? 'rgba(52,211,153,0.12)' : '#10b981'} stroke="#0f172a" strokeWidth="1" />
            <polygon points="142,104 184,124 184,94 142,74" fill={wireframe ? 'rgba(52,211,153,0.08)' : '#059669'} stroke="#0f172a" strokeWidth="1" />
            <polygon points="142,74 186,54 228,74 184,94" fill={wireframe ? 'rgba(52,211,153,0.18)' : '#34d399'} stroke="#0f172a" strokeWidth="1" />
          </g>

          {/* Cargo Box 4 - Top Coral/Amber */}
          <g>
            <polygon points="88,76 128,58 128,32 88,50" fill={wireframe ? 'rgba(251,191,36,0.12)' : '#f59e0b'} stroke="#0f172a" strokeWidth="1" />
            <polygon points="58,60 88,76 88,50 58,34" fill={wireframe ? 'rgba(251,191,36,0.08)' : '#d97706'} stroke="#0f172a" strokeWidth="1" />
            <polygon points="58,34 98,16 128,32 88,50" fill={wireframe ? 'rgba(251,191,36,0.18)' : '#fbbf24'} stroke="#0f172a" strokeWidth="1" />
          </g>

          {/* CoG marker */}
          <circle cx="136" cy="86" r="4" fill="#F43F5E" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="136" y1="90" x2="136" y2="128" stroke="#F43F5E" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 font-mono text-[9.5px]">
        <div className="rounded-lg border border-white/8 bg-white/5 px-2.5 py-1.5">
          <div className="text-[#64748B]">Vector</div>
          <div className="font-semibold text-[#F5F7FF]">30-feat</div>
        </div>
        <div className="rounded-lg border border-white/8 bg-white/5 px-2.5 py-1.5">
          <div className="text-[#64748B]">Checks</div>
          <div className="font-semibold text-[#34D399]">CoG + Support</div>
        </div>
        <div className="rounded-lg border border-white/8 bg-white/5 px-2.5 py-1.5">
          <div className="text-[#64748B]">Safety</div>
          <div className="font-semibold text-[#A78BFA]">Physics Fallback</div>
        </div>
      </div>
    </div>
  );
}

function AuraMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0F1326] via-[#131A2D] to-[#0D1E27] p-4 sm:p-5">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-[#A78BFA]">AURA · Wearable Concept</span>
        <span className="rounded-full border border-[#34D399]/30 bg-[#34D399]/10 px-2 py-0.5 text-[9px] text-[#34D399]">
          Simulated Demo
        </span>
      </div>

      <div className="my-3 flex items-center gap-4">
        {/* Minimal wearable bezel */}
        <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-[26px] border-2 border-[#A78BFA]/40 bg-[#0A0E19] shadow-[0_0_30px_-8px_rgba(167,139,250,0.45)]">
          <Activity className="h-6 w-6 text-[#2DD4BF]" />
          <span className="mt-1 font-display text-xs font-bold text-white">CALM</span>
          <span className="font-mono text-[8.5px] text-[#9AA6BA]">Baseline</span>
        </div>

        <div className="flex-1 space-y-2 text-[10.5px]">
          <div className="flex items-center justify-between rounded-lg border border-white/8 bg-white/5 px-2.5 py-1.5">
            <span className="flex items-center gap-1.5 text-[#CBD5E1]">
              <Volume2 className="h-3.5 w-3.5 text-[#6C8CFF]" />
              Sound
            </span>
            <span className="font-mono text-[#6C8CFF]">Monitoring</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-white/8 bg-white/5 px-2.5 py-1.5">
            <span className="flex items-center gap-1.5 text-[#CBD5E1]">
              <Thermometer className="h-3.5 w-3.5 text-[#FBBF24]" />
              Temperature
            </span>
            <span className="font-mono text-[#FBBF24]">Tracking</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-white/8 bg-white/5 px-2.5 py-1.5">
            <span className="flex items-center gap-1.5 text-[#CBD5E1]">
              <HeartPulse className="h-3.5 w-3.5 text-[#F472B6]" />
              Heart Rate
            </span>
            <span className="font-mono text-[#F472B6]">Adaptive</span>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-[#A78BFA]/20 bg-[#A78BFA]/8 px-3 py-1.5 font-mono text-[9.5px] text-[#CBD5E1]">
        Capgemini Tech4Positive Future · Semifinalist Concept
      </div>
    </div>
  );
}

function MeetpuMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0A1320] via-[#0F1B2C] to-[#0C2029] p-4 sm:p-5">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="flex items-center gap-1.5 text-[#38BDF8]">
          <ShieldAlert className="h-3.5 w-3.5" />
          Meetpu · Flood Map Wireframe
        </span>
        <span className="rounded bg-white/8 px-1.5 py-0.5 text-[9px] text-[#9AA6BA]">Concept</span>
      </div>

      <div className="relative my-3 h-28 overflow-hidden rounded-lg border border-white/10 bg-[#08101C]">
        {/* Topographic / grid lines */}
        <svg viewBox="0 0 300 120" className="h-full w-full" aria-hidden="true">
          <defs>
            <pattern id="meetpu-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" fill="none" stroke="rgba(148,163,184,0.1)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="300" height="120" fill="url(#meetpu-grid)" />
          {/* Flood zone polygon */}
          <path
            d="M40,85 C75,45 140,22 200,52 C230,68 258,60 278,84 L260,115 L45,112 Z"
            fill="rgba(56,189,248,0.18)"
            stroke="rgba(56,189,248,0.65)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <path
            d="M90,78 C118,52 162,48 192,70 C208,82 220,92 185,102 L98,100 Z"
            fill="rgba(244,63,94,0.18)"
            stroke="rgba(244,63,94,0.55)"
            strokeWidth="1"
          />
        </svg>

        <div className="absolute top-6 left-20 flex items-center gap-1 rounded-full bg-rose-500/90 px-2 py-0.5 text-[9px] font-medium text-white shadow">
          <MapPin className="h-2.5 w-2.5" />
          Report Pin
        </div>
        <div className="absolute right-8 bottom-6 flex items-center gap-1 rounded-full bg-sky-500/90 px-2 py-0.5 text-[9px] font-medium text-white shadow">
          <MapPin className="h-2.5 w-2.5" />
          Relief Zone
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 font-mono text-[9px] text-[#9AA6BA]">
        <span>Reported</span>
        <span className="h-px flex-1 bg-white/15" />
        <span className="text-[#38BDF8]">Verified</span>
        <span className="h-px flex-1 bg-white/15" />
        <span className="text-[#34D399]">Relief</span>
      </div>
    </div>
  );
}

function ShopSmartMockup() {
  const [mode, setMode] = useState<'content' | 'collab'>('content');
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#121728] via-[#151D31] to-[#1A1631] p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#F5F7FF]">
          <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" />
          recommendations.js
        </span>
        <div className="flex rounded-md border border-white/10 bg-white/5 p-0.5 font-mono text-[9px]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMode('content');
            }}
            className={`rounded px-1.5 py-0.5 ${
              mode === 'content' ? 'bg-[#6C8CFF] text-white' : 'text-[#9AA6BA]'
            }`}
          >
            Content
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMode('collab');
            }}
            className={`rounded px-1.5 py-0.5 ${
              mode === 'collab' ? 'bg-[#A78BFA] text-white' : 'text-[#9AA6BA]'
            }`}
          >
            Collab
          </button>
        </div>
      </div>

      <div className="my-3 grid grid-cols-2 gap-2.5 text-[10px]">
        {(mode === 'content'
          ? [
              { title: 'ANC Headphones', tag: 'tag: audio', price: '₹20,749' },
              { title: 'Earbuds Pro', tag: 'tag: wireless', price: '₹12,449' },
            ]
          : [
              { title: 'BT Speaker', tag: 'peer overlap', price: '₹6,639' },
              { title: 'Smart Vacuum', tag: 'user2 match', price: '₹29,049' },
            ]
        ).map((item) => (
          <div
            key={item.title}
            className="rounded-lg border border-white/10 bg-[#0B101B]/80 p-2.5"
          >
            <div className="font-mono text-[8.5px] text-[#6C8CFF]">{item.tag}</div>
            <div className="mt-1 font-semibold text-white">{item.title}</div>
            <div className="mt-1 font-mono text-[10px] text-[#34D399]">{item.price}</div>
          </div>
        ))}
      </div>

      <div className="font-mono text-[9.5px] text-[#9AA6BA]">
        Sample items from `ShopSmart/src/data/products.js`
      </div>
    </div>
  );
}

function ScaffoldMockup() {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#0C111D] p-4 font-mono text-[11px] text-[#9AA6BA]">
      <div className="text-[10px] text-[#64748B]">SMARTSTACK (fork · 8 config files)</div>
      <div className="space-y-1.5 py-2">
        <div>├── next.config.js</div>
        <div>├── package.json (Next 14 + Three.js)</div>
        <div>├── tailwind.config.js</div>
        <div>└── tsconfig.json</div>
      </div>
      <div className="text-[9.5px] text-[#FBBF24]">Config scaffold only — no app/ routes</div>
    </div>
  );
}

export function ProjectMockup({ type, compact }: ProjectMockupProps) {
  switch (type) {
    case 'spendmate':
      return <SpendMateMockup compact={compact} />;
    case 'smartstack':
      return <SmartStackMockup />;
    case 'aura':
      return <AuraMockup />;
    case 'meetpu':
      return <MeetpuMockup />;
    case 'shopsmart':
      return <ShopSmartMockup />;
    case 'scaffold':
      return <ScaffoldMockup />;
  }
}
