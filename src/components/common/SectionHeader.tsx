import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  actionLabel = 'View all',
  actionTo,
  onAction,
}) => {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold tracking-tight text-[#202124]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 text-xs text-[#707070]">{subtitle}</p>
        )}
      </div>
      {actionTo ? (
        <Link
          to={actionTo}
          className="inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold text-[#C9232D] hover:text-[#A91C25]"
        >
          {actionLabel}
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      ) : onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold text-[#C9232D] hover:text-[#A91C25]"
        >
          {actionLabel}
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      ) : null}
    </div>
  );
};
