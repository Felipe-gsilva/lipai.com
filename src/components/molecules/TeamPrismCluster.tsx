import React from 'react';
import { Link } from 'react-router-dom';
import { teamData, type TeamMember } from '../../data/database';

const FALLBACK_AVATARS = [
  '/icons/ex1.png',
  '/icons/ex2.png',
  '/icons/ex3.png',
  '/icons/ex4.png',
  '/icons/ex5.png',
  '/icons/ex6.png',
];

const getMemberRoute = (member: TeamMember): string => {
  switch (member.category) {
    case 'Leadership':
      return '/people/professors';
    case 'Collaborators':
      return '/people/partnerships';
    default:
      return '/people/students';
  }
};

interface AvatarCircleProps {
  member: TeamMember;
  index: number;
  align?: 'left' | 'center' | 'right';
}

const AvatarCircle: React.FC<AvatarCircleProps> = ({
  member,
  index,
  align = 'center',
}) => {
  const src =
    member.imageUrl && member.imageUrl.trim().length > 0
      ? member.imageUrl
      : FALLBACK_AVATARS[index % FALLBACK_AVATARS.length];

  const tooltipAlignClass =
    align === 'left'
      ? 'left-0'
      : align === 'right'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  return (
    <Link
      to={getMemberRoute(member)}
      aria-label={`${member.name} — ${member.role}`}
      className="group relative inline-flex items-center justify-center rounded-full focus:outline-none z-10 hover:z-40 focus-visible:z-40"
    >
      {/* Floating Tooltip on Hover / Focus (desktop/tablet only to prevent mobile edge bleed) */}
      <span
        role="tooltip"
        className={`hidden md:inline-block pointer-events-none absolute -top-10 ${tooltipAlignClass} whitespace-nowrap px-2.5 py-1 bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 text-[11px] font-sans shadow-lg opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150 z-50`}
      >
        <span className="font-bold">{member.name}</span>
        <span className="opacity-75">
          {' '}
          ·{' '}
          {member.category === 'Leadership'
            ? 'Professor'
            : member.category === 'Collaborators'
              ? 'Partner'
              : member.role}
        </span>
      </span>

      {/* Overlapping circular portrait */}
      <span className="relative block w-9 h-9 xl:w-10 xl:h-10 2xl:w-11 2xl:h-11 rounded-full overflow-hidden ring-2 ring-bg-light dark:ring-bg-dark bg-surface-light dark:bg-card-dark shadow-sm transition-transform duration-150 ease-out group-hover:scale-120 group-hover:-translate-y-0.5 group-hover:ring-primary dark:group-hover:ring-primary-bright group-focus-visible:scale-120">
        <img
          src={src}
          alt={member.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </span>
    </Link>
  );
};

export const TeamPrismCluster: React.FC = () => {
  const members = [
    ...teamData.filter((m) => m.category === 'Leadership'),
    ...teamData.filter((m) => m.category === 'PhD Students'),
    ...teamData.filter((m) => m.category === 'MSc Students'),
    ...teamData.filter((m) => m.category === 'Undergraduate Students'),
    ...teamData.filter((m) => m.category === 'Collaborators'),
  ];

  const topRowCount = Math.floor(members.length / 2);
  const topRow = members.slice(0, topRowCount);
  const bottomRow = members.slice(topRowCount);

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {/* Wide desktop (xl+): single sleek overlapping horizontal row */}
      <div className="hidden xl:flex items-center -space-x-2 py-0.5">
        {members.map((member, idx) => (
          <AvatarCircle
            key={member.id}
            member={member}
            index={idx}
            align={idx < 2 ? 'left' : idx >= members.length - 3 ? 'right' : 'center'}
          />
        ))}
      </div>

      {/* Tablet / small desktop (md–xl): 2 tight overlapping rows */}
      <div className="hidden md:flex xl:hidden flex-col items-start py-0.5">
        <div className="flex items-center -space-x-2">
          {topRow.map((member, idx) => (
            <AvatarCircle
              key={member.id}
              member={member}
              index={idx}
              align={idx < 2 ? 'left' : idx >= topRow.length - 2 ? 'right' : 'center'}
            />
          ))}
        </div>
        <div className="flex items-center -space-x-2 -mt-1">
          {bottomRow.map((member, idx) => (
            <AvatarCircle
              key={member.id}
              member={member}
              index={topRowCount + idx}
              align={idx < 2 ? 'left' : idx >= bottomRow.length - 2 ? 'right' : 'center'}
            />
          ))}
        </div>
      </div>

      {/* Mobile (< md): compact single-row sample of avatars */}
      <div className="flex md:hidden flex-wrap items-center -space-x-1.5 gap-y-1 py-0.5">
        {members.slice(0, 8).map((member, idx) => (
          <AvatarCircle key={member.id} member={member} index={idx} align="center" />
        ))}
      </div>

      <Link
        to="/people/professors"
        className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-primary dark:hover:text-primary-bright transition-colors whitespace-nowrap"
      >
        {members.length} members →
      </Link>
    </div>
  );
};
