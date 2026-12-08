import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Icon } from '../atoms/Icon';

export interface DropdownItem {
  name: string;
  path: string;
}

export interface DropdownMenuProps {
  label: string;
  basePath: string;
  items: DropdownItem[];
}

export const DropdownMenu: React.FC<DropdownMenuProps> = ({ label, basePath, items }) => {
  const location = useLocation();
  const isActive = location.pathname.startsWith(basePath);

  return (
    <div className="group relative flex items-center h-full">
      {/* Main NavLink Trigger */}
      <NavLink
        to={items[0]?.path || basePath}
        className={() => `
          flex items-center gap-1 px-3.5 py-2 font-sans font-semibold text-sm rounded-none cursor-pointer transition-all duration-200
          ${isActive 
            ? 'text-primary dark:text-primary-bright bg-primary/8 dark:bg-primary/15 font-bold' 
            : 'text-zinc-700 dark:text-zinc-300 hover:text-primary dark:hover:text-zinc-100 hover:bg-surface-light dark:hover:bg-card-dark-hover'}
        `}
      >
        <span>{label}</span>
        <Icon name="chevron-down" size={14} className="opacity-70 group-hover:rotate-180 transition-transform duration-200" />
      </NavLink>

      {/* Hover Dropdown Menu */}
      <ul className="
        absolute top-[90%] left-0 w-[240px] bg-card-light dark:bg-card-dark border border-border-light-strong dark:border-border-dark-strong rounded-none shadow-lg p-2 
        opacity-0 invisible translate-y-3 transition-all duration-200 z-[100] flex flex-col gap-0.5
        group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
      ">
        {items.map((item, idx) => (
          <li key={idx}>
            <NavLink
              to={item.path}
              className={({ isActive: isSubActive }) => `
                block px-3.5 py-2.5 rounded-none font-sans font-medium text-xs transition-all duration-150
                ${isSubActive 
                  ? 'bg-primary/8 dark:bg-primary/15 text-primary dark:text-primary-bright font-bold' 
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-surface-light dark:hover:bg-card-dark-hover hover:text-primary dark:hover:text-zinc-100 hover:pl-4.5'}
              `}
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};
