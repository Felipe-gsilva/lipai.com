import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/organisms/Sidebar';
import { HomePage } from './components/pages/HomePage';
import { AboutPage } from './components/pages/AboutPage';
import { ResearchPage } from './components/pages/ResearchPage';
import { PublicationsPage } from './components/pages/PublicationsPage';
import { NewsPage } from './components/pages/NewsPage';
import { JoinUsPage } from './components/pages/JoinUsPage';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full bg-slate-50 dark:bg-bg-dark transition-colors duration-300">
      {/* Global persistent Sidebar */}
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Main Content Area with dynamic left padding on desktop */}
      <div className={`flex-grow flex flex-col min-h-screen transition-all duration-300 w-full ${sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'}`}>
        <Routes>
          {/* Home Route */}
          <Route path="/" element={<HomePage />} />

          {/* About Us Routes */}
          <Route path="/about-us" element={<Navigate to="/about-us/history" replace />} />
          <Route path="/about-us/:section" element={<AboutPage />} />

          {/* Research Core Routes */}
          <Route path="/research" element={<Navigate to="/research/lines" replace />} />
          <Route path="/research/:section" element={<ResearchPage />} />

          {/* Publications Routes */}
          <Route path="/publications" element={<Navigate to="/publications/journals" replace />} />
          <Route path="/publications/:section" element={<PublicationsPage />} />

          {/* News & Events Routes */}
          <Route path="/news" element={<Navigate to="/news/announcements" replace />} />
          <Route path="/news/:section" element={<NewsPage />} />

          {/* Join Us Routes */}
          <Route path="/join-us" element={<Navigate to="/join-us/information" replace />} />
          <Route path="/join-us/:section" element={<JoinUsPage />} />

          {/* Catch-all Fallback Redirects to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
