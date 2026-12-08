import React from 'react';
import { Badge } from '../atoms/Badge';
import { Icon } from '../atoms/Icon';
import type { PublicationResource } from '../../data/publications';

export interface PublicationItemProps {
  authors: string;
  title: string;
  source: string;
  year?: number;
  date?: string;
  type: 'Journal' | 'Conference' | 'Book' | 'Talk';
  link: string;
  resources?: PublicationResource[];
  metrics?: string;
}

export const PublicationItem: React.FC<PublicationItemProps> = ({
  authors,
  title,
  source,
  year,
  date,
  type,
  link,
  resources,
  metrics,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start gap-4 p-5 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark hover:border-primary/45 dark:hover:border-primary-bright/45 transition-all duration-200 text-left">
      {/* Dynamic Type Badge */}
      <div className="shrink-0">
        <Badge category={type === 'Journal' ? 'Publication' : type === 'Conference' ? 'Event' : type === 'Book' ? 'Repository' : 'Opportunity'}>
          {type}
        </Badge>
      </div>

      {/* Main citation details */}
      <div className="flex-grow flex flex-col gap-1.5 min-w-0">
        <h4 className="font-bold text-sm leading-snug text-zinc-950 dark:text-zinc-50 font-sans">
          {title}
        </h4>
        <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium font-sans">
          {authors}
        </p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 font-sans italic">
          {source}
          {date ? (
            <>, <span className="font-semibold not-italic">{date}</span></>
          ) : year ? (
            <>, <span className="font-semibold not-italic">{year}</span></>
          ) : null}
        </p>

        {metrics && (
          <div className="mt-1.5 flex items-center gap-1.5 text-xxs text-primary dark:text-secondary-bright font-mono bg-primary/5 dark:bg-secondary/15 px-2 py-0.5 rounded-none w-fit font-bold border border-primary/15 dark:border-secondary/25">
            <Icon name="award" size={12} />
            <span>{metrics}</span>
          </div>
        )}

        {resources && resources.length > 0 && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {resources.map((res, idx) => (
              <a
                key={idx}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none border border-border-light dark:border-border-dark text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 hover:text-primary dark:hover:text-primary-bright hover:border-primary/40 dark:hover:border-primary-bright/40 transition-colors"
              >
                <Icon
                  name={res.kind === 'dataset' ? 'database' : res.kind === 'code' ? 'github' : 'external-link'}
                  size={12}
                />
                <span>{res.label}</span>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Action Redirect Link */}
      {link && link !== '#' && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 self-end sm:self-center flex items-center justify-center p-2.5 rounded-none border border-border-light dark:border-border-dark text-zinc-600 dark:text-zinc-400 hover:text-primary dark:hover:text-primary-bright hover:bg-surface-light dark:hover:bg-card-dark-hover transition-all duration-200"
          title="Open publication"
        >
          <Icon name="external-link" size={16} />
        </a>
      )}
    </div>
  );
};
