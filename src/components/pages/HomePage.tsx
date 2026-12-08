import React from 'react';
import { HeroSection } from '../organisms/HeroSection';
import { MissionSection } from '../organisms/MissionSection';
import { UpdatesSection } from '../organisms/UpdatesSection';
import { Footer } from '../organisms/Footer';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen w-full bg-bg-light dark:bg-bg-dark transition-colors duration-300">
      {/* Architectural landing bands */}
      <main className="flex-grow flex flex-col">
        <HeroSection />
        <MissionSection />
        <UpdatesSection />
      </main>

      {/* MIT Scene Representation Group inspired single-row Footer with logos */}
      <Footer />
    </div>
  );
};
