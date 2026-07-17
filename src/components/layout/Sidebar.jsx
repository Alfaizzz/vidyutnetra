import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Shield, Lock } from 'lucide-react';

export default function Sidebar({ items = [], collapsed = false, onToggle }) {
  const location = useLocation();

  return (
    <aside
      className={`fixed top-[72px] left-0 bottom-0 bg-[#0f1a3c] border-r border-gray-700/30 flex flex-col transition-all duration-300 z-30 ${
        collapsed ? 'w-[60px]' : 'w-[220px]'
      }`}
    >
      {/* Toggle button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-4 w-6 h-6 rounded-full bg-[#1a2744] border border-gray-600/40 flex items-center justify-center text-gray-400 hover:text-white cursor-pointer z-50"
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Navigation items */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 scrollbar-thin">
        {items.map((section, sIdx) => (
          <div key={sIdx} className="mb-4">
            {/* Section header */}
            {!collapsed && section.section && (
              <h3 className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3 mb-2">
                {section.section}
              </h3>
            )}

            {/* Section items */}
            <div className="space-y-0.5">
              {section.items.map((item, iIdx) => {
                const Icon = item.icon;
                const isActive =
                  item.active !== undefined
                    ? item.active
                    : location.pathname === item.path;

                return (
                  <NavLink
                    key={iIdx}
                    to={item.path || '#'}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors group ${
                      isActive
                        ? 'bg-[#2962ff] text-white shadow-md shadow-blue-500/20'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    } ${collapsed ? 'justify-center' : ''}`}
                    title={collapsed ? item.label : undefined}
                  >
                    {Icon && (
                      <Icon
                        size={18}
                        className={
                          isActive
                            ? 'text-white'
                            : 'text-gray-400 group-hover:text-white'
                        }
                      />
                    )}
                    {!collapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                    {!collapsed && item.badge && (
                      <span className="ml-auto text-[10px] bg-red-500 text-white rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-gray-700/30 p-3">
        {/* User card */}
        {!collapsed && (
          <div className="flex items-center gap-2 bg-[#1a2744] rounded-lg p-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-green-600/20 flex items-center justify-center">
              <Shield size={16} className="text-green-400" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-white font-medium truncate">
                DISCOM Administrator
              </p>
              <p className="text-[10px] text-green-400">Authorized</p>
            </div>
          </div>
        )}

        {collapsed && (
          <div className="flex justify-center mb-2">
            <div className="w-8 h-8 rounded-lg bg-green-600/20 flex items-center justify-center">
              <Shield size={16} className="text-green-400" />
            </div>
          </div>
        )}

        {/* Version info */}
        {!collapsed && (
          <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-500">
            <Lock size={10} />
            <span>v2.6.1 | Secure</span>
          </div>
        )}
      </div>
    </aside>
  );
}
