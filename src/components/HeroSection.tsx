import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../utils/uiHelpers';

export function HeroSection() {
  return (
    <section
      id="home"
      className="font-hero-body relative isolate overflow-hidden border-b transition-colors duration-300"
      style={{
        backgroundColor: 'var(--hero-bg)',
        color: 'var(--hero-ink)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto grid min-h-[100dvh] max-w-[1440px] items-end gap-12 px-6 pt-24 sm:px-10 sm:pt-28 lg:grid-cols-[minmax(0,620px)_minmax(0,1fr)] lg:gap-8 lg:px-16 lg:pt-20 min-[1400px]:px-24">
        {/* Left: Editorial headline, description & dual CTAs */}
        <div className="relative z-10 flex flex-col justify-center self-center pb-2 lg:py-16">
          <h1 className="font-hero-display text-[clamp(2.65rem,5.55vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            I build software that finds the right answer.
          </h1>

          <p
            className="mt-7 mb-9 max-w-[520px] text-[clamp(1.0625rem,1.46vw,1.3125rem)] leading-[1.55] sm:mt-[30px] sm:mb-[40px]"
            style={{ color: 'var(--hero-muted)' }}
          >
            I work on LLM apps, hybrid retrieval (RAG) and full-stack products that explain where
            their answers come from.
          </p>

          <div className="flex flex-wrap gap-[14px]">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="inline-flex items-center justify-center rounded-[12px] px-[26px] py-[15px] text-[16px] font-medium text-white transition-transform duration-200 hover:-translate-y-0.5 focus-visible:-translate-y-0.5 sm:px-[30px] sm:py-[17px] sm:text-[17px]"
              style={{ backgroundColor: 'var(--hero-accent)' }}
            >
              See my projects
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center justify-center rounded-[12px] border px-[26px] py-[15px] text-[16px] font-medium transition-colors duration-200 hover:bg-[var(--hero-btn-hover)] sm:px-[30px] sm:py-[17px] sm:text-[17px]"
              style={{
                borderColor: 'var(--hero-btn-border)',
                color: 'var(--hero-ink)',
              }}
            >
              Download résumé
            </a>
          </div>
        </div>

        {/* Right: Blue rounded-top backdrop, cutout portrait, and floating identity card */}
        <div className="relative flex justify-center self-end pt-10 lg:justify-end lg:pt-0">
          <div className="hero-arch-stage relative">
            {/* Vibrant cobalt arch */}
            <div
              aria-hidden="true"
              className="h-full w-full rounded-t-[28px] lg:rounded-t-[36px]"
              style={{ backgroundColor: 'var(--hero-accent)' }}
            />

            {/* Cutout portrait rising cleanly above the backdrop */}
            <img
              src={PROFILE.heroCutoutSrc}
              alt={PROFILE.portraitAlt}
              className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[114%] w-auto max-w-none -translate-x-1/2 select-none object-contain object-bottom lg:left-auto lg:right-[-28px] lg:h-[118.31%] lg:translate-x-0 min-[1400px]:right-[-40px]"
            />

            {/* Floating identity card overlapping the bottom-left of the portrait */}
            <div
              className="absolute bottom-4 left-1/2 z-20 w-[calc(100%-24px)] max-w-[290px] -translate-x-1/2 rounded-[16px] border px-[22px] py-[20px] transition-colors duration-300 sm:bottom-8 sm:left-[-16px] sm:translate-x-0 lg:bottom-16 lg:left-[-24px]"
              style={{
                backgroundColor: 'var(--hero-card-bg)',
                borderColor: 'var(--hero-card-border)',
                boxShadow: 'var(--hero-card-shadow)',
              }}
            >
              <div className="font-hero-display text-[22px] font-bold leading-tight sm:text-[24px]">
                {PROFILE.name}
              </div>
              <div
                className="mt-1 text-[14px] leading-[1.45] sm:text-[15px]"
                style={{ color: 'var(--hero-muted)' }}
              >
                B.E. Computer Science, class of 2028, RIT Chennai
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
