import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Preloader } from './components/layout/Preloader';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Certificates } from './components/sections/Certificates';
import { Contact } from './components/sections/Contact';
import { Scene } from './components/3d/Scene';
import { AllProjects } from './components/pages/AllProjects';
import { ProjectCaseStudy } from './components/pages/ProjectCaseStudy';
import { MediaModal } from './components/ui/MediaModal';
import type { Project } from './data/projects';

function MainLayout({ 
  onOpenArchive,
  onOpenMedia,
  onOpenCaseStudy
}: { 
  onOpenArchive: () => void;
  onOpenMedia: (url: string | string[]) => void;
  onOpenCaseStudy: (project: Project) => void;
}) {
  return (
    <>
      <Preloader />
      {/* Navbar sits on top of everything */}
      <div className="fixed top-0 left-0 w-full z-50 pointer-events-none">
        <div className="pointer-events-auto">
          <Navbar onOpenResume={() => onOpenMedia('assets/resume/Sundaralingam_D_Resume.pdf')} />
        </div>
      </div>
      
      {/* 3D Scene handles the scrollable HTML content */}
      <Scene>
        <main className="w-full relative">
          <Hero />
          <About />
          <Experience onOpenCertificate={onOpenMedia} />
          <Projects onOpenArchive={onOpenArchive} onOpenCaseStudy={onOpenCaseStudy} />
          <Certificates onOpenCertificate={onOpenMedia} />
          <Contact />
        </main>
        <Footer />
      </Scene>
    </>
  );
}

function App() {
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [mediaUrl, setMediaUrl] = useState<string | string[] | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<Project | null>(null);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen w-full relative text-white bg-transparent">
      <Routes>
        <Route path="/" element={
          <MainLayout 
            onOpenArchive={() => setIsArchiveOpen(true)} 
            onOpenMedia={(url) => setMediaUrl(url)}
            onOpenCaseStudy={(project) => setActiveCaseStudy(project)}
          />
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <AllProjects isOpen={isArchiveOpen} onClose={() => setIsArchiveOpen(false)} />
      <ProjectCaseStudy project={activeCaseStudy} onClose={() => setActiveCaseStudy(null)} />
      <MediaModal url={mediaUrl} onClose={() => setMediaUrl(null)} />
    </div>
  );
}

export default App;

