import { CSSProperties, FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactSectionProps {
  prefilledSubject?: string;
}

const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'EMAIL',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: Mail,
    external: false,
    hoverBg: '#2563eb',
    hoverInk: '#ffffff',
  },
  {
    id: 'phone',
    label: 'PHONE',
    value: PROFILE.phone,
    href: PROFILE.phoneHref,
    icon: Phone,
    external: false,
    hoverBg: '#047857',
    hoverInk: '#ffffff',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: '/in/vignesh-t-07r',
    href: PROFILE.linkedinUrl,
    icon: Linkedin,
    external: true,
    hoverBg: '#0a66c2',
    hoverInk: '#ffffff',
  },
  {
    id: 'github',
    label: 'GITHUB',
    value: '@VIGNESH-COLD',
    href: PROFILE.githubUrl,
    icon: Github,
    external: true,
    hoverBg: 'var(--cta-solid-bg)',
    hoverInk: 'var(--cta-solid-ink)',
  },
] as const;

export function ContactSection({ prefilledSubject = '' }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefilledSubject);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
      setMessage(
        `Hi Vignesh,\n\nI would like to request a technical walkthrough or discuss ${prefilledSubject.replace('Walkthrough Request: ', '')}.`
      );
    }
  }, [prefilledSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFeedback(`Email: ${PROFILE.email}`);
    }
  };

  const handleComposeMail = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setFeedback('Please fill in all fields before composing your email draft.');
      return;
    }

    const mailtoBody = `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(mailtoBody)}`;

    setFeedback('Opening your mail client with the prefilled draft. No backend server is connected.');
    window.location.href = mailtoHref;
  };

  return (
    <section
      id="contact"
      className="relative border-t px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Video-matched Giant GET IN TOUCH Header (00:45) */}
        <div className="mb-14 flex flex-col items-center text-center">
          <h2 className="backdrop-heading text-[3.5rem] leading-[0.84] sm:text-[6rem] md:text-[8.5rem]">
            GET IN TOUCH
          </h2>
          <p
            className="mt-4 font-mono-tech text-xs uppercase tracking-[0.22em]"
            style={{ color: 'var(--text-secondary)' }}
          >
            PICK WHICHEVER CHANNEL SUITS YOU
          </p>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Video-matched 2x2 Isometric Extruded Slabs with Brand Hover Lift (00:46–00:52) */}
          <div className="space-y-8 lg:col-span-6">
            <div className="grid grid-cols-1 gap-8 py-6 sm:grid-cols-2">
              {CONTACT_CHANNELS.map((ch) => {
                const Icon = ch.icon;
                const slabStyle = {
                  '--slab-hover-bg': ch.hoverBg,
                  '--slab-hover-ink': ch.hoverInk,
                } as CSSProperties;

                return (
                  <a
                    key={ch.id}
                    href={ch.href}
                    target={ch.external ? '_blank' : undefined}
                    rel={ch.external ? 'noreferrer' : undefined}
                    title={ch.value}
                    aria-label={`${ch.label}: ${ch.value}`}
                    className="iso-slab group flex items-center justify-between gap-4 rounded-[18px] border px-6 py-7"
                    style={slabStyle}
                  >
                    <div className="flex items-center gap-3.5">
                      <Icon className="h-5 w-5 shrink-0" />
                      <span className="font-display-kanit text-lg font-extrabold uppercase tracking-[0.06em]">
                        {ch.label}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  </a>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono-tech text-xs font-medium uppercase tracking-[0.12em] transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                {copied ? <Check className="h-3.5 w-3.5" style={{ color: 'var(--status-ok)' }} /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied Email Address' : 'Copy Direct Email'}
              </button>
              <span className="font-mono-tech text-xs" style={{ color: 'var(--text-muted)' }}>
                {PROFILE.email}
              </span>
            </div>
          </div>

          {/* Right: Dark Surface Mailto Draft Composer matching 00:46 */}
          <div
            className="rounded-[28px] border p-6 sm:p-8 lg:col-span-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="mb-6">
              <h3
                className="font-display-kanit text-2xl font-bold uppercase tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                SEND A MESSAGE
              </h3>
            </div>

            <form onSubmit={handleComposeMail} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project inquiry, walkthrough, or internship"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about your team, project, or walkthrough request..."
                  className="w-full resize-y rounded-xl border px-3.5 py-2.5 text-sm"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--cta-solid-bg)',
                  color: 'var(--cta-solid-ink)',
                }}
              >
                SEND MESSAGE
                <Send className="h-3.5 w-3.5" />
              </button>

              <p className="font-mono-tech text-[11px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {feedback ||
                  'No backend mail server is attached — submitting opens your default email app with a prefilled draft.'}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
