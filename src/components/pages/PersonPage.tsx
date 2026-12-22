import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { PublicationItem } from '../molecules/PublicationItem';
import { MemberAvatar } from '../atoms/MemberAvatar';
import { Icon, type IconType } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';
import type { Publication } from '../../data/publications';
import {
  findMemberBySlug,
  getInitials,
  getLattesProfile,
  getMemberProjects,
  getMemberPublications,
  getMemberSection,
  getMemberSlug,
  type PeopleSection,
} from '../../data/people';

const SECTION_LABELS: Record<PeopleSection, string> = {
  professors: 'Professors',
  students: 'Students & Postdocs',
  partnerships: 'Partnerships',
};

const INITIAL_PUBLICATIONS = 8;

const getPublicationYear = (pub: Publication): number =>
  pub.year ?? Number(pub.date?.match(/\d{4}/)?.[0] ?? 0);

const SectionHeading: React.FC<{ title: string; count?: number }> = ({ title, count }) => (
  <div className="flex items-center gap-3">
    <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 shrink-0">
      {title}
    </h2>
    {count !== undefined && (
      <span className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 shrink-0">
        ({count})
      </span>
    )}
    <span aria-hidden="true" className="flex-grow h-px bg-border-light-strong dark:bg-border-dark-strong" />
  </div>
);

interface ProfileLink {
  label: string;
  href: string;
  icon: IconType;
  /** Short text shown next to the label (e.g. the e-mail address). */
  detail?: string;
}

