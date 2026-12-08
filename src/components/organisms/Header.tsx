import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { Logo } from '../atoms/Logo';
import { Icon } from '../atoms/Icon';
import { DropdownMenu, type DropdownItem } from '../molecules/DropdownMenu';

interface NavEntry {
  label: string;
  path?: string;
  basePath?: string;
  items?: DropdownItem[];
}

export const Header: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('lipai-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'light';
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedGroup, setMobileExpandedGroup] = useState<string | null>(null);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- Close responsive UI on route changes. */
    setMobileMenuOpen(false);
    setMobileExpandedGroup(null);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [location.pathname]);

  // Synchronize light/dark theme class on document root
  useEffect(() => {
    localStorage.setItem('lipai-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // LIDIA-inspired header navigation structure
  const navEntries: NavEntry[] = [
    {
      label: 'About',
      path: '/about',
    },
    {
      label: 'People',
      basePath: '/people',
      items: [
        { name: 'Professors', path: '/people/professors' },
        { name: 'Students & Postdocs', path: '/people/students' },
        { name: 'Partnerships', path: '/people/partnerships' },
      ],
    },
    {
      label: 'Publications',
      path: '/publications',
    },
    {
      label: 'Projects',
      path: '/projects',
    },
    {
      label: 'Media',
      basePath: '/media',
      items: [
        { name: 'News', path: '/media/news' },
        { name: 'Blog', path: '/media/blog' },
        { name: 'Gallery', path: '/media/gallery' },
        { name: 'Awards', path: '/media/awards' },
      ],
    },
    {
      label: 'Contact',
      path: '/contact',
    },
  ];

  const toggleMobileGroup = (groupLabel: string) => {
    setMobileExpandedGroup(prev => (prev === groupLabel ? null : groupLabel));
  };

  return (
    <header className="sticky top-0 z-50 bg-card-light/90 dark:bg-surface-dark/95 backdrop-blur-xl border-b border-border-light-strong dark:border-border-dark-strong transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">

        {/* Brand Logo Link */}
        <Link to="/" className="flex items-center shrink-0" aria-label="LIPAI Home">
          <Logo size={42} showText={false} variant="dark" />
        </Link>

        {/* Right-aligned Desktop Navigation + Theme Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="hidden lg:flex items-center gap-1 h-full">
            {navEntries.map((entry) =>
              entry.items && entry.basePath ? (
                <DropdownMenu
                  key={entry.label}
                  label={entry.label}
                  basePath={entry.basePath}
                  items={entry.items}
                />
              ) : (
                <NavLink
                  key={entry.label}
                  to={entry.path || '/'}
                  className={({ isActive }) => `
                    px-3.5 py-2 font-sans font-semibold text-sm rounded-none transition-all duration-200
                    ${isActive
                      ? 'text-primary dark:text-primary-bright bg-primary/8 dark:bg-primary/15 font-bold'
                      : 'text-zinc-700 dark:text-zinc-300 hover:text-primary dark:hover:text-zinc-100 hover:bg-surface-light dark:hover:bg-card-dark-hover'}
                  `}
                >
                  {entry.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Subtle divider on desktop */}
          <div className="hidden lg:block h-6 w-px bg-border-light-strong dark:bg-border-dark-strong mx-1" />

          {/* Light/Dark Theme Switch */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-none border border-border-light dark:border-border-dark text-zinc-600 dark:text-zinc-400 hover:text-primary dark:hover:text-primary-bright hover:bg-surface-light dark:hover:bg-card-dark-hover transition-all duration-200 cursor-pointer"
            aria-label="Toggle dark mode theme"
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
          </button>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="lg:hidden p-2.5 rounded-none border border-border-light dark:border-border-dark text-zinc-700 dark:text-zinc-300 hover:bg-surface-light dark:hover:bg-card-dark-hover transition-all duration-200 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <Icon name={mobileMenuOpen ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Sliding Drawer Menu */}
      <div
        className={`
          fixed top-20 left-0 w-full h-[calc(100vh-80px)] bg-card-light dark:bg-surface-dark border-t border-border-light-strong dark:border-border-dark-strong z-40 p-6 flex flex-col gap-3 overflow-y-auto transition-transform duration-300 lg:hidden
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {navEntries.map((entry) => {
          if (entry.items && entry.basePath) {
            const isExpanded = mobileExpandedGroup === entry.label;
            const isGroupActive = location.pathname.startsWith(entry.basePath);

            return (
              <div
                key={entry.label}
                className="flex flex-col border border-border-light dark:border-border-dark rounded-none overflow-hidden bg-surface-light dark:bg-card-dark"
              >
                <button
                  onClick={() => toggleMobileGroup(entry.label)}
                  className={`
                    w-full py-3.5 px-4 font-sans font-bold text-sm flex items-center justify-between cursor-pointer transition-all duration-150
                    ${isGroupActive ? 'text-primary dark:text-primary-bright' : 'text-zinc-800 dark:text-zinc-200'}
                  `}
                >
                  <span>{entry.label}</span>
                  <Icon
                    name="chevron-down"
                    size={16}
                    className={`opacity-70 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-primary dark:text-primary-bright' : ''}`}
                  />
                </button>

                <div
                  className={`
                    transition-all duration-300 ease-in-out overflow-hidden
                    ${isExpanded ? 'max-h-[300px] border-t border-border-light dark:border-border-dark bg-card-light dark:bg-bg-dark p-2' : 'max-h-0'}
                  `}
                >
                  <ul className="flex flex-col gap-1">
                    {entry.items.map((item) => (
                      <li key={item.path}>
                        <NavLink
                          to={item.path}
                          className={({ isActive: isSubActive }) => `
                            block w-full py-2.5 px-3 rounded-none font-sans font-medium text-xs transition-all duration-150
                            ${isSubActive
                              ? 'bg-primary/8 dark:bg-primary/15 text-primary dark:text-primary-bright font-bold'
                              : 'text-zinc-600 dark:text-zinc-400 hover:bg-surface-light dark:hover:bg-card-dark-hover hover:text-primary dark:hover:text-zinc-100'}
                          `}
                        >
                          {item.name}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          }

          return (
            <NavLink
              key={entry.label}
              to={entry.path || '/'}
              className={({ isActive }) => `
                block w-full py-3.5 px-4 font-sans font-bold text-sm rounded-none border border-border-light dark:border-border-dark transition-all duration-150
                ${isActive
                  ? 'text-primary dark:text-primary-bright bg-primary/8 dark:bg-primary/15 border-primary/30 dark:border-primary/40'
                  : 'text-zinc-800 dark:text-zinc-200 bg-surface-light dark:bg-card-dark hover:bg-zinc-200/70 dark:hover:bg-card-dark-hover'}
              `}
            >
              {entry.label}
            </NavLink>
          );
        })}
      </div>
    </header>
  );
};
