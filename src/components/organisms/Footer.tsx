import React from 'react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../atoms/ScrollReveal';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#EFF2FF] dark:bg-[#090D16] border-t border-slate-200 dark:border-border-dark py-12 px-6 mt-auto transition-all duration-300">
      <ScrollReveal className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-left">
          
          {/* Left brand column */}
          <div className="md:col-span-3">
            <h4 className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-slate-50 font-sans">
              LIPAI
            </h4>
          </div>

          {/* Middle link column 1 */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <Link to="/about-us/history" className="text-[13px] font-semibold text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
              History
            </Link>
            <Link to="/research/lines" className="text-[13px] font-semibold text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
              Research Lines
            </Link>
            <Link to="/join-us/contact" className="text-[13px] font-semibold text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* Middle link column 2 */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <Link to="/about-us/team" className="text-[13px] font-semibold text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
              Team
            </Link>
            <Link to="/research/repository" className="text-[13px] font-semibold text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
              Repository
            </Link>
            <Link to="/join-us/contact" className="text-[13px] font-semibold text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
              Privacy
            </Link>
          </div>

          {/* Right copyright column */}
          <div className="md:col-span-3 text-left md:text-right font-mono text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            <p>
              &copy; {currentYear} LIPAI - Laboratory of Artificial Intelligence and Image Processing. All rights reserved.
            </p>

          </div>

        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-border-dark text-slate-500 dark:text-slate-400">
          <p className="font-sans text-[10px]">
            Opinions, hypotheses, and conclusions or recommendations expressed in this material are the responsibility of the authors and do not necessarily reflect the vision of CAPES, CNPq, FAPEMIG, and FAPESP.
          </p>
        </div>

      </ScrollReveal>

    </footer>
  );
};
