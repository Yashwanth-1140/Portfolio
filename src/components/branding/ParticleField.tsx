import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ParticleFieldProps {
  compact?: boolean;
  className?: string;
}

export function ParticleField({ compact = false, className = '' }: ParticleFieldProps) {
  const prefersReduced = useReducedMotion();

  const particles = useMemo(() => {
    const count = compact ? 12 : 28;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const radius = 16 + ((i * 19) % 34);
      return {
        id: i,
        left: `${50 + Math.cos(angle) * radius * 1.15}%`,
        top: `${50 + Math.sin(angle) * radius * 0.92}%`,
        size: i % 5 === 0 ? 3.5 : i % 3 === 0 ? 2.5 : 1.75,
        color: i % 3 === 0 ? '#50D8FF' : i % 3 === 1 ? '#697DFF' : '#A17AFF',
        duration: 3.2 + (i % 5) * 0.65,
        delay: (i % 6) * 0.25,
      };
    });
  }, [compact]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 8px ${p.color}`,
          }}
          className="absolute rounded-full"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{
            opacity: [0, 0.7, 0.15, 0.65, 0],
            y: [0, -14, -4, -20, 0],
            scale: [0.6, 1.15, 0.8, 1.05, 0.6],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
