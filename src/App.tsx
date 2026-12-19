import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectDetails from './components/ProjectDetails';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import WhatIBring from './components/WhatIBring';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CvModal from './components/CvModal';
import { useTheme } from './hooks/useTheme';
import { CORE_PROJECTS, MORE_PROJECTS } from './data/projects';
import { PROFILE } from './data/profile';
import { ProjectItem } from './types/portfolio';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const handleDownloadCv = async () => {
    const downloadEndpoint = '/api/cv/download';
    try {
      const response = await fetch(downloadEndpoint);
      if (response.ok) {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Samillah_Mutoni_CV.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        return;
      }
    } catch {
      // Fallback to direct static asset download
    }

    if (PROFILE.cvUrl) {
      const link = document.createElement('a');
      link.href = PROFILE.cvUrl;
      link.download = 'Samillah_Mutoni_CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handlePreviewCv = () => {
    setCvModalOpen(true);
  };

  const handleOpenProjectById = (projectId: string) => {
    const found = [...CORE_PROJECTS, ...MORE_PROJECTS].find(
      (p) => p.id === projectId
    );
    if (found) {
      setSelectedProject(found);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero onDownloadCv={handleDownloadCv} onPreviewCv={handlePreviewCv} />
        <About onDownloadCv={handleDownloadCv} onPreviewCv={handlePreviewCv} />
        <Skills />
        <Projects
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <Experience onOpenProjectById={handleOpenProjectById} />
        <Certifications />
        <WhatIBring />
        <Education />
        <Contact />
      </main>

      <Footer />

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CvModal
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        onDownload={handleDownloadCv}
      />
    </div>
  );
}
