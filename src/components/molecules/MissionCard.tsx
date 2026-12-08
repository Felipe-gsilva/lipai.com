import React from 'react';
import { Icon, type IconType } from '../atoms/Icon';

export interface MissionCardProps {
  title: string;
  desc: string;
  icon: 'graduation-cap' | 'microscope' | 'users';
}

export const MissionCard: React.FC<MissionCardProps> = ({ title, desc, icon }) => {
  return (
    <div className="group bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-none p-5 sm:p-6 hover:border-primary/60 dark:hover:border-primary-bright/60 transition-colors duration-200 flex flex-col items-start text-left h-full">
      <div className="flex items-center gap-3 mb-3">
        <div className="inline-flex p-2.5 rounded-none bg-primary/8 dark:bg-primary/15 text-primary dark:text-primary-bright shrink-0">
          <Icon name={icon as IconType} size={20} />
        </div>
        <h3 className="text-base sm:text-lg font-semibold font-sans text-zinc-950 dark:text-zinc-50 leading-tight">
          {title}
        </h3>
      </div>
      <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {desc}
      </p>
    </div>
  );
};
