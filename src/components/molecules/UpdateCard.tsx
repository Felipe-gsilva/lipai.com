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
      className="group bg-transparent flex flex-col text-left transition-transform duration-300"
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {/* High fidelity image container with exact rounded corners */}
      <div className="relative w-full h-[180px] sm:h-[160px] md:h-[180px] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 shrink-0 shadow-sm border border-slate-100 dark:border-border-dark">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Meta Text below Image matching base image mockup */}
      <div className="pt-4 px-1 flex flex-col gap-1.5">
        <span className={`text-[11px] font-extrabold uppercase tracking-wide ${getCategoryColor()}`}>
          {category}
        </span>
        <h4 className="text-[14px] font-bold leading-snug text-slate-900 dark:text-slate-50 line-clamp-2 group-hover:text-primary transition-colors duration-200">
          {title}
        </h4>
        <span className="text-[11px] text-slate-400 dark:text-slate-500 font-sans tracking-wide">
          {date}
        </span>
      </div>
    </div>
  );
};