export const PersonPage: React.FC = () => {
  const { section, slug } = useParams<{ section: string; slug: string }>();
  const [showAllPublications, setShowAllPublications] = useState(false);

  const member = slug ? findMemberBySlug(slug) : undefined;

  if (!member) {
    const fallbackSection = section && section in SECTION_LABELS ? section : 'professors';
    return <Navigate to={`/people/${fallbackSection}`} replace />;
  }

  // Keep one canonical URL per person (e.g. a student opened under /people/professors/...).
  const canonicalSection = getMemberSection(member);
  if (section !== canonicalSection) {
    return <Navigate to={`/people/${canonicalSection}/${getMemberSlug(member)}`} replace />;
  }

  const paragraphs = member.about && member.about.length > 0 ? member.about : [member.bio];
  const lattes = getLattesProfile(member);
  const orcid = member.orcid ?? lattes?.orcid;
  const interests = member.interests && member.interests.length > 0 ? member.interests : (lattes?.areas ?? []);
  const education = lattes?.education ?? [];
  const awards = lattes?.awards ?? [];
  const lattesUpdated = lattes?.updatedAt?.split('-').reverse().join('/');
  const projects = getMemberProjects(member);
  const publications = getMemberPublications(member).sort(
    (a, b) => getPublicationYear(b) - getPublicationYear(a),
  );
  const visiblePublications = showAllPublications
    ? publications
    : publications.slice(0, INITIAL_PUBLICATIONS);

  const links: ProfileLink[] = [
    member.email && { label: 'Email', href: `mailto:${member.email}`, icon: 'mail', detail: member.email },
    member.secondaryEmail && {
      label: 'Email',
      href: `mailto:${member.secondaryEmail}`,
      icon: 'mail',
      detail: member.secondaryEmail,
    },
    member.lattes && { label: 'Lattes', href: member.lattes, icon: 'lattes' },
    orcid && { label: 'ORCID', href: orcid, icon: 'orcid' },
    member.scholar && { label: 'Google Scholar', href: member.scholar, icon: 'graduation-cap' },
    member.github && { label: 'GitHub', href: member.github, icon: 'github' },
    member.linkedin && { label: 'LinkedIn', href: member.linkedin, icon: 'linkedin' },
    member.website && { label: 'Website', href: member.website, icon: 'external-link' },
  ].filter(Boolean) as ProfileLink[];

  const breadcrumb = (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
      <Link to="/people" className="hover:text-primary dark:hover:text-primary-bright transition-colors">
        People
      </Link>
      <span aria-hidden="true">/</span>
      <Link
        to={`/people/${canonicalSection}`}
        className="hover:text-primary dark:hover:text-primary-bright transition-colors"
      >
        {SECTION_LABELS[canonicalSection]}
      </Link>
    </nav>
  );

  return (
    <PageLayout
      title={member.name}
      desc={[member.role, member.affiliation].filter(Boolean).join(' · ')}
      eyebrow={breadcrumb}
    >
      <ScrollReveal className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-8 lg:gap-12 text-left items-start">
        {/* Identity rail: portrait + contact links */}
        <aside className="flex flex-col sm:flex-row lg:flex-col gap-5 lg:sticky lg:top-8">
          <div className="w-36 sm:w-40 aspect-square shrink-0 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark overflow-hidden">
            <MemberAvatar
              member={member}
              className="w-full h-full object-cover object-top"
              fallback={
                <div className="w-full h-full flex items-center justify-center font-mono font-semibold text-4xl tracking-widest text-zinc-500 dark:text-zinc-400 select-none">
                  {getInitials(member.name)}
                </div>
              }
            />
          </div>

          <div className="flex flex-col gap-4 min-w-0 flex-1">
            {member.affiliation &&
              (member.institutionUrl ? (
                <a
                  href={member.institutionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] uppercase tracking-wider font-mono text-zinc-500 dark:text-zinc-400 hover:text-primary dark:hover:text-primary-bright hover:underline w-fit"
                >
                  {member.affiliation}
                </a>
              ) : (
                <span className="text-[11px] uppercase tracking-wider font-mono text-zinc-500 dark:text-zinc-400">
                  {member.affiliation}
                </span>
              ))}

            {links.length > 0 && (
              <ul className="flex flex-col border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark divide-y divide-border-light dark:divide-border-dark">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 px-3 py-2.5 text-xs font-sans text-zinc-700 dark:text-zinc-300 hover:text-primary dark:hover:text-primary-bright hover:bg-surface-light dark:hover:bg-card-dark-hover transition-colors min-w-0"
                    >
                      <Icon name={link.icon} size={14} className="shrink-0" />
                      <span className="truncate">{link.detail ?? link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>

        {/* Profile body */}
        <div className="flex flex-col gap-10 min-w-0">
          <section className="flex flex-col gap-4">
            <SectionHeading title="About" />
            <div className="flex flex-col gap-3 max-w-3xl">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300 font-sans">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          {lattes?.summary && (
            <section className="flex flex-col gap-4">
              <SectionHeading title="Lattes CV summary" />
              <p lang="pt-BR" className="max-w-3xl text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 font-sans">
                {lattes.summary}
              </p>
              <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Source:{' '}
                <a href={member.lattes} target="_blank" rel="noopener noreferrer" className="hover:text-primary dark:hover:text-primary-bright underline">
                  Plataforma Lattes (CNPq)
                </a>
                {lattesUpdated && ` · CV updated ${lattesUpdated}`}
              </p>
            </section>
          )}

          {interests.length > 0 && (
            <section className="flex flex-col gap-4">
              <SectionHeading title="Research interests" />
              <ul className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <li
                    key={interest}
                    className="px-2.5 py-1 text-xs font-mono text-zinc-700 dark:text-zinc-300 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {education.length > 0 && (
            <section className="flex flex-col gap-4">
              <SectionHeading title="Education" />
              <ul className="border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark divide-y divide-border-light dark:divide-border-dark">
                {education.map((entry, idx) => (
                  <li key={idx} className="flex flex-col sm:flex-row gap-1 sm:gap-4 py-3.5 px-4">
                    <span className="sm:w-28 shrink-0 text-xs font-mono text-zinc-500 dark:text-zinc-400 pt-0.5">
                      {[entry.start, entry.inProgress ? 'present' : entry.end]
                        .filter((value, i, all) => value && all.indexOf(value) === i)
                        .join(' – ')}
                    </span>
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 font-sans leading-snug">
                        {[entry.degree, entry.course].filter(Boolean).join(' in ')}
                      </span>
                      <span className="text-xs text-zinc-600 dark:text-zinc-400 font-sans">
                        {entry.institution}
                      </span>
                      {entry.title && (
                        <span lang="pt-BR" className="text-xs italic text-zinc-600 dark:text-zinc-400 font-sans">
                          {entry.title}
                        </span>
                      )}
                      {entry.advisor && (
                        <span className="text-xs text-zinc-500 dark:text-zinc-500 font-sans">
                          Advisor: {entry.advisor}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {awards.length > 0 && (
            <section className="flex flex-col gap-4">
              <SectionHeading title="Honors & awards" count={awards.length} />
              <ul className="border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark divide-y divide-border-light dark:divide-border-dark">
                {awards.map((award, idx) => (
                  <li key={idx} className="flex gap-4 py-3 px-4">
                    <span className="w-12 shrink-0 text-xs font-mono text-zinc-500 dark:text-zinc-400 pt-0.5">
                      {award.year ?? '—'}
                    </span>
                    <span lang="pt-BR" className="text-sm text-zinc-800 dark:text-zinc-200 font-sans leading-snug">
                      {award.title}
                      {award.entity && (
                        <span className="text-zinc-500 dark:text-zinc-400"> — {award.entity}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {projects.length > 0 && (
            <section className="flex flex-col gap-4">
              <SectionHeading title="Projects" count={projects.length} />
              <ul className="border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark divide-y divide-border-light dark:divide-border-dark">
                {projects.map(({ project, role }) => (
                  <li key={project.id} className="flex flex-col gap-1.5 py-3.5 px-4">
                    <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 font-sans leading-snug">
                      {project.title}
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {[role, project.agencyGroup, project.duration, project.status].filter(Boolean).join(' · ')}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {publications.length > 0 && (
            <section className="flex flex-col gap-4">
              <SectionHeading title="Publications with LIPAI" count={publications.length} />
              <div className="border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark divide-y divide-border-light dark:divide-border-dark">
                {visiblePublications.map((pub) => (
                  <PublicationItem
                    key={pub.id}
                    authors={pub.authors}
                    title={pub.title}
                    source={pub.source}
                    year={pub.year}
                    date={pub.date}
                    type={pub.type}
                    link={pub.link}
                    resources={pub.resources}
                    metrics={pub.metrics}
                  />
                ))}
              </div>
              {publications.length > INITIAL_PUBLICATIONS && (
                <button
                  type="button"
                  onClick={() => setShowAllPublications((value) => !value)}
                  className="self-start text-xs font-semibold text-primary dark:text-primary-bright hover:underline cursor-pointer"
                >
                  {showAllPublications
                    ? 'Show fewer publications'
                    : `Show all ${publications.length} publications`}
                </button>
              )}
            </section>
          )}
        </div>
      </ScrollReveal>
    </PageLayout>
  );
};
