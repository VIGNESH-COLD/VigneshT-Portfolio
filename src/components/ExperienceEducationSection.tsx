import { EXPERIENCE_AND_EDUCATION } from '../data/portfolio';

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
        <div className="mb-14 text-center sm:mb-16">
          <h2 className="font-display-kanit text-[2.75rem] font-black uppercase leading-[0.88] tracking-[-0.025em] sm:text-[5rem] lg:text-[6.25rem]">
            EXPERIENCE &amp; EDUCATION
          </h2>
        </div>

        {/* Clean 2-column numbered rows matching video 00:25–00:27 */}
        <div>
          {EXPERIENCE_AND_EDUCATION.map((entry) => {
            const isFirstEducation = entry.index === '02';

            return (
              <article
                key={entry.index}
                id={isFirstEducation ? 'education' : undefined}
                className="scroll-mt-24 grid items-baseline gap-6 border-t py-10 sm:py-12 md:grid-cols-12 md:gap-10"
                style={{ borderColor: 'var(--inverted-border)' }}
              >
                <div className="md:col-span-3">
                  <span className="font-display-kanit text-6xl font-black leading-none tabular-nums sm:text-7xl">
                    {entry.index}
                  </span>
                </div>

                <div className="space-y-2.5 md:col-span-9">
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

                  <p
                    className="max-w-[64ch] text-sm leading-relaxed sm:text-base"
                    style={{ color: 'var(--inverted-secondary)' }}
                  >
                    {entry.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
