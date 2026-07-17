import React from 'react';

export default function JistokaLogo({ size = 'md', dark = true }) {
  const sizes = {
    sm: { main: 'text-sm', sub: 'text-[8px]' },
    md: { main: 'text-base', sub: 'text-[9px]' },
    lg: { main: 'text-lg', sub: 'text-[10px]' },
  };

  const s = sizes[size] || sizes.md;

  return (
    <div className="flex flex-col items-end leading-tight">
      <div className={`${s.main} font-bold tracking-tight`}>
        <span className="text-red-500">&lt;/&gt;</span>
        <span className={`ml-1 ${dark ? 'text-white' : 'text-gray-900'}`}>Jistoka</span>
      </div>
      <span className={`${s.sub} tracking-wide ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
        Your Partner In Digital Journey
      </span>
    </div>
  );
}
