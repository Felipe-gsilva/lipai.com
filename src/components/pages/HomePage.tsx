import React from 'react';
import { HeroSection } from '../organisms/HeroSection';
import { UpdatesSection } from '../organisms/UpdatesSection';
import { MissionSection } from '../organisms/MissionSection';
import { Footer } from '../organisms/Footer';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen lg:h-screen lg:min-h-[660px] w-full bg-bg-light dark:bg-bg-dark transition-colors duration-300">
      {/* Architectural landing bands (static single-viewport on desktop) */}
      <main className="flex-1 min-h-0 flex flex-col">
        <HeroSection />
        <MissionSection />
        <UpdatesSection />
      </main>

      {/* MIT Scene Representation Group inspired single-row Footer with logos */}
      <Footer />
    </div>
  );
};
