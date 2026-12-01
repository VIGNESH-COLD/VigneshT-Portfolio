import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../utils/uiHelpers';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const backdropY = useTransform(scrollYProgress, [0, 1], [0, 16]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate overflow-hidden border-b transition-colors duration-300"
      style={{
        backgroundColor: 'var(--hero-bg)',
        color: 'var(--hero-ink)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto grid max-w-[1440px] items-end gap-10 px-4 pt-24 sm:px-8 sm:pt-28 lg:min-h-[100dvh] lg:grid-cols-[minmax(0,620px)_minmax(0,1fr)] lg:gap-8 lg:px-16 lg:pt-20 min-[1400px]:px-24">
        {/* Left: Space Grotesk headline, concise sentences & 3D slab CTAs */}
        <div className="relative z-10 mx-auto flex max-w-[660px] flex-col justify-center self-center pb-2 text-center lg:mx-0 lg:max-w-none lg:py-16 lg:text-left">
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="hero-h1-space text-[clamp(2rem,4.15vw,3.7rem)] text-center lg:text-left"
          >
            "Learning, Building,
            <br />
            and Growing <span className="hero-h1-accent">Every Day</span>"
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="hero-bio-aligned mt-5 text-[15px] leading-[1.65] sm:mt-6 sm:text-lg"
          >
            I'm Vignesh, a Computer Science student who enjoys coding, exploring AI, and building practical solutions to real-world problems. Always learning, experimenting, and creating something new.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:mt-8 sm:gap-4 lg:justify-start"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="hero-cta-slab hero-cta-primary inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] min-[420px]:w-auto sm:px-7"
            >
              See my projects
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="hero-cta-slab hero-cta-secondary inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] min-[420px]:w-auto sm:px-7"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download résumé
            </a>
          </motion.div>
        </div>

        {/* Right: Inverted architectural-grid backdrop and cutout portrait */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center self-end pt-10 lg:justify-end lg:pt-0"
        >
          <div className="hero-arch-stage relative">
            <motion.div
              aria-hidden="true"
              className="hero-arch-backdrop h-full w-full rounded-t-[28px] transition-colors duration-300 lg:rounded-t-[36px]"
              style={{ y: prefersReducedMotion ? 0 : backdropY }}
            />

            {/* Cutout portrait rising cleanly above the backdrop */}
            <motion.img
              src={PROFILE.heroCutoutSrc}
              alt={PROFILE.portraitAlt}
              style={{ y: prefersReducedMotion ? 0 : portraitY }}
              className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[114%] w-auto max-w-none -translate-x-1/2 select-none object-contain object-bottom lg:left-auto lg:right-[-28px] lg:h-[118.31%] lg:translate-x-0 min-[1400px]:right-[-40px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
