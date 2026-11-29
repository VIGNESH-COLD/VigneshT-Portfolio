import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../utils/uiHelpers';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Video-matched Oversized ABOUT ME flanked by crescent & wireframe cube (00:17) */}
        <div className="mb-14 flex items-center justify-between gap-4">
          <div
            aria-hidden="true"
            className="hidden h-14 w-14 shrink-0 items-center justify-center md:flex"
            style={{ color: 'var(--text-primary)' }}
          >
            <svg viewBox="0 0 24 24" className="h-11 w-11 fill-current">
              <path d="M14.5 3a9 9 0 1 0 6.5 15.2A7.2 7.2 0 0 1 11.8 4.2c.8-.5 1.8-.9 2.7-1.2Z" />
            </svg>
          </div>

          <h2 className="backdrop-heading mx-auto text-center text-[4rem] leading-[0.84] sm:text-[7rem] md:text-[9.25rem]">
            ABOUT ME
          </h2>

          <div
            aria-hidden="true"
            className="hidden h-14 w-14 shrink-0 items-center justify-center md:flex"
            style={{ color: 'var(--text-primary)' }}
          >
            <svg viewBox="0 0 24 24" className="h-11 w-11 fill-none stroke-current" strokeWidth="1.6">
              <polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7" />
              <polyline points="3.5 7 12 12 20.5 7" />
              <line x1="12" y1="22" x2="12" y2="12" />
            </svg>
          </div>
        </div>

        {/* Clean Reference-Matched Spread: Dark Identity Card Left + Editorial Bio & White CTA Right */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div
            className="rounded-[28px] border p-7 sm:p-8 lg:col-span-4"
            style={{
              backgroundColor: 'var(--bg-hero)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex flex-col items-center text-center">
              <img
                src={PROFILE.portraitSrc}
                alt={PROFILE.portraitAlt}
                className="h-32 w-32 rounded-full object-cover object-top"
                style={{ backgroundColor: '#1B1D26' }}
              />

              <h3
                className="mt-5 font-display-kanit text-xl font-black uppercase tracking-[0.08em]"
                style={{ color: 'var(--text-primary)' }}
              >
                {PROFILE.name}
              </h3>
              <p
                className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.2em]"
                style={{ color: 'var(--text-muted)' }}
              >
                AI &amp; SOFTWARE DEV
              </p>
            </div>

            <dl
              className="mt-7 space-y-3 border-t pt-5 font-mono-tech text-xs"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center justify-between gap-4">
                <dt style={{ color: 'var(--text-muted)' }}>BASE</dt>
                <dd className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  CHENNAI
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt style={{ color: 'var(--text-muted)' }}>CGPA</dt>
                <dd className="font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  8.52 / 10
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt style={{ color: 'var(--text-muted)' }}>STATUS</dt>
                <dd
                  className="inline-flex items-center gap-1.5 font-semibold"
                  style={{ color: 'var(--status-ok)' }}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--status-ok)' }}
                  />
                  CSE STUDENT
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col items-start gap-8 lg:col-span-8">
            <p
              className="text-xl font-medium leading-relaxed sm:text-2xl lg:text-[1.7rem] lg:leading-[1.45]"
              style={{ color: 'var(--text-primary)' }}
            >
              {PROFILE.aboutSummary}
            </p>
            <p
              className="max-w-[66ch] text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              During my AI Research Internship at the Centre for Artificial Intelligence,
              Rajalakshmi Institute of Technology, I worked on ScruCheck-AI using Hybrid RAG and
              multi-LLM orchestration—reducing faculty review time by 96% and filing copyright
              Diary No. SW-30722/2025-CO.
            </p>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="inline-flex items-center justify-center rounded-full px-8 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--cta-solid-bg)',
                color: 'var(--cta-solid-ink)',
              }}
            >
              CONTACT ME
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
