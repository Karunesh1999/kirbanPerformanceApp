import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit?: () => void;
  onFocus?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
  readOnly?: boolean;
  onClick?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onSubmit,
  onFocus,
  placeholder = 'Search parts, part #, or vehicle...',
  autoFocus = false,
  readOnly = false,
  onClick,
}) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className="relative flex items-center"
    >
      <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#707070]" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        onClick={onClick}
        readOnly={readOnly}
        autoFocus={autoFocus}
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border border-[#E7E7E7] bg-white pl-10 pr-9 text-sm text-[#202124] placeholder:text-[#707070] focus:border-[#C9232D] focus:outline-none"
      />
      {value && !readOnly && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 flex h-6 w-6 items-center justify-center rounded-full text-[#707070] hover:bg-[#F8F8F8]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </form>
  );
};
