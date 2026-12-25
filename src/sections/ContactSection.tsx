import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUp,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { NAV_ITEMS } from '../components/navigation/Navbar';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Badge } from '../components/ui/Badge';
import { GenesisSymbol } from '../components/branding/GenesisSymbol';
import type { Theme } from '../hooks/useTheme';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string; // spam trap
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactSectionProps {
  theme: Theme;
}

export function ContactSection({ theme }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'sent' | 'handoff' | 'error';
    message: string;
    mailtoHref?: string;
  }>({ type: 'idle', message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!EMAIL_REGEX.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (form.subject.trim().length < 3) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10)
      next.message = 'Message should be at least 10 characters.';
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const buildMailtoHref = () => {
    const body = `Hi Yashwanth,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
    return `mailto:${encodeURIComponent(PROFILE.email)}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.honeypot) return; // bot trapped silently

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    // 1. If a real backend/form endpoint is configured, submit via POST
    if (PROFILE.contactFormEndpoint.trim()) {
      try {
        const res = await fetch(PROFILE.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        setStatus({
          type: 'sent',
          message: 'Message delivered successfully. Thanks for reaching out!',
        });
        setForm({ name: '', email: '', subject: '', message: '', honeypot: '' });
      } catch {
        setStatus({
          type: 'error',
          message:
            'Could not reach the configured form endpoint. Please try again or use the direct email link.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // 2. Honest handoff when no server endpoint is configured yet
    const href = buildMailtoHref();
    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.email}\nSubject: ${form.subject.trim()}\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
      );
    } catch {
      // clipboard optional
    }
    setSubmitting(false);
    setStatus({
      type: 'handoff',
      message:
        'Message validated & copied to clipboard! Click below to send via your email app (no fake backend — configure `contactFormEndpoint` in `src/data/profile.ts` for direct API delivery).',
      mailtoHref: href,
    });
  };

  return (
    <>
      <section id="contact" className="relative pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Contact"
            title="Have an idea? Let's build it."
            description="Open to software engineering internships, full-stack opportunities, hackathon teams, and thoughtful collaborations."
          />

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Direct Channels */}
            <Reveal className="flex flex-col gap-4 lg:col-span-5">
              <div className="surface-card rounded-2xl p-6">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                    <Mail className="h-4 w-4 text-[var(--accent)]" />
                    Direct Email
                  </span>
                  {!PROFILE.emailConfigured ? (
                    <Badge tone="amber">Editable placeholder</Badge>
                  ) : null}
                </div>
                <p className="font-mono text-xs text-[var(--text-secondary)] break-all">
                  {PROFILE.email}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-3 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]/50"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--emerald)]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy email
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--accent)]/12 px-3 text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
                  >
                    Open mail client
                  </a>
                </div>
              </div>

              <div className="surface-card rounded-2xl p-6">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                    <Phone className="h-4 w-4 text-[var(--emerald)]" />
                    Phone
                  </span>
                  <Badge tone="emerald">Direct</Badge>
                </div>
                <p className="font-mono text-xs text-[var(--text-secondary)]">{PROFILE.phone}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-3 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]/50"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--emerald)]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy number
                      </>
                    )}
                  </button>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--emerald)]/12 px-3 text-xs font-medium text-[var(--emerald)] transition-colors hover:bg-[var(--emerald)]/20"
                  >
                    Call now
                  </a>
                </div>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="surface-card surface-card-interactive flex items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text)]">
                    <Github className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[var(--text)]">GitHub</div>
                    <div className="font-mono text-xs text-[var(--text-muted)]">
                      github.com/{PROFILE.githubUsername}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--accent)]">Visit →</span>
              </a>

              <div className="surface-card flex items-center justify-between rounded-2xl p-5">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text)]">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                      LinkedIn
                      {!PROFILE.linkedinConfigured ? (
                        <Badge tone="amber">Add URL</Badge>
                      ) : null}
                    </div>
                    <div className="font-mono text-xs text-[var(--text-muted)]">
                      {PROFILE.linkedinConfigured
                        ? PROFILE.linkedinUrl
                        : 'Set linkedinUrl in src/data/profile.ts'}
                    </div>
                  </div>
                </div>
                {PROFILE.linkedinConfigured ? (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-[var(--accent)]"
                  >
                    Connect →
                  </a>
                ) : null}
              </div>
            </Reveal>

            {/* Contact Form */}
            <Reveal delay={0.08} className="surface-card rounded-2xl p-6 sm:p-7 lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Honeypot anti-spam field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="company-website">Leave blank</label>
                  <input
                    id="company-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.honeypot}
                    onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-[var(--text)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                    />
                    {errors.name ? (
                      <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-[var(--text)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                    />
                    {errors.email ? (
                      <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-[var(--text)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Role opportunity, project collaboration, or quick hello"
                    className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.subject ? (
                    <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[var(--text)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me a bit about what you're building..."
                    className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.message ? (
                    <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                  ) : null}
                </div>

                {status.type !== 'idle' ? (
                  <div
                    role="status"
                    className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                      status.type === 'sent'
                        ? 'border-[var(--emerald)]/35 bg-[var(--emerald)]/10 text-[var(--emerald)]'
                        : status.type === 'handoff'
                        ? 'border-[var(--accent)]/35 bg-[var(--accent)]/10 text-[var(--text)]'
                        : 'border-rose-400/35 bg-rose-400/10 text-rose-400'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {status.type === 'sent' ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      )}
                      <div>
                        <p>{status.message}</p>
                        {status.mailtoHref ? (
                          <a
                            href={status.mailtoHref}
                            className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-semibold text-white hover:brightness-110"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Launch email draft
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                    {PROFILE.contactFormEndpoint
                      ? 'Direct API endpoint connected'
                      : 'Validated mailto + clipboard handoff mode'}
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-110 disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Preparing...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="no-print border-t border-[var(--border)] bg-[var(--bg-secondary)]/50 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--card)]">
              <GenesisSymbol size={26} variant={theme === 'light' ? 'light' : 'dark'} corePulse />
            </span>
            <div>
              <div className="text-sm font-semibold text-[var(--text)]">{PROFILE.name}</div>
              <div className="font-mono text-[11px] text-[var(--text-muted)]">
                © {new Date().getFullYear()} · Built with React, TypeScript &amp; Vite
              </div>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--text)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </button>
        </div>
      </footer>
    </>
  );
}
