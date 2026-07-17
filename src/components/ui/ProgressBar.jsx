import React from 'react';

export default function ProgressBar({
  value = 0,
  color = 'bg-blue-500',
  label,
  showValue = false,
  className = '',
}) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={className}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1">
          {label && <span className="text-xs text-gray-600">{label}</span>}
          {showValue && (
            <span className="text-xs font-semibold text-gray-700">
              {clampedValue}%
            </span>
          )}
        </div>
      )}
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${color}`}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
}
