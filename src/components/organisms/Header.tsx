import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { Logo } from '../atoms/Logo';
import { Icon } from '../atoms/Icon';
import { DropdownMenu } from '../molecules/DropdownMenu';
import { Button } from '../atoms/Button';

export const Header: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('lipai-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'light';
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedGroup, setMobileExpandedGroup] = useState<string | null>(null);
  const location = useLocation();

  // Close mobile menu on page shift
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- Close responsive UI on route changes. */
    setMobileMenuOpen(false);
    setMobileExpandedGroup(null);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [location.pathname]);

  // Synchronize themes on system environment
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

  // Nav menus matching routing rules
  const menuGroups = [
    {
      label: 'About Us',
      basePath: '/about-us',
      items: [
        { name: 'History', path: '/about-us/history' },
        { name: 'Team', path: '/about-us/team' },
        { name: 'Teaching', path: '/about-us/teaching' },
        { name: 'Awards', path: '/about-us/awards' },
      ],
    },
    {
      label: 'Research & Projects',
      basePath: '/research',
      items: [
        { name: 'Research Lines', path: '/research/lines' },
        { name: 'Active Projects', path: '/research/projects' },
        { name: 'Repository', path: '/research/repository' },
      ],
    },
    {
      label: 'Publications',
      basePath: '/publications',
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
      items: [
        { name: 'News & Alerts', path: '/news/announcements' },
        { name: 'Conferences & Events', path: '/news/participations' },
      ],
    },
    {
      label: 'Join Us',
      basePath: '/join-us',
      items: [
        { name: 'Information for Candidates', path: '/join-us/information' },
        { name: 'Open Positions', path: '/join-us/openings' },
        { name: 'Contact Form', path: '/join-us/contact' },
      ],
    },
  ];

  const toggleMobileGroup = (groupLabel: string) => {
    setMobileExpandedGroup(prev => (prev === groupLabel ? null : groupLabel));
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-bg-dark/85 backdrop-blur-xl border-b border-slate-200 dark:border-border-dark transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo Link */}
        <Link to="/" className="flex items-center shrink-0">
          <Logo size={42} showText={true} />
        </Link>

        {/* Desktop Links (Left Aligned next to Logo) */}
        <nav className="hidden lg:flex items-center gap-2 h-full ml-10 flex-grow">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `
              px-4 py-2 font-sans font-semibold text-sm rounded-lg transition-all duration-200
              ${isActive 
                ? 'text-primary bg-primary/6 dark:bg-primary/10 font-bold' 
                : 'text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800/80'}
            `}
          >
            Home
          </NavLink>

          {menuGroups.map((group, idx) => (
            <DropdownMenu
              key={idx}
              label={group.label}
              basePath={group.basePath}
              items={group.items}
            />
          ))}
        </nav>

        {/* Action Widgets (Theme switch, Mobile hamburger) */}
        <div className="flex items-center gap-4">
          {/* Light/Dark Toggle Switch */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-border-dark text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer"
            aria-label="Toggle dark mode theme"
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
          </button>

          {/* Contact Direct CTA Button (Desktop only) */}
          <Link to="/join-us/contact" className="hidden sm:inline-block shrink-0">
            <Button variant="primary" size="sm" icon={<Icon name="chevron-right" size={14} />}>
              Get in Touch
            </Button>
          </Link>

          {/* Hamburger Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="lg:hidden p-2.5 rounded-xl border border-slate-200 dark:border-border-dark text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <Icon name={mobileMenuOpen ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Sliding Drawer Menu */}
      <div className={`
        fixed top-20 left-0 w-full h-[calc(100vh-80px)] bg-white dark:bg-card-dark border-t border-slate-200 dark:border-border-dark z-45 p-6 flex flex-col gap-5 overflow-y-auto transition-transform duration-300 lg:hidden
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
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

          {menuGroups.map((group, groupIdx) => {
            const isExpanded = mobileExpandedGroup === group.label;
            const isGroupActive = location.pathname.startsWith(group.basePath);
            
            return (
              <div key={groupIdx} className="flex flex-col border border-slate-100 dark:border-slate-800/80 rounded-xl overflow-hidden bg-slate-50/50 dark:bg-bg-dark/40">
                {/* Mobile Group Toggle Title */}
                <button
                  onClick={() => toggleMobileGroup(group.label)}
                  className={`
                    w-full py-3.5 px-4 font-sans font-bold text-sm flex items-center justify-between cursor-pointer transition-all duration-150
                    ${isGroupActive ? 'text-primary' : 'text-slate-800 dark:text-slate-200'}
                  `}
                >
                  <span>{group.label}</span>
                  <Icon 
                    name="chevron-down" 
                    size={16} 
                    className={`opacity-70 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-primary' : ''}`} 
                  />
                </button>

                {/* Dropdown Items Accordion */}
                <div className={`
                  transition-all duration-300 ease-in-out overflow-hidden
                  ${isExpanded ? 'max-h-[300px] border-t border-slate-100 dark:border-slate-800/80 bg-white dark:bg-card-dark p-2' : 'max-h-0'}
                `}>
                  <ul className="flex flex-col gap-1">
                    {group.items.map((item, itemIdx) => (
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

        {/* mobile call to action button */}
        <div className="mt-auto pb-6">
          <Link to="/join-us/contact" className="block w-full">
            <Button variant="primary" size="lg" className="w-full shrink-0" icon={<Icon name="chevron-right" size={16} />}>
              Get in Touch
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};
