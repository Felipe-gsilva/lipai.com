import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { Logo } from '../atoms/Logo';
import { Icon, type IconType } from '../atoms/Icon';
import { Button } from '../atoms/Button';

export interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('lipai-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'light';
  });

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileExpandedGroup, setMobileExpandedGroup] = useState<string | null>(null);
  const [desktopExpandedGroup, setDesktopExpandedGroup] = useState<string | null>(null);
  
  const location = useLocation();

  // Reset responsive expanders on route transition
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- Close responsive UI on route changes. */
    setMobileDrawerOpen(false);
    setMobileExpandedGroup(null);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [location.pathname]);

  // Sync dark theme values on document tree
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

  const navItems = [
    {
      label: 'Home',
      path: '/',
      icon: 'home' as IconType,
      isEnd: true,
    },
    {
      label: 'About Us',
      basePath: '/about-us',
      icon: 'users' as IconType,
      items: [
        { name: 'History', path: '/about-us/history' },
        { name: 'Team', path: '/about-us/team' },
        { name: 'Teaching', path: '/about-us/teaching' },
        { name: 'Awards', path: '/about-us/awards' },
      ],
    },
    {
      label: 'Research Core',
      basePath: '/research',
      icon: 'microscope' as IconType,
      items: [
        { name: 'Research Lines', path: '/research/lines' },
        { name: 'Active Projects', path: '/research/projects' },
        { name: 'Repository', path: '/research/repository' },
      ],
    },
    {
      label: 'Publications',
      basePath: '/publications',
      icon: 'book' as IconType,
      items: [
        { name: 'Articles & Journals', path: '/publications/journals' },
        { name: 'Conference Papers', path: '/publications/conferences' },
        { name: 'Books & Chapters', path: '/publications/books' },
        { name: 'Presentations & Talks', path: '/publications/talks' },
      ],
    },
    {
      label: 'News & Events',
      basePath: '/news',
      icon: 'calendar' as IconType,
      items: [
        { name: 'News & Alerts', path: '/news/announcements' },
        { name: 'Conferences & Events', path: '/news/participations' },
      ],
    },
    {
      label: 'Join Us',
      basePath: '/join-us',
      icon: 'mail' as IconType,
      items: [
        { name: 'Candidate Guidelines', path: '/join-us/information' },
        { name: 'Open Positions', path: '/join-us/openings' },
        { name: 'Contact Form', path: '/join-us/contact' },
      ],
    },
  ];

  const handleGroupToggle = (label: string) => {
    // If collapsed, clicking a nested category expands the sidebar first!
    if (collapsed) {
      onToggle();
      setDesktopExpandedGroup(label);
      return;
    }
    setDesktopExpandedGroup(prev => (prev === label ? null : label));
  };

  return (
    <>
      {/* ========================================================================= */}
      {/* DESKTOP SIDEBAR (Visible on lg screens, fixed to the left viewport boundary) */}
      {/* ========================================================================= */}
      <aside className={`
        hidden lg:flex fixed top-0 left-0 h-screen bg-white dark:bg-card-dark border-r border-slate-200/80 dark:border-border-dark flex-col justify-between transition-all duration-300 z-50
        ${collapsed ? 'w-20' : 'w-64'}
      `}>
        
        {/* Sidebar Header: Dark Logo & Branding Text + Icon Actions */}
        <div className={`
          relative border-b border-slate-100 dark:border-border-dark shrink-0 overflow-hidden transition-all duration-300
          ${collapsed ? 'h-40' : 'h-20'}
        `}>
          {/* Logo container */}
          <div className={`
            absolute transition-all duration-300 flex items-center
            ${collapsed 
              ? 'left-5 top-3 w-10 h-10 justify-center' 
              : 'left-6 top-5 w-28 h-10 justify-start'}
          `}>
            <Link to="/" className="flex items-center shrink-0">
              <Logo size={collapsed ? 36 : 40} showText={!collapsed} variant="dark" />
            </Link>
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`
              absolute transition-all duration-300 w-10 h-10 flex items-center justify-center rounded-xl text-slate-500 hover:text-primary hover:bg-slate-100 dark:text-slate-400 dark:hover:text-primary dark:hover:bg-slate-800 cursor-pointer border border-transparent dark:border-border-dark
              ${collapsed ? 'left-5 top-[60px]' : 'left-[144px] top-5'}
            `}
            title="Toggle theme"
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} className="shrink-0" />
          </button>

          {/* Collapse/Expand Chevron Button */}
          <button
            onClick={onToggle}
            className={`
              absolute transition-all duration-300 w-10 h-10 flex items-center justify-center rounded-xl text-slate-500 hover:text-primary hover:bg-slate-100 dark:text-slate-400 dark:hover:text-primary dark:hover:bg-slate-800 cursor-pointer border border-transparent dark:border-border-dark bg-slate-50 dark:bg-slate-800/40
              ${collapsed ? 'left-5 top-[108px]' : 'left-[192px] top-5'}
            `}
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            <Icon 
              name="chevron-right" 
              size={18} 
              className={`transition-transform duration-300 ${collapsed ? '' : 'rotate-180'}`} 
            />
          </button>
        </div>

        {/* Navigation links list */}
        <nav className="flex-grow py-6 px-3 overflow-y-auto overflow-x-hidden flex flex-col gap-1.5 scrollbar-thin">
          {navItems.map((item, idx) => {
            const hasChildren = !!item.items;
            const isGroupActive = item.basePath ? location.pathname.startsWith(item.basePath) : location.pathname === item.path;
            const isExpanded = desktopExpandedGroup === item.label;

            return (
              <div key={idx} className="flex flex-col gap-1 w-full">
                {/* Primary Nav Item trigger */}
                {hasChildren ? (
                  <button
                    onClick={() => handleGroupToggle(item.label)}
                    className={`
                      w-full flex items-center justify-between rounded-xl font-sans font-bold text-sm select-none transition-all duration-300 cursor-pointer p-2.5
                      ${isGroupActive 
                        ? 'text-primary bg-primary/6 dark:bg-primary/10' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-primary dark:hover:text-primary'}
                    `}
                  >
                    <div className="flex items-center shrink-0">
                      <div className="flex items-center justify-center shrink-0 w-9 transition-all duration-300">
                        <Icon name={item.icon} size={20} className="shrink-0" />
                      </div>
                      <span className={`transition-all duration-300 overflow-hidden whitespace-nowrap text-left ${collapsed ? 'max-w-0 opacity-0 ml-0' : 'max-w-xs opacity-100 ml-3'}`}>
                        {item.label}
                      </span>
                    </div>
                    <div className={`flex items-center justify-center transition-all duration-300 ${collapsed ? 'max-w-0 opacity-0 scale-0' : 'max-w-4 opacity-70 scale-100'}`}>
                      <Icon 
                        name="chevron-down" 
                        size={16} 
                        className={`transition-transform duration-200 ${isExpanded ? 'rotate-180 text-primary' : ''}`} 
                      />
                    </div>
                  </button>
                ) : (
                  <NavLink
                    to={item.path || ''}
                    end={item.isEnd}
                    className={({ isActive }) => `
                      flex items-center rounded-xl font-sans font-bold text-sm transition-all duration-300 p-2.5
                      ${isActive 
                        ? 'text-primary bg-primary/6 dark:bg-primary/10' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-primary dark:hover:text-primary'}
                    `}
                  >
                    <div className="flex items-center shrink-0">
                      <div className="flex items-center justify-center shrink-0 w-9 transition-all duration-300">
                        <Icon name={item.icon} size={20} className="shrink-0" />
                      </div>
                      <span className={`transition-all duration-300 overflow-hidden whitespace-nowrap text-left ${collapsed ? 'max-w-0 opacity-0 ml-0' : 'max-w-xs opacity-100 ml-3'}`}>
                        {item.label}
                      </span>
                    </div>
                  </NavLink>
                )}

                {/* Sub-links nested accordion (transitioned out when collapsed) */}
                {hasChildren && (
                  <div className={`
                    transition-all duration-300 ease-in-out overflow-hidden ml-11 flex flex-col gap-0.5
                    ${!collapsed && isExpanded ? 'max-h-64 py-1 opacity-100' : 'max-h-0 py-0 opacity-0'}
                  `}>
                    {item.items?.map((sub, sIdx) => (
                      <NavLink
                        key={sIdx}
                        to={sub.path}
                        className={({ isActive: isSubActive }) => `
                          block px-3 py-2.5 rounded-lg font-sans font-semibold text-xs transition-all duration-150
                          ${isSubActive 
                            ? 'bg-primary/5 dark:bg-primary/10 text-primary font-extrabold' 
                            : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-primary dark:hover:text-primary hover:pl-4'}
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

      </aside>

      {/* ========================================================================= */}
      {/* MOBILE TOP NAVIGATION BAR (Visible on screens < lg, floats at top center) */}
      {/* ========================================================================= */}
      <header className="lg:hidden sticky top-0 z-50 bg-white/80 dark:bg-bg-dark/85 backdrop-blur-xl border-b border-slate-200 dark:border-border-dark transition-all duration-300 h-20 w-full flex items-center justify-between px-6 shrink-0">
        {/* Brand Logo (Uses dark version matching sitemaps style) */}
        <Link to="/" className="flex items-center shrink-0">
          <Logo size={38} showText={true} variant="dark" />
        </Link>

        {/* Action button controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-border-dark text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer"
            aria-label="Toggle dark mode theme"
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
          </button>

          <button
            onClick={() => setMobileDrawerOpen(prev => !prev)}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-border-dark text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer"
            aria-label="Toggle mobile drawer sitemap"
          >
            <Icon name={mobileDrawerOpen ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </header>

      {/* Mobile sitemap drawer */}
      <div className={`
        fixed top-20 left-0 w-full h-[calc(100vh-80px)] bg-white dark:bg-card-dark border-t border-slate-200 dark:border-border-dark z-45 p-6 flex flex-col gap-4 overflow-y-auto transition-transform duration-300 lg:hidden
        ${mobileDrawerOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col gap-3">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `
              block w-full py-3 px-4 font-sans font-bold text-base rounded-xl transition-all duration-150
              ${isActive 
                ? 'text-primary bg-primary/5 dark:bg-primary/10' 
                : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'}
            `}
          >
            Home
          </NavLink>

          {navItems.slice(1).map((group, groupIdx) => {
            const isExpanded = mobileExpandedGroup === group.label;
            const isGroupActive = group.basePath ? location.pathname.startsWith(group.basePath) : false;
            
            return (
              <div key={groupIdx} className="flex flex-col border border-slate-100 dark:border-slate-800/80 rounded-xl overflow-hidden bg-slate-50/50 dark:bg-bg-dark/40">
                <button
                  onClick={() => setMobileExpandedGroup(prev => (prev === group.label ? null : group.label))}
                  className={`
                    w-full py-3.5 px-4 font-sans font-bold text-sm flex items-center justify-between cursor-pointer transition-all duration-150
                    ${isGroupActive ? 'text-primary' : 'text-slate-800 dark:text-slate-200'}
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Icon name={group.icon} size={18} />
                    <span>{group.label}</span>
                  </div>
                  <Icon 
                    name="chevron-down" 
                    size={16} 
                    className={`opacity-70 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-primary' : ''}`} 
                  />
                </button>

                <div className={`
                  transition-all duration-300 ease-in-out overflow-hidden
                  ${isExpanded ? 'max-h-[300px] border-t border-slate-100 dark:border-slate-800/80 bg-white dark:bg-card-dark p-2' : 'max-h-0'}
                `}>
                  <ul className="flex flex-col gap-1">
                    {group.items?.map((item, itemIdx) => (
                      <li key={itemIdx}>
                        <NavLink
                          to={item.path}
                          className={({ isActive: isSubActive }) => `
                            block w-full py-2.5 px-3 rounded-lg font-sans font-medium text-xs transition-all duration-150
                            ${isSubActive 
                              ? 'bg-primary/5 dark:bg-primary/10 text-primary font-bold' 
                              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-bg-dark/40 hover:text-primary dark:hover:text-primary'}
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
          })}
        </div>

        <div className="mt-auto pb-6">
          <Link to="/join-us/contact" className="block w-full">
            <Button variant="primary" size="lg" className="w-full shrink-0" icon={<Icon name="chevron-right" size={16} />}>
              Get in Touch
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
};
