import React from 'react';

export default function SectionCard({
  title,
  icon,
  action,
  children,
  className = '',
}) {
  return (
    <div className={`bg-white rounded-xl shadow-sm ${className}`}>
      {title && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            {icon && <span className="text-[#1a237e]">{icon}</span>}
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[#1a237e]">
              {title}
            </h3>
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}
