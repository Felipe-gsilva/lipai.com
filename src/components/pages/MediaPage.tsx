import React, { useMemo, useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { PageLayout } from '../templates/PageLayout';
import { Badge } from '../atoms/Badge';
import { Icon } from '../atoms/Icon';
import { ScrollReveal } from '../atoms/ScrollReveal';
import { newsData, awardsData, publicationsData } from '../../data/database';

const extractYoutubeId = (url: string): string | null => {
  const match = url.match(/(?:v=|\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
};

export const MediaPage: React.FC = () => {
  const { section } = useParams<{ section: string }>();
  const [newsSearch, setNewsSearch] = useState('');

  const talksAndDefenses = useMemo(
    () => publicationsData.filter((p) => p.type === 'Talk'),
    []
  );

  const filteredNews = useMemo(() => {
    const q = newsSearch.trim().toLowerCase();
    if (!q) return newsData;
    return newsData.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.desc.toLowerCase().includes(q) ||
        n.date.toLowerCase().includes(q)
    );
  }, [newsSearch]);

  if (!section) {
    return <Navigate to="/media/news" replace />;
  }

  const subTabs = [
    { name: `News (${newsData.length})`, path: '/media/news' },
    { name: 'Blog (0)', path: '/media/blog' },
    { name: `Gallery (${talksAndDefenses.length})`, path: '/media/gallery' },
    { name: `Awards (${awardsData.length})`, path: '/media/awards' },
  ];

  const pageMeta: Record<string, { title: string; desc: string }> = {
    news: {
      title: 'News',
      desc: 'News, upcoming scientific events, reviewer calls, and highlights from LIPAI.',
    },
    blog: {
      title: 'Blog',
      desc: 'Technical articles, research notes, and scientific outreach from lab members.',
    },
    gallery: {
      title: 'Gallery',
      desc: 'Recorded lectures, thesis defenses, qualification exams, and presentations from LIPAI.',
    },
    awards: {
      title: 'Awards',
      desc: 'Academic honors, best paper awards, and honorable mentions received by LIPAI researchers.',
    },
  };

  const currentMeta = pageMeta[section];
  if (!currentMeta) {
    return <Navigate to="/media/news" replace />;
  }

  const renderContent = () => {
    switch (section) {
      case 'news':
        return (
          <ScrollReveal className="flex flex-col gap-6 text-left max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <input
                type="search"
                value={newsSearch}
                onChange={(e) => setNewsSearch(e.target.value)}
                placeholder="Search news..."
                className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-border-dark bg-white dark:bg-card-dark text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-primary/50 sm:w-80"
              />
            </div>

            {filteredNews.length > 0 ? (
              <div className="flex flex-col gap-5">
                {filteredNews.map((item, idx) => (
                  <ScrollReveal key={item.id} delay={idx * 60}>
                    <div className="p-6 sm:p-7 border border-slate-200/60 dark:border-border-dark rounded-2xl bg-white dark:bg-card-dark shadow-sm hover:shadow-md transition-all duration-200 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-4 flex-wrap">
                        <Badge category={item.type === 'Announcement' ? 'Opportunity' : 'Event'}>
                          {item.type}
                        </Badge>
                        <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                          {item.date}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 font-sans leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 font-sans">
                        {item.desc}
                      </p>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline w-fit"
                        >
                          <span>Open resource</span>
                          <Icon name="external-link" size={14} />
                        </a>
                      )}
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400 italic p-8 border border-dashed border-slate-200 dark:border-border-dark rounded-2xl text-center">
                No news items matched your search.
              </p>
            )}
          </ScrollReveal>
        );

      case 'blog':
        return (
          <ScrollReveal className="flex flex-col gap-6 text-left max-w-3xl">
            <div className="p-10 rounded-2xl border border-dashed border-slate-300 dark:border-border-dark bg-white/60 dark:bg-card-dark/50 flex flex-col items-start gap-3">
              <div className="p-3 rounded-xl bg-primary/8 text-primary dark:bg-primary/15">
                <Icon name="book" size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                No blog posts published yet
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Research articles, tutorials, and scientific communication posts will be published here soon. In the meantime, explore our recent papers and recorded presentations.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/publications"
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                >
                  <span>Browse Publications</span>
                  <Icon name="chevron-right" size={14} />
                </Link>
                <Link
                  to="/media/gallery"
                  className="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:underline"
                >
                  <span>Watch Lectures &amp; Defenses</span>
                  <Icon name="chevron-right" size={14} />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        );

      case 'gallery':
        return (
          <ScrollReveal className="flex flex-col gap-6 text-left max-w-6xl">
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-3xl">
              Recorded lectures, PhD and MSc defenses, qualification exams, and scientific initiation presentations from LIPAI members.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {talksAndDefenses.map((video, idx) => {
                const ytId = extractYoutubeId(video.link);
                const thumbUrl = ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : null;

                return (
                  <ScrollReveal key={video.id} delay={Math.min(idx * 40, 240)}>
                    <a
                      href={video.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-2xl border border-slate-200/70 dark:border-border-dark bg-white dark:bg-card-dark overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col h-full"
                    >
                      <div className="relative aspect-video bg-slate-900 overflow-hidden">
                        {thumbUrl && (
                          <img
                            src={thumbUrl}
                            alt={video.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        )}
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-black/75 text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                          {video.talkCategory || 'Video'}
                        </span>
                      </div>
                      <div className="p-4 flex flex-col gap-1.5 flex-grow">
                        {video.date && (
                          <span className="font-mono text-[11px] font-bold text-slate-400 dark:text-slate-500">
                            {video.date}
                          </span>
                        )}
                        <h3 className="font-bold text-sm text-slate-900 dark:text-slate-50 group-hover:text-primary transition-colors leading-snug">
                          {video.title}
                        </h3>
                        <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                          {video.authors}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-auto pt-2 flex items-center justify-between">
                          <span>{video.source}</span>
                          <span className="inline-flex items-center gap-1 font-bold text-primary">
                            Watch <Icon name="external-link" size={12} />
                          </span>
                        </p>
                      </div>
                    </a>
                  </ScrollReveal>
                );
              })}
            </div>
          </ScrollReveal>
        );

      case 'awards':
        return (
          <ScrollReveal className="flex flex-col gap-6 text-left max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {awardsData.map((award, idx) => (
                <ScrollReveal key={award.id} delay={idx * 60}>
                  <div className="p-6 rounded-2xl border border-slate-200/60 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-4 hover:shadow-sm transition-all duration-200 h-full">
                    <div className="flex items-start justify-between gap-4">
                      <div className="p-3 bg-accent/8 text-accent dark:bg-accent/15 rounded-xl shrink-0">
                        <Icon name="trophy" size={22} />
                      </div>
                      <span className="font-mono text-xs font-bold text-accent px-2.5 py-0.5 bg-accent/8 rounded-md">
                        {award.year}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-slate-900 dark:text-slate-50 mb-2">
                        {award.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {award.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        );

      default:
        return <Navigate to="/media/news" replace />;
    }
  };

  return (
    <PageLayout title={currentMeta.title} desc={currentMeta.desc} subTabs={subTabs}>
      {renderContent()}
    </PageLayout>
  );
};
