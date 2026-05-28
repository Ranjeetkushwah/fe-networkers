import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'brand' | 'green' | 'blue' | 'purple' | 'yellow' | 'gray';
  size?: 'sm' | 'md';
  uppercase?: boolean;
  children: React.ReactNode;
}

export default function Badge({
  variant = 'gray',
  size = 'md',
  uppercase = true,
  className = '',
  children,
  ...props
}: BadgeProps) {
  // Base styles matching visual specifications
  const baseClass = 'inline-flex items-center justify-center font-bold rounded-full border leading-none';
  
  // Size classes
  const sizeClasses = {
    sm: 'text-[8.5px] px-2 py-0.5 tracking-wider',
    md: 'text-[9.5px] px-2.5 py-0.75 tracking-wider',
  };

  // Color theme classes
  const variantClasses = {
    brand: 'bg-red-50 text-brand border-red-100',
    green: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    purple: 'bg-purple-50 text-purple-650 border-purple-100',
    yellow: 'bg-amber-50 text-amber-600 border-amber-100',
    gray: 'bg-gray-50 text-gray-500 border-gray-150',
  };

  return (
    <span
      className={`
        ${baseClass} 
        ${sizeClasses[size]} 
        ${variantClasses[variant]} 
        ${uppercase ? 'uppercase' : ''} 
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
}
