import React, { useState } from 'react';
import { Calendar, MapPin, ChevronDown, Bell, Maximize, Minimize, User } from 'lucide-react';

export default function PageHeader({
  icon: Icon,
  title = '',
  subtitle = '',
  badge,
  breadcrumb,
  showDatePicker = false,
  showRegionSelector = false,
  dateValue = '',
  regionValue = '',
  onDateChange,
  onRegionChange,
  rightContent,
  userName = 'Admin',
  userRole = 'Administrator',
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="bg-white border-b border-gray-200">
      {breadcrumb && (
        <div className="px-4 lg:px-6 pt-1 pb-0.5 text-xs text-gray-500">
          {breadcrumb}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 lg:px-4 py-0.2">
        {/* Left Side */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {Icon && (
            <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
              <Icon size={18} className="text-red-500" />
            </div>
          )}
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-gray-900 leading-none">
              {title}
            </h1>
            {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
          </div>
          {badge}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {rightContent}

          {showDatePicker && (
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1 border border-gray-200 text-sm">
              <Calendar size={14} className="text-gray-400" />
              <input
                type="date"
                value={dateValue}
                onChange={(e) => onDateChange?.(e.target.value)}
                className="bg-transparent outline-none border-none text-gray-700"
              />
            </div>
          )}

          {showRegionSelector && (
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1 border border-gray-200 text-sm cursor-pointer">
              <MapPin size={14} className="text-gray-400" />
              <select
                value={regionValue}
                onChange={(e) => onRegionChange?.(e.target.value)}
                className="bg-transparent outline-none border-none text-gray-700 appearance-none cursor-pointer pr-5"
              >
                <option value="all">All Regions</option>
                <option value="north">North</option>
                <option value="south">South</option>
                <option value="east">East</option>
                <option value="west">West</option>
              </select>
              <ChevronDown size={12} className="text-gray-400 -ml-1" />
            </div>
          )}

          <button className="relative p-1 text-gray-500 hover:text-gray-700">
            <Bell size={19} />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[9px] text-white flex items-center justify-center">
              5
            </span>
          </button>

          <button onClick={toggleFullscreen} className="p-1 text-gray-500 hover:text-gray-700">
            {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
          </button>

          <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <div className="hidden md:block text-xs leading-tight">
              <p className="font-semibold text-gray-800">{userName}</p>
              <p className="text-gray-500">{userRole}</p>
            </div>
            <ChevronDown size={14} className="text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
}