import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { Badge } from '../atoms/Badge';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';
import { Pagination } from '../molecules/Pagination';
import { newsData } from '../../data/database';

export const NewsPage: React.FC = () => {
  const { section } = useParams<{ section: string }>();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [prevSection, setPrevSection] = React.useState(section);
  const ITEMS_PER_PAGE = 5;

  // Reset to page 1 when changing tabs
  if (section !== prevSection) {
    setCurrentPage(1);
    setPrevSection(section);
  }

  if (!section) {
    return <Navigate to="/news/announcements" replace />;
  }

  const subTabs = [
    { name: 'News & Announcements', path: '/news/announcements' },
    { name: 'Conferences & Participations', path: '/news/participations' },
  ];

  const getNewsType = () => {
    switch (section) {
      case 'announcements': return 'Announcement';
      case 'participations': return 'Participation';
      default: return 'Announcement';
    }
  };

  const currentType = getNewsType();
  const filteredNews = newsData.filter(item => item.type === currentType);

  // Pagination logic
  const totalPages = Math.ceil(filteredNews.length / ITEMS_PER_PAGE);
  const currentNewsChunk = filteredNews.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const getPageSectionTitle = () => {
    switch (section) {
      case 'announcements': return 'Latest News & Announcements';
      case 'participations': return 'Conferences, Events & Lab Participations';
      default: return 'News & Events';
    }
  };

  return (
    <PageLayout
      title="News & Events"
      desc="Follow the latest happenings, academic participations, new researcher openings, and workshop agendas."
      subTabs={subTabs}
    >
      <div className="flex flex-col gap-6 text-left max-w-4xl">
        <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-2 font-sans tracking-tight">
          {getPageSectionTitle()}
        </h3>

        {filteredNews.length > 0 ? (
          <div className="flex flex-col gap-6">
            {currentNewsChunk.map((item, index) => (
              <ScrollReveal key={item.id} delay={index * 100}>
                <div
                  className="p-6 sm:p-8 border border-slate-200/60 dark:border-border-dark rounded-2xl bg-white dark:bg-card-dark shadow-sm hover:shadow-md transition-all duration-200 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <Badge category={item.type === 'Announcement' ? 'Opportunity' : 'Event'}>
                      {item.type}
                    </Badge>
                    <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                      {item.date}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-slate-50 font-sans leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 mt-2 font-sans">
                    {item.desc}
                  </p>
                  
                  {item.link && (
                    <a
                      href={item.link}
                      className="mt-4 flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-hover w-fit"
                    >
                      <span>Read more details</span>
                      <Icon name="chevron-right" size={14} />
                    </a>
                  )}
                </div>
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
            No news items found under this category at this time.
          </p>
        )}
      </div>
    </PageLayout>
  );
};
