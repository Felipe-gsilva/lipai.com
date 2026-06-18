import React from 'react';

export interface LogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
  variant?: 'color' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({
  size = 48,
  showText = true,
  className = '',
  variant = 'color',
}) => {
  const logoSrc = variant === 'dark' ? '/lipai_01_preto 1.svg' : '/lipai_01_cor.png';

  return (
    <div
      className={`inline-flex items-center select-none ${className}`}
    >
      <img
        src={logoSrc}
        alt="LIPAI Logo"
        style={{ width: size, height: size }}
        className={`rounded-xl shrink-0 drop-shadow-sm hover:scale-105 transition-all duration-300 object-contain ${variant === 'dark' ? 'dark:invert' : ''}`}
      />

      {/* Brand Name Text for Navbar */}
      <div className={`overflow-hidden transition-all duration-300 flex items-center ${showText ? 'max-w-[150px] opacity-100 ml-3' : 'max-w-0 opacity-0 ml-0'}`}>
        <span className={`font-sans font-extrabold text-xl tracking-tight whitespace-nowrap ${variant === 'dark' ? 'text-slate-800 dark:text-slate-200' : 'text-slate-900 dark:text-slate-50'}`}>
          LIPAI
        </span>
      </div>
    </div>
  );
};
