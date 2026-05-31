import React from 'react';
import { HeroSection } from '../organisms/HeroSection';
import { FunderBar } from '../organisms/FunderBar';
import { UniversitiesBar } from '../organisms/UniversitiesBar';
import { MissionSection } from '../organisms/MissionSection';
import { UpdatesSection } from '../organisms/UpdatesSection';
import { Footer } from '../organisms/Footer';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen w-full transition-colors duration-300">

      {/* Main Home Sections */}
      <main className="flex-grow flex flex-col">
        {/* Brand visual statement */}
        <HeroSection />

        {/* Partner universities */}
        <UniversitiesBar title="Universities" />

        {/* Supporting research agencies */}
        <FunderBar />

        {/* 3-Column main priorities */}
        <MissionSection />

        {/* Updates newsletter grid */}
        <UpdatesSection />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
