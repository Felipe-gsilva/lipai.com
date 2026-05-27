import React from 'react';
import { Badge } from '../atoms/Badge';

export interface TeamCardProps {
  name: string;
  role: string;
  category: 'Leadership' | 'Collaborators' | 'PhD Students' | 'MSc Students' | 'Undergraduate Students';
  affiliation?: string;
  bio: string;
  imageUrl: string;
}

export const TeamCard: React.FC<TeamCardProps> = ({
  name,
  role,
  category,
  affiliation,
  bio,
  imageUrl,
}) => {
  const getBadgeCategory = () => {
    switch (category) {
      case 'Leadership': return 'Lead';
      case 'Collaborators': return 'Collab';
      case 'PhD Students': return 'PhD';
      case 'MSc Students': return 'MSc';
      case 'Undergraduate Students': return 'Undergrad';
      default: return 'Collab';
    }
  };

  return (
    <div className="bg-white dark:bg-card-dark border border-slate-200/60 dark:border-border-dark rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center text-center">
      {/* Avatar Image Profile with dynamic glow */}
      <img
        src={imageUrl}
        alt={name}
        className="w-24 h-24 rounded-full object-cover border-2 border-primary/20 dark:border-primary/45 bg-slate-100 dark:bg-slate-800 mb-4 shrink-0 shadow-sm"
        loading="lazy"
      />

      {/* Name and program category badge */}
      <h4 className="text-base font-bold text-slate-900 dark:text-slate-50 font-sans leading-tight">
        {name}
      </h4>
      
      <p className="text-xs text-primary dark:text-secondary font-semibold font-sans mt-1 mb-0.5">
        {role}
      </p>

      {affiliation && (
        <span className="text-xxs font-bold uppercase tracking-wider font-mono text-slate-400 dark:text-slate-500 mb-3">
          {affiliation}
        </span>
      )}

      <div className="mb-4">
        <Badge category={getBadgeCategory()} />
      </div>

      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-sans line-clamp-3">
        {bio}
      </p>
    </div>
  );
};
