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
          flex items-center gap-1 px-3.5 py-2 font-sans font-semibold text-sm rounded-lg cursor-pointer transition-all duration-200
          ${isActive 
            ? 'text-primary bg-primary/6 dark:bg-primary/10 font-bold' 
            : 'text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800/80'}
        `}
      >
        <span>{label}</span>
        <Icon name="chevron-down" size={14} className="opacity-70 group-hover:rotate-180 transition-transform duration-200" />
      </NavLink>

      {/* Hover Dropdown Menu */}
      <ul className="
        absolute top-[90%] left-0 w-[240px] bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl shadow-lg p-2 
        opacity-0 invisible translate-y-3 transition-all duration-200 z-[100] flex flex-col gap-0.5
        group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
      ">
        {items.map((item, idx) => (
          <li key={idx}>
            <NavLink
              to={item.path}
              className={({ isActive: isSubActive }) => `
                block px-3.5 py-2.5 rounded-lg font-sans font-medium text-xs transition-all duration-150
                ${isSubActive 
                  ? 'bg-primary/5 dark:bg-primary/10 text-primary font-bold' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-primary dark:hover:text-primary hover:pl-4.5'}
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
