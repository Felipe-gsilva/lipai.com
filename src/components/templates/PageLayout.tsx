import React from 'react';
import { NavLink } from 'react-router-dom';
import { Footer } from '../organisms/Footer';

export interface SubTab {
  name: string;
  path: string;
}

export interface PageLayoutProps {
  children: React.ReactNode;
  title: string;
  desc: string;
  subTabs?: SubTab[];
  textured?: boolean;
  /** Optional content rendered above the title (e.g. a breadcrumb). */
  eyebrow?: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  title,
  desc,
  subTabs,
  textured = false,
  eyebrow,
}) => {
  const hasSubTabs = Boolean(subTabs && subTabs.length > 0);

  return (
    <div className="flex-1 flex flex-col w-full transition-colors duration-300">

      {/* Header Banner Section */}
      <section className="bg-bg-light dark:bg-bg-dark border-b border-border-light-strong dark:border-border-dark-strong shrink-0 transition-colors duration-300">
        <div
          className={`max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8 lg:pt-10 ${hasSubTabs ? 'pb-0' : 'pb-6 sm:pb-7 lg:pb-8'} text-left`}
        >
          {eyebrow && <div className="mb-3">{eyebrow}</div>}
          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold text-zinc-950 dark:text-zinc-50 mb-1.5 tracking-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 font-sans max-w-3xl leading-relaxed font-normal">
            {desc}
          </p>

          {/* Integrated hairline bottom-underlined Sub-Tabs */}
          {hasSubTabs && (
            <nav className="flex items-center gap-4 sm:gap-6 mt-5 overflow-x-auto no-scrollbar select-none">
              {subTabs!.map((tab, idx) => (
                <NavLink
                  key={idx}
                  to={tab.path}
                  end
                  className={({ isActive }) => `
                    py-3 text-xs sm:text-sm font-sans whitespace-nowrap shrink-0 transition-colors border-b-2
                    ${isActive
                      ? 'font-semibold text-zinc-950 dark:text-zinc-50 border-primary dark:border-primary-bright'
                      : 'font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 border-transparent'}
                  `}
                >
                  {tab.name}
                </NavLink>
              ))}
            </nav>
          )}
        </div>
      </section>

      {/* Main Content Boundary */}
      <main className={`flex-grow w-full ${textured ? 'bg-prism-grid' : 'bg-bg-light dark:bg-bg-dark'}`}>
        <div className="max-w-[1680px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-10 flex flex-col gap-10">
          {children}
        </div>
      </main>

      {/* Dynamic Footer */}
      <Footer />
    </div>
  );
};
