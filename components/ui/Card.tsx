import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'xs' | 'sm' | 'md';
  interactive?: boolean;
  border?: boolean;
  children: React.ReactNode;
}

export default function Card({
  padding = 'md',
  shadow = 'sm',
  interactive = false,
  border = true,
  className = '',
  children,
  ...props
}: CardProps) {
  // Base classes for cards in our design system
  const baseClass = 'bg-white rounded-2xl overflow-hidden transition-all duration-200';
  
  // Border condition
  const borderClass = border ? 'border border-gray-200' : '';

  // Padding levels
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-4.5',
    lg: 'p-5.5',
  };

  // Shadow variations
  const shadowClasses = {
    none: 'shadow-none',
    xs: 'shadow-3xs hover:shadow-2xs',
    sm: 'shadow-sm',
    md: 'shadow-md',
  };

  // Hover transitions
  const interactiveClass = interactive 
    ? 'hover:border-brand/25 hover:shadow-xs hover:scale-[1.005]' 
    : '';

  return (
    <div
      className={`
        ${baseClass} 
        ${borderClass} 
        ${paddingClasses[padding]} 
        ${shadowClasses[shadow]} 
        ${interactiveClass} 
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
