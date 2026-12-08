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
        return 'bg-gradient-to-r from-primary to-secondary text-white shadow-md hover:shadow-primary/20 hover:-translate-y-0.5 active:scale-96 focus:ring-primary/50';
      case 'secondary':
        return 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 hover:-translate-y-0.5 active:scale-96 focus:ring-slate-300';
      case 'tertiary':
        return 'bg-gradient-to-r from-tertiary to-primary text-white shadow-md hover:shadow-tertiary/20 hover:-translate-y-0.5 active:scale-96 focus:ring-tertiary/50';
      case 'accent':
        return 'bg-gradient-to-r from-accent to-orange-600 text-white shadow-md hover:shadow-accent/20 hover:-translate-y-0.5 active:scale-96 focus:ring-accent/50';
      case 'outline':
        return 'bg-transparent border-2 border-primary text-primary hover:bg-primary/5 hover:-translate-y-0.5 active:scale-96 focus:ring-primary/50';
      case 'ghost':
        return 'bg-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary active:scale-98';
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
