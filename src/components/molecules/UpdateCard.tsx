import React from 'react';

export interface UpdateCardProps {
  title: string;
  category: 'Publication' | 'Event' | 'Opportunity' | 'Repository';
  date: string;
  imageUrl: string;
  desc: string;
  onClick?: () => void;
}

export const UpdateCard: React.FC<UpdateCardProps> = ({
  title,
  category,
  date,
  imageUrl,
  desc,
  onClick,
}) => {
  const getCategoryColor = () => {
    switch (category) {
      case 'Publication': return 'text-primary';
      case 'Event': return 'text-secondary';
      case 'Opportunity': return 'text-tertiary';
      case 'Repository': return 'text-accent';
      default: return 'text-primary';
    }
  };

  return (
    <div
      className="group bg-transparent flex flex-col text-left transition-transform duration-200 h-full"
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {/* Sharp showcase image container */}
      <div className="relative w-full h-[155px] sm:h-[175px] lg:h-[195px] overflow-hidden rounded-none bg-slate-100 dark:bg-slate-800 shrink-0 border border-slate-200/80 dark:border-border-dark">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Meta & excerpt below image */}
      <div className="pt-3 flex flex-col gap-1.5 flex-grow">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-xs font-medium ${getCategoryColor()}`}>
            {category}
          </span>
          <span className="text-[11px] text-slate-400 dark:text-slate-500 font-sans font-light">
            {date}
          </span>
        </div>
        <h4 className="text-sm sm:text-[15px] font-semibold leading-snug text-slate-900 dark:text-slate-50 line-clamp-2 group-hover:text-primary transition-colors duration-200">
          {title}
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 font-normal">
          {desc}
        </p>
      </div>
    </div>
  );
};
