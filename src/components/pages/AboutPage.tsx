import React from 'react';
import { Link } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';
import { UniversitiesBar } from '../organisms/UniversitiesBar';
import { FunderBar } from '../organisms/FunderBar';
import { researchLinesData, labInfo } from '../../data/database';

export const AboutPage: React.FC = () => {
  return (
    <PageLayout
      title="About"
      desc={`${labInfo.acronym} (${labInfo.fullNamePt}) — multi-institutional research in computer vision, medical image computing, artificial intelligence, and machine learning.`}
    >
      <div className="flex flex-col gap-12 text-left max-w-6xl">
        {/* Who we are */}
        <ScrollReveal className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50 font-sans tracking-tight">
            Who we are
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans max-w-4xl">
            {labInfo.aboutUs}
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans max-w-4xl">
            {labInfo.applicationDomains}
          </p>
        </ScrollReveal>

        {/* Research Focus */}
        <ScrollReveal delay={80} className="flex flex-col gap-5 border-t border-border-light dark:border-border-dark pt-10">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50 font-sans tracking-tight">
              Research Focus
            </h2>
            <Link
              to="/projects/lines"
              className="text-xs font-semibold text-primary dark:text-primary-bright hover:underline inline-flex items-center gap-1"
            >
              <span>Full research lines</span>
              <Icon name="chevron-right" size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {researchLinesData.map((line) => (
              <div
                key={line.id}
                className="p-5 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex flex-col gap-2"
              >
                <h3 className="font-semibold text-base text-zinc-950 dark:text-zinc-50 leading-snug">
                  {line.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                  {line.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Quick links across key sections */}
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
            <Link to="/teaching">
              <Button variant="secondary" size="md">
                Teaching
              </Button>
            </Link>
            <Link to="/people/professors">
              <Button variant="secondary" size="md">
                People
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        {/* Partner Universities & Funding Agencies */}
        <div className="flex flex-col gap-6 border-t border-border-light dark:border-border-dark pt-10">
          <UniversitiesBar
            title="Partner Universities"
            className="rounded-none border border-border-light dark:border-border-dark"
          />
          <FunderBar
            title="Supported By Key Agencies"
            className="rounded-none border border-border-light dark:border-border-dark"
          />
        </div>
      </div>
    </PageLayout>
  );
};
