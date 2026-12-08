import React, { useMemo, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { Badge } from '../atoms/Badge';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';
import {
  activeProjectsData,
  repositoryData,
  researchLinesData,
  type FundingAgencyGroup,
} from '../../data/database';

type StatusFilter = 'All' | 'Active' | 'Completed';
type RepoFilter = 'All' | 'Dataset' | 'Code';

export const ProjectsPage: React.FC = () => {
  const { section } = useParams<{ section?: string }>();
  const activeTab = section ?? 'all';

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [agencyFilter, setAgencyFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [repoFilter, setRepoFilter] = useState<RepoFilter>('All');

  const activeCount = activeProjectsData.filter((p) => p.status === 'Active').length;
  const completedCount = activeProjectsData.filter((p) => p.status === 'Completed').length;

  const subTabs = [
    { name: `Research Projects (${activeProjectsData.length})`, path: '/projects' },
    { name: `Code & Datasets (${repositoryData.length})`, path: '/projects/repository' },
    { name: `Research Lines (${researchLinesData.length})`, path: '/projects/lines' },
  ];

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeProjectsData.filter((project) => {
      if (statusFilter !== 'All' && project.status !== statusFilter) return false;
      if (agencyFilter !== 'All' && project.agencyGroup !== agencyFilter) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.titlePt.toLowerCase().includes(q) ||
        project.institution.toLowerCase().includes(q) ||
        project.integrants.some((i) => i.toLowerCase().includes(q))
      );
    });
  }, [statusFilter, agencyFilter, searchQuery]);

  const filteredRepos = useMemo(() => {
    if (repoFilter === 'All') return repositoryData;
    return repositoryData.filter((r) => r.type === repoFilter);
  }, [repoFilter]);

  const agencies: ('All' | FundingAgencyGroup)[] = [
    'All',
    'FAPESP',
    'CNPq',
    'CAPES',
    'FAPEMIG',
    'Others',
  ];

  if (activeTab !== 'all' && activeTab !== 'repository' && activeTab !== 'lines') {
    return <Navigate to="/projects" replace />;
  }

  return (
    <PageLayout
      title="Projects"
      desc="Research projects carried out at the lab, open-source repositories, public datasets, and core research lines."
      subTabs={subTabs}
      textured
    >
      {activeTab === 'all' && (
        <ScrollReveal className="flex flex-col gap-6 text-left max-w-6xl">
          {/* LIDIA-inspired Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-none border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
            {/* Status pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {(
                [
                  { key: 'All', label: `All (${activeProjectsData.length})` },
                  { key: 'Active', label: `Active (${activeCount})` },
                  { key: 'Completed', label: `Completed (${completedCount})` },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.key}
                  type="button"
                  onClick={() => setStatusFilter(pill.key)}
                  className={`px-3 py-1.5 rounded-none text-xs font-bold transition-all cursor-pointer border ${
                    statusFilter === pill.key
                      ? 'bg-primary text-white border-primary'
                      : 'bg-card-light dark:bg-card-dark text-zinc-700 dark:text-zinc-300 border-border-light dark:border-border-dark hover:border-primary/50 dark:hover:border-primary-bright/50'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* Agency dropdown + search */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <select
                value={agencyFilter}
                onChange={(e) => setAgencyFilter(e.target.value)}
                aria-label="Filter by funding agency"
                className="px-3.5 py-2 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-bg-dark text-xs font-semibold text-zinc-700 dark:text-zinc-200 focus:outline-none focus:border-primary/60 dark:focus:border-primary-bright/60"
              >
                {agencies.map((ag) => (
                  <option key={ag} value={ag}>
                    {ag === 'All' ? 'All funding agencies' : ag}
                  </option>
                ))}
              </select>

              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects..."
                className="w-full sm:w-auto px-3.5 py-2 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-bg-dark text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-primary/60 dark:focus:border-primary-bright/60 min-w-0 sm:min-w-[200px]"
              />
            </div>
          </div>

          {/* Project list */}
          {filteredProjects.length > 0 ? (
            <div className="flex flex-col gap-5">
              {filteredProjects.map((project, idx) => (
                <ScrollReveal key={project.id} delay={Math.min(idx * 30, 200)}>
                  <div className="p-6 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex flex-col sm:flex-row gap-4 sm:items-start hover:border-primary/45 dark:hover:border-primary-bright/45 transition-all duration-200">
                    <div className="shrink-0 p-3 bg-primary/8 text-primary dark:bg-primary/15 dark:text-primary-bright rounded-none flex items-center justify-center">
                      <Icon name="award" size={22} />
                    </div>
                    <div className="flex-grow flex flex-col gap-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded-none font-sans font-bold text-[10px] uppercase ${
                            project.status === 'Active'
                              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                              : 'bg-surface-light dark:bg-card-dark-hover text-zinc-600 dark:text-zinc-400 border border-border-light dark:border-border-dark'
                          }`}
                        >
                          {project.status}
                        </span>
                        <span className="inline-flex px-2 py-0.5 rounded-none bg-primary/8 text-primary dark:bg-primary/15 dark:text-primary-bright border border-primary/20 font-sans font-bold text-[10px] uppercase">
                          {project.agency}
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 tracking-wider">
                          {project.duration}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-zinc-950 dark:text-zinc-50 leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 italic mt-0.5">
                        {project.titlePt}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
                        <span className="font-semibold text-zinc-800 dark:text-zinc-200">Institution:</span>{' '}
                        {project.institution}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        <span className="font-semibold text-zinc-800 dark:text-zinc-200">Team:</span>{' '}
                        {project.integrants.join(', ')}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <p className="text-sm text-zinc-500 dark:text-zinc-400 italic p-8 border border-dashed border-border-light-strong dark:border-border-dark-strong bg-card-light dark:bg-card-dark rounded-none text-center">
              No projects matched your filters.
            </p>
          )}
        </ScrollReveal>
      )}

      {activeTab === 'repository' && (
        <ScrollReveal className="flex flex-col gap-6 text-left max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Public datasets and open-source implementations released by LIPAI on GitHub (LIPAI-Org), Software Impacts, and Zenodo.
            </p>
            <div className="flex items-center gap-1.5 shrink-0">
              {(
                [
                  { key: 'All', label: `All (${repositoryData.length})` },
                  {
                    key: 'Dataset',
                    label: `Datasets (${repositoryData.filter((r) => r.type === 'Dataset').length})`,
                  },
                  {
                    key: 'Code',
                    label: `Code (${repositoryData.filter((r) => r.type === 'Code').length})`,
                  },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.key}
                  type="button"
                  onClick={() => setRepoFilter(pill.key)}
                  className={`px-3 py-1.5 rounded-none text-xs font-bold transition-all cursor-pointer border ${
                    repoFilter === pill.key
                      ? 'bg-primary text-white border-primary'
                      : 'bg-card-light dark:bg-card-dark text-zinc-700 dark:text-zinc-300 border-border-light dark:border-border-dark hover:border-primary/50 dark:hover:border-primary-bright/50'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredRepos.map((repo, idx) => (
              <ScrollReveal key={repo.id} delay={Math.min(idx * 40, 240)}>
                <div className="p-6 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex flex-col justify-between hover:border-primary/45 dark:hover:border-primary-bright/45 transition-all duration-200 h-full">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-3.5">
                      <Badge category={repo.type} />
                      <span className="font-mono text-[10px] font-bold text-zinc-500 dark:text-zinc-400">
                        {repo.year} · {repo.sizeOrLang}
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-zinc-950 dark:text-zinc-50 mb-1 leading-snug">
                      {repo.title}
                    </h3>
                    <p className="text-[11px] font-semibold text-primary dark:text-secondary-bright mb-2">
                      {repo.venue}
                    </p>
                    <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 mb-5">
                      {repo.desc}
                    </p>
                  </div>

                  <div className="mt-auto pt-2 flex flex-col gap-2">
                    <a
                      href={repo.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                    >
                      <Button
                        variant="secondary"
                        size="sm"
                        className="w-full text-xs font-bold gap-1.5 hover:text-primary dark:hover:text-primary-bright"
                        icon={<Icon name={repo.type === 'Dataset' ? 'database' : 'github'} size={14} />}
                      >
                        {repo.type === 'Dataset' ? 'Access Dataset' : 'View Repository Code'}
                      </Button>
                    </a>
                    {repo.secondaryLink && (
                      <a
                        href={repo.secondaryLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 hover:text-primary dark:hover:text-primary-bright transition-colors"
                      >
                        <Icon name="external-link" size={12} />
                        <span>Additional Source Link</span>
                      </a>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      )}

      {activeTab === 'lines' && (
        <ScrollReveal className="flex flex-col gap-6 text-left max-w-6xl">
          {researchLinesData.map((line, idx) => (
            <ScrollReveal key={line.id} delay={idx * 80}>
              <div className="p-6 sm:p-8 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex flex-col gap-4 hover:border-primary/45 dark:hover:border-primary-bright/45 transition-all duration-200">
                <h3 className="font-semibold text-lg text-zinc-950 dark:text-zinc-50 leading-snug">
                  {line.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                  {line.desc}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  {line.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="inline-flex px-2.5 py-0.5 rounded-none bg-surface-light dark:bg-card-dark-hover border border-border-light dark:border-border-dark text-zinc-600 dark:text-zinc-300 font-mono text-[10px] font-bold"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </ScrollReveal>
      )}
    </PageLayout>
  );
};
