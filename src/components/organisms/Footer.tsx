import React from 'react';
import { labInfo } from '../../data/database';
import { DEFAULT_UNIVERSITIES } from '../../data/universities';
import { DEFAULT_FUNDERS, type FunderId } from '../../data/funders';

const FOOTER_FUNDER_HEIGHT: Record<FunderId, string> = {
  capes: 'h-6 lg:h-5 xl:h-7',
  cnpq: 'h-[26px] lg:h-[22px] xl:h-[30px]',
  fapemig: 'h-6 lg:h-5 xl:h-7',
  fapesp: 'h-4 lg:h-3.5 xl:h-[18px]',
};

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="shrink-0 bg-surface-light dark:bg-surface-dark border-t border-border-light-strong dark:border-border-dark-strong py-3.5 lg:py-2 lg:min-h-14 px-4 sm:px-6 lg:px-10 mt-auto flex items-center transition-colors duration-300">
      <div className="w-full max-w-[1680px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-3 xl:gap-4">
        {/* Left: Copyright & Contact Email */}
        <div className="flex flex-wrap lg:flex-nowrap items-center gap-x-5 lg:gap-x-3 xl:gap-x-5 gap-y-1 text-xs sm:text-[13px] lg:text-xs xl:text-[13px] font-light text-zinc-500 dark:text-zinc-400 font-sans lg:whitespace-nowrap shrink-0">
          <span>
            &copy; {currentYear} {labInfo.acronym}
          </span>
          <a
            href={`mailto:${labInfo.contact.email}`}
            className="hover:text-primary dark:hover:text-primary-bright transition-colors"
          >
            {labInfo.contact.email}
          </a>
        </div>

        {/* Right: Universities | Fundings with raw transparent PNG logos */}
        <div className="flex flex-wrap lg:flex-nowrap items-center gap-y-3 gap-x-4 lg:gap-x-3 xl:gap-x-4 lg:justify-end">
          {/* Universities group */}
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 lg:gap-2 xl:gap-3">
            <span className="text-xs font-light text-zinc-500 dark:text-zinc-400 font-sans select-none">
              Universities
            </span>
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-3.5 lg:gap-2.5 xl:gap-3.5">
              {DEFAULT_UNIVERSITIES.map((u) => (
                <a
                  key={u.id}
                  href={u.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={u.fullName}
                  aria-label={u.fullName}
                  className="inline-flex items-center opacity-85 hover:opacity-100 transition-opacity shrink-0"
                >
                  <img
                    src={u.logoSrc}
                    alt={`${u.shortName} logo`}
                    className="h-6 lg:h-5 xl:h-7 w-auto object-contain dark:brightness-0 dark:invert dark:opacity-75 dark:hover:opacity-100 transition-all"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Vertical separator (inset, does not touch footer borders) */}
          <span
            aria-hidden="true"
            className="hidden sm:block h-6 lg:h-5 xl:h-6 w-px bg-border-light-strong dark:bg-border-dark-strong shrink-0"
          />

          {/* Fundings group */}
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 lg:gap-2 xl:gap-3">
            <span className="text-xs font-light text-zinc-500 dark:text-zinc-400 font-sans select-none">
              Fundings
            </span>
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-4 lg:gap-2.5 xl:gap-4">
              {DEFAULT_FUNDERS.map((f) => (
                <a
                  key={f.id}
                  href={f.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={f.fullName}
                  aria-label={f.fullName}
                  className="inline-flex items-center opacity-85 hover:opacity-100 transition-opacity shrink-0"
                >
                  <img
                    src={f.logoSrc}
                    alt={`${f.shortName} logo`}
                    className={`${FOOTER_FUNDER_HEIGHT[f.id]} w-auto object-contain dark:brightness-0 dark:invert dark:opacity-75 dark:hover:opacity-100 transition-all`}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
