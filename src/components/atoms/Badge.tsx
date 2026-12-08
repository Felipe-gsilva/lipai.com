import React from 'react';

export interface BadgeProps {
  category: 'Publication' | 'Event' | 'Opportunity' | 'Repository' | 'Dataset' | 'Code' | 'Lead' | 'Collab' | 'PhD' | 'MSc' | 'Undergrad';
  children?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ category, children }) => {
  const getBadgeConfig = () => {
    switch (category) {
      case 'Publication':
        return {
          classes: 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30',
          label: children || 'Publication',
        };
      case 'Event':
        return {
          classes: 'bg-cyan-50 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-500/30',
          label: children || 'Event',
        };
      case 'Opportunity':
        return {
          classes: 'bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30',
          label: children || 'Opportunity',
        };
      case 'Repository':
        return {
          classes: 'bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30',
          label: children || 'Repository',
        };
      case 'Dataset':
        return {
          classes: 'bg-cyan-50/70 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-200/80 dark:border-cyan-500/30',
          label: children || 'Dataset',
        };
      case 'Code':
        return {
          classes: 'bg-indigo-50/70 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-500/30',
          label: children || 'Code',
        };
      case 'Lead':
        return {
          classes: 'bg-indigo-100/80 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30',
          label: children || 'Leadership',
        };
      case 'Collab':
        return {
          classes: 'bg-cyan-100/80 dark:bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-500/30',
          label: children || 'Collaborator',
        };
      case 'PhD':
        return {
          classes: 'bg-rose-100/80 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30',
          label: children || 'PhD Student',
        };
      case 'MSc':
        return {
          classes: 'bg-amber-100/80 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30',
          label: children || 'MSc Student',
        };
      case 'Undergrad':
        return {
          classes: 'bg-emerald-100/80 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30',
          label: children || 'Undergraduate',
        };
      default:
        return {
          classes: 'bg-surface-light dark:bg-card-dark-hover text-zinc-600 dark:text-zinc-300 border border-border-light dark:border-border-dark-strong',
          label: children || 'Tag',
        };
    }
  };

  const { classes, label } = getBadgeConfig();

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-none font-sans select-none shrink-0 ${classes}`}>
      {label}
    </span>
  );
};
