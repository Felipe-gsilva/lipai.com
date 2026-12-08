import React from 'react';
import { Link } from 'react-router-dom';
import { publicationsData } from '../../data/database';
import { PublicationItem } from '../molecules/PublicationItem';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';

export const RecentPublicationsSection: React.FC = () => {
  const recentPapers = publicationsData.filter((p) => p.type !== 'Talk').slice(0, 4);

  return (
    <section className="flex-grow py-7 lg:py-8 bg-bg-light dark:bg-bg-dark transition-colors duration-300">
      <ScrollReveal className="w-full max-w-[1680px] mx-auto px-6 lg:px-10 flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-left">
            <h2 className="text-xl sm:text-2xl font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight">
              Recent Publications
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-sans font-normal">
              Latest peer-reviewed journal and conference papers from the lab.
            </p>
          </div>
          <Link
            to="/publications"
            className="group shrink-0 inline-flex items-center gap-1 font-sans font-medium text-sm text-primary dark:text-primary-bright hover:text-primary-hover transition-colors duration-200"
          >
            <span>View all</span>
            <Icon
              name="chevron-right"
              size={15}
              className="group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </Link>
        </div>

        <div className="border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark divide-y divide-border-light dark:divide-border-dark">
          {recentPapers.map((pub) => (
            <PublicationItem
              key={pub.id}
              authors={pub.authors}
              title={pub.title}
              source={pub.source}
              year={pub.year}
              date={pub.date}
              type={pub.type}
              link={pub.link}
              resources={pub.resources}
              metrics={pub.metrics}
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
};
