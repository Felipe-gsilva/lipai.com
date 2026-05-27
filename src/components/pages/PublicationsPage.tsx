import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { PublicationItem } from '../molecules/PublicationItem';
import { publicationsData } from '../../mockData/database';

export const PublicationsPage: React.FC = () => {
  const { section } = useParams<{ section: string }>();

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
            {filteredPubs.map((pub) => (
              <PublicationItem
                key={pub.id}
                authors={pub.authors}
                title={pub.title}
                source={pub.source}
                year={pub.year}
                type={pub.type}
                link={pub.link}
                metrics={pub.metrics}
              />
            ))}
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
