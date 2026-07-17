import React from 'react';

const variantStyles = {
  primary: 'bg-[#2962ff] hover:bg-[#1e53e5]',
  success: 'bg-[#00a152] hover:bg-[#008c47]',
  danger: 'bg-[#e53935] hover:bg-[#d32f2f]',
  warning: 'bg-[#fb8c00] hover:bg-[#f57c00]',
  info: 'bg-[#00acc1] hover:bg-[#0097a7]',
  purple: 'bg-[#7c4dff] hover:bg-[#6a3df5]',
  dark: 'bg-[#0a1628] hover:bg-[#132038]',
  outline: 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50',
};

export default function BottomActionBar({ actions = [] }) {
  if (!actions.length) return null;

  return (
    <div className="flex flex-wrap gap-3 px-1 pt-2 pb-4">
      {actions.map((action, idx) => {
        const Icon = action.icon;
        const style = variantStyles[action.variant] || variantStyles.primary;
        const isOutline = action.variant === 'outline';

        return (
          <button
            key={idx}
            onClick={action.onClick}
            className={`${style} ${isOutline ? '' : 'text-white'} rounded-lg px-5 py-2.5 flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer whitespace-nowrap flex-shrink-0`}
          >
            {Icon && <Icon size={18} className="flex-shrink-0" />}
            <div className="flex flex-col items-start leading-tight">
              <span className="text-sm font-semibold">{action.label}</span>
              {action.subtitle && (
                <span className="text-[10px] opacity-80">{action.subtitle}</span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
