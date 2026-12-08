import React from 'react';
import { Link } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';
import { UniversitiesBar } from '../organisms/UniversitiesBar';
import { FunderBar } from '../organisms/FunderBar';
import {
  teamData,
  coursesData,
  researchLinesData,
  labInfo,
} from '../../data/database';

export const AboutPage: React.FC = () => {
  const professors = teamData.filter((m) => m.category === 'Leadership');

  return (
    <PageLayout
      title="About"
      desc={`${labInfo.acronym} (${labInfo.fullNamePt}) — multi-institutional research in computer vision, medical image computing, artificial intelligence, and machine learning.`}
    >
      <div className="flex flex-col gap-14 text-left max-w-5xl">
        {/* Who we are */}
        <ScrollReveal className="flex flex-col gap-4">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 font-sans tracking-tight">
            Who we are
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
            {labInfo.aboutUs}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
            {labInfo.applicationDomains}
          </p>
        </ScrollReveal>

        {/* What we do */}
        <ScrollReveal delay={80} className="flex flex-col gap-5">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 font-sans tracking-tight">
            What we do
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
            Our research covers the main areas of image processing and artificial intelligence:
          </p>

          <ul className="flex flex-col gap-4">
            {researchLinesData.map((line) => (
              <li
                key={line.id}
                className="p-5 rounded-2xl border border-slate-200/70 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-2"
              >
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-50">
                  {line.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {line.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {line.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="inline-flex px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono text-[10px] font-bold"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>

          {/* Quick links mirroring LIDIA About page */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link to="/projects">
              <Button variant="primary" size="md" icon={<Icon name="chevron-right" size={14} />}>
                Our projects
              </Button>
            </Link>
            <Link to="/publications">
              <Button variant="secondary" size="md">
                Publications
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        {/* Partner Universities & Funding Agencies */}
        <div className="flex flex-col gap-6">
          <UniversitiesBar
            title="Partner Universities"
            className="rounded-3xl border border-slate-200/80 dark:border-border-dark shadow-sm"
          />
          <FunderBar
            title="Supported By Key Agencies"
            className="rounded-3xl border border-slate-200/80 dark:border-border-dark shadow-sm"
          />
        </div>

        {/* Advisors / Professors summary (LIDIA Coordinators pattern) */}
        <ScrollReveal delay={140} className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 font-sans tracking-tight">
              Professors &amp; Advisors
            </h2>
            <Link
              to="/people/professors"
              className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>View all people</span>
              <Icon name="chevron-right" size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {professors.map((prof) => (
              <div
                key={prof.id}
                className="p-5 rounded-2xl border border-slate-200/70 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-2 hover:shadow-sm transition-all"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {prof.role}
                </span>
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-50">
                  {prof.name}
                </h3>
                {prof.affiliation && (
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {prof.affiliation}
                  </p>
                )}
                <div className="flex items-center justify-between gap-3 pt-3 mt-auto border-t border-slate-100 dark:border-slate-800/60">
                  {prof.email ? (
                    <a
                      href={`mailto:${prof.email}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-primary truncate"
                    >
                      <Icon name="mail" size={14} />
                      <span className="truncate">{prof.email}</span>
                    </a>
                  ) : (
                    <span />
                  )}
                  <div className="flex items-center gap-2 shrink-0">
                    {prof.lattes && (
                      <a
                        href={prof.lattes}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-primary hover:underline"
                      >
                        Lattes
                      </a>
                    )}
                    {prof.scholar && (
                      <a
                        href={prof.scholar}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-secondary hover:underline"
                      >
                        Scholar
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Teaching & Academic Courses */}
        <ScrollReveal delay={180} className="flex flex-col gap-5" >
          <div id="teaching" className="scroll-mt-24">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-1 font-sans tracking-tight">
              Teaching &amp; Courses (in Portuguese)
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-sans">
              Graduate and undergraduate courses taught by LIPAI faculty with open slides and recorded lectures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {coursesData.map((course) => (
              <div
                key={course.id}
                className="p-5 rounded-2xl border border-slate-200/70 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-2 hover:shadow-sm transition-all"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">
                    {course.code}
                  </span>
                  <span className="inline-flex px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-sans font-semibold text-[10px] uppercase">
                    {course.level}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-50">
                  {course.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {course.institution}
                </p>
                {(course.slidesUrl || course.videosUrl) && (
                  <div className="flex flex-wrap items-center gap-2 pt-2 mt-auto">
                    {course.slidesUrl && (
                      <a
                        href={course.slidesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-border-dark text-[11px] font-semibold text-primary hover:bg-primary/5 transition-colors"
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
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-border-dark text-[11px] font-semibold text-secondary hover:bg-secondary/5 transition-colors"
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
      </div>
    </PageLayout>
  );
};
