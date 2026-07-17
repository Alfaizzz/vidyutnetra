import React from 'react';

const variantStyles = {
  primary: 'bg-gradient-to-r from-[#2962ff] to-[#0d47a1]',
  success: 'bg-gradient-to-r from-[#00c853] to-[#1b5e20]',
  danger: 'bg-gradient-to-r from-[#ff1744] to-[#b71c1c]',
  warning: 'bg-gradient-to-r from-[#ff9100] to-[#e65100]',
  info: 'bg-gradient-to-r from-[#00bcd4] to-[#006064]',
  purple: 'bg-gradient-to-r from-[#7c4dff] to-[#4a148c]',
};

export default function ActionButton({
  icon,
  label,
  subtitle,
  variant = 'primary',
  onClick,
  className = '',
}) {
  const gradient = variantStyles[variant] || variantStyles.primary;

  return (
    <button
      onClick={onClick}
      className={`w-full text-white rounded-xl py-3 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer ${gradient} ${className}`}
    >
      {icon && <span className="text-lg">{icon}</span>}
      <div className="flex flex-col items-start">
        <span className="font-semibold">{label}</span>
        {subtitle && (
          <span className="text-xs opacity-80">{subtitle}</span>
        )}
      </div>
    </button>
  );
}
