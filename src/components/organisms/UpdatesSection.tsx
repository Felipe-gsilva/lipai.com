import React from 'react';
import { Link } from 'react-router-dom';
import { UpdateCard } from '../molecules/UpdateCard';
import { updatesData } from '../../data/database';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';

export const UpdatesSection: React.FC = () => {
  const recentUpdates = updatesData.slice(0, 4);

  return (
    <section className="py-8 lg:py-10 bg-prism-grid border-b border-border-light-strong dark:border-border-dark-strong transition-all duration-300">
      <ScrollReveal className="w-full max-w-[1680px] mx-auto px-6 lg:px-10 flex flex-col gap-5">
        {/* Inline section header */}
        <div className="flex items-baseline justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-left">
            <h2 className="text-xl sm:text-2xl font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight">
              Latest Updates
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-sans font-normal">
              Recent news, milestones, and active scientific releases.
            </p>
          </div>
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
