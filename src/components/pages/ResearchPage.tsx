import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { Badge } from '../atoms/Badge';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';
import {
  researchLinesData,
  activeProjectsData,
  repositoryData,
} from '../../data/database';
import { ScrollReveal } from '../atoms/ScrollReveal';

export const ResearchPage: React.FC = () => {
  const { section } = useParams<{ section: string }>();

  if (!section) {
    return <Navigate to="/research/lines" replace />;
  }

  const subTabs = [
    { name: 'Research Lines', path: '/research/lines' },
    { name: 'Active Projects', path: '/research/projects' },
    { name: 'Repository & Data', path: '/research/repository' },
  ];

  const renderContent = () => {
    switch (section) {
      case 'lines':
        return (
          <ScrollReveal className="flex flex-col gap-8 text-left max-w-4xl">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-2 font-sans tracking-tight">
              Primary Lines of Research
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-sans mb-4">
              LIPAI works at the cutting edge of clinical deep learning, computational pathology, and generative AI.
            </p>
            <div className="flex flex-col gap-6">
              {researchLinesData.map((line, idx) => (
                <ScrollReveal key={line.id} delay={idx * 100}>
                  <div
                    className="p-6 sm:p-8 rounded-2xl border border-slate-200/60 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-4 hover:shadow-sm transition-all duration-200"
                  >
                    <h4 className="font-extrabold text-lg text-slate-900 dark:text-slate-50 leading-snug">
                      {line.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      {line.desc}
                    </p>
                    
                    {/* Dynamic tags list */}
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      {line.keywords.map((kw, i) => (
                        <span
                          key={i}
                          className="inline-flex px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-mono text-[10px] font-bold"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        );

      case 'projects':
        return (
          <ScrollReveal className="flex flex-col gap-8 text-left max-w-4xl">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-2 font-sans tracking-tight">
              Active Research Grants
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-sans mb-4">
              LIPAI is supported by prestigious research fellowships and institutional innovation grants.
            </p>
            <div className="flex flex-col gap-6">
              {activeProjectsData.map((project, idx) => (
                <ScrollReveal key={project.id} delay={idx * 100}>
                  <div
                    className="p-6 rounded-2xl border border-slate-200/60 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col sm:flex-row gap-4 sm:items-start hover:shadow-sm transition-all duration-200"
                  >
                    <div className="shrink-0 p-3 bg-primary/8 text-primary dark:bg-primary/15 rounded-xl flex items-center justify-center">
                      <Icon name="award" size={24} />
                    </div>
                    <div className="flex-grow flex flex-col gap-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="inline-flex px-2 py-0.5 rounded bg-primary/5 text-primary dark:bg-primary/10 font-sans font-bold text-[10px] uppercase">
                          {project.agency}
                        </span>
                        <span className="font-mono text-xxs font-semibold text-slate-400 dark:text-slate-500 tracking-wider">
                          {project.duration}
                        </span>
                      </div>
                      <h4 className="font-bold text-base text-slate-900 dark:text-slate-50 leading-snug">
                        {project.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        {project.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        );

      case 'repository':
        return (
          <ScrollReveal className="flex flex-col gap-8 text-left max-w-4xl">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-2 font-sans tracking-tight">
              Data & Code Repository
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-sans mb-4">
              We advocate for Open Science. Download our custom diagnostic databases and baseline neural frameworks below.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {repositoryData.map((repo, idx) => (
                <ScrollReveal key={repo.id} delay={idx * 100}>
                  <div
                    className="p-6 rounded-2xl border border-slate-200/60 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col justify-between hover:shadow-sm transition-all duration-200 h-full"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-3.5">
                        <Badge category={repo.type} />
                        <span className="font-mono text-[10px] font-bold text-slate-400 dark:text-slate-500">
                          {repo.sizeOrLang}
                        </span>
                      </div>
                      <h4 className="font-bold text-base text-slate-900 dark:text-slate-50 mb-2 leading-snug">
                        {repo.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-5">
                        {repo.desc}
                      </p>
                    </div>
                    
                    {/* Action button inside card */}
                    <div className="mt-auto pt-2">
                      {repo.type === 'Dataset' ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          className="w-full text-xs font-bold gap-1.5"
                          icon={<Icon name="database" size={14} />}
                          onClick={() => alert('Download Simulation: Data package download will begin automatically.')}
                        >
                          Download Dataset
                        </Button>
                      ) : (
                        <a
                          href={repo.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full"
                        >
                          <Button
                            variant="secondary"
                            size="sm"
                            className="w-full text-xs font-bold gap-1.5 hover:text-primary dark:hover:text-primary"
                            icon={<Icon name="github" size={14} />}
                          >
                            View Repository Code
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        );

      default:
        return <Navigate to="/research/lines" replace />;
    }
  };

  return (
    <PageLayout
      title="Research & Technology"
      desc="Explore our computational biology lines, clinical grants, dataset libraries, and diagnostic open-source codebases."
      subTabs={subTabs}
    >
      {renderContent()}
    </PageLayout>
  );
};
