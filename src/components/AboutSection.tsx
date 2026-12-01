import { Fragment, useRef } from 'react';
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../utils/uiHelpers';

interface HighlightWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function HighlightWord({ word, progress, range }: HighlightWordProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.88', 'end 0.6'],
  });
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const badgeRotate = useTransform(sectionProgress, [0, 0.5, 1], [-2.2, 0.6, -1.2]);
  const badgeY = useTransform(sectionProgress, [0, 1], [16, -10]);

  const words = PROFILE.aboutSummary.split(' ');

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <h2 className="backdrop-heading mx-auto text-center text-[clamp(2.6rem,11vw,9.25rem)] leading-[0.84]">
            ABOUT ME
          </h2>
        </motion.div>

        {/* Clean Reference-Matched Spread: Dark Identity Card Left + Editorial Bio & White CTA Right */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            className="about-id-hang mx-auto w-full max-w-[360px] origin-top lg:col-span-4 lg:max-w-none"
            style={{
              rotate: prefersReducedMotion ? 0 : badgeRotate,
              y: prefersReducedMotion ? 0 : badgeY,
            }}
          >
            <div aria-hidden="true" className="about-chain-pin" />
            <div aria-hidden="true" className="about-ball-chain" />
            <div aria-hidden="true" className="about-split-ring" />
            <div aria-hidden="true" className="about-bulldog-clip" />
            <div className="about-id-pass">
              <div aria-hidden="true" className="about-badge-slot" />
              <div className="flex flex-col items-center text-center">
                <img
                  src={PROFILE.heroCutoutSrc}
                  alt={PROFILE.portraitAlt}
                  className="about-avatar-light h-28 w-28 rounded-full border object-cover object-top"
                />
                <h3
                  className="mt-4 font-display-kanit text-xl font-black uppercase tracking-[0.08em]"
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
                className="mt-6 space-y-3 border-t pt-5 font-mono-tech text-xs"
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

              <div
                className="mt-5 flex items-center justify-between border-t pt-3.5 font-mono-tech text-[10px] uppercase tracking-[0.14em]"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
              >
                <span>RIT CHENNAI</span>
                <span>CLASS &apos;28</span>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col items-center gap-8 text-center lg:col-span-8 lg:items-start lg:text-left">
            <p
              ref={paragraphRef}
              className="font-hero-display text-xl font-medium leading-relaxed sm:text-2xl lg:text-[1.7rem] lg:leading-[1.45]"
              style={{ color: 'var(--text-primary)' }}
            >
              {prefersReducedMotion
                ? PROFILE.aboutSummary
                : words.map((word, index) => {
                    const start = (index / words.length) * 0.88;
                    const end = Math.min(1, start + 0.12);
                    return (
                      <Fragment key={`${index}-${word}`}>
                        <HighlightWord
                          word={word}
                          progress={scrollYProgress}
                          range={[start, end]}
                        />
                        {index < words.length - 1 ? ' ' : ''}
                      </Fragment>
                    );
                  })}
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
