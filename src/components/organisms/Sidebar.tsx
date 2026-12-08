import React, { useState, useEffect, useRef } from 'react';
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

  const hoverTimerRef = useRef<number | null>(null);
  const location = useLocation();
  const expanded = hovered;

  // Clear pending hover timer on unmount
  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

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

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      setHovered(true);
    }, 60);
  };

  const handleMouseLeave = () => {
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      setHovered(false);
      setDesktopExpandedGroup(null);
    }, 140);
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
      label: 'Teaching',
      path: '/teaching',
      icon: 'graduation-cap',
    },
    {
      label: 'Media',
      basePath: '/media',
      icon: 'calendar',
      items: [
        { name: 'News', path: '/media/news' },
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

  const handleGroupToggle = (label: string, currentlyExpanded: boolean) => {
    setDesktopExpandedGroup(currentlyExpanded ? '' : label);
  };

  return (
    <>
      {/* =================================================================== */}
      {/* DESKTOP SIDEBAR (Icons stay anchored on 80px rail; smooth drawer)   */}
      {/* =================================================================== */}
      <aside
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={() => {
          clearHoverTimer();
          setHovered(true);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            clearHoverTimer();
            setHovered(false);
            setDesktopExpandedGroup(null);
          }
        }}
        className={`
          hidden lg:flex fixed top-0 left-0 h-screen bg-card-light dark:bg-surface-dark border-r border-border-light-strong dark:border-border-dark-strong flex-col justify-between overflow-hidden will-change-[width] transition-[width,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] z-50
          ${expanded ? 'w-60 shadow-lg dark:shadow-black/70' : 'w-20'}
        `}
      >
        {/* Top bar: Logo anchored at 79px slot + fading wordmark */}
        <div className="h-20 border-b border-border-light dark:border-border-dark shrink-0 flex items-center overflow-hidden">
          <Link to="/" className="flex items-center h-full w-full" aria-label="LIPAI Home">
            <span className="w-[79px] shrink-0 flex items-center justify-center">
              <Logo size={48} showText={false} variant="color" />
            </span>
            <span
              className={`font-sans font-semibold text-base tracking-tight text-zinc-950 dark:text-zinc-50 whitespace-nowrap transition-all ${
                expanded
                  ? 'opacity-100 translate-x-0 duration-200 delay-75'
                  : 'opacity-0 -translate-x-1 duration-150 pointer-events-none'
              }`}
            >
              LIPAI
            </span>
          </Link>
        </div>

        {/* Navigation Links (icons stay permanently anchored; labels fade in) */}
        <nav className="flex-grow py-4 overflow-y-auto overflow-x-hidden flex flex-col gap-0.5 scrollbar-thin">
          {navItems.map((item) => {
            const hasChildren = Boolean(item.items && item.items.length > 0);
            const isGroupActive = item.basePath
              ? location.pathname.startsWith(item.basePath)
              : location.pathname === item.path;
            const isExpanded =
              desktopExpandedGroup === item.label ||
              (desktopExpandedGroup === null && isGroupActive);

            return (
              <div key={item.label} className="flex flex-col w-full">
                {hasChildren ? (
                  <button
                    type="button"
                    onClick={() => handleGroupToggle(item.label, isExpanded)}
                    title={!expanded ? item.label : undefined}
                    aria-expanded={expanded ? isExpanded : undefined}
                    className={`
                      relative w-full h-11 flex items-center font-sans text-sm select-none transition-colors duration-150 cursor-pointer
                      ${
                        isGroupActive
                          ? 'text-primary dark:text-primary-bright bg-primary/8 dark:bg-primary/15 font-semibold'
                          : 'text-zinc-600 dark:text-zinc-400 hover:bg-surface-light dark:hover:bg-card-dark-hover hover:text-primary dark:hover:text-zinc-100 font-normal'
                      }
                    `}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 bottom-0 w-0.5 transition-colors ${
                        isGroupActive ? 'bg-primary dark:bg-primary-bright' : 'bg-transparent'
                      }`}
                    />
                    <span className="w-[79px] shrink-0 flex items-center justify-center">
                      <Icon name={item.icon} size={19} className="shrink-0" />
                    </span>
                    <span
                      className={`flex-1 min-w-0 pr-4 flex items-center justify-between gap-2 whitespace-nowrap transition-all ${
                        expanded
                          ? 'opacity-100 translate-x-0 duration-200 delay-75'
                          : 'opacity-0 -translate-x-1 duration-150 pointer-events-none'
                      }`}
                    >
                      <span className="truncate text-left">{item.label}</span>
                      <Icon
                        name="chevron-down"
                        size={14}
                        className={`opacity-60 transition-transform duration-200 shrink-0 ${
                          isExpanded ? 'rotate-180 text-primary dark:text-primary-bright opacity-100' : ''
                        }`}
                      />
                    </span>
                  </button>
                ) : (
                  <NavLink
                    to={item.path || '/'}
                    title={!expanded ? item.label : undefined}
                    className={({ isActive }) => `
                      relative w-full h-11 flex items-center font-sans text-sm select-none transition-colors duration-150
                      ${
                        isActive
                          ? 'text-primary dark:text-primary-bright bg-primary/8 dark:bg-primary/15 font-semibold'
                          : 'text-zinc-600 dark:text-zinc-400 hover:bg-surface-light dark:hover:bg-card-dark-hover hover:text-primary dark:hover:text-zinc-100 font-normal'
                      }
                    `}
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 top-0 bottom-0 w-0.5 transition-colors ${
                            isActive ? 'bg-primary dark:bg-primary-bright' : 'bg-transparent'
                          }`}
                        />
                        <span className="w-[79px] shrink-0 flex items-center justify-center">
                          <Icon name={item.icon} size={19} className="shrink-0" />
                        </span>
                        <span
                          className={`flex-1 min-w-0 pr-4 flex items-center whitespace-nowrap transition-all ${
                            expanded
                              ? 'opacity-100 translate-x-0 duration-200 delay-75'
                              : 'opacity-0 -translate-x-1 duration-150 pointer-events-none'
                          }`}
                        >
                          <span className="truncate text-left">{item.label}</span>
                        </span>
                      </>
                    )}
                  </NavLink>
                )}

                {/* Smooth CSS grid-rows accordion for sub-links */}
                {hasChildren && (
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      expanded && isExpanded
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="ml-[39px] pl-[40px] pr-3 py-1 border-l border-border-light dark:border-border-dark flex flex-col gap-0.5">
                        {item.items?.map((sub) => (
                          <NavLink
                            key={sub.path}
                            to={sub.path}
                            tabIndex={expanded && isExpanded ? 0 : -1}
                            className={({ isActive: isSubActive }) => `
                              block py-1.5 px-2 font-sans text-xs whitespace-nowrap transition-colors duration-150
                              ${
                                isSubActive
                                  ? 'text-primary dark:text-primary-bright font-semibold bg-primary/8 dark:bg-primary/15'
                                  : 'text-zinc-500 dark:text-zinc-400 hover:bg-surface-light dark:hover:bg-card-dark-hover hover:text-zinc-950 dark:hover:text-zinc-100'
                              }
                            `}
                          >
                            {sub.name}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom Theme Toggle (permanently anchored on the 79px rail, height aligned with Footer) */}
        <div className="h-14 border-t border-border-light-strong dark:border-border-dark-strong shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="w-full h-full flex items-center text-zinc-600 hover:text-primary hover:bg-surface-light dark:text-zinc-400 dark:hover:text-primary-bright dark:hover:bg-card-dark-hover cursor-pointer transition-colors"
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            aria-label="Toggle dark mode theme"
          >
            <span className="w-[79px] shrink-0 flex items-center justify-center">
              <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} className="shrink-0" />
            </span>
            <span
              className={`pr-4 font-sans text-xs font-medium whitespace-nowrap transition-all ${
                expanded
                  ? 'opacity-100 translate-x-0 duration-200 delay-75'
                  : 'opacity-0 -translate-x-1 duration-150 pointer-events-none'
              }`}
            >
              {theme === 'light' ? 'Dark mode' : 'Light mode'}
            </span>
          </button>
        </div>
      </aside>

      {/* =================================================================== */}
      {/* MOBILE TOP BAR (< lg)                                               */}
      {/* =================================================================== */}
      <header className="lg:hidden sticky top-0 z-50 bg-card-light/95 dark:bg-surface-dark/95 backdrop-blur-xl border-b border-border-light-strong dark:border-border-dark-strong transition-all duration-300 h-20 w-full flex items-center justify-between px-6 shrink-0">
        <Link to="/" className="flex items-center shrink-0" aria-label="LIPAI Home">
          <Logo size={48} showText={false} variant="color" />
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2.5 border border-border-light dark:border-border-dark text-zinc-600 dark:text-zinc-400 hover:bg-surface-light dark:hover:bg-card-dark-hover transition-all duration-200 cursor-pointer"
            aria-label="Toggle dark mode theme"
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
          </button>

          <button
            type="button"
            onClick={() => setMobileDrawerOpen((prev) => !prev)}
            className="p-2.5 border border-border-light dark:border-border-dark text-zinc-700 dark:text-zinc-300 hover:bg-surface-light dark:hover:bg-card-dark-hover transition-all duration-200 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <Icon name={mobileDrawerOpen ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`
          fixed top-20 left-0 w-full h-[calc(100vh-80px)] bg-card-light dark:bg-surface-dark border-t border-border-light-strong dark:border-border-dark-strong z-40 p-6 flex flex-col gap-3 overflow-y-auto transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden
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
                className="flex flex-col border border-border-light dark:border-border-dark overflow-hidden bg-surface-light dark:bg-card-dark"
              >
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpandedGroup((prev) => (prev === entry.label ? null : entry.label))
                  }
                  className={`
                    w-full py-3.5 px-4 font-sans font-semibold text-sm flex items-center justify-between cursor-pointer transition-all duration-150
                    ${isGroupActive ? 'text-primary dark:text-primary-bright' : 'text-zinc-800 dark:text-zinc-200'}
                  `}
                >
                  <span className="flex items-center gap-3">
                    <Icon name={entry.icon} size={17} className="shrink-0" />
                    <span>{entry.label}</span>
                  </span>
                  <Icon
                    name="chevron-down"
                    size={16}
                    className={`opacity-70 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-primary dark:text-primary-bright' : ''
                    }`}
                  />
                </button>

                <div
                  className={`
                    transition-all duration-300 ease-in-out overflow-hidden
                    ${
                      isExpanded
                        ? 'max-h-[300px] border-t border-border-light dark:border-border-dark bg-card-light dark:bg-bg-dark p-2'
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
                                ? 'bg-primary/8 dark:bg-primary/15 text-primary dark:text-primary-bright font-semibold'
                                : 'text-zinc-600 dark:text-zinc-400 hover:bg-surface-light dark:hover:bg-card-dark-hover hover:text-primary dark:hover:text-zinc-100'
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
                flex items-center gap-3 w-full py-3.5 px-4 font-sans font-semibold text-sm border border-border-light dark:border-border-dark transition-all duration-150
                ${
                  isActive
                    ? 'text-primary dark:text-primary-bright bg-primary/8 dark:bg-primary/15 border-primary/30 dark:border-primary/40'
                    : 'text-zinc-800 dark:text-zinc-200 bg-surface-light dark:bg-card-dark hover:bg-zinc-200/70 dark:hover:bg-card-dark-hover'
                }
              `}
            >
              <Icon name={entry.icon} size={17} className="shrink-0" />
              <span>{entry.label}</span>
            </NavLink>
          );
        })}
      </div>
    </>
  );
};
