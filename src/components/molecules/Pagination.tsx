import React from 'react';
import { Icon } from '../atoms/Icon';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  // Generate an array of page numbers to show
  // For simplicity on a lab website, we show up to 5 nearby pages
  const getPages = () => {
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, currentPage + 2);

    if (currentPage <= 2) {
      end = Math.min(totalPages, 5);
    }
    if (currentPage >= totalPages - 1) {
      start = Math.max(1, totalPages - 4);
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-1.5 mt-10 w-full select-none">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous Page"
        className={`p-2.5 sm:p-2 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex items-center justify-center transition-colors duration-200 ${
          currentPage === 1
            ? 'text-zinc-300 dark:text-zinc-700 cursor-not-allowed'
            : 'text-zinc-600 dark:text-zinc-400 hover:bg-surface-light dark:hover:bg-card-dark-hover hover:text-primary dark:hover:text-zinc-100 cursor-pointer'
        }`}
      >
        <Icon name="chevron-left" size={18} />
      </button>

      {getPages().map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`min-w-[40px] h-10 sm:min-w-[36px] sm:h-9 rounded-none border flex items-center justify-center text-sm font-bold font-mono transition-all duration-200 cursor-pointer ${
            currentPage === page
              ? 'bg-primary text-white border-primary'
              : 'bg-card-light dark:bg-card-dark border-border-light dark:border-border-dark text-zinc-600 dark:text-zinc-400 hover:bg-surface-light dark:hover:bg-card-dark-hover hover:text-primary dark:hover:text-zinc-100'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next Page"
        className={`p-2.5 sm:p-2 rounded-none border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark flex items-center justify-center transition-colors duration-200 ${
          currentPage === totalPages
            ? 'text-zinc-300 dark:text-zinc-700 cursor-not-allowed'
            : 'text-zinc-600 dark:text-zinc-400 hover:bg-surface-light dark:hover:bg-card-dark-hover hover:text-primary dark:hover:text-zinc-100 cursor-pointer'
        }`}
      >
        <Icon name="chevron-right" size={18} />
      </button>
    </div>
  );
};
