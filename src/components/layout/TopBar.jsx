import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutGrid, Eye, BarChart3, FileText, Settings } from 'lucide-react';
import vidyutnetraLockup from '../../assets/logos/vidyutnetra-new.png';
import jistokaLockup from '../../assets/logos/jistoka-lockup.png';

const defaultNavTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: Eye, path: '/theft-detection' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Reports', icon: FileText, path: '/reports' },
  { label: 'Admin', icon: Settings, path: '/admin' },
];

export default function TopBar({ navTabs = defaultNavTabs }) {
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 h-[72px] bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6 z-50 gap-3">
      {/* LEFT: Logo lockup */}
      <div className="flex items-center flex-shrink-0 min-w-0">
        <img
          src={vidyutnetraLockup}
          alt="Jistoka VidyutNetra"
          className="h-17 w-auto object-contain"
        />
      </div>

      {/* CENTER: Navigation Tabs */}
      <nav className="hidden md:flex items-center gap-1 flex-shrink min-w-0 overflow-x-auto">
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname.startsWith(tab.path);

          return (
            <NavLink
              key={tab.path}
              to={tab.path}
              className={`flex flex-col items-center gap-0.5 px-3 lg:px-4 py-1.5 rounded-t-lg relative text-xs transition-colors flex-shrink-0 ${
                isActive ? 'text-[#1565c0]' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon size={18} />
              <span className="text-[11px] font-medium whitespace-nowrap">
                {tab.label}
              </span>
              {isActive && (
                <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#1565c0] rounded-full" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* RIGHT: Jistoka logo lockup */}
      <div className="flex items-center flex-shrink-0">
        <img
          src={jistokaLockup}
          alt="Jistoka - Your Partner In Digital Journey"
          className="h-40 w-auto object-contain scale-125 origin-right"
        />
      </div>
    </header>
  );
}
