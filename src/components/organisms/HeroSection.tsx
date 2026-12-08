import React from 'react';
import { TeamPrismCluster } from '../molecules/TeamPrismCluster';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative shrink-0 py-6 lg:py-6 xl:py-7 text-left bg-bg-light dark:bg-bg-dark transition-colors duration-300 border-b border-border-light-strong dark:border-border-dark-strong">
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 flex flex-col gap-4 xl:gap-5">
        {/* Full lab name + English summary */}
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl sm:text-4xl lg:text-[36px] xl:text-[40px] 2xl:text-[44px] min-[1400px]:whitespace-nowrap font-semibold leading-tight tracking-tight">
            <span
              className="inline-block pb-0.5 bg-clip-text text-transparent bg-[linear-gradient(90deg,#E7021B_0%,#8A0855_25%,#1D1BA8_50%,#00665E_75%,#00891A_100%)] dark:bg-[linear-gradient(90deg,#FF2438_0%,#C83296_25%,#4764FF_50%,#00A88A_75%,#10C94A_100%)]"
              style={{
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Laboratório Interdisciplinar de Processamento e Análise de Imagens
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
        <div className="flex flex-wrap items-center gap-4">
          <TeamPrismCluster />
        </div>
      </div>
    </section>
  );
};
