import React from 'react';
import { Link } from 'react-router-dom';

export interface UpdateCardProps {
  title: string;
  category: 'Publication' | 'Event' | 'Opportunity' | 'Repository';
  date: string;
  imageUrl: string;
  desc: string;
  href: string;
  external?: boolean;
}

export const UpdateCard: React.FC<UpdateCardProps> = ({
  title,
  category,
  date,
  imageUrl,
  desc,
  href,
  external = false,
}) => {
  const getCategoryColor = () => {
    switch (category) {
      case 'Publication':
        return 'text-primary dark:text-primary-bright';
      case 'Event':
        return 'text-secondary dark:text-secondary-bright';
      case 'Opportunity':
        return 'text-tertiary dark:text-rose-400';
      case 'Repository':
        return 'text-accent dark:text-amber-400';
      default:
        return 'text-primary dark:text-primary-bright';
    }
  };

  const cardClasses =
    'group bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark p-2.5 lg:p-3 rounded-none hover:border-primary/60 dark:hover:border-primary-bright/60 flex flex-col text-left transition-colors duration-200 h-full min-h-0';

  const innerContent = (
    <>
      {/* Sharp showcase image container */}
      <div className="relative w-full h-[155px] sm:h-[175px] lg:h-auto lg:flex-1 lg:min-h-[100px] overflow-hidden rounded-none bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
        <img
          src={imageUrl}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Meta & excerpt below image */}
      <div className="pt-2.5 flex flex-col gap-1 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-xs font-medium ${getCategoryColor()}`}>
            {category}
          </span>
          <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans font-light">
            {date}
          </span>
        </div>
        <h4 className="text-sm font-semibold leading-snug text-zinc-950 dark:text-zinc-50 line-clamp-2 group-hover:text-primary dark:group-hover:text-primary-bright transition-colors duration-200">
          {title}
        </h4>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-snug line-clamp-2 font-normal">
          {desc}
        </p>
      </div>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <Link to={href} className={cardClasses}>
      {innerContent}
    </Link>
  );
};
