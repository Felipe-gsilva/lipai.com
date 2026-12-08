import React from 'react';
import { MissionCard } from '../molecules/MissionCard';
import { missionData } from '../../data/database';
import { ScrollReveal } from '../atoms/ScrollReveal';

export const MissionSection: React.FC = () => {
  return (
    <section className="shrink-0 py-5 lg:py-5 xl:py-6 bg-surface-light dark:bg-surface-dark border-b border-border-light-strong dark:border-border-dark-strong transition-all duration-300">
      <ScrollReveal className="w-full max-w-[1680px] mx-auto px-6 lg:px-10 flex flex-col gap-3.5 text-left">
        {/* Section header */}
        <h2 className="text-xl sm:text-[22px] font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight">
          Our Mission
        </h2>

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
      </ScrollReveal>
    </section>
  );
};
