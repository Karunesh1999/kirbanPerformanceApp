import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  children,
  fullWidth = false,
  size = 'md',
  loading = false,
  className = '',
  disabled,
  ...props
}) => {
  const sizeClasses =
    size === 'sm'
      ? 'h-9 px-3.5 text-xs'
      : size === 'lg'
        ? 'h-12 px-6 text-base'
        : 'h-11 px-5 text-sm';

  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#C9232D] font-semibold text-white transition-colors active:scale-[0.99] hover:bg-[#A91C25] disabled:cursor-not-allowed disabled:opacity-50 ${sizeClasses} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
      )}
      {children}
    </button>
  );
};

export const SecondaryButton: React.FC<ButtonProps> = ({
  children,
  fullWidth = false,
  size = 'md',
  className = '',
  disabled,
  ...props
}) => {
  const sizeClasses =
    size === 'sm'
      ? 'h-9 px-3.5 text-xs'
      : size === 'lg'
        ? 'h-12 px-6 text-base'
        : 'h-11 px-5 text-sm';

  return (
    <button
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[#E7E7E7] bg-white font-semibold text-[#202124] transition-colors active:scale-[0.99] hover:border-[#C9232D]/40 hover:bg-[#F8F8F8] disabled:cursor-not-allowed disabled:opacity-50 ${sizeClasses} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
