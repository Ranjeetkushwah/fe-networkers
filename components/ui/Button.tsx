import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'green-outline' | 'disabled';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  fullWidth?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  iconPosition?: 'left' | 'right';
  children?: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  icon: Icon,
  iconPosition = 'left',
  className = '',
  disabled,
  children,
  ...props
}: ButtonProps) {
  // Base classes for premium styling & micro-animations
  let baseClass = 'inline-flex items-center justify-center font-bold transition-all select-none border focus:outline-none focus:ring-2 focus:ring-brand/10';

  // Size variations
  const sizeClasses = {
    sm: 'h-8 px-3 rounded-lg text-[11px] gap-1.5',
    md: 'h-9 px-4 rounded-xl text-xs gap-2',
    lg: 'h-10 px-5 rounded-xl text-xs gap-2.5',
  };

  // Variant styles
  const variantClasses = {
    primary: 'bg-brand border-brand text-white shadow-md hover:bg-brand-hover hover:border-brand-hover active:scale-98 cursor-pointer',
    secondary: 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-gray-300 transition-colors active:scale-99 cursor-pointer',
    outline: 'bg-white border-gray-200 text-gray-700 hover:border-brand hover:text-brand transition-colors active:scale-99 cursor-pointer',
    'green-outline': 'bg-white border-green-500 text-green-600 hover:bg-green-50 transition-colors active:scale-99 cursor-pointer',
    disabled: 'bg-gray-100 border-gray-150 text-gray-400 cursor-default opacity-80 pointer-events-none',
  };

  const selectedVariant = disabled || variant === 'disabled' ? 'disabled' : variant;
  const isButtonDisabled = disabled || isLoading || selectedVariant === 'disabled';

  return (
    <button
      className={`
        ${baseClass} 
        ${sizeClasses[size]} 
        ${variantClasses[selectedVariant]} 
        ${fullWidth ? 'w-full flex' : ''} 
        ${className}
      `}
      disabled={isButtonDisabled}
      {...props}
    >
      {/* Loading Spinner */}
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-1.5 h-3.5 w-3.5 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}

      {/* Left Icon */}
      {Icon && iconPosition === 'left' && !isLoading && (
        <Icon className={`h-[15px] w-[15px] flex-shrink-0`} />
      )}

      <span>{children}</span>

      {/* Right Icon */}
      {Icon && iconPosition === 'right' && !isLoading && (
        <Icon className={`h-[15px] w-[15px] flex-shrink-0`} />
      )}
    </button>
  );
}
