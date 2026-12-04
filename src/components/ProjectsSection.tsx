import { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Expand, Github, Mail, X } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolio';
import { useDialogFocus } from '../utils/uiHelpers';

interface ProjectsSectionProps {
  onRequestWalkthrough: (projectTitle: string) => void;
}

export function ProjectsSection({ onRequestWalkthrough }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeDialog = useCallback(() => setSelectedProject(null), []);

  useDialogFocus(selectedProject !== null, closeDialog, dialogRef);

  return (
    <section
      id="projects"
      className="relative -mt-10 rounded-t-[40px] border-t px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] lg:px-12 lg:py-28"
      style={{
        backgroundColor: 'var(--bg-sheet)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col items-center text-center"
        >
          <h2 className="section-plaque-h2 text-[clamp(1.75rem,7.2vw,5.25rem)]">
            PROJECTS
          </h2>
        </motion.div>

        {/* Minimal Sticky Stacking Cards */}
        <div className="relative space-y-8 pb-8 lg:space-y-12">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="project-sticky-card lg:sticky overflow-hidden rounded-[28px] border p-5 sm:rounded-[34px] sm:p-7"
              style={{
                top: `${5 + idx * 2.25}rem`,
                zIndex: 10 + idx,
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
              }}
            >
              {/* Minimal Card Header */}
              <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4 sm:gap-5">
                  <span
                    className="font-display-kanit text-3xl font-black leading-none tabular-nums sm:text-5xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.index}
                  </span>
                  <div>
                    <h3
                      className="font-display-kanit text-xl font-bold uppercase tracking-tight sm:text-2xl lg:text-3xl"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Expand className="h-3 w-3" />
                    Details
                  </button>

                  <a
                    href={project.githubUrl ?? PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open GitHub repository for ${project.title}`}
                    className="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <Github className="h-3 w-3" />
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Clean 16:9 Showcase Visual */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group relative block w-full overflow-hidden rounded-2xl border text-left transition-colors focus-visible:outline-2"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: '#0B0E15',
                }}
                aria-label={`Inspect ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="eager"
                  decoding="async"
                  className="aspect-[16/9] max-h-[260px] w-full object-cover sm:max-h-[380px] lg:max-h-[min(48dvh,500px)]"
                />
              </button>

              {/* Minimal Stack Line */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p
                  className="font-mono-tech text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {project.subtitle}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px]"
                      style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Minimal Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDialog}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} interface preview`}
          >
            <motion.div
              ref={dialogRef}
              tabIndex={-1}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] border p-5 sm:p-7"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p
                    className="font-mono-tech text-[11px] uppercase tracking-[0.16em]"
                    style={{ color: 'var(--accent-primary-text)' }}
                  >
                    {selectedProject.subtitle}
                  </p>
                  <h3
                    className="mt-1 font-display-kanit text-xl font-bold uppercase sm:text-2xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeDialog}
                  aria-label="Close preview"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className="aspect-[16/9] w-full rounded-xl border object-cover"
                style={{ borderColor: 'var(--border-subtle)' }}
              />

              <p
                className="mt-5 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {selectedProject.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border px-3 py-1 font-mono-tech text-[11px]"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div
                className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t pt-4"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <p className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {selectedProject.linkNote}
                </p>

                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.1em] transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--cta-solid-bg)',
                      color: 'var(--cta-solid-ink)',
                    }}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      closeDialog();
                      onRequestWalkthrough(selectedProject.title);
                    }}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.1em] transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--cta-solid-bg)',
                      color: 'var(--cta-solid-ink)',
                    }}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Request Walkthrough
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
