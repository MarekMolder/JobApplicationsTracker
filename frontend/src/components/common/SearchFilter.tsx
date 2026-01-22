import { Search, X } from 'lucide-react';

interface SearchFilterProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

/**
 * Search component with Japanese-inspired design
 */
export const SearchFilter = ({
  searchValue,
  onSearchChange,
  placeholder = 'Search...',
  className = '',
}: SearchFilterProps) => {
  const handleClear = () => {
    onSearchChange('');
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-pink-300" />
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2.5 border border-gray-200/60 rounded-xl bg-white/90 backdrop-blur-sm text-gray-900 placeholder:text-gray-400/70 focus:outline-none focus:ring-2 focus:ring-pink-300/50 focus:border-pink-300/70 transition-all duration-300 shadow-sm hover:shadow-md"
        />
        {searchValue && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-pink-500 rounded-lg hover:bg-pink-50/50 transition-all duration-300"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
