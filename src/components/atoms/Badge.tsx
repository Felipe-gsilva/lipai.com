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
          classes: 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30',
          label: children || 'Publication',
        };
      case 'Event':
        return {
          classes: 'bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 border border-cyan-100 dark:border-cyan-900/30',
          label: children || 'Event',
        };
      case 'Opportunity':
        return {
          classes: 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/30',
          label: children || 'Opportunity',
        };
      case 'Repository':
        return {
          classes: 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-900/30',
          label: children || 'Repository',
        };
      case 'Dataset':
        return {
          classes: 'bg-cyan-50/70 dark:bg-cyan-950/30 text-cyan-600 dark:text-cyan-400 border border-cyan-100/50 dark:border-cyan-900/20',
          label: children || 'Dataset',
        };
      case 'Code':
        return {
          classes: 'bg-indigo-50/70 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-900/20',
          label: children || 'Code',
        };
      case 'Lead':
        return {
          classes: 'bg-indigo-100/80 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/40',
          label: children || 'Leadership',
        };
      case 'Collab':
        return {
          classes: 'bg-cyan-100/80 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200/50 dark:border-cyan-800/40',
          label: children || 'Collaborator',
        };
      case 'PhD':
        return {
          classes: 'bg-rose-100/80 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200/50 dark:border-rose-800/40',
          label: children || 'PhD Student',
        };
      case 'MSc':
        return {
          classes: 'bg-amber-100/80 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200/50 dark:border-amber-800/40',
          label: children || 'MSc Student',
        };
      case 'Undergrad':
        return {
          classes: 'bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/40',
          label: children || 'Undergraduate',
        };
      default:
        return {
          classes: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700',
          label: children || 'Tag',
        };
    }
  };

  const { classes, label } = getBadgeConfig();

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 text-xxs font-bold uppercase tracking-wider rounded-full font-sans select-none shrink-0 ${classes}`}>
      {label}
    </span>
  );
};
