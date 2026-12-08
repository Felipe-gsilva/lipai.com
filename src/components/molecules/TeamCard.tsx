import React from 'react';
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

const getCategoryCode = (category: TeamCardProps['category']): string => {
  switch (category) {
    case 'Leadership':
      return 'PI';
    case 'Collaborators':
      return 'Partner';
    case 'PhD Students':
      return 'PhD';
    case 'MSc Students':
      return 'MSc';
    case 'Undergraduate Students':
      return 'IC';
    default:
      return '';
  }
};

export interface TeamCardProps {
  name: string;
  role: string;
  category: 'Leadership' | 'Collaborators' | 'PhD Students' | 'MSc Students' | 'Undergraduate Students';
  affiliation?: string;
  institutionUrl?: string;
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
  institutionUrl,
  bio,
  imageUrl,
  github,
  linkedin,
  lattes,
  scholar,
  email,
}) => {
  const hasImage = Boolean(imageUrl && imageUrl.trim().length > 0);
  const hasLinks = Boolean(github || linkedin || lattes || scholar || email);

  return (
    <div className="group bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-none hover:border-primary/60 dark:hover:border-primary-bright/60 transition-colors duration-200 flex flex-col text-left h-full w-full overflow-hidden">
      {/* Square editorial portrait frame */}
      {hasImage ? (
        <div className="w-full aspect-square bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark overflow-hidden shrink-0">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="h-20 px-4 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark flex items-center justify-between shrink-0 select-none">
          <span className="font-mono font-semibold text-lg tracking-widest text-zinc-600 dark:text-zinc-300">
            {getInitials(name)}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {getCategoryCode(category)}
          </span>
        </div>
      )}

      {/* Editorial card details */}
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 font-sans leading-snug">
          {name}
        </h4>

        <p className="text-xs text-primary dark:text-primary-bright font-medium font-sans">
          {role}
        </p>

        {affiliation && (
          institutionUrl ? (
            <a
              href={institutionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] uppercase tracking-wider font-mono text-zinc-500 dark:text-zinc-400 hover:text-primary dark:hover:text-primary-bright hover:underline w-fit"
            >
              {affiliation}
            </a>
          ) : (
            <span className="text-[10px] uppercase tracking-wider font-mono text-zinc-500 dark:text-zinc-400">
              {affiliation}
            </span>
          )
        )}

        {bio && (
          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 font-sans line-clamp-3 mt-1 mb-2">
            {bio}
          </p>
        )}

        {/* Social / Contact Links */}
        {hasLinks && (
          <div className="flex items-center gap-3 mt-auto pt-3 border-t border-border-light dark:border-border-dark">
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className="p-1 -m-1 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors" title="GitHub">
                <Icon name="github" size={15} />
              </a>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="p-1 -m-1 text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" title="LinkedIn">
                <Icon name="linkedin" size={15} />
              </a>
            )}
            {lattes && (
              <a href={lattes} target="_blank" rel="noopener noreferrer" className="p-1 -m-1 text-zinc-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors" title="Lattes">
                <Icon name="link" size={15} />
              </a>
            )}
            {scholar && (
              <a href={scholar} target="_blank" rel="noopener noreferrer" className="p-1 -m-1 text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="Google Scholar">
                <Icon name="graduation-cap" size={15} />
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className="p-1 -m-1 text-zinc-500 dark:text-zinc-400 hover:text-primary dark:hover:text-primary-bright transition-colors" title="Email">
                <Icon name="mail" size={15} />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
