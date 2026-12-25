import { Bot, Gamepad2, Lightbulb, Palette, Rocket } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';

const ICONS = [Gamepad2, Lightbulb, Rocket, Palette, Bot];

export function BeyondCodingSection() {
  return (
    <section id="beyond" className="relative py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Beyond Coding"
          title="Curiosity outside the checklist."
          description="Things I enjoy exploring when experimenting, prototyping, or sharpening product intuition."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROFILE.beyondCoding.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="surface-card surface-card-interactive flex h-full flex-col justify-between rounded-2xl p-4">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-semibold text-[var(--text)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
