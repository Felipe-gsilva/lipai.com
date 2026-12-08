import React from 'react';
import { HeroSection } from '../organisms/HeroSection';
import { RecentPublicationsSection } from '../organisms/RecentPublicationsSection';
import { UpdatesSection } from '../organisms/UpdatesSection';
import { MissionSection } from '../organisms/MissionSection';
import { Footer } from '../organisms/Footer';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen w-full bg-bg-light dark:bg-bg-dark transition-colors duration-300">
      {/* Architectural landing bands */}
      <main className="flex-grow flex flex-col">
        <HeroSection />
        <MissionSection />
        <UpdatesSection />
        <RecentPublicationsSection />
      </main>

      {/* MIT Scene Representation Group inspired single-row Footer with logos */}
      <Footer />
    </div>
  );
};
