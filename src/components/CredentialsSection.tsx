import { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Eye, X } from 'lucide-react';
import { CERTIFICATIONS, CertificationItem, PROFILE } from '../data/portfolio';
import { useDialogFocus } from '../utils/uiHelpers';

export function CredentialsSection() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeDialog = useCallback(() => setActiveCert(null), []);

  useDialogFocus(activeCert !== null, closeDialog, dialogRef);

  return (
    <section
      id="certifications"
      className="relative border-t px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
      style={{
        backgroundColor: 'var(--bg-hero)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Video-matched Centered Certifications Header (00:37) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col items-center text-center"
        >
          <div className="relative inline-block">
            <h2
              className="font-display-kanit text-[2.5rem] font-black uppercase leading-[0.88] tracking-[-0.02em] sm:text-[4.5rem] md:text-[5.5rem]"
              style={{ color: 'var(--text-primary)' }}
            >
              CERTIFICATIONS
            </h2>
          </div>
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 h-px w-24 origin-center"
            style={{ backgroundColor: 'var(--border-strong)' }}
          />
        </motion.div>

        {/* 3 Certificate Plates with Hover VIEW Overlay matching video 00:38–00:41 */}
        <div className="grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.button
              key={cert.title}
              type="button"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.46, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              onClick={() => setActiveCert(cert)}
              className="group flex flex-col rounded-[22px] border p-4 text-left transition-colors focus-visible:outline-2"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
              aria-label={`View credential details for ${cert.title}`}
            >
              {/* Rendered Document Plate or Uploaded Certificate Image */}
              <div
                className={`relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-2xl border bg-[#f8fafc] text-[#0f172a] ${
                  cert.imageSrc ? '' : 'p-5'
                }`}
                style={{ borderColor: 'rgba(15, 23, 42, 0.14)' }}
              >
                {cert.imageSrc ? (
                  <img
                    src={cert.imageSrc}
                    alt={`${cert.title} certificate`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain p-1.5"
                  />
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">
                        {cert.issuer}
                      </span>
                      <span className="rounded-full bg-[#e2e8f0] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#0f172a] tabular-nums">
                        {cert.year}
                      </span>
                    </div>

                    <div className="my-auto py-2">
                      <p className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#475569]">
                        CERTIFICATE OF COMPLETION
                      </p>
                      <p className="mt-1 font-display-kanit text-lg font-extrabold leading-tight uppercase text-[#0c0c0c]">
                        {cert.title}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#cbd5e1] pt-2.5">
                      <div>
                        <p className="font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#475569]">
                          AWARDED TO
                        </p>
                        <p className="text-xs font-bold uppercase tracking-wide text-[#0f172a]">
                          {PROFILE.name}
                        </p>
                      </div>
                      <Award aria-hidden="true" className="h-6 w-6 text-[#1d4ed8]" />
                    </div>
                  </>
                )}

                {/* Hover Blur + Frosted Pill matching 00:38/00:40 */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/75 px-4 py-1.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-white">
                    <Eye className="h-3.5 w-3.5" />
                    VIEW
                  </span>
                </span>
              </div>

              {/* Caption Footer */}
              <div className="mt-4 flex flex-1 flex-col justify-between px-1 pb-1">
                <div>
                  <h3
                    className="font-display-kanit text-lg font-bold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {cert.title}
                  </h3>
                  <p
                    className="mt-1 font-mono-tech text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Issued by {cert.issuer} · {cert.year}
                  </p>
                </div>

              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Certificate Details Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDialog}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCert.title} credential summary`}
          >
            <motion.div
              ref={dialogRef}
              tabIndex={-1}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full rounded-[24px] border p-6 sm:p-8 ${
                activeCert.imageSrc ? 'max-w-3xl' : 'max-w-xl'
              }`}
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p
                    className="font-mono-tech text-xs uppercase tracking-[0.16em]"
                    style={{ color: 'var(--accent-primary-text)' }}
                  >
                    {activeCert.issuer} · {activeCert.year}
                  </p>
                  <h3
                    className="mt-1 font-display-kanit text-2xl font-bold uppercase"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close credential view"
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

              {activeCert.imageSrc ? (
                <div
                  className="overflow-hidden rounded-2xl border bg-[#f8fafc] p-2"
                  style={{ borderColor: 'rgba(15,23,42,0.14)' }}
                >
                  <img
                    src={activeCert.imageSrc}
                    alt={`${activeCert.title} certificate`}
                    className="max-h-[70vh] w-full rounded-xl object-contain"
                  />
                </div>
              ) : (
                <div
                  className="rounded-2xl border bg-[#f8fafc] p-6 text-[#0f172a]"
                  style={{ borderColor: 'rgba(15,23,42,0.14)' }}
                >
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#475569]">
                    OFFICIAL RESUME CREDENTIAL
                  </p>
                  <p className="mt-2 font-display-kanit text-xl font-black uppercase text-[#0c0c0c]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    Completed <strong>{activeCert.title}</strong> ({activeCert.issuer},{' '}
                    {activeCert.year}
                    {activeCert.distinction ? ` — ${activeCert.distinction}` : ''}). Original paper
                    or digital certificates are available upon request.
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
