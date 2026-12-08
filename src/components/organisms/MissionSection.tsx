import React from 'react';
import { MissionCard } from '../molecules/MissionCard';
import { missionData } from '../../data/database';
import { ScrollReveal } from '../atoms/ScrollReveal';

export const MissionSection: React.FC = () => {
  return (
    <section className="py-5 lg:py-6 bg-white dark:bg-bg-dark transition-all duration-300">
      <ScrollReveal className="w-full max-w-[1680px] mx-auto px-6 lg:px-10">
        {/* Sharp-cornered spacious mission block utilizing full lateral width */}
        <div className="bg-[#F5F7FF] dark:bg-[#131C30] rounded-none p-6 sm:p-7 border border-[#E0E5FF] dark:border-slate-800/80 flex flex-col gap-5 text-left">
          {/* Inline header */}
          <div className="flex flex-col lg:flex-row lg:items-baseline gap-1.5 lg:gap-4">
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-50 tracking-tight shrink-0">
              Our Mission
            </h2>
            <p className="text-xs sm:text-sm leading-snug text-slate-600 dark:text-slate-400 font-sans font-normal">
              Promoting scientific and technological advancement through artificial intelligence, computer vision, and medical image processing while training high-caliber researchers.
            </p>
          </div>

          {/* 3-Column square cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {missionData.map((item) => (
              <MissionCard
                key={item.id}
                title={item.title}
                desc={item.desc}
                icon={item.icon}
              />
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
