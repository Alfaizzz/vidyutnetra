import React from 'react';

const statusStyles = {
  active: 'bg-green-100 text-green-700',
  resolved: 'bg-green-100 text-green-700',
  investigation: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
  medium: 'bg-orange-100 text-orange-700',
  low: 'bg-blue-100 text-blue-700',
  critical: 'bg-red-200 text-red-800',
  online: 'bg-green-100 text-green-700',
  offline: 'bg-gray-100 text-gray-600',
  away: 'bg-yellow-100 text-yellow-700',
  inactive: 'bg-gray-100 text-gray-500',
};

export default function StatusBadge({ status, className = '' }) {
  const style = statusStyles[status] || 'bg-gray-100 text-gray-600';

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase ${style} ${className}`}
    >
      {status}
    </span>
  );
}
