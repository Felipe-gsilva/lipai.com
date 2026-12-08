import React, { useEffect, useRef, useState } from 'react';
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

const buildBibtex = ({
  authors,
  title,
  source,
  year,
  date,
  type,
  link,
}: Omit<PublicationItemProps, 'resources' | 'metrics'>): string => {
  const entryType =
    type === 'Journal' ? 'article' : type === 'Conference' ? 'inproceedings' : 'misc';
  const rawLast = (authors.split(',')[0] || 'lipai')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toLowerCase();
  const yrStr = year ? String(year) : (date?.match(/\d{4}/)?.[0] ?? '2026');
  const firstWord = (
    title
      .split(/\s+/)
      .find((w) => w.replace(/[^a-zA-Z0-9]/g, '').length > 3) ?? 'paper'
  )
    .replace(/[^a-zA-Z0-9]/g, '')
    .toLowerCase();
  const key = `${rawLast || 'lipai'}${yrStr}${firstWord}`;
  const venueField =
    type === 'Journal' ? 'journal' : type === 'Conference' ? 'booktitle' : 'howpublished';

  const lines = [
    `@${entryType}{${key},`,
    `  title = {${title}},`,
    `  author = {${authors}},`,
    `  ${venueField} = {${source}},`,
    `  year = {${yrStr}},`,
  ];
  if (link && link !== '#') {
    lines.push(`  url = {${link}},`);
  }
  lines.push('}');
  return lines.join('\n');
};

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
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const hasLink = Boolean(link && link !== '#');

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyBibtex = async () => {
    const bibtex = buildBibtex({ authors, title, source, year, date, type, link });
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  return (
    <div className="group flex flex-col lg:flex-row lg:items-start gap-2.5 lg:gap-4 py-3.5 px-4 hover:bg-surface-light/80 dark:hover:bg-surface-dark transition-colors duration-150 text-left">
      {/* Dynamic Type Badge */}
      <div className="lg:w-28 shrink-0 pt-0.5">
        <Badge category={type === 'Journal' ? 'Publication' : type === 'Conference' ? 'Event' : type === 'Book' ? 'Repository' : 'Opportunity'}>
          {type}
        </Badge>
      </div>

      {/* Main citation details */}
      <div className="flex-grow flex flex-col gap-0.5 min-w-0">
        {hasLink ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sm leading-snug text-zinc-950 dark:text-zinc-50 group-hover:text-primary dark:group-hover:text-primary-bright transition-colors font-sans w-fit"
          >
            {title}
          </a>
        ) : (
          <h4 className="font-semibold text-sm leading-snug text-zinc-950 dark:text-zinc-50 font-sans">
            {title}
          </h4>
        )}

        <p className="text-xs text-zinc-600 dark:text-zinc-400 font-normal font-sans">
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

        {(metrics || (resources && resources.length > 0)) && (
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            {metrics && (
              <div className="flex items-center gap-1.5 text-[10px] text-primary dark:text-secondary-bright font-mono bg-primary/5 dark:bg-secondary/15 px-2 py-0.5 rounded-none w-fit font-bold border border-primary/15 dark:border-secondary/25">
                <Icon name="award" size={11} />
                <span>{metrics}</span>
              </div>
            )}

            {resources?.map((res, idx) => (
              <a
                key={idx}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-none border border-border-light dark:border-border-dark text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 hover:text-primary dark:hover:text-primary-bright hover:border-primary/40 dark:hover:border-primary-bright/40 transition-colors"
              >
                <Icon
                  name={res.kind === 'dataset' ? 'database' : res.kind === 'code' ? 'github' : 'external-link'}
                  size={11}
                />
                <span>{res.label}</span>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Actions: Copy BibTeX + Open Link */}
      <div className="shrink-0 self-end lg:self-center flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleCopyBibtex}
          className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-none border font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
            copied
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
              : 'border-border-light dark:border-border-dark text-zinc-600 dark:text-zinc-400 hover:text-primary dark:hover:text-primary-bright hover:bg-card-light dark:hover:bg-card-dark-hover'
          }`}
          title="Copy BibTeX citation"
          aria-label={`Copy BibTeX for ${title}`}
        >
          <Icon name={copied ? 'check' : 'copy'} size={12} />
          <span>{copied ? 'Copied' : 'BibTeX'}</span>
        </button>

        {hasLink && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center p-2 rounded-none border border-border-light dark:border-border-dark text-zinc-600 dark:text-zinc-400 hover:text-primary dark:hover:text-primary-bright hover:bg-card-light dark:hover:bg-card-dark-hover transition-colors duration-150"
            title="Open publication"
            aria-label={`Open ${title}`}
          >
            <Icon name="external-link" size={14} />
          </a>
        )}
      </div>
    </div>
  );
};
