import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { PublicationItem } from '../molecules/PublicationItem';
import { ScrollReveal } from '../atoms/ScrollReveal';
import { Pagination } from '../molecules/Pagination';
import { publicationsData } from '../../data/database';

export const PublicationsPage: React.FC = () => {
  const { section } = useParams<{ section: string }>();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [prevSection, setPrevSection] = React.useState(section);
  const ITEMS_PER_PAGE = 10;

  // Reset to page 1 when changing tabs
  if (section !== prevSection) {
    setCurrentPage(1);
    setPrevSection(section);
  }

  if (!section) {
    return <Navigate to="/publications/journals" replace />;
  }

  const subTabs = [
    { name: 'Articles & Journals', path: '/publications/journals' },
    { name: 'Conference Proceedings', path: '/publications/conferences' },
    { name: 'Books & Chapters', path: '/publications/books' },
    { name: 'Presentations & Talks', path: '/publications/talks' },
  ];

  const getPublicationType = () => {
    switch (section) {
      case 'journals': return 'Journal';
      case 'conferences': return 'Conference';
      case 'books': return 'Book';
      case 'talks': return 'Talk';
      default: return 'Journal';
    }
  };

  const currentType = getPublicationType();
  const filteredPubs = publicationsData.filter(pub => pub.type === currentType);

  // Pagination logic
  const totalPages = Math.ceil(filteredPubs.length / ITEMS_PER_PAGE);
  const currentPubsChunk = filteredPubs.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const getPageSectionTitle = () => {
    switch (section) {
      case 'journals': return 'Journal Publications';
      case 'conferences': return 'Conference Proceedings (Inproceedings)';
      case 'books': return 'Books & Academic Chapters';
      case 'talks': return 'Lectures, Presentations & Slides';
      default: return 'Scientific Publications';
    }
  };

  return (
    <PageLayout
      title="Publications"
      desc="Access our index of peer-reviewed journals, conference articles, textbook chapters, and technical slide packages."
      subTabs={subTabs}
    >
      <div className="flex flex-col gap-6 text-left max-w-4xl">
        <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-2 font-sans tracking-tight">
          {getPageSectionTitle()}
        </h3>
        
        {filteredPubs.length > 0 ? (
          <div className="flex flex-col gap-4">
            {currentPubsChunk.map((pub, index) => (
              <ScrollReveal key={pub.id} delay={index * 50}>
                <PublicationItem
                  authors={pub.authors}
                  title={pub.title}
                  source={pub.source}
                  year={pub.year}
                  type={pub.type}
                  link={pub.link}
                  metrics={pub.metrics}
                />
              </ScrollReveal>
            ))}

            <Pagination 
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400 font-sans italic p-8 border border-dashed border-slate-200 dark:border-border-dark rounded-2xl text-center">
            No publications found under this category at this time.
          </p>
        )}
      </div>
    </PageLayout>
  );
};
