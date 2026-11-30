import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ARSENAL_COLUMNS } from '../data/portfolio';
import { LeetCodeDashboard } from './LeetCodeDashboard';

export function SkillsSection() {
  const [highlightedIdx, setHighlightedIdx] = useState<number | null>(null);

  const cycleHighlight = (dir: -1 | 1) => {
    setHighlightedIdx((prev) => {
      if (prev === null) return dir === 1 ? 0 : ARSENAL_COLUMNS.length - 1;
      return (prev + dir + ARSENAL_COLUMNS.length) % ARSENAL_COLUMNS.length;
    });
  };

  return (
    <section
      id="skills"
      className="relative px-5 pb-24 pt-6 sm:px-8 lg:px-12 lg:pb-32"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="mx-auto max-w-6xl space-y-14">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => cycleHighlight(-1)}
            aria-label="Highlight previous technical arsenal domain"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors hover:opacity-85"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <h2
              className="font-display-kanit text-3xl font-black uppercase tracking-[0.04em] sm:text-5xl"
              style={{ color: 'var(--text-primary)' }}
            >
              TECH STACK
            </h2>
          </motion.div>

          <button
            type="button"
            onClick={() => cycleHighlight(1)}
            aria-label="Highlight next technical arsenal domain"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors hover:opacity-85"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ARSENAL_COLUMNS.map((col, idx) => {
            const isHighlighted = highlightedIdx === idx;
            return (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                onMouseEnter={() => setHighlightedIdx(idx)}
                onMouseLeave={() => setHighlightedIdx(null)}
                className="flex flex-col items-center rounded-[24px] border p-6 text-center transition-colors"
                style={{
                  backgroundColor: isHighlighted ? 'var(--bg-surface)' : 'transparent',
                  borderColor: isHighlighted ? 'var(--text-primary)' : 'var(--border-strong)',
                }}
              >
                <h3
                  className="mb-6 font-display-kanit text-base font-semibold tracking-wide"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {col.title}
                </h3>

                <ul className="flex flex-wrap items-center justify-center gap-2.5">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border px-3.5 py-1.5 font-mono-tech text-xs font-medium leading-tight transition-transform duration-150 hover:-translate-y-0.5"
                      style={{
                        borderColor: 'var(--border-strong)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <LeetCodeDashboard />
      </div>
    </section>
  );
}
