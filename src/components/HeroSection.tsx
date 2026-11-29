import { Globe } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../utils/uiHelpers';

interface HeroSectionProps {
  theme: 'dark' | 'light';
}

export function HeroSection({ theme }: HeroSectionProps) {
  const isDark = theme === 'dark';

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden px-5 pt-24 pb-10 sm:px-10 lg:px-14"
      style={{ backgroundColor: 'var(--bg-hero)' }}
    >
      {/* Top Metadata Strip matching shubhamrdg.me */}
      <div
        className="relative z-20 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-b pb-4 font-mono-tech text-xs"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-7" style={{ backgroundColor: 'var(--border-strong)' }} />
          <span
            className="uppercase tracking-[0.2em]"
            style={{ color: 'var(--text-secondary)' }}
          >
            {PROFILE.name}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 sm:gap-7">
          <span
            className="inline-flex items-center gap-2"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Globe className="h-3.5 w-3.5" />
            Based in {PROFILE.aboutLocation}
          </span>

          <span
            className="inline-flex items-center gap-2 font-medium"
            style={{ color: 'var(--status-ok)' }}
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--status-ok)' }}
            />
            {PROFILE.statusIndicator}
          </span>
        </div>
      </div>

      {/* Right-Anchored Monochrome Portrait Cutout matching shubhamrdg.me */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] flex justify-end sm:pr-[4%] lg:pr-[7%]"
      >
        <img
          src={PROFILE.heroCutoutSrc}
          alt=""
          className="h-[54dvh] w-auto max-h-[820px] select-none object-contain object-bottom opacity-35 grayscale contrast-[1.08] sm:h-[74dvh] sm:opacity-85 lg:h-[85dvh] lg:opacity-95"
        />
      </div>

      {/* Subtle Bottom Fade Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background: isDark
            ? 'linear-gradient(90deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0) 85%), linear-gradient(180deg, rgba(0,0,0,0) 68%, rgba(0,0,0,0.92) 100%)'
            : 'linear-gradient(90deg, rgba(244,246,250,0.88) 0%, rgba(244,246,250,0.45) 55%, rgba(244,246,250,0) 85%), linear-gradient(180deg, rgba(244,246,250,0) 68%, rgba(244,246,250,0.94) 100%)',
        }}
      />

      {/* Monumental 3-Line Stacked Typography matching shubhamrdg.me */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl py-10">
        <h1 className="font-display-kanit text-[3.5rem] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] sm:text-[5.5rem] lg:text-[7.25rem]">
          <span className="block" style={{ color: 'var(--text-primary)' }}>
            BUILDING
          </span>
          <span className="block" style={{ color: 'var(--text-backdrop)' }}>
            INTELLIGENT
          </span>
          <span className="block" style={{ color: 'var(--text-backdrop)' }}>
            SOLUTIONS.
          </span>
        </h1>
      </div>

      {/* Clean Lead Statement anchored bottom-left matching shubhamrdg.me */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-6">
        <p
          className="max-w-[54ch] text-base leading-relaxed sm:text-lg"
          style={{ color: 'var(--text-secondary)' }}
        >
          Computer Science Engineering student at{' '}
          <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
            Rajalakshmi Institute of Technology
          </span>
          , integrating LLMs, Hybrid RAG, and full-stack engineering.
        </p>

        <button
          type="button"
          onClick={() => scrollToSection('projects')}
          className="rounded-full border px-5 py-2.5 font-mono-tech text-xs font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-85"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          Explore Work
        </button>
      </div>
    </section>
  );
}
