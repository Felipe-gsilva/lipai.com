import React from 'react';
import { MissionCard } from '../molecules/MissionCard';
import { missionData } from '../../data/database';
import { ScrollReveal } from '../atoms/ScrollReveal';

export const MissionSection: React.FC = () => {
  return (
    <section className="py-16 px-6 bg-white dark:bg-bg-dark transition-all duration-300">
      <ScrollReveal className="max-w-7xl mx-auto">
        {/* Massive Lavender Container Block matching mockup */}
        <div className="bg-[#F5F7FF] dark:bg-[#131C30] rounded-[32px] p-8 sm:p-12 md:p-14 border border-[#E0E5FF] dark:border-slate-800/80 flex flex-col gap-10 text-left">
          
          {/* Section Header */}
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 mb-3 tracking-tight">
              Our Mission
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 font-sans font-medium">
              To promote scientific and technological advancement through the integration of artificial 
              intelligence, computer vision, and medical image processing, training high-caliber researchers, and 
              developing high-impact technological innovations.
            </p>
          </div>

          {/* 3-Column Grid representing atoms */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {missionData.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 150}>
                <MissionCard
                  title={item.title}
                  desc={item.desc}
                  icon={item.icon}
                />
              </ScrollReveal>
            ))}
          </div>

        </div>
      </ScrollReveal>
    </section>
  );
};
