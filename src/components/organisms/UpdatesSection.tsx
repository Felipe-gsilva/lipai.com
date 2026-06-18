import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UpdateCard } from '../molecules/UpdateCard';
import { updatesData } from '../../data/database';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';

export const UpdatesSection: React.FC = () => {
  const navigate = useNavigate();
  // Get only first 4 items for the Home layout matching base image
  const recentUpdates = updatesData.slice(0, 4);

  const handleCardClick = (category: string) => {
    switch (category) {
      case 'Publication':
        navigate('/publications/journals');
        break;
      case 'Event':
        navigate('/news/participations');
        break;
      case 'Opportunity':
        navigate('/join-us/openings');
        break;
      case 'Repository':
        navigate('/research/repository');
        break;
      default:
        navigate('/news/announcements');
    }
  };

  return (
    <section className="py-20 px-6 transition-all duration-300">
      <ScrollReveal className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Header containing heading on left and See All link on right */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 mb-2 tracking-tight">
              Latest Updates
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-sans font-medium">
              Recent news, milestones, and active scientific releases.
            </p>
          </div>
          <Link
            to="/news/announcements"
            className="group shrink-0 inline-flex items-center gap-1 font-sans font-bold text-sm text-primary hover:text-primary-hover transition-all duration-200"
          >
            <span>See all</span>
            <Icon
              name="chevron-right"
              size={16}
              className="group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </Link>
        </div>

        {/* 4-Card Responsive Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentUpdates.map((update, i) => (
            <ScrollReveal key={update.id} delay={i * 100}>
              <UpdateCard
                title={update.title}
                category={update.category}
                date={update.date}
                imageUrl={update.imageUrl}
                desc={update.desc}
                onClick={() => handleCardClick(update.category)}
              />
            </ScrollReveal>
          ))}
        </div>

      </ScrollReveal>
    </section>
  );
};
