import React from 'react';
import { Link } from 'react-router-dom';
import { UpdateCard } from '../molecules/UpdateCard';
import { updatesData } from '../../data/database';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';

export const UpdatesSection: React.FC = () => {
  const recentUpdates = updatesData.slice(0, 4);

  return (
    <section className="flex-1 min-h-0 flex flex-col py-4 lg:py-5 bg-prism-grid transition-all duration-300">
      <ScrollReveal className="w-full max-w-[1680px] mx-auto px-6 lg:px-10 flex flex-col gap-3.5 flex-1 min-h-0">
        {/* Inline section header */}
        <div className="flex items-baseline justify-between gap-4 shrink-0">
          <h2 className="text-xl sm:text-[22px] font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight text-left">
            Latest Updates
          </h2>
          <Link
            to="/media/news"
            className="group shrink-0 inline-flex items-center gap-1 font-sans font-medium text-sm text-primary dark:text-primary-bright hover:text-primary-hover transition-all duration-200"
          >
            <span>See all</span>
            <Icon
              name="chevron-right"
              size={15}
              className="group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </Link>
        </div>

        {/* 4-Card Responsive Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:flex-1 lg:min-h-0 lg:max-h-[380px]">
          {recentUpdates.map((update) => (
            <UpdateCard
              key={update.id}
              title={update.title}
              category={update.category}
              date={update.date}
              imageUrl={update.imageUrl}
              desc={update.desc}
              href={update.href}
              external={update.external}
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
};
