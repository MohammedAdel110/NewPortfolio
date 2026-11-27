import { useState } from 'react';
import { Toaster } from 'sonner';
import type { ProjectCaseStudy } from './types/portfolio';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { SmoothScrollProvider } from './components/layout/SmoothScrollProvider';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { SelectedWorkSection } from './components/work/SelectedWorkSection';
import { ProjectDrawer } from './components/work/ProjectDrawer';
import { DossierSection } from './components/dossier/DossierSection';
import { ContactFooter } from './components/contact/ContactFooter';

function PortfolioShell() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const { theme } = useTheme();

  return (
    <SmoothScrollProvider locked={Boolean(selectedProject)}>
      <div className="min-h-screen bg-canvas text-ink relative">
        <Navbar />

        <main>
          <HeroSection />
          <SelectedWorkSection onSelectProject={setSelectedProject} />
          <DossierSection />
        </main>

        <ContactFooter />

        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
        />

        <Toaster
          theme={theme}
          position="bottom-center"
          richColors
          toastOptions={{
            style: {
              fontSize: '14.5px',
              borderRadius: '14px',
            },
          }}
        />
      </div>
    </SmoothScrollProvider>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <PortfolioShell />
    </ThemeProvider>
  );
}

export default App;
