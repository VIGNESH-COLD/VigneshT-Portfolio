import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { EXPERIENCE_AND_EDUCATION, TimelineEntry } from '../data/portfolio';

function TimelineRow({ entry }: { entry: TimelineEntry }) {
  const rowRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 0.9', 'start 0.52'],
  });

  const isFirstEducation = entry.index === '02';

  return (
    <article
      ref={rowRef}
      id={isFirstEducation ? 'education' : undefined}
      className="relative scroll-mt-24 grid items-baseline gap-4 py-8 sm:gap-6 sm:py-12 md:grid-cols-12 md:gap-10"
    >
      {/* Subtle base divider track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ backgroundColor: 'var(--inverted-border)' }}
      />
      {/* Gold divider line generated progressively on scroll */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left"
        style={{
          scaleX: prefersReducedMotion ? 1 : scrollYProgress,
          background: 'linear-gradient(90deg, #b8860b 0%, #d4af37 55%, #f3cf65 100%)',
        }}
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="md:col-span-3"
      >
        <span className="font-display-kanit text-4xl font-black leading-none tabular-nums sm:text-6xl lg:text-7xl">
          {entry.index}
        </span>
      </motion.div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-2.5 md:col-span-9"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display-kanit text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
            {entry.title}
          </h3>
          <span
            className="font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] tabular-nums"
            style={{ color: 'var(--inverted-secondary)' }}
          >
            {entry.periodOrBadge} · {entry.metric}
          </span>
        </div>

        <p className="text-sm font-semibold sm:text-base">{entry.organization}</p>

        {entry.description && (
          <p
            className="max-w-[64ch] text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--inverted-secondary)' }}
          >
            {entry.description}
          </p>
        )}
      </motion.div>
    </article>
  );
}

export function ExperienceEducationSection() {
  return (
    <section
      id="experience"
      className="relative rounded-t-[40px] px-5 pt-20 pb-28 sm:rounded-t-[50px] sm:px-8 sm:pt-24 sm:pb-36 md:rounded-t-[60px] lg:px-12"
      style={{
        backgroundColor: 'var(--inverted-bg)',
        color: 'var(--inverted-ink)',
      }}
    >
      <div className="mx-auto max-w-5xl">
        {/* Centered Monumental Heading matching reference.webm 00:25 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center sm:mb-16"
        >
          <h2 className="font-display-kanit text-[clamp(2rem,8.2vw,6.25rem)] font-black uppercase leading-[0.88] tracking-[-0.025em]">
            EXPERIENCE &amp; EDUCATION
          </h2>
        </motion.div>

        {/* Clean 2-column numbered rows with scroll-generated gold lines */}
        <div>
          {EXPERIENCE_AND_EDUCATION.map((entry) => (
            <TimelineRow key={entry.index} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}
