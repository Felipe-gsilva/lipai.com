import React, { useMemo, useState } from 'react';
import { PageLayout } from '../templates/PageLayout';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';
import { coursesData } from '../../data/database';

type LevelFilter = 'All' | 'Graduate' | 'Undergraduate';

export const TeachingPage: React.FC = () => {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('All');

  const counts = useMemo(
    () => ({
      All: coursesData.length,
      Graduate: coursesData.filter((c) => c.level === 'Graduate').length,
      Undergraduate: coursesData.filter((c) => c.level === 'Undergraduate').length,
    }),
    []
  );

  const filteredCourses = useMemo(() => {
    if (levelFilter === 'All') return coursesData;
    return coursesData.filter((c) => c.level === levelFilter);
  }, [levelFilter]);

  const filterButtons: { key: LevelFilter; label: string }[] = [
    { key: 'All', label: `All (${counts.All})` },
    { key: 'Graduate', label: `Graduate (${counts.Graduate})` },
    { key: 'Undergraduate', label: `Undergraduate (${counts.Undergraduate})` },
  ];

  return (
    <PageLayout
      title="Teaching"
      desc="Graduate and undergraduate courses taught by LIPAI faculty with open slides and recorded lectures (in Portuguese)."
      textured
    >
      <ScrollReveal className="flex flex-col gap-6 text-left max-w-6xl">
        {/* Compact level filter bar */}
        <div className="flex flex-wrap items-center gap-2">
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setLevelFilter(btn.key)}
              className={`px-3.5 py-1.5 rounded-none text-xs font-bold transition-colors cursor-pointer border ${
                levelFilter === btn.key
                  ? 'bg-primary text-white border-primary'
                  : 'bg-card-light dark:bg-card-dark text-zinc-700 dark:text-zinc-300 border-border-light dark:border-border-dark hover:border-primary/50 dark:hover:border-primary-bright/50 hover:text-primary dark:hover:text-primary-bright'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="p-5 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex flex-col gap-2 hover:border-primary/50 dark:hover:border-primary-bright/50 transition-colors"
            >
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase">
                  {course.code}
                </span>
                <span className="inline-flex px-2 py-0.5 rounded-none bg-surface-light dark:bg-card-dark-hover border border-border-light dark:border-border-dark text-zinc-600 dark:text-zinc-300 font-sans font-semibold text-[10px] uppercase">
                  {course.level}
                </span>
              </div>

              <h2 className="font-semibold text-base text-zinc-950 dark:text-zinc-50 leading-snug">
                {course.name}
              </h2>

              <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {course.institution}
              </p>

              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {course.desc}
              </p>

              {(course.slidesUrl || course.videosUrl) && (
                <div className="flex flex-wrap items-center gap-2 pt-3 mt-auto border-t border-border-light dark:border-border-dark">
                  {course.slidesUrl && (
                    <a
                      href={course.slidesUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none border border-border-light dark:border-border-dark text-[11px] font-semibold text-primary dark:text-primary-bright hover:bg-primary/5 dark:hover:bg-primary/15 transition-colors"
                    >
                      <Icon name="external-link" size={12} />
                      <span>Slides (Drive)</span>
                    </a>
                  )}
                  {course.videosUrl && (
                    <a
                      href={course.videosUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none border border-border-light dark:border-border-dark text-[11px] font-semibold text-secondary dark:text-secondary-bright hover:bg-secondary/5 dark:hover:bg-secondary/15 transition-colors"
                    >
                      <Icon name="external-link" size={12} />
                      <span>Videos (Eduplay)</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollReveal>
    </PageLayout>
  );
};
