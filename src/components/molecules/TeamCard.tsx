import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../atoms/Icon';
import { MemberAvatar } from '../atoms/MemberAvatar';
import type { TeamMember } from '../../data/team';
import { getInitials, getMemberPath } from '../../data/people';

const getCategoryCode = (category: TeamMember['category']): string => {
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
  member: TeamMember;
}

export const TeamCard: React.FC<TeamCardProps> = ({ member }) => {
  const { name, role, category, affiliation, institutionUrl, bio, github, linkedin, lattes, scholar, email } = member;
  const hasLinks = Boolean(github || linkedin || lattes || scholar || email);
  const profilePath = getMemberPath(member);

  return (
    <div className="group bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-none hover:border-primary/60 dark:hover:border-primary-bright/60 transition-colors duration-200 flex flex-col text-left h-full w-full overflow-hidden">
      {/* Header strip: compact portrait (Lattes → GitHub → Scholar) or monogram, plus level code.
          The portrait is kept small on purpose: Lattes photos are at most ~170px tall, so a
          full-width frame would upscale and blur them. */}
      <Link
        to={profilePath}
        tabIndex={-1}
        aria-hidden="true"
        className="h-28 px-4 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark flex items-center justify-between shrink-0 select-none"
      >
        <MemberAvatar
          member={member}
          className="w-20 h-20 object-cover object-top border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark"
          fallback={
            <span className="font-mono font-semibold text-lg tracking-widest text-zinc-600 dark:text-zinc-300">
              {getInitials(name)}
            </span>
          }
        />
        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
          {getCategoryCode(category)}
        </span>
      </Link>

      {/* Editorial card details */}
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 font-sans leading-snug">
          <Link to={profilePath} className="hover:text-primary dark:hover:text-primary-bright transition-colors">
            {name}
          </Link>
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
          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 font-sans line-clamp-3 mt-1">
            {bio}
          </p>
        )}

        <Link
          to={profilePath}
          className="text-xs font-semibold text-primary dark:text-primary-bright hover:underline w-fit mb-2"
          aria-label={`View ${name}'s profile`}
        >
          View profile →
        </Link>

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
                <Icon name="lattes" size={16} />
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
