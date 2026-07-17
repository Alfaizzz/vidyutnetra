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
        <div className="px-4 lg:px-6 pt-3 text-sm text-gray-500 flex items-center gap-2">
          {breadcrumb}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 lg:px-6 py-4">
        {/* Left: Icon + Title */}
        <div className="flex items-center gap-3 min-w-0 flex-1 basis-full lg:basis-auto">
          {Icon && (
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
              <Icon size={22} className="text-red-500" />
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg lg:text-xl font-extrabold text-gray-900">
                {title}
              </h1>
              {badge}
            </div>
            {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
          </div>
        </div>

        {/* Right: Selectors + Actions + User */}
        <div className="flex items-center gap-3 flex-wrap justify-end">
          {rightContent}

          {showDatePicker && (
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200">
              <Calendar size={14} className="text-gray-400" />
              <input
                type="date"
                value={dateValue}
                onChange={(e) => onDateChange?.(e.target.value)}
                className="bg-transparent text-sm text-gray-600 outline-none border-none"
              />
            </div>
          )}

          {showRegionSelector && (
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200 cursor-pointer">
              <MapPin size={14} className="text-gray-400" />
              <select
                value={regionValue}
                onChange={(e) => onRegionChange?.(e.target.value)}
                className="bg-transparent text-sm text-gray-600 outline-none border-none appearance-none cursor-pointer pr-4"
              >
                <option value="all">All Regions</option>
                <option value="north">North Region</option>
                <option value="south">South Region</option>
                <option value="east">East Region</option>
                <option value="west">West Region</option>
              </select>
              <ChevronDown size={12} className="text-gray-400 -ml-3" />
            </div>
          )}

          <button className="relative text-gray-500 hover:text-gray-800 transition-colors cursor-pointer flex-shrink-0">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] text-white flex items-center justify-center font-bold">
              5
            </span>
          </button>

          <button
            onClick={toggleFullscreen}
            className="text-gray-500 hover:text-gray-800 transition-colors cursor-pointer flex-shrink-0"
          >
            {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
          </button>

          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <User size={18} className="text-white" />
            </div>
            <div className="hidden lg:block leading-tight">
              <p className="text-xs text-gray-800 font-semibold">{userName}</p>
              <p className="text-[10px] text-gray-400">{userRole}</p>
            </div>
            <ChevronDown size={14} className="text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
