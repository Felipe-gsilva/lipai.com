import React from 'react';
import { Badge } from '../atoms/Badge';
import { Icon } from '../atoms/Icon';

const getInitials = (fullName: string): string => {
  const cleanName = fullName.split(',')[0].trim();
  const parts = cleanName.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  
  const prepositions = ['de', 'da', 'do', 'dos', 'e'];
  const first = parts[0][0];
  let last = '';
  
  for (let i = parts.length - 1; i > 0; i--) {
    if (!prepositions.includes(parts[i].toLowerCase())) {
      last = parts[i][0];
      break;
    }
  }
  
  if (!last) {
    last = parts[parts.length - 1][0];
  }
  
  return (first + last).toUpperCase();
};

const getGradientClass = (name: string): string => {
  const gradients = [
    'from-indigo-500 to-purple-600 dark:from-indigo-600 dark:to-purple-700 text-white',
    'from-blue-500 to-cyan-500 dark:from-blue-600 dark:to-cyan-600 text-white',
    'from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-700 text-white',
    'from-rose-500 to-pink-600 dark:from-rose-600 dark:to-pink-700 text-white',
    'from-amber-500 to-orange-600 dark:from-amber-600 dark:to-orange-700 text-white',
    'from-violet-600 to-fuchsia-600 dark:from-violet-700 dark:to-fuchsia-700 text-white',
  ];
  
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % gradients.length;
  return gradients[index];
};

export interface TeamCardProps {
  name: string;
  role: string;
  category: 'Leadership' | 'Collaborators' | 'PhD Students' | 'MSc Students' | 'Undergraduate Students';
  affiliation?: string;
  bio: string;
  imageUrl: string;
  github?: string;
  linkedin?: string;
  lattes?: string;
  scholar?: string;
  email?: string;
}

export const TeamCard: React.FC<TeamCardProps> = ({
  name,
  role,
  category,
  affiliation,
  bio,
  imageUrl,
  github,
  linkedin,
  lattes,
  scholar,
  email,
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

  const hasImage = imageUrl && imageUrl.trim().length > 0;

  return (
    <div className="group bg-white dark:bg-card-dark border border-slate-200/60 dark:border-border-dark rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center text-center h-full w-full">
      {/* Avatar Image Profile */}
      {hasImage ? (
        <img
          src={imageUrl}
          alt={name}
          className="w-24 h-24 rounded-full object-cover border-2 border-primary/20 dark:border-primary/45 bg-slate-100 dark:bg-slate-800 mb-4 shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      ) : (
        <div className={`w-24 h-24 rounded-full flex items-center justify-center bg-gradient-to-br ${getGradientClass(name)} mb-4 shrink-0 shadow-md border-2 border-primary/20 dark:border-primary/45 font-sans font-extrabold text-2xl tracking-wide select-none transition-transform duration-300 group-hover:scale-105`}>
          {getInitials(name)}
        </div>
      )}

      {/* Name and role */}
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

      <div className="flex-1 flex flex-col justify-between w-full">
        {bio && (
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-sans line-clamp-4 mb-4">
            {bio}
          </p>
        )}
        
        {/* Social / Contact Links */}
        <div className="flex items-center justify-center gap-3 mt-auto pt-4 border-t border-slate-100 dark:border-slate-800/50">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors" title="GitHub">
              <Icon name="github" size={18} />
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" title="LinkedIn">
              <Icon name="linkedin" size={18} />
            </a>
          )}
          {lattes && (
            <a href={lattes} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors" title="Lattes">
              <Icon name="link" size={18} />
            </a>
          )}
          {scholar && (
            <a href={scholar} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="Google Scholar">
              <Icon name="graduation-cap" size={18} />
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} className="text-slate-400 hover:text-primary transition-colors" title="Email">
              <Icon name="mail" size={18} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
