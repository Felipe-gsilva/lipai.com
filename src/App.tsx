import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Sidebar } from './components/organisms/Sidebar';
import { HomePage } from './components/pages/HomePage';
import { AboutPage } from './components/pages/AboutPage';
import { PeoplePage } from './components/pages/PeoplePage';
import { PersonPage } from './components/pages/PersonPage';
import { PublicationsPage } from './components/pages/PublicationsPage';
import { ProjectsPage } from './components/pages/ProjectsPage';
import { TeachingPage } from './components/pages/TeachingPage';
import { MediaPage } from './components/pages/MediaPage';
import { ContactPage } from './components/pages/ContactPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <div className="flex flex-col lg:flex-row min-h-[100dvh] w-full bg-bg-light dark:bg-bg-dark transition-colors duration-300">
      <ScrollToTop />

      {/* Global hover-expandable left Sidebar */}
      <Sidebar />

      {/* Main Content Area keeps stable left offset while sidebar expands cleanly over on hover */}
      <div className="flex-1 min-w-0 flex flex-col w-full lg:pl-20">
        <Routes>
          {/* Home */}
          <Route path="/" element={<HomePage />} />

          {/* About */}
          <Route path="/about" element={<AboutPage />} />

          {/* People */}
          <Route path="/people" element={<Navigate to="/people/professors" replace />} />
          <Route path="/people/:section" element={<PeoplePage />} />
          <Route path="/people/:section/:slug" element={<PersonPage />} />

          {/* Publications */}
          <Route path="/publications" element={<PublicationsPage />} />
          <Route path="/publications/:section" element={<PublicationsPage />} />

          {/* Projects */}
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:section" element={<ProjectsPage />} />

          {/* Teaching */}
          <Route path="/teaching" element={<TeachingPage />} />

          {/* Media */}
          <Route path="/media" element={<Navigate to="/media/news" replace />} />
          <Route path="/media/:section" element={<MediaPage />} />

          {/* Contact */}
          <Route path="/contact" element={<ContactPage />} />

          {/* Legacy route redirects */}
          <Route path="/about-us" element={<Navigate to="/about" replace />} />
          <Route path="/about-us/team" element={<Navigate to="/people/professors" replace />} />
          <Route path="/about-us/awards" element={<Navigate to="/media/awards" replace />} />
          <Route path="/about-us/*" element={<Navigate to="/about" replace />} />
          <Route path="/research/repository" element={<Navigate to="/projects/repository" replace />} />
          <Route path="/research/lines" element={<Navigate to="/projects/lines" replace />} />
          <Route path="/research/*" element={<Navigate to="/projects" replace />} />
          <Route path="/news/*" element={<Navigate to="/media/news" replace />} />
          <Route path="/join-us/*" element={<Navigate to="/contact" replace />} />

          {/* Catch-all Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
