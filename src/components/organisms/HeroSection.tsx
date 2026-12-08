import React from 'react';
import { TeamPrismCluster } from '../molecules/TeamPrismCluster';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-8 pb-6 lg:pt-10 lg:pb-7 text-left bg-white dark:bg-bg-dark transition-colors duration-300 border-b border-slate-100 dark:border-border-dark/60">
      <div className="w-full max-w-[1680px] mx-auto px-6 lg:px-10 relative z-10 flex flex-col gap-5">
        {/* Single-line full lab name + single-line English summary */}
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl sm:text-3xl lg:text-[32px] xl:text-[36px] 2xl:text-[40px] xl:whitespace-nowrap font-semibold leading-tight tracking-tight text-slate-900 dark:text-slate-50">
            Laboratório Interdisciplinar de{' '}
            <span className="text-primary font-semibold bg-gradient-to-r from-primary to-indigo-400 bg-clip-text text-transparent">
              Processamento
            </span>{' '}
            e{' '}
            <span className="text-secondary font-semibold bg-gradient-to-r from-secondary to-cyan-400 bg-clip-text text-transparent">
              Análise de Imagens
            </span>
          </h1>

          <p className="text-sm sm:text-[15px] text-slate-500 dark:text-slate-400 leading-snug font-sans font-normal">
            We are an{' '}
            <strong className="font-semibold text-slate-700 dark:text-slate-200">
              Interdisciplinary Laboratory of Image Processing and Analysis
            </strong>{' '}
            advancing computer vision, medical image computing, artificial intelligence, and machine learning.
          </p>
        </div>

        {/* Circular team avatars */}
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <TeamPrismCluster />
        </div>
      </div>
    </section>
  );
};
