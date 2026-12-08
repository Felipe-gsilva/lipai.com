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
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  title,
  desc,
  subTabs,
}) => {
  return (
    <div className="flex flex-col min-h-screen w-full transition-colors duration-300">

      {/* Hero Page Banner Section */}
      <section className="relative py-14 bg-slate-100 dark:bg-[#0c1220]/60 border-b border-slate-200 dark:border-border-dark overflow-hidden shrink-0 transition-colors duration-300">
        <div className="neural-dots" />
        <div className="absolute top-1/2 left-10 w-[200px] h-[200px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-left">
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-slate-50 mb-2 tracking-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-sans max-w-2xl leading-relaxed font-normal">
            {desc}
          </p>
        </div>
      </section>

      {/* Main Content Boundary containing sub-navigation and child components */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-6 py-12 flex flex-col gap-8 relative">
        
        {/* Floating background glowing node */}
        <div className="absolute bottom-20 right-10 w-[300px] h-[300px] rounded-full bg-secondary/5 blur-3xl pointer-events-none" />
        
        {/* Horizontal Slide Tabs inside Pages */}
        {subTabs && subTabs.length > 0 && (
          <nav className="flex items-center gap-1.5 border-b border-slate-200 dark:border-border-dark pb-3 overflow-x-auto shrink-0 select-none">
            {subTabs.map((tab, idx) => (
              <NavLink
                key={idx}
                to={tab.path}
                end
                className={({ isActive }) => `
                  px-4 py-2 text-xs sm:text-sm font-bold font-sans rounded-xl tracking-wide whitespace-nowrap transition-all duration-150
                  ${isActive 
                    ? 'text-primary bg-primary/6 dark:bg-primary/10 font-black shadow-sm border border-primary/10 dark:border-primary/15' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800/80'}
                `}
              >
                {tab.name}
              </NavLink>
            ))}
          </nav>
        )}

        {/* Dynamic Inner Layout Body */}
        <div className="relative z-10 flex flex-col gap-10">
          {children}
        </div>
      </main>

      {/* Dynamic Footer */}
      <Footer />
    </div>
  );
};
