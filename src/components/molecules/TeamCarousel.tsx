import React, { useState, useRef, useEffect } from 'react';
import type { TeamMember } from '../../data/database';
import { TeamCard } from './TeamCard';
import { Icon, type IconType } from '../atoms/Icon';

interface TeamCarouselProps {
  title: string;
  icon: string;
  iconColorClass: string;
  members: TeamMember[];
}

export const TeamCarousel: React.FC<TeamCarouselProps> = ({ title, icon, iconColorClass, members }) => {
  const [showAll, setShowAll] = useState(false);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScrollEvent = () => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        setIsAtStart(scrollLeft <= 0);
        setIsAtEnd(Math.ceil(scrollLeft + clientWidth) >= scrollWidth);
      }
    };

    const scrollEl = scrollRef.current;
    if (scrollEl) {
      scrollEl.addEventListener('scroll', handleScrollEvent);
      // Check initial state
      handleScrollEvent();
    }

    return () => {
      if (scrollEl) scrollEl.removeEventListener('scroll', handleScrollEvent);
    };
  }, [members, showAll]);

  if (members.length === 0) return null;

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300; // approximate card width + gap
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="flex flex-col mb-12 last:mb-0">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold uppercase tracking-wider text-zinc-950 dark:text-zinc-50 flex items-center gap-3">
          <Icon name={icon as IconType} size={18} className={iconColorClass} />
          <span>{title}</span>
          <span className="text-sm font-normal text-zinc-600 dark:text-zinc-400 bg-surface-light dark:bg-card-dark border border-border-light dark:border-border-dark px-2 py-0.5 rounded-none ml-2">
            {members.length}
          </span>
        </h3>
        
        {members.length > 4 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-sm font-semibold text-primary dark:text-primary-bright hover:text-primary-hover transition-colors flex items-center gap-1"
          >
            {showAll ? (
              <>Show Less <Icon name="chevron-up" size={14} /></>
            ) : (
              <>Show All <Icon name="chevron-down" size={14} /></>
            )}
          </button>
        )}
      </div>

      {showAll ? (
        <div className="flex flex-wrap gap-6 justify-center md:justify-start">
          {members.map(member => (
            <div key={member.id} className="shrink-0">
              <TeamCard {...member} />
            </div>
          ))}
        </div>
      ) : (
        <div className="relative group">
          {members.length > 4 && !isAtStart && (
            <button
              onClick={() => handleScroll('left')}
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-none bg-card-light dark:bg-card-dark border border-border-light-strong dark:border-border-dark-strong shadow-md text-zinc-600 dark:text-zinc-400 hover:text-primary dark:hover:text-primary-bright transition-all opacity-0 group-hover:opacity-100"
            >
              <Icon name="chevron-left" size={20} />
            </button>
          )}
          
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 pt-2 -mt-2 -mx-2 px-2 scroll-smooth custom-scrollbar"
          >
            {members.map(member => (
              <div key={member.id} className="shrink-0 w-[280px] sm:w-[320px]">
                <TeamCard {...member} />
              </div>
            ))}
          </div>

          {members.length > 4 && !isAtEnd && (
            <button
              onClick={() => handleScroll('right')}
              className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-none bg-card-light dark:bg-card-dark border border-border-light-strong dark:border-border-dark-strong shadow-md text-zinc-600 dark:text-zinc-400 hover:text-primary dark:hover:text-primary-bright transition-all opacity-0 group-hover:opacity-100"
            >
              <Icon name="chevron-right" size={20} />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
