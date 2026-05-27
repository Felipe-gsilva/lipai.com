import React from 'react';

export const FunderBar: React.FC = () => {
  const funders = [
    { name: 'CAPES', colorClass: 'hover:text-blue-600 dark:hover:text-blue-400' },
    { name: 'CNPq', colorClass: 'hover:text-green-600 dark:hover:text-green-400' },
    { name: 'FAPEMIG', colorClass: 'hover:text-red-600 dark:hover:text-red-400' },
    { name: 'FAPESP', colorClass: 'hover:text-orange-600 dark:hover:text-orange-400' },
  ];

  return (
    <section className="py-8 bg-white dark:bg-card-dark border-y border-slate-200/80 dark:border-border-dark transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-center text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 mb-6 font-sans">
          Supported By Key Agencies
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-12 sm:gap-16 md:gap-20">
          {funders.map((funder, idx) => (
            <div
              key={idx}
              className={`
                font-sans font-black text-xl sm:text-2xl tracking-tighter text-slate-400 dark:text-slate-500 opacity-60 hover:opacity-100 hover:scale-105 select-none transition-all duration-300 shrink-0 cursor-default
                ${funder.colorClass}
              `}
            >
              {funder.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
