import { ArrowRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../utils/uiHelpers';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b transition-colors duration-300"
      style={{
        backgroundColor: 'var(--hero-bg)',
        color: 'var(--hero-ink)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto grid min-h-[100dvh] max-w-[1440px] items-end gap-12 px-6 pt-24 sm:px-10 sm:pt-28 lg:grid-cols-[minmax(0,620px)_minmax(0,1fr)] lg:gap-8 lg:px-16 lg:pt-20 min-[1400px]:px-24">
        {/* Left: Space Grotesk headline, concise sentences & 3D slab CTAs */}
        <div className="relative z-10 flex flex-col justify-center self-center pb-2 lg:py-16">
          <h1 className="hero-h1-space text-[clamp(2.4rem,4.15vw,3.7rem)]">
            "Learning, Building,
            <br />
            and Growing <span className="hero-h1-accent">Every Day</span>"
          </h1>

          <p className="hero-bio-aligned mt-6 text-base leading-[1.65] sm:text-lg">
            I'm Vignesh, a Computer Science student who enjoys coding, exploring AI, and building practical solutions to real-world problems. Always learning, experimenting, and creating something new.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="hero-cta-slab hero-cta-primary inline-flex items-center gap-2 px-7 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-[0.14em]"
            >
              See my projects
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="hero-cta-slab hero-cta-secondary inline-flex items-center gap-2 px-7 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download résumé
            </a>
          </div>
        </div>

        {/* Right: Inverted architectural-grid backdrop and cutout portrait */}
        <div className="relative flex justify-center self-end pt-10 lg:justify-end lg:pt-0">
          <div className="hero-arch-stage relative">
            <div
              aria-hidden="true"
              className="hero-arch-backdrop h-full w-full rounded-t-[28px] transition-colors duration-300 lg:rounded-t-[36px]"
            />

            {/* Cutout portrait rising cleanly above the backdrop */}
            <img
              src={PROFILE.heroCutoutSrc}
              alt={PROFILE.portraitAlt}
              className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[114%] w-auto max-w-none -translate-x-1/2 select-none object-contain object-bottom lg:left-auto lg:right-[-28px] lg:h-[118.31%] lg:translate-x-0 min-[1400px]:right-[-40px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
