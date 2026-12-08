import React from 'react';
import { TeamPrismCluster } from '../molecules/TeamPrismCluster';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative py-8 lg:py-10 text-left bg-bg-light dark:bg-bg-dark transition-colors duration-300 border-b border-border-light-strong dark:border-border-dark-strong">
      <div className="w-full max-w-[1680px] mx-auto px-6 lg:px-10 relative z-10 flex flex-col gap-5">
        {/* Single-line full lab name + single-line English summary */}
        <div className="flex flex-col gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            LIPAI · UNIFESP · USP · UNESP · UFU · IFTM · IFSP
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-[32px] xl:text-[36px] 2xl:text-[40px] xl:whitespace-nowrap font-semibold leading-tight tracking-tight text-zinc-950 dark:text-zinc-50">
            Laboratório Interdisciplinar de{' '}
            <span className="text-primary dark:text-primary-bright font-semibold">
              Processamento
            </span>{' '}
            e{' '}
            <span className="text-secondary dark:text-secondary-bright font-semibold">
              Análise de Imagens
            </span>
          </h1>

          <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-snug font-sans font-normal">
            We are an{' '}
            <strong className="font-semibold text-zinc-800 dark:text-zinc-200">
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
