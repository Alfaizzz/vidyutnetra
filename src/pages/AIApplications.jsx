import React from 'react';
import {
  LayoutGrid,
  ShieldAlert,
  Shield,
  Wrench,
  TrendingUp,
  Network,
  Satellite,
  Plane,
  FileText,
  Brain,
  RefreshCw,
  Upload,
  ScrollText,
  BarChart3,
  Activity,
  Zap,
  Eye,
  AlertTriangle,
  CheckCircle,
  ArrowDownRight,
  ChevronRight,
  Clock,
  Database,
  Layers,
  Cpu,
  Settings,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import DashboardLayout from '../components/layout/DashboardLayout';

// --- Nav Tabs ---
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: Eye, path: '/theft-detection' },
  { label: 'AI Applications', icon: Brain, path: '/ai-applications' },
  { label: 'Topology', icon: Network, path: '/topology' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Reports', icon: FileText, path: '/reports' },
  { label: 'Admin', icon: Settings, path: '/admin' },
];

// --- Sidebar Items ---
const sidebarItems = [
  {
    section: 'OVERVIEW',
    items: [
      { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard', active: false },
      { label: 'Theft Detection', icon: Shield, path: '/theft-detection', active: false },
      { label: 'Topology', icon: Network, path: '/topology', active: false },
    ],
  },
  {
    section: 'ANALYTICS',
    items: [
      { label: 'Consumption', icon: Zap, path: '/consumption', active: false },
      { label: 'Theft Analytics', icon: ShieldAlert, path: '/theft-analytics', active: false },
      { label: 'Energy Flow', icon: Activity, path: '/energy-flow', active: false },
      { label: 'Loss Analysis', icon: TrendingUp, path: '/loss-analysis', active: false },
      { label: 'ML Insights', icon: Cpu, path: '/ml-insights', active: false },
    ],
  },
  {
    section: 'AI SUITE',
    items: [
      { label: 'AI Applications', icon: Brain, path: '/ai-applications', active: true },
      { label: 'Zero-Day Protection', icon: Shield, path: '/zero-day-protection', active: false },
    ],
  },
  {
    section: 'REPORTS',
    items: [
      { label: 'Reports', icon: FileText, path: '/reports', active: false },
      { label: 'Audit Logs', icon: ScrollText, path: '/audit-logs', active: false },
      { label: 'Alerts', icon: AlertTriangle, path: '/alerts', active: false },
    ],
  },
];

// --- Action Buttons ---
const actionButtons = [
  { label: 'Retrain Model', icon: RefreshCw, variant: 'primary', onClick: () => {} },
  { label: 'Deploy Update', icon: Upload, variant: 'success', onClick: () => {} },
  { label: 'View Logs', icon: ScrollText, variant: 'info', onClick: () => {} },
  { label: 'Performance Report', icon: BarChart3, variant: 'purple', onClick: () => {} },
];

// --- AI Module Data ---
const aiModules = [
  { code: 'AJE-TDE', name: 'Theft Detection Engine', accuracy: 98.7, color: '#3b82f6', icon: Shield },
  { code: 'AJE-PMA', name: 'Predictive Maintenance', accuracy: 96.2, color: '#22c55e', icon: Wrench },
  { code: 'AJE-LFA', name: 'Load Forecasting AI', accuracy: 94.5, color: '#3b82f6', icon: TrendingUp },
  { code: 'AJE-GOA', name: 'Grid Optimization AI', accuracy: 91.3, color: '#f59e0b', icon: Network },
  { code: 'AJE-FAA', name: 'Fraud Analytics AI', accuracy: 97.1, color: '#ef4444', icon: ShieldAlert },
  { code: 'Satellite', name: 'Image Analysis', accuracy: 93.8, color: '#a855f7', icon: Satellite },
  { code: 'Drone', name: 'Inspection AI', accuracy: 95.2, color: '#14b8a6', icon: Plane },
  { code: 'NLP', name: 'Report Generation', accuracy: 92.7, color: '#f97316', icon: FileText },
];

// --- Chart Data ---
const performanceData = [
  { month: 'Jan', 'AJE-TDE': 95, 'AJE-PMA': 90, 'AJE-LFA': 85, 'AJE-GOA': 87 },
  { month: 'Feb', 'AJE-TDE': 96, 'AJE-PMA': 91, 'AJE-LFA': 87, 'AJE-GOA': 88 },
  { month: 'Mar', 'AJE-TDE': 97, 'AJE-PMA': 93, 'AJE-LFA': 90, 'AJE-GOA': 89 },
  { month: 'Apr', 'AJE-TDE': 97.5, 'AJE-PMA': 94, 'AJE-LFA': 92, 'AJE-GOA': 90 },
  { month: 'May', 'AJE-TDE': 98, 'AJE-PMA': 95.5, 'AJE-LFA': 93.5, 'AJE-GOA': 91 },
  { month: 'Jun', 'AJE-TDE': 98.7, 'AJE-PMA': 96.2, 'AJE-LFA': 94.5, 'AJE-GOA': 91.3 },
];

// --- Model Updates ---
const modelUpdates = [
  { version: 'v2.3.1', badge: '#22c55e', title: 'Zero-Day Detection Model Updated', date: 'May 28, 2026' },
  { version: 'v2.3.0', badge: '#22c55e', title: 'Theft Patterns Update', date: 'May 15, 2026' },
  { version: 'v2.2.9', badge: '#ef4444', title: 'Predictive Maintenance Calibration', date: 'May 02, 2026' },
  { version: 'v2.2.8', badge: '#3b82f6', title: 'Load Forecasting Enhancement', date: 'Apr 20, 2026' },
];

// --- Custom Tooltip ---
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-lg">
      <p className="text-gray-500 text-xs font-semibold mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center gap-2 text-xs mb-1">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-gray-500">{entry.dataKey}:</span>
          <span className="text-gray-900 font-semibold">{entry.value}%</span>
        </div>
      ))}
    </div>
  );
}

