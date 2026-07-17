import React from 'react';

export default function FilterBar({
  filters = [],
  activeFilter,
  onChange,
  className = '',
}) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {filters.map((filter) => {
        const isActive = filter.key === activeFilter;
        const color = filter.color || '#2962ff';

        return (
          <button
            key={filter.key}
            onClick={() => onChange(filter.key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer ${
              isActive
                ? 'text-white'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
            style={isActive ? { backgroundColor: color } : undefined}
          >
            {filter.icon && <span>{filter.icon}</span>}
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
