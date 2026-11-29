import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { NAV_ITEMS } from './data/portfolio';
import { scrollToSection } from './utils/uiHelpers';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('vignesh-portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [activeSection, setActiveSection] = useState<string>('home');
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('vignesh-portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const triggerY = window.innerHeight * 0.38;
      let current: string = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleRequestWalkthrough = (projectTitle: string) => {
    setPrefilledSubject(`Walkthrough Request: ${projectTitle}`);
    scrollToSection('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />
        <main>
          <HeroSection theme={theme} />
          <AboutSection />
          <SkillsSection />
          <ExperienceEducationSection />
          <ProjectsSection onRequestWalkthrough={handleRequestWalkthrough} />
          <CredentialsSection />
          <ContactSection prefilledSubject={prefilledSubject} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
