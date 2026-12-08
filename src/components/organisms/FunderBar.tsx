import React from 'react';
import { DEFAULT_FUNDERS, type FunderItem } from '../../data/funders';
import { ScrollReveal } from '../atoms/ScrollReveal';

interface FunderBarProps {
  title?: string;
  funders?: FunderItem[];
  className?: string;
}

export const FunderBar: React.FC<FunderBarProps> = ({
  title = 'Supported By Key Agencies',
  funders = DEFAULT_FUNDERS,
  className = '',
}) => {
  return (
    <section
      className={`py-10 sm:py-12 bg-white dark:bg-card-dark border-y border-slate-200/80 dark:border-border-dark transition-all duration-300 ${className}`}
    >
      <ScrollReveal className="max-w-7xl mx-auto px-6">
        <h3 className="text-center text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 mb-8 font-sans">
          {title}
        </h3>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 sm:gap-x-10 sm:gap-y-8 place-items-center">
          {funders.map((f, i) => (
            <a
              key={f.id}
              href={f.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[220px] h-16 sm:h-20 flex items-center justify-center p-2 rounded-xl opacity-85 hover:opacity-100 hover:scale-[1.03] transition-all duration-300"
              aria-label={f.fullName}
              title={f.fullName}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <img
                src={f.logoSrc}
                alt={`${f.fullName} logo`}
                className={`w-auto max-w-full object-contain ${f.logoClassName ?? 'h-12 sm:h-14 md:h-16'}`}
                loading="lazy"
                decoding="async"
              />
            </a>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
};
