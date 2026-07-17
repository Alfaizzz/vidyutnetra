import React from 'react';

export default function KpiCard({
  icon,
  iconBg = 'bg-blue-100',
  iconColor = 'text-blue-600',
  title,
  value,
  unit,
  trend,
  subtitle,
  sparkline,
  className = '',
}) {
  const trendUp = trend?.direction === 'up';
  const trendColor = trendUp ? 'text-green-600' : 'text-red-500';

  return (
    <div className={`bg-white rounded-xl shadow-sm p-5 ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${iconBg} ${iconColor}`}
            >
              {icon}
            </div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              {title}
            </span>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-gray-900">{value}</span>
            {unit && <span className="text-sm text-gray-500">{unit}</span>}
          </div>

          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span className={`text-sm font-semibold ${trendColor}`}>
                {trendUp ? '▲' : '▼'} {trend.value}
              </span>
              {subtitle && (
                <span className="text-xs text-gray-400 ml-1">{subtitle}</span>
              )}
            </div>
          )}

          {!trend && subtitle && (
            <p className="text-xs text-gray-400 mt-2">{subtitle}</p>
          )}
        </div>

        {sparkline && (
          <div className="ml-4 flex-shrink-0">{sparkline}</div>
        )}
      </div>
    </div>
  );
}
