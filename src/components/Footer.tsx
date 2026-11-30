import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../utils/uiHelpers';

export function Footer() {
  return (
    <footer
      className="border-t px-5 py-10 sm:px-8 lg:px-12"
      style={{
        backgroundColor: 'var(--bg-hero)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 font-mono-tech text-xs uppercase tracking-[0.14em] sm:flex-row sm:items-center">
        <p style={{ color: 'var(--text-secondary)' }}>
          &copy; {new Date().getFullYear()} {PROFILE.firstName} {PROFILE.lastName}
        </p>

        <div className="flex flex-wrap items-center gap-5" style={{ color: 'var(--text-muted)' }}>
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="transition-colors hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            Resume
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            GitHub
          </a>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="inline-flex items-center gap-1 transition-colors hover:underline"
            style={{ color: 'var(--text-primary)' }}
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
