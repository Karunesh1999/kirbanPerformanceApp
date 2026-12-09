import React from 'react';
import { AlertCircle, PackageOpen } from 'lucide-react';
import { PrimaryButton } from './Buttons';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E7E7E7] bg-white px-6 py-12 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F8F8F8] text-[#707070]">
        {icon ?? <PackageOpen className="h-6 w-6" />}
      </div>
      <h3 className="text-base font-semibold text-[#202124]">{title}</h3>
      <p className="mt-1 max-w-xs text-sm text-[#707070]">{description}</p>
      {actionLabel && onAction && (
        <PrimaryButton className="mt-5" size="sm" onClick={onAction}>
          {actionLabel}
        </PrimaryButton>
      )}
    </div>
  );
};

export const ErrorState: React.FC<{
  title?: string;
  message: string;
  onRetry?: () => void;
}> = ({ title = 'Something went wrong', message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#C9232D]/20 bg-white px-6 py-10 text-center">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#C9232D]/10 text-[#C9232D]">
        <AlertCircle className="h-5 w-5" />
      </div>
      <h3 className="text-base font-semibold text-[#202124]">{title}</h3>
      <p className="mt-1 max-w-xs text-sm text-[#707070]">{message}</p>
      {onRetry && (
        <PrimaryButton className="mt-4" size="sm" onClick={onRetry}>
          Try Again
        </PrimaryButton>
      )}
    </div>
  );
};

export const LoadingSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="animate-pulse rounded-2xl border border-[#E7E7E7] bg-white p-3"
        >
          <div className="aspect-square w-full rounded-xl bg-[#F8F8F8]" />
          <div className="mt-3 h-3 w-1/2 rounded bg-[#E7E7E7]" />
          <div className="mt-2 h-4 w-full rounded bg-[#E7E7E7]" />
          <div className="mt-2 h-4 w-1/3 rounded bg-[#E7E7E7]" />
        </div>
      ))}
    </div>
  );
};
