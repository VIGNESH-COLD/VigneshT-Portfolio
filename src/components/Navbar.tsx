import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../utils/uiHelpers';

interface NavbarProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const COMPACT_NAV = [
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
  { id: 'contact', label: 'CONTACT' },
] as const;

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-4 sm:px-6 sm:pt-5">
      {/* Centered Capsule matching shubhamrdg.me */}
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto mx-auto flex w-fit max-w-full items-center gap-2.5 rounded-full border py-1.5 pr-1.5 pl-4 backdrop-blur-md transition-colors sm:gap-4 md:gap-4 md:pl-5 lg:gap-8 lg:pl-6"
        style={{
          backgroundColor: 'var(--bg-nav)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display-kanit text-xs font-extrabold tracking-[0.12em] md:hidden"
          style={{ color: 'var(--text-primary)' }}
        >
          {PROFILE.brand}
        </a>

        <div
          className="hidden items-center gap-1 md:flex"
          onMouseLeave={() => setHoveredId(null)}
        >
          {COMPACT_NAV.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'about' && activeSection === 'skills') ||
              (item.id === 'experience' && activeSection === 'education');
            const isHovered = hoveredId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                className="relative rounded-full px-2.5 py-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] transition-colors lg:px-3"
                style={{
                  color: isActive || isHovered ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                {isHovered && !isActive && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full border"
                    style={{
                      backgroundColor: 'color-mix(in srgb, var(--text-primary) 7%, transparent)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border"
                    style={{
                      backgroundColor: 'var(--accent-surface)',
                      borderColor: 'var(--accent-border)',
                    }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-opacity hover:opacity-85"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="hidden rounded-full px-5 py-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] transition-opacity hover:opacity-90 sm:inline-flex"
            style={{
              backgroundColor: 'var(--cta-solid-bg)',
              color: 'var(--cta-solid-ink)',
            }}
          >
            RESUME
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border md:hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mx-auto mt-2 max-w-sm rounded-2xl border p-4 shadow-2xl backdrop-blur-xl md:hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
              {COMPACT_NAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="rounded-xl border px-3 py-2.5 text-left font-mono-tech text-[11px] uppercase tracking-[0.1em]"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="mt-3 flex w-full items-center justify-center rounded-full py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.14em]"
              style={{
                backgroundColor: 'var(--cta-solid-bg)',
                color: 'var(--cta-solid-ink)',
              }}
            >
              RESUME
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
