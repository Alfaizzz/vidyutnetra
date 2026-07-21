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
    <div className={`bg-white rounded-xl shadow-sm p-4 border border-gray-100 hover:shadow-md transition-all ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          {/* Icon + Title */}
          <div className="flex items-center gap-3 mb-2">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center ${iconBg} ${iconColor} flex-shrink-0`}
            >
              {icon}
            </div>
            <span className="text-[10px] font-medium text-gray-500 uppercase tracking-widest leading-tight">
              {title}
            </span>
          </div>

          {/* Value */}
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-3xl font-bold text-gray-900 leading-none">{value}</span>
            {unit && <span className="text-sm text-gray-500 ml-1">{unit}</span>}
          </div>

          {/* Trend / Subtitle */}
          {trend && (
            <div className="flex items-center gap-1 text-xs">
              <span className={`font-semibold ${trendColor}`}>
                {trendUp ? '▲' : '▼'} {trend.value}
              </span>
              {subtitle && <span className="text-gray-500 ml-1">{subtitle}</span>}
            </div>
          )}

          {!trend && subtitle && (
            <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
          )}
        </div>

        {/* Sparkline (if any) */}
        {sparkline && (
          <div className="ml-3 flex-shrink-0 mt-1">{sparkline}</div>
        )}
      </div>
    </div>
  );
}