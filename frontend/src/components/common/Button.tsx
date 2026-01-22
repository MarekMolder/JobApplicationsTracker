import type { ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  title?: string;
}

/**
 * Button component with Japanese-inspired design
 * Variants: primary (red), secondary (black), danger (red), ghost (transparent)
 */
export const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  type = 'button',
  className = '',
}: ButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 border focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm';
  
  const variants = {
    primary: 'bg-gradient-to-r from-pink-300 to-pink-400 text-white border-pink-300/50 hover:from-pink-400 hover:to-pink-500 hover:border-pink-400/70 hover:shadow-md focus:ring-pink-300/50',
    secondary: 'bg-gradient-to-r from-sky-400 to-blue-500 text-white border-sky-400/50 hover:from-sky-500 hover:to-blue-600 hover:border-sky-500/70 hover:shadow-md focus:ring-sky-300/50',
    danger: 'bg-gradient-to-r from-rose-400 to-pink-500 text-white border-rose-400/50 hover:from-rose-500 hover:to-pink-600 hover:border-rose-500/70 hover:shadow-md focus:ring-rose-300/50',
    ghost: 'bg-white/80 backdrop-blur-sm text-gray-700 border-gray-200/60 hover:bg-white hover:border-pink-200/60 hover:shadow-sm focus:ring-pink-200/50',
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-4 py-2 text-base rounded-xl',
    lg: 'px-6 py-3 text-lg rounded-2xl',
  };
  
  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClassName}
    >
      {children}
    </button>
  );
};
