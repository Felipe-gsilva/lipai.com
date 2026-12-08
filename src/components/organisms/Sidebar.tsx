import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { Logo } from '../atoms/Logo';
import { Icon, type IconType } from '../atoms/Icon';

interface SidebarNavItem {
  label: string;
  path?: string;
  basePath?: string;
  icon: IconType;
  items?: { name: string; path: string }[];
}

export const Sidebar: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('lipai-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'light';
  });

  const [hovered, setHovered] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileExpandedGroup, setMobileExpandedGroup] = useState<string | null>(null);
  const [desktopExpandedGroup, setDesktopExpandedGroup] = useState<string | null>(null);

  const location = useLocation();
  const collapsed = !hovered;

  // Close mobile drawer on route change
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- Close responsive UI on route changes. */
    setMobileDrawerOpen(false);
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
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // LIDIA-inspired topics matching layout.excalidraw
  const navItems: SidebarNavItem[] = [
    {
      label: 'About',
      path: '/about',
      icon: 'microscope',
    },
    {
      label: 'People',
      basePath: '/people',
      icon: 'users',
      items: [
        { name: 'Professors', path: '/people/professors' },
        { name: 'Students & Postdocs', path: '/people/students' },
        { name: 'Partnerships', path: '/people/partnerships' },
      ],
    },
    {
      label: 'Publications',
      path: '/publications',
      icon: 'book',
    },
    {
      label: 'Projects',
      path: '/projects',
      icon: 'code',
    },
    {
      label: 'Media',
      basePath: '/media',
      icon: 'calendar',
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
      icon: 'mail',
    },
  ];

  const handleGroupToggle = (label: string) => {
    setDesktopExpandedGroup((prev) => (prev === label ? null : label));
  };

  return (
    <>
      {/* =================================================================== */}
      {/* DESKTOP SIDEBAR (Expands automatically on hover; no chevron arrow)  */}
      {/* =================================================================== */}
      <aside
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setDesktopExpandedGroup(null);
        }}
        className={`
          hidden lg:flex fixed top-0 left-0 h-screen bg-white dark:bg-card-dark border-r border-slate-200/80 dark:border-border-dark flex-col justify-between transition-all duration-200 ease-out z-50
          ${collapsed ? 'w-20' : 'w-60 shadow-2xl'}
        `}
      >
        {/* Top bar: Logo (no text, no expand arrow) */}
        <div className="h-20 border-b border-slate-100 dark:border-border-dark shrink-0 flex items-center justify-between px-5">
          <Link to="/" className="flex items-center shrink-0" aria-label="LIPAI Home">
            <Logo size={collapsed ? 36 : 40} showText={false} variant="dark" />
          </Link>

          {!collapsed && (
            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center text-slate-500 hover:text-primary hover:bg-slate-100 dark:text-slate-400 dark:hover:text-primary dark:hover:bg-slate-800 cursor-pointer transition-colors"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              aria-label="Toggle dark mode theme"
            >
              <Icon name={theme === 'light' ? 'moon' : 'sun'} size={17} className="shrink-0" />
            </button>
          )}
        </div>

        {/* Navigation Links (collapsed: icons only | expanded on hover: text only) */}
        <nav className="flex-grow py-6 px-3 overflow-y-auto overflow-x-hidden flex flex-col gap-1 scrollbar-thin">
          {navItems.map((item) => {
            const hasChildren = Boolean(item.items && item.items.length > 0);
            const isGroupActive = item.basePath
              ? location.pathname.startsWith(item.basePath)
              : location.pathname === item.path;
            const isExpanded =
              desktopExpandedGroup === item.label ||
              (desktopExpandedGroup === null && isGroupActive);

            return (
              <div key={item.label} className="flex flex-col gap-0.5 w-full">
                {hasChildren ? (
                  <button
                    type="button"
                    onClick={() => handleGroupToggle(item.label)}
                    title={collapsed ? item.label : undefined}
                    className={`
                      w-full flex items-center font-sans font-normal text-sm select-none transition-all duration-150 cursor-pointer
                      ${collapsed ? 'justify-center p-2.5' : 'justify-between px-3.5 py-2.5'}
                      ${
                        isGroupActive
                          ? 'text-primary bg-primary/6 dark:bg-primary/10 font-semibold'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-primary dark:hover:text-primary'
                      }
                    `}
                  >
                    {collapsed ? (
                      <Icon name={item.icon} size={20} className="shrink-0" />
                    ) : (
                      <>
                        <span className="whitespace-nowrap text-left">{item.label}</span>
                        <Icon
                          name="chevron-down"
                          size={15}
                          className={`opacity-60 transition-transform duration-200 shrink-0 ${
                            isExpanded ? 'rotate-180 text-primary opacity-100' : ''
                          }`}
                        />
                      </>
                    )}
                  </button>
                ) : (
                  <NavLink
                    to={item.path || '/'}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) => `
                      flex items-center font-sans font-normal text-sm transition-all duration-150
                      ${collapsed ? 'justify-center p-2.5' : 'justify-start px-3.5 py-2.5'}
                      ${
                        isActive
                          ? 'text-primary bg-primary/6 dark:bg-primary/10 font-semibold'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-primary dark:hover:text-primary'
                      }
                    `}
                  >
                    {collapsed ? (
                      <Icon name={item.icon} size={20} className="shrink-0" />
                    ) : (
                      <span className="whitespace-nowrap text-left">{item.label}</span>
                    )}
                  </NavLink>
                )}

                {/* Sub-links nested accordion (shown when sidebar is expanded on hover) */}
                {hasChildren && !collapsed && (
                  <div
                    className={`
                      transition-all duration-200 ease-in-out overflow-hidden ml-3 pl-3 border-l border-slate-200/80 dark:border-border-dark flex flex-col gap-0.5
                      ${isExpanded ? 'max-h-64 py-1 opacity-100' : 'max-h-0 py-0 opacity-0'}
                    `}
                  >
                    {item.items?.map((sub) => (
                      <NavLink
                        key={sub.path}
                        to={sub.path}
                        className={({ isActive: isSubActive }) => `
                          block px-3 py-2 font-sans font-medium text-xs transition-all duration-150
                          ${
                            isSubActive
                              ? 'bg-primary/5 dark:bg-primary/10 text-primary font-bold'
                              : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-primary dark:hover:text-primary'
                          }
                        `}
                      >
                        {sub.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Collapsed bottom Theme Toggle */}
        {collapsed && (
          <div className="py-4 flex items-center justify-center border-t border-slate-100 dark:border-border-dark shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-primary hover:bg-slate-100 dark:text-slate-400 dark:hover:text-primary dark:hover:bg-slate-800 cursor-pointer transition-colors"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              aria-label="Toggle dark mode theme"
            >
              <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} className="shrink-0" />
            </button>
          </div>
        )}
      </aside>

      {/* =================================================================== */}
      {/* MOBILE TOP BAR (< lg)                                               */}
      {/* =================================================================== */}
      <header className="lg:hidden sticky top-0 z-50 bg-white/85 dark:bg-bg-dark/90 backdrop-blur-xl border-b border-slate-200 dark:border-border-dark transition-all duration-300 h-20 w-full flex items-center justify-between px-6 shrink-0">
        <Link to="/" className="flex items-center shrink-0" aria-label="LIPAI Home">
          <Logo size={40} showText={false} variant="dark" />
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2.5 border border-slate-200 dark:border-border-dark text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer"
            aria-label="Toggle dark mode theme"
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
          </button>

          <button
            type="button"
            onClick={() => setMobileDrawerOpen((prev) => !prev)}
            className="p-2.5 border border-slate-200 dark:border-border-dark text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <Icon name={mobileDrawerOpen ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer (text only) */}
      <div
        className={`
          fixed top-20 left-0 w-full h-[calc(100vh-80px)] bg-white dark:bg-card-dark border-t border-slate-200 dark:border-border-dark z-45 p-6 flex flex-col gap-3 overflow-y-auto transition-transform duration-300 lg:hidden
          ${mobileDrawerOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {navItems.map((entry) => {
          if (entry.items && entry.basePath) {
            const isExpanded = mobileExpandedGroup === entry.label;
            const isGroupActive = location.pathname.startsWith(entry.basePath);

            return (
              <div
                key={entry.label}
                className="flex flex-col border border-slate-100 dark:border-slate-800/80 overflow-hidden bg-slate-50/50 dark:bg-bg-dark/40"
              >
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpandedGroup((prev) => (prev === entry.label ? null : entry.label))
                  }
                  className={`
                    w-full py-3.5 px-4 font-sans font-bold text-sm flex items-center justify-between cursor-pointer transition-all duration-150
                    ${isGroupActive ? 'text-primary' : 'text-slate-800 dark:text-slate-200'}
                  `}
                >
                  <span>{entry.label}</span>
                  <Icon
                    name="chevron-down"
                    size={16}
                    className={`opacity-70 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>

                <div
                  className={`
                    transition-all duration-300 ease-in-out overflow-hidden
                    ${
                      isExpanded
                        ? 'max-h-[300px] border-t border-slate-100 dark:border-slate-800/80 bg-white dark:bg-card-dark p-2'
                        : 'max-h-0'
                    }
                  `}
                >
                  <ul className="flex flex-col gap-1">
                    {entry.items.map((sub) => (
                      <li key={sub.path}>
                        <NavLink
                          to={sub.path}
                          className={({ isActive: isSubActive }) => `
                            block w-full py-2.5 px-3 font-sans font-medium text-xs transition-all duration-150
                            ${
                              isSubActive
                                ? 'bg-primary/5 dark:bg-primary/10 text-primary font-bold'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-bg-dark/40 hover:text-primary dark:hover:text-primary'
                            }
                          `}
                        >
                          {sub.name}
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
                block w-full py-3.5 px-4 font-sans font-bold text-sm border border-slate-100 dark:border-slate-800/80 transition-all duration-150
                ${
                  isActive
                    ? 'text-primary bg-primary/5 dark:bg-primary/10 border-primary/20'
                    : 'text-slate-800 dark:text-slate-200 bg-slate-50/50 dark:bg-bg-dark/40 hover:bg-slate-100 dark:hover:bg-slate-800'
                }
              `}
            >
              {entry.label}
            </NavLink>
          );
        })}
      </div>
    </>
  );
};
