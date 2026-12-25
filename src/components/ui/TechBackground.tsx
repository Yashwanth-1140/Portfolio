import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { Theme } from '../../hooks/useTheme';

interface TechBackgroundProps {
  theme: Theme;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  pulseOffset: number;
  isHub: boolean;
}

interface Packet {
  from: number;
  to: number;
  progress: number;
  speed: number;
  color: string;
}

export function TechBackground({ theme }: TechBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animFrame = 0;
    let isHidden = false;

    const pointer = { x: -9999, y: -9999, active: false };

    const isDark = theme === 'dark';
    const palette = isDark
      ? ['#6C8CFF', '#A78BFA', '#38BDF8', '#34D399']
      : ['#4C6EF5', '#7C3AED', '#0284C7', '#059669'];

    const lineRgb = isDark ? '124, 154, 255' : '76, 110, 245';
    const violetRgb = isDark ? '167, 139, 250' : '124, 58, 237';
    const linkDistance = width < 768 ? 115 : 155;
    const pointerRadius = 185;
    const particleCount = width < 768 ? 42 : width < 1280 ? 72 : 95;

    const particles: Particle[] = [];
    const packets: Packet[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        const isHub = i % 9 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isHub ? 0.24 : 0.42),
          vy: (Math.random() - 0.5) * (isHub ? 0.24 : 0.42),
          radius: isHub ? Math.random() * 1.6 + 2.4 : Math.random() * 1.4 + 0.9,
          color: palette[i % palette.length],
          pulseOffset: Math.random() * Math.PI * 2,
          isHub,
        });
      }
    };

    const spawnPacket = () => {
      if (packets.length > 10 || particles.length < 2) return;
      const from = Math.floor(Math.random() * particles.length);
      const a = particles[from];
      for (let attempt = 0; attempt < 12; attempt++) {
        const to = Math.floor(Math.random() * particles.length);
        if (to === from) continue;
        const b = particles[to];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < linkDistance) {
          packets.push({
            from,
            to,
            progress: 0,
            speed: 0.014 + Math.random() * 0.018,
            color: palette[Math.floor(Math.random() * palette.length)],
          });
          break;
        }
      }
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Update positions
      if (!prefersReduced) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }
      }

      // Draw constellation connections
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < linkDistance) {
            const alpha = (1 - dist / linkDistance) * (isDark ? 0.28 : 0.19);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.isHub || b.isHub
                ? `rgba(${violetRgb}, ${alpha * 1.25})`
                : `rgba(${lineRgb}, ${alpha})`;
            ctx.lineWidth = a.isHub || b.isHub ? 1.1 : 0.75;
            ctx.stroke();
          }
        }

        // Pointer tether web
        if (pointer.active) {
          const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pd < pointerRadius) {
            const pAlpha = (1 - pd / pointerRadius) * (isDark ? 0.55 : 0.38);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${violetRgb}, ${pAlpha})`;
            ctx.lineWidth = 1.05;
            ctx.stroke();
          }
        }
      }

      // Travelling data packets along constellation edges
      if (!prefersReduced) {
        if (Math.random() < 0.12) spawnPacket();
        for (let i = packets.length - 1; i >= 0; i--) {
          const pkt = packets[i];
          const a = particles[pkt.from];
          const b = particles[pkt.to];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (!a || !b || dist > linkDistance * 1.25) {
            packets.splice(i, 1);
            continue;
          }
          pkt.progress += pkt.speed;
          if (pkt.progress >= 1) {
            packets.splice(i, 1);
            continue;
          }
          const px = a.x + (b.x - a.x) * pkt.progress;
          const py = a.y + (b.y - a.y) * pkt.progress;

          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = pkt.color;
          ctx.shadowBlur = isDark ? 12 : 6;
          ctx.shadowColor = pkt.color;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Draw glowing constellation stars/nodes
      const t = time * 0.0018;
      for (const p of particles) {
        const pulse = 0.72 + Math.sin(t + p.pulseOffset) * 0.28;
        const r = p.radius * (p.isHub ? 0.92 + pulse * 0.16 : 1);

        if (p.isHub) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = isDark ? 0.13 * pulse : 0.09 * pulse;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = isDark ? (p.isHub ? 0.9 : 0.62) * pulse : 0.52 * pulse;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    };

    const loop = (time: number) => {
      if (!isHidden) {
        drawFrame(time);
      }
      if (!prefersReduced) {
        animFrame = window.requestAnimationFrame(loop);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
    };

    const handleResize = () => {
      resize();
      seedParticles();
    };

    resize();
    seedParticles();
    drawFrame(0);
    if (!prefersReduced) {
      animFrame = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [theme, prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle drifting aurora plasma glows */}
      <div
        className="tech-orb-a absolute -top-32 -left-24 h-[34rem] w-[34rem] rounded-full blur-[120px]"
        style={{ background: 'var(--orb-blue)' }}
      />
      <div
        className="tech-orb-b absolute top-[35%] -right-28 h-[32rem] w-[32rem] rounded-full blur-[125px]"
        style={{ background: 'var(--orb-violet)' }}
      />
      <div
        className="tech-orb-c absolute bottom-[-8rem] left-[28%] h-[28rem] w-[28rem] rounded-full blur-[115px]"
        style={{
          background:
            theme === 'dark'
              ? 'rgba(56, 189, 248, 0.11)'
              : 'rgba(2, 132, 199, 0.08)',
        }}
      />

      {/* Fine blueprint grid across viewport */}
      <div className="bg-grid-pattern absolute inset-0 opacity-70" />

      {/* Subtle slow vertical scan beam */}
      <div className="tech-scan-line absolute inset-x-0 h-40" />

      {/* Rotating geometric cyber-astrolabe rings (top-right corner) */}
      <svg
        viewBox="0 0 600 600"
        className="tech-spin-slow absolute -top-40 -right-40 h-[560px] w-[560px] opacity-[0.22] dark:opacity-[0.24]"
        fill="none"
      >
        <circle
          cx="300"
          cy="300"
          r="250"
          stroke="var(--accent)"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="300"
          cy="300"
          r="195"
          stroke="var(--accent-secondary)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        <circle
          cx="300"
          cy="300"
          r="138"
          stroke="var(--accent)"
          strokeWidth="0.8"
          opacity="0.7"
        />
        <polygon
          points="300,72 497,186 497,414 300,528 103,414 103,186"
          stroke="var(--accent)"
          strokeWidth="0.75"
          opacity="0.45"
        />
        <line x1="300" y1="20" x2="300" y2="580" stroke="var(--accent)" strokeWidth="0.5" opacity="0.35" />
        <line x1="20" y1="300" x2="580" y2="300" stroke="var(--accent)" strokeWidth="0.5" opacity="0.35" />
      </svg>

      {/* Secondary counter-rotating orbital ring (bottom-left) */}
      <svg
        viewBox="0 0 480 480"
        className="tech-spin-reverse absolute -bottom-36 -left-36 h-[440px] w-[440px] opacity-[0.16] dark:opacity-[0.2]"
        fill="none"
      >
        <circle
          cx="240"
          cy="240"
          r="205"
          stroke="var(--accent-secondary)"
          strokeWidth="1"
          strokeDasharray="12 8"
        />
        <circle
          cx="240"
          cy="240"
          r="150"
          stroke="var(--accent)"
          strokeWidth="0.8"
          strokeDasharray="3 9"
        />
        <polygon
          points="240,60 400,240 240,420 80,240"
          stroke="var(--accent-secondary)"
          strokeWidth="0.8"
          opacity="0.5"
        />
      </svg>

      {/* Interactive Constellation + Data-Packet Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