// --- Module Card ---
function ModuleCard({ module }) {
  const Icon = module.icon;
  return (
    <div
      className="bg-white rounded-lg p-4 border border-gray-200 border-l-4 shadow-sm relative overflow-hidden"
      style={{ borderLeftColor: module.color }}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${module.color}1a` }}
        >
          <Icon size={18} style={{ color: module.color }} />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-green-600 text-[10px] font-medium">Active</span>
        </div>
      </div>
      <p className="text-gray-900 text-sm font-bold mb-0.5">{module.code}</p>
      <p className="text-gray-500 text-xs mb-3">{module.name}</p>
      <p className="text-right text-sm font-bold" style={{ color: module.color }}>
        {module.accuracy}% <span className="text-gray-400 font-normal text-xs">Acc</span>
      </p>
    </div>
  );
}

// --- Main Page ---
export default function AIApplications() {
  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="AI APPLICATIONS SUITE"
      pageSubtitle="Comprehensive AI Module Management & Performance Dashboard"
      pageIcon={Brain}
      actionButtons={actionButtons}
    >
      {/* Top Section: Modules + Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 mb-6">
        {/* Left: Core AI Modules */}
        <div className="xl:col-span-3">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-5">
              <Cpu size={18} className="text-blue-600" />
              <h2 className="text-sm font-bold text-[#1a237e] tracking-wide">
                CORE AI MODULES
              </h2>
              <span className="text-gray-400 text-xs ml-1">- Performance Dashboard</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {aiModules.map((mod) => (
                <ModuleCard key={mod.code} module={mod} />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Performance Trends Chart */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 h-full">
            <div className="flex items-center gap-2 mb-5">
              <TrendingUp size={18} className="text-blue-600" />
              <h2 className="text-sm font-bold text-[#1a237e] tracking-wide">
                MODEL PERFORMANCE TRENDS
              </h2>
            </div>
            <div className="w-full h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: '#6b7280', fontSize: 11 }}
                    axisLine={{ stroke: '#e5e7eb' }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[80, 100]}
                    tick={{ fill: '#6b7280', fontSize: 11 }}
                    axisLine={{ stroke: '#e5e7eb' }}
                    tickLine={false}
                    label={{
                      value: 'Accuracy %',
                      angle: -90,
                      position: 'insideLeft',
                      fill: '#6b7280',
                      fontSize: 11,
                      dx: -5,
                    }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    iconType="circle"
                    iconSize={8}
                    wrapperStyle={{ fontSize: 11, color: '#6b7280', paddingTop: 8 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="AJE-TDE"
                    stroke="#22c55e"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#22c55e' }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="AJE-PMA"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#3b82f6' }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="AJE-LFA"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#ef4444' }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="AJE-GOA"
                    stroke="#f97316"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ r: 3, fill: '#f97316' }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Training Status + Model Updates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Training Status */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-5">
            <Activity size={18} className="text-blue-600" />
            <h2 className="text-sm font-bold text-[#1a237e] tracking-wide">TRAINING STATUS</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Clock size={16} className="text-blue-600" />
                </div>
                <span className="text-gray-500 text-sm">Last Training</span>
              </div>
              <span className="text-blue-600 text-sm font-semibold">Today 06:00 AM</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Clock size={16} className="text-blue-600" />
                </div>
                <span className="text-gray-500 text-sm">Next Training</span>
              </div>
              <span className="text-blue-600 text-sm font-semibold">Tomorrow 06:00 AM</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Database size={16} className="text-purple-600" />
                </div>
                <span className="text-gray-500 text-sm">Data Volume</span>
              </div>
              <span className="text-gray-900 text-sm font-semibold">2.4 TB</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                  <Layers size={16} className="text-amber-600" />
                </div>
                <span className="text-gray-500 text-sm">Epochs</span>
              </div>
              <span className="text-gray-900 text-sm font-semibold">250</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                  <TrendingUp size={16} className="text-green-600" />
                </div>
                <span className="text-gray-500 text-sm">Loss</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-900 text-sm font-semibold">0.0027</span>
                <ArrowDownRight size={14} className="text-green-600" />
                <span className="text-green-600 text-xs font-medium">0.0012</span>
              </div>
            </div>
          </div>
        </div>

        {/* Model Updates */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-5">
            <Upload size={18} className="text-blue-600" />
            <h2 className="text-sm font-bold text-[#1a237e] tracking-wide">MODEL UPDATES</h2>
          </div>
          <div className="space-y-3">
            {modelUpdates.map((update, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 p-3 rounded-lg bg-gray-50 border border-gray-100"
              >
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-md text-white shrink-0"
                  style={{ backgroundColor: update.badge }}
                >
                  {update.version}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 text-sm font-medium truncate">{update.title}</p>
                  <p className="text-gray-400 text-xs">{update.date}</p>
                </div>
                <CheckCircle size={18} className="text-green-500 shrink-0" />
              </div>
            ))}
          </div>
          <button className="mt-4 flex items-center gap-1 text-blue-600 hover:text-blue-700 text-xs font-medium transition-colors">
            View All Updates <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
