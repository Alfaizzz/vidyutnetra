import React, { useState } from 'react';
import {
  LayoutGrid,
  ShieldAlert,
  Cpu,
  AlertTriangle,
  Monitor,
  TrendingUp,
  Zap,
  Wrench,
  Box,
  Database,
  Map,
  FileText,
  BarChart3,
  Settings,
  Users,
  UserPlus,
  Download,
  Shield,
  RefreshCw,
  Edit3,
  Save,
  ClipboardList,
  Activity,
  HardDrive,
  Brain,
  CheckSquare,
  Square,
  ChevronDown,
  BarChart,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';

// Sidebar nav items
const sidebarItems = [
  {
    section: 'OVERVIEW',
    items: [
      { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
    ],
  },
  {
    section: 'DETECTION',
    items: [
      { label: 'Theft Detection', icon: ShieldAlert, path: '/theft-detection' },
      { label: 'AI Applications', icon: Cpu, path: '/ai-applications' },
      { label: 'Alerts', icon: AlertTriangle, path: '/alerts' },
    ],
  },
  {
    section: 'OPERATIONS',
    items: [
      { label: 'Command Center', icon: Monitor, path: '/command-center' },
      { label: 'Load Forecasting', icon: TrendingUp, path: '/load-forecasting' },
      { label: 'Grid Optimization', icon: Zap, path: '/grid-optimization' },
      { label: 'Maintenance', icon: Wrench, path: '/maintenance' },
    ],
  },
  {
    section: 'SYSTEM & DATA',
    items: [
      { label: 'Digital Twin', icon: Box, path: '/digital-twin' },
      { label: 'Asset Management', icon: Database, path: '/asset-management' },
      { label: 'GIS View', icon: Map, path: '/gis-view' },
    ],
  },
  {
    section: 'REPORTS',
    items: [
      { label: 'Reports', icon: FileText, path: '/reports' },
      { label: 'Analytics', icon: BarChart3, path: '/analytics' },
    ],
  },
  {
    section: 'ADMINISTRATION',
    items: [
      { label: 'Admin', icon: Settings, path: '/admin' },
    ],
  },
];

// Top nav tabs (contextual sliding window for this page)
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: ShieldAlert, path: '/theft-detection' },
  { label: 'Predictive Maintenance', icon: Wrench, path: '/predictive-maintenance' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Admin', icon: Settings, path: '/admin' },
];

// Action buttons for bottom bar
const actionButtons = [
  { label: 'Save Changes', icon: Save, variant: 'primary', onClick: () => {} },
  { label: 'Audit Log', icon: ClipboardList, variant: 'success', onClick: () => {} },
  { label: 'System Health', icon: Activity, variant: 'info', onClick: () => {} },
  { label: 'Backup', icon: HardDrive, variant: 'warning', onClick: () => {} },
];

// Tab definitions
const tabs = ['Users', 'Roles', 'System', 'Sensors', 'Models', 'Logs', 'Backup'];

// User data
const usersData = [
  { name: 'Admin', role: 'Super Admin', status: 'Active', statusColor: 'green', lastActive: '2 min ago' },
  { name: 'Chief Engr.', role: 'DISCOM Admin', status: 'Active', statusColor: 'green', lastActive: '15 min ago' },
  { name: 'Field Team 1', role: 'Field', status: 'Active', statusColor: 'green', lastActive: '30 min ago' },
  { name: 'Analyst', role: 'Analyst', status: 'Active', statusColor: 'green', lastActive: '1 hour ago' },
  { name: 'Field Team 2', role: 'Field', status: 'Away', statusColor: 'yellow', lastActive: '3 hours ago' },
  { name: 'Contractor', role: 'Guest', status: 'Inactive', statusColor: 'red', lastActive: '1 day ago' },
];

// System settings
const systemSettingsData = [
  { label: 'Enable Real-time Alerts', checked: true },
  { label: 'Enable Auto-Update', checked: true },
  { label: 'Enable 24/7 Monitoring', checked: false },
  { label: 'Enable AI Auto-training', checked: true },
];

// Sensor configuration
const sensorConfig = [
  { label: 'Polling Rate', value: '15 seconds' },
  { label: 'Sensor-A Range', value: '0 - 100 A' },
  { label: 'Sensor-B Range', value: '0 - 100 A' },
  { label: 'Tamper Threshold', value: '0.5 V' },
  { label: 'CT Ratio', value: '1000 : 1' },
];

// AI Brain SVG component
function AIBrainIllustration() {
  return (
    <div className="flex items-center justify-center h-full">
      <svg viewBox="0 0 200 200" className="w-48 h-48">
        {/* Connection lines */}
        <line x1="100" y1="40" x2="50" y2="80" stroke="#0ea5e9" strokeWidth="1.5" opacity="0.6" />
        <line x1="100" y1="40" x2="150" y2="80" stroke="#0ea5e9" strokeWidth="1.5" opacity="0.6" />
        <line x1="50" y1="80" x2="50" y2="130" stroke="#14b8a6" strokeWidth="1.5" opacity="0.6" />
        <line x1="150" y1="80" x2="150" y2="130" stroke="#14b8a6" strokeWidth="1.5" opacity="0.6" />
        <line x1="50" y1="80" x2="100" y2="100" stroke="#0ea5e9" strokeWidth="1.5" opacity="0.5" />
        <line x1="150" y1="80" x2="100" y2="100" stroke="#0ea5e9" strokeWidth="1.5" opacity="0.5" />
        <line x1="50" y1="130" x2="100" y2="160" stroke="#14b8a6" strokeWidth="1.5" opacity="0.6" />
        <line x1="150" y1="130" x2="100" y2="160" stroke="#14b8a6" strokeWidth="1.5" opacity="0.6" />
        <line x1="100" y1="100" x2="100" y2="160" stroke="#0ea5e9" strokeWidth="1.5" opacity="0.5" />
        <line x1="50" y1="130" x2="150" y2="130" stroke="#14b8a6" strokeWidth="1" opacity="0.3" />
        {/* Nodes */}
        <circle cx="100" cy="40" r="8" fill="#0ea5e9" opacity="0.9" />
        <circle cx="50" cy="80" r="7" fill="#14b8a6" opacity="0.8" />
        <circle cx="150" cy="80" r="7" fill="#14b8a6" opacity="0.8" />
        <circle cx="50" cy="130" r="6" fill="#0ea5e9" opacity="0.7" />
        <circle cx="150" cy="130" r="6" fill="#0ea5e9" opacity="0.7" />
        <circle cx="100" cy="160" r="7" fill="#14b8a6" opacity="0.8" />
        {/* Center node with AI text */}
        <circle cx="100" cy="100" r="18" fill="#0f172a" stroke="#0ea5e9" strokeWidth="2" />
        <text x="100" y="105" textAnchor="middle" fill="#0ea5e9" fontSize="14" fontWeight="bold">AI</text>
      </svg>
    </div>
  );
}

export default function Admin() {
  const [activeTab, setActiveTab] = useState('Users');
  const [settings, setSettings] = useState(systemSettingsData);

  const toggleSetting = (index) => {
    setSettings((prev) =>
      prev.map((s, i) => (i === index ? { ...s, checked: !s.checked } : s))
    );
  };

  const statusDotColor = (color) => {
    switch (color) {
      case 'green': return 'text-green-600';
      case 'yellow': return 'text-yellow-500';
      case 'red': return 'text-red-500';
      default: return 'text-gray-400';
    }
  };

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="ADMINISTRATION & SYSTEM CONFIGURATION"
      pageIcon={Settings}
      actionButtons={actionButtons}
    >
      {/* Tab Bar */}
      <div className="flex items-center gap-1 mb-6 bg-white rounded-xl border border-gray-100 shadow-sm p-1.5 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === tab
                ? 'bg-blue-600 text-white'
                : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Three Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* COL 1: User Management */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-blue-700" />
            <h3 className="text-xs font-bold tracking-wider text-[#1a237e] uppercase">
              User Management
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 text-xs border-b border-gray-200">
                  <th className="text-left py-2 pr-2 font-medium">User</th>
                  <th className="text-left py-2 pr-2 font-medium">Role</th>
                  <th className="text-left py-2 pr-2 font-medium">Status</th>
                  <th className="text-left py-2 pr-2 font-medium">Last Active</th>
                  <th className="text-center py-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {usersData.map((user, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-2.5 pr-2 text-gray-900 font-medium text-xs">{user.name}</td>
                    <td className="py-2.5 pr-2 text-gray-600 text-xs">{user.role}</td>
                    <td className="py-2.5 pr-2">
                      <span className="flex items-center gap-1.5 text-xs">
                        <span className={`${statusDotColor(user.statusColor)}`}>●</span>
                        <span className={`${statusDotColor(user.statusColor)}`}>{user.status}</span>
                      </span>
                    </td>
                    <td className="py-2.5 pr-2 text-gray-500 text-xs">{user.lastActive}</td>
                    <td className="py-2.5 text-center">
                      <button className="text-gray-400 hover:text-blue-600 transition-colors border border-gray-200 rounded-md p-1">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg transition-colors">
              <UserPlus className="w-3.5 h-3.5" /> Add User
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 hover:border-gray-400 text-gray-700 text-xs rounded-lg transition-colors">
              <Download className="w-3.5 h-3.5" /> Export Users
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 hover:border-gray-400 text-gray-700 text-xs rounded-lg transition-colors">
              <Shield className="w-3.5 h-3.5" /> Permissions
            </button>
          </div>
        </div>

        {/* COL 2: System Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Settings className="w-5 h-5 text-blue-700" />
            <h3 className="text-xs font-bold tracking-wider text-[#1a237e] uppercase">
              System Settings
            </h3>
          </div>
          <div className="space-y-3 mb-5">
            {settings.map((setting, idx) => (
              <label
                key={idx}
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => toggleSetting(idx)}
              >
                {setting.checked ? (
                  <CheckSquare className="w-5 h-5 text-blue-600 flex-shrink-0" />
                ) : (
                  <Square className="w-5 h-5 text-gray-300 flex-shrink-0" />
                )}
                <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                  {setting.label}
                </span>
              </label>
            ))}
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Theme</label>
              <div className="relative">
                <select className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 appearance-none cursor-pointer focus:outline-none focus:border-blue-500">
                  <option>Dark</option>
                  <option>Light</option>
                  <option>System</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Timezone</label>
              <div className="relative">
                <select className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 appearance-none cursor-pointer focus:outline-none focus:border-blue-500">
                  <option>IST (UTC+5:30)</option>
                  <option>UTC</option>
                  <option>EST (UTC-5:00)</option>
                  <option>PST (UTC-8:00)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* COL 3: Sensor Configuration */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-blue-700" />
            <h3 className="text-xs font-bold tracking-wider text-[#1a237e] uppercase">
              Sensor Configuration
            </h3>
          </div>
          <div className="space-y-3">
            {sensorConfig.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <span className="text-sm text-gray-500">{item.label}</span>
                <span className="text-sm text-gray-900 font-medium">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-5">
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg transition-colors">
              <RefreshCw className="w-3.5 h-3.5" /> Sync All Sensors
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 hover:border-gray-400 text-gray-700 text-xs rounded-lg transition-colors">
              <Settings className="w-3.5 h-3.5" /> Calibrate
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: AI Model Configuration */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center gap-2 mb-5">
          <Brain className="w-5 h-5 text-blue-700" />
          <h3 className="text-xs font-bold tracking-wider text-[#1a237e] uppercase">
            AI Model Configuration
          </h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT third: Model details */}
          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-500 mb-2">Theft Detection</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-xs text-blue-800">
                  Autoencoder (v2.3.1)
                </span>
                <span className="px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-xs text-blue-800">
                  Ensemble (v2.3.1)
                </span>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-2">Predictive Maintenance</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-xs text-blue-800">
                  Random Forest (v2.2.9)
                </span>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-2">Load Forecasting</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-xs text-blue-800">
                  LSTM (v2.2.8)
                </span>
              </div>
            </div>
            <div className="pt-2">
              <p className="text-xs text-gray-500 mb-1">Training Schedule</p>
              <p className="text-sm text-gray-900 font-medium">Daily at 02:00 AM</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs rounded-lg transition-colors">
                <RefreshCw className="w-3.5 h-3.5" /> Retrain Models
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 hover:border-gray-400 text-gray-700 text-xs rounded-lg transition-colors">
                <Download className="w-3.5 h-3.5" /> Update Models
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 border border-purple-300 hover:border-purple-400 text-purple-700 text-xs rounded-lg transition-colors">
                <BarChart className="w-3.5 h-3.5" /> View Performance
              </button>
            </div>
          </div>

          {/* CENTER third: AI Brain illustration */}
          <div className="flex items-center justify-center">
            <AIBrainIllustration />
          </div>

          {/* RIGHT third: Stats */}
          <div className="space-y-3">
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
              <div className="flex items-center gap-2 mb-1">
                <Settings className="w-4 h-4 text-green-600" />
                <span className="text-xs text-gray-500">Model Accuracy</span>
              </div>
              <p className="text-2xl font-bold text-green-600">92.7%</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
              <p className="text-xs text-gray-500 mb-1">Last Training</p>
              <p className="text-sm text-gray-900 font-medium">31 Jan 2026, 02:00 AM</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
              <p className="text-xs text-gray-500 mb-1">Next Training</p>
              <p className="text-sm text-gray-900 font-medium">01 Feb 2026, 02:00 AM</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
              <p className="text-xs text-gray-500 mb-1">Model Status</p>
              <p className="text-sm text-green-600 font-medium">Optimal</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
