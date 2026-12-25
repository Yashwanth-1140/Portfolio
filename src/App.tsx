import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/navigation/Navbar';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { GitHubSection } from './sections/GitHubSection';
import { TerminalSection } from './sections/TerminalSection';
import { BeyondCodingSection } from './sections/BeyondCodingSection';
import { ContactSection } from './sections/ContactSection';
import { ProjectModal } from './components/projects/ProjectModal';
import { CommandPalette } from './components/ui/CommandPalette';
import { ResumeModal } from './components/ui/ResumeModal';
import { CustomCursor } from './components/ui/CustomCursor';
import { TechBackground } from './components/ui/TechBackground';
import { BongoCat } from './components/ui/BongoCat';
import { GenesisIntro } from './components/branding/GenesisIntro';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { useBongoCat } from './hooks/useBongoCat';
import { PROJECTS, type ProjectItem } from './data/projects';

const SECTION_IDS = ['home', 'about', 'projects', 'skills', 'experience', 'contact'];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeId = useActiveSection(SECTION_IDS);
  const bongoCat = useBongoCat();

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const openProjectById = useCallback((id: string) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found) setSelectedProject(found);
  }, []);

  const jumpToTerminal = useCallback(() => {
    document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <GenesisIntro onComplete={handleIntroComplete} />

      <div
        className={`relative min-h-screen bg-[var(--bg)] text-[var(--text)] transition-opacity duration-500 ${
          introDone ? 'opacity-100' : 'opacity-95'
        }`}
      >
        <TechBackground theme={theme} />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <CustomCursor />

        <Navbar
          activeId={activeId}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content" className="relative z-10">
          <HeroSection
            onOpenResume={() => setResumeOpen(true)}
            onJumpToTerminal={jumpToTerminal}
          />
          <AboutSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <TerminalSection
            onToggleTheme={toggleTheme}
            onOpenResume={() => setResumeOpen(true)}
            bongoCat={bongoCat}
          />
          <SkillsSection onOpenProjectById={openProjectById} />
          <ExperienceSection />
          <GitHubSection />
          <BeyondCodingSection />
          <ContactSection theme={theme} />
        </main>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CommandPalette
          open={commandOpen}
          theme={theme}
          onClose={() => setCommandOpen(false)}
          onToggleTheme={toggleTheme}
          onOpenResume={() => setResumeOpen(true)}
          onSelectProject={setSelectedProject}
        />

        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />

        {/* Single persistent Bongo Cat instance (hidden on load until summoned) */}
        <BongoCat
          visible={bongoCat.visible}
          pose={bongoCat.pose}
          activePaw={bongoCat.activePaw}
          greeting={bongoCat.greeting}
          onDismiss={bongoCat.dismiss}
        />
      </div>
    </MotionConfig>
  );
}
