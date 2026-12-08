import React from 'react';
import { DEFAULT_UNIVERSITIES, type UniversityItem } from '../../data/universities';
import { ScrollReveal } from '../atoms/ScrollReveal';

interface UniversitiesBarProps {
  title?: string;
  universities?: UniversityItem[];
  className?: string;
}

export const UniversitiesBar: React.FC<UniversitiesBarProps> = ({
  title = 'Universities',
  universities = DEFAULT_UNIVERSITIES,
  className = '',
}) => {
  return (
    <section
      className={`py-10 sm:py-12 bg-card-light dark:bg-card-dark border-y border-border-light dark:border-border-dark transition-all duration-300 ${className}`}
    >
      <ScrollReveal className="max-w-7xl mx-auto px-6">
        <h3 className="text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-8 font-sans">
          {title}
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-6 sm:gap-x-10 sm:gap-y-8 place-items-center">
          {universities.map((u, i) => (
            <a
              key={u.id}
              href={u.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[220px] flex items-center justify-center p-2 rounded-none opacity-80 hover:opacity-100 hover:scale-[1.03] transition-all duration-300"
              aria-label={u.fullName}
              title={u.fullName}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <img
                src={u.logoSrc}
                alt={`${u.fullName} logo`}
                className="h-14 sm:h-16 md:h-20 w-auto object-contain dark:brightness-0 dark:invert dark:opacity-75 dark:hover:opacity-100 transition-all"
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
