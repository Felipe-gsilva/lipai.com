import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'accent' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  className = '',
  ...props
}) => {
  // Compute classes based on styling properties
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary hover:bg-primary-hover text-white border border-primary hover:border-primary-hover focus:ring-primary/50';
      case 'secondary':
        return 'bg-card-light dark:bg-card-dark text-zinc-900 dark:text-zinc-100 border border-border-light-strong dark:border-border-dark-strong hover:bg-surface-light dark:hover:bg-card-dark-hover hover:border-zinc-400 dark:hover:border-zinc-500 focus:ring-zinc-400';
      case 'tertiary':
        return 'bg-tertiary hover:bg-tertiary-hover text-white border border-tertiary focus:ring-tertiary/50';
      case 'accent':
        return 'bg-accent hover:bg-accent-hover text-zinc-950 border border-accent focus:ring-accent/50';
      case 'outline':
        return 'bg-transparent border border-primary dark:border-primary-bright text-primary dark:text-primary-bright hover:bg-primary/8 dark:hover:bg-primary/15 focus:ring-primary/50';
      case 'ghost':
        return 'bg-transparent text-zinc-600 dark:text-zinc-400 hover:bg-surface-light dark:hover:bg-card-dark-hover hover:text-primary dark:hover:text-primary-bright';
      default:
        return '';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-xs font-semibold rounded-none';
      case 'lg':
        return 'px-7 py-3.5 text-base font-bold rounded-none';
      case 'md':
      default:
        return 'px-5 py-2.5 text-sm font-semibold rounded-none';
    }
  };

  const buttonClasses = `
    inline-flex items-center justify-center gap-2 
    font-sans cursor-pointer select-none outline-none 
    transition-all duration-200 cubic-bezier(0.4, 0, 0.2, 1)
    focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-bg-dark
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none
    ${getVariantClasses()} 
    ${getSizeClasses()} 
    ${className}
  `.trim();

  return (
    <button className={buttonClasses} {...props}>
      {icon && iconPosition === 'left' && <span className="flex items-center shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="flex items-center shrink-0">{icon}</span>}
    </button>
  );
};
