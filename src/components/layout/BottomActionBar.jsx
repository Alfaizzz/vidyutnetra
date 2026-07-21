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
    <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-1 flex justify-center gap-3 z-40">
      {actions.map((action, idx) => {
        const Icon = action.icon;
        const style = variantStyles[action.variant] || variantStyles.primary;
        const isOutline = action.variant === 'outline';

        return (
          <button
            key={idx}
            onClick={action.onClick}
            className={`${style} ${isOutline ? '' : 'text-white'} 
                       rounded-lg px-6 py-2 flex items-center justify-center gap-2 
                       shadow-sm transition-colors cursor-pointer whitespace-nowrap 
                       flex-1 max-w-[220px] min-w-[160px]`}   // Wider + limited max width
          >
            {Icon && <Icon size={17} className="flex-shrink-0" />}
            <span className="text-sm font-semibold">{action.label}</span>
          </button>
        );
      })}
    </div>
  );
}