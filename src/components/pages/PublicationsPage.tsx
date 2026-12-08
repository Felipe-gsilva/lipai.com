import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { PublicationItem } from '../molecules/PublicationItem';
import { ScrollReveal } from '../atoms/ScrollReveal';
import { Pagination } from '../molecules/Pagination';
import { publicationsData, type Publication } from '../../data/database';

type FilterType = 'All' | 'Journal' | 'Conference' | 'Talk';

const mapSectionToType = (section?: string): FilterType => {
  switch (section) {
    case 'journals':
      return 'Journal';
    case 'conferences':
      return 'Conference';
    case 'talks':
      return 'Talk';
    default:
      return 'All';
  }
};

export const PublicationsPage: React.FC = () => {
  const { section } = useParams<{ section?: string }>();
  const [selectedType, setSelectedType] = useState<FilterType>(() => mapSectionToType(section));
  const [prevSection, setPrevSection] = useState(section);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 15;

  if (section !== prevSection) {
    setPrevSection(section);
    setSelectedType(mapSectionToType(section));
    setCurrentPage(1);
  }

  const counts = useMemo(
    () => ({
      All: publicationsData.length,
      Journal: publicationsData.filter((p) => p.type === 'Journal').length,
      Conference: publicationsData.filter((p) => p.type === 'Conference').length,
      Talk: publicationsData.filter((p) => p.type === 'Talk').length,
    }),
    []
  );

  const availableYears = useMemo(() => {
    const years = Array.from(
      new Set(publicationsData.map((p) => p.year).filter((y): y is number => typeof y === 'number'))
    );
    return years.sort((a, b) => b - a);
  }, []);

  const filteredPubs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publicationsData.filter((pub) => {
      if (selectedType !== 'All' && pub.type !== selectedType) return false;
      if (selectedYear !== 'all' && String(pub.year ?? '') !== selectedYear) return false;
      if (!q) return true;
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.source.toLowerCase().includes(q)
      );
    });
  }, [selectedType, selectedYear, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPubs.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const currentChunk = filteredPubs.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  // Group visible chunk by year (mirroring LIDIA's year-grouped Publications view)
  const groupedByYear = useMemo(() => {
    const groups: { label: string; items: Publication[] }[] = [];
    for (const pub of currentChunk) {
      const label = pub.year ? String(pub.year) : 'Lectures';
      const last = groups[groups.length - 1];
      if (last && last.label === label) {
        last.items.push(pub);
      } else {
        groups.push({ label, items: [pub] });
      }
    }
    return groups;
  }, [currentChunk]);

  const filterButtons: { key: FilterType; label: string }[] = [
    { key: 'All', label: `All (${counts.All})` },
    { key: 'Journal', label: `Journals (${counts.Journal})` },
    { key: 'Conference', label: `Conferences (${counts.Conference})` },
    { key: 'Talk', label: `Lectures & Defenses (${counts.Talk})` },
  ];

  return (
    <PageLayout
      title="Publications"
      desc="Papers published by lab members in scientific journals, conference proceedings, and recorded lectures & defenses."
    >
      <div className="flex flex-col gap-6 text-left max-w-5xl">
        {/* LIDIA-style Search + Year + Type Filter Bar */}
        <div className="p-5 rounded-2xl border border-slate-200/70 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-4 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by title, venue or author..."
              className="flex-grow px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-slate-50/70 dark:bg-bg-dark/40 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50"
            />
            <select
              value={selectedYear}
              onChange={(e) => {
                setSelectedYear(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by year"
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-slate-50/70 dark:bg-bg-dark/40 text-sm font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-primary/50"
            >
              <option value="all">All years</option>
              {availableYears.map((yr) => (
                <option key={yr} value={String(yr)}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filterButtons.map((btn) => (
              <button
                key={btn.key}
                type="button"
                onClick={() => {
                  setSelectedType(btn.key);
                  setCurrentPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  selectedType === btn.key
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-border-dark hover:border-primary/40 hover:text-primary'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Result counter */}
        <p className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
          {filteredPubs.length} {filteredPubs.length === 1 ? 'entry' : 'entries'}
        </p>

        {/* Year-grouped list */}
        {groupedByYear.length > 0 ? (
          <div className="flex flex-col gap-8">
            {groupedByYear.map((group) => (
              <div key={group.label} className="flex flex-col gap-4">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-50 border-b border-slate-200 dark:border-border-dark pb-2 font-mono">
                  {group.label}
                </h2>
                <div className="flex flex-col gap-4">
                  {group.items.map((pub, idx) => (
                    <ScrollReveal key={pub.id} delay={Math.min(idx * 30, 180)}>
                      <PublicationItem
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
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            ))}

            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400 font-sans italic p-8 border border-dashed border-slate-200 dark:border-border-dark rounded-2xl text-center">
            No publications matched your filter criteria.
          </p>
        )}
      </div>
    </PageLayout>
  );
};
