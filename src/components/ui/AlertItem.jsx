import React from 'react';

const priorityStyles = {
  HIGH: {
    border: 'border-l-red-500',
    text: 'text-red-600',
    bg: 'bg-red-50',
  },
  MEDIUM: {
    border: 'border-l-orange-400',
    text: 'text-orange-600',
    bg: 'bg-orange-50',
  },
  LOW: {
    border: 'border-l-blue-500',
    text: 'text-blue-600',
    bg: 'bg-blue-50',
  },
};

export default function AlertItem({
  priority = 'LOW',
  title,
  code,
  description,
  time,
  className = '',
}) {
  const styles = priorityStyles[priority] || priorityStyles.LOW;

  return (
    <div
      className={`flex items-start justify-between border-l-4 ${styles.border} px-4 py-3 hover:bg-gray-50 transition-colors rounded-r-lg ${className}`}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-xs font-bold uppercase ${styles.text}`}>
            {priority}
          </span>
          {code && (
            <span className="text-xs text-gray-400 font-mono">{code}</span>
          )}
        </div>
        <p className="text-sm font-medium text-gray-800 truncate">{title}</p>
        {description && (
          <p className="text-xs text-gray-500 mt-0.5 truncate">{description}</p>
        )}
      </div>
      {time && (
        <span className={`text-xs font-medium whitespace-nowrap ml-4 ${styles.text}`}>
          {time}
        </span>
      )}
    </div>
  );
}
