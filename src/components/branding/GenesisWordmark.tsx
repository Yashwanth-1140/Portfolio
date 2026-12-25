import { GenesisSymbol } from './GenesisSymbol';

interface GenesisWordmarkProps {
  variant?: 'dark' | 'light';
  subtitle?: boolean;
  animated?: boolean;
  symbolSize?: number;
  className?: string;
}

export function GenesisWordmark({
  variant = 'dark',
  subtitle = true,
  animated = false,
  symbolSize = 44,
  className = '',
}: GenesisWordmarkProps) {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <GenesisSymbol
        size={symbolSize}
        variant={variant}
        animated={animated}
        corePulse={animated}
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-[0.12em] uppercase sm:text-xl ${
            isLight ? 'text-[#0F172A]' : 'text-[#EAF4FF]'
          }`}
        >
          Yashwanth G.
        </span>
        {subtitle ? (
          <span
            className={`mt-1.5 font-mono text-[10px] font-medium tracking-[0.22em] uppercase ${
              isLight ? 'text-[#475569]' : 'text-[#71809B]'
            }`}
          >
            Full Stack Developer
          </span>
        ) : null}
      </div>
    </div>
  );
}
