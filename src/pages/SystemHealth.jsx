import React from 'react';
import {
  LayoutGrid,
  ShieldAlert,
  Brain,
  AlertTriangle,
  Radio,
  BarChart3,
  TrendingUp,
  Wrench,
  Box,
  MapPin,
  FileText,
  Server,
  Wifi,
  Cloud,
  Shield,
  Cpu,
  Target,
  ChevronRight,
  CheckCircle,
  Clock,
  Activity,
  RefreshCw,
  Download,
  ScrollText,
  Zap,
  Eye,
  Settings,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';

// Top nav tabs (contextual sliding window for this page)
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: Eye, path: '/theft-detection' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Digital Twin', icon: Box, path: '/digital-twin' },
  { label: 'System Health', icon: Activity, path: '/system-health' },
  { label: 'Admin', icon: Settings, path: '/admin' },
];

// --- Sidebar Items ---
const sidebarItems = [
  {
    section: 'OVERVIEW',
    items: [
      { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
      { label: 'Theft Detection', icon: ShieldAlert, path: '/theft-detection' },
    ],
  },
  {
    section: 'DETECTION',
    items: [
      { label: 'AI Applications', icon: Brain, path: '/ai-applications' },
      { label: 'Alerts', icon: AlertTriangle, path: '/alerts' },
    ],
  },
  {
    section: 'OPERATIONS',
    items: [
      { label: 'Command Center', icon: Radio, path: '/command-center' },
      { label: 'Load Forecasting', icon: BarChart3, path: '/load-forecasting' },
      { label: 'Grid Optimization', icon: TrendingUp, path: '/grid-optimization' },
      { label: 'Maintenance', icon: Wrench, path: '/maintenance' },
    ],
  },
  {
    section: 'DIGITAL TWIN',
    items: [
      { label: 'Digital Twin', icon: Box, path: '/digital-twin' },
      { label: 'Asset Management', icon: Wrench, path: '/asset-management' },
      { label: 'GIS View', icon: MapPin, path: '/gis-view' },
    ],
  },
  {
    section: 'REPORTS',
    items: [
      { label: 'Reports', icon: FileText, path: '/reports' },
    ],
  },
  {
    section: 'SYSTEM',
    items: [
      { label: 'System Health', icon: Activity, path: '/system-health' },
    ],
  },
];

// --- Action Buttons ---
const actionButtons = [
  { label: 'Run Diagnostics', icon: Activity, variant: 'success', onClick: () => {} },
  { label: 'View Logs', icon: ScrollText, variant: 'primary', onClick: () => {} },
  { label: 'Export', icon: Download, variant: 'info', onClick: () => {} },
  { label: 'Refresh', icon: RefreshCw, variant: 'info', onClick: () => {} },
];

// --- System Metrics ---
const systemMetrics = [
  { label: 'CPU Usage', value: 80, color: 'bg-green-500' },
  { label: 'Memory Usage', value: 90, color: 'bg-green-500' },
  { label: 'Disk Usage', value: 60, color: 'bg-green-500' },
  { label: 'Network Usage', value: 50, color: 'bg-blue-500' },
  { label: 'Sensors Online', value: 98, color: 'bg-green-500' },
];

// --- Recent Events ---
const recentEvents = [
  { time: '10:32 AM', desc: 'Theft Detected - Case T-0047', icon: Target, iconColor: 'text-red-500', iconBg: 'bg-red-50' },
  { time: '10:30 AM', desc: 'Data Sync Complete', icon: RefreshCw, iconColor: 'text-green-500', iconBg: 'bg-green-50' },
  { time: '10:28 AM', desc: 'AI Model Training Started', icon: Brain, iconColor: 'text-blue-500', iconBg: 'bg-blue-50' },
  { time: '10:25 AM', desc: 'System Backup Completed', icon: Cloud, iconColor: 'text-green-500', iconBg: 'bg-green-50' },
  { time: '10:20 AM', desc: 'ML Model Updated to v2.3.1', icon: Box, iconColor: 'text-blue-500', iconBg: 'bg-blue-50' },
];

// --- Performance Metrics ---
const performanceMetrics = [
  { label: 'API Response Time', value: '45 ms', color: 'text-blue-600', icon: Activity },
  { label: 'Data Throughput', value: '2.4 GB/s', color: 'text-blue-600', icon: BarChart3 },
  { label: 'Error Rate', value: '0.02%', color: 'text-green-600', icon: Clock },
  { label: 'Active Users', value: '47', color: 'text-blue-600', icon: MapPin },
  { label: 'Pending Events', value: '3', color: 'text-orange-500', icon: Clock },
];

// --- Alerts ---
const alerts = [
  { severity: 'CRITICAL', pillColor: 'bg-red-100 text-red-600', iconColor: 'text-red-500', message: 'Sensor-A at DT-001-03 is offline', time: '10:45 AM' },
  { severity: 'HIGH', pillColor: 'bg-orange-100 text-orange-600', iconColor: 'text-orange-500', message: 'Cloud sync latency > 200ms', time: '10:30 AM' },
  { severity: 'MEDIUM', pillColor: 'bg-yellow-100 text-yellow-700', iconColor: 'text-yellow-500', message: 'Disk usage is above 80% on Edge Server-02', time: '09:00 AM' },
];

export default function SystemHealth() {
  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="SYSTEM HEALTH MONITORING"
      pageSubtitle=""
      pageIcon={Activity}
      showDatePicker={false}
      showRegionSelector={false}
      actionButtons={actionButtons}
    >
      {/* System Status Banner */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 lg:p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-sm font-bold text-gray-800">
            SYSTEM STATUS <span className="font-normal text-gray-500">- All Operational</span>
          </span>
        </div>

        {/* 4 Status Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Core Systems */}
          <div className="flex items-center gap-4 bg-green-50/60 rounded-xl border border-green-100 p-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <Server size={22} className="text-gray-700" />
            </div>
            <div className="min-w-0">
              <span className="text-sm text-gray-600">Core Systems</span>
              <div className="flex items-center gap-1.5">
                <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                <span className="text-xl font-bold text-gray-900">100%</span>
              </div>
              <span className="text-xs text-gray-400">Up 30d</span>
            </div>
          </div>

          {/* Edge Systems */}
          <div className="flex items-center gap-4 bg-green-50/60 rounded-xl border border-green-100 p-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <Wifi size={22} className="text-gray-700" />
            </div>
            <div className="min-w-0">
              <span className="text-sm text-gray-600">Edge Systems</span>
              <div className="flex items-center gap-1.5">
                <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                <span className="text-xl font-bold text-gray-900">98.7%</span>
              </div>
              <span className="text-xs text-gray-400">Up 30d</span>
            </div>
          </div>

          {/* Cloud Services */}
          <div className="flex items-center gap-4 bg-green-50/60 rounded-xl border border-green-100 p-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <Cloud size={22} className="text-gray-700" />
            </div>
            <div className="min-w-0">
              <span className="text-sm text-gray-600">Cloud Services</span>
              <div className="flex items-center gap-1.5">
                <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                <span className="text-xl font-bold text-gray-900">99.9%</span>
              </div>
              <span className="text-xs text-gray-400">Up 30d</span>
            </div>
          </div>

          {/* Security Status */}
          <div className="flex items-center gap-4 bg-green-50/60 rounded-xl border border-green-100 p-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <Shield size={22} className="text-gray-700" />
            </div>
            <div className="min-w-0">
              <span className="text-sm text-gray-600">Security Status</span>
              <div className="flex items-center gap-1.5">
                <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                <span className="text-xl font-bold text-gray-900">Secure</span>
              </div>
              <span className="text-xs text-gray-400">No Threats Detected</span>
            </div>
          </div>
        </div>
      </div>

      {/* Three Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* COL 1: System Metrics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="text-sm font-bold text-[#1a237e] uppercase tracking-wide mb-4 flex items-center gap-2">
            <BarChart3 size={16} className="text-blue-600" /> System Metrics
          </h3>
          <div className="space-y-4">
            {systemMetrics.map((metric, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-500">{metric.label}</span>
                  <span className="text-xs font-semibold text-gray-800">{metric.value}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`${metric.color} h-2 rounded-full transition-all`}
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* COL 2: Recent Events */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="text-sm font-bold text-[#1a237e] uppercase tracking-wide mb-4 flex items-center gap-2">
            <FileText size={16} className="text-blue-600" /> Recent Events
          </h3>
          <div className="space-y-1">
            {recentEvents.map((event, idx) => {
              const Icon = event.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className={`w-8 h-8 rounded-lg ${event.iconBg} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={16} className={event.iconColor} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400">{event.time}</p>
                    <p className="text-sm text-gray-800 truncate">{event.desc}</p>
                  </div>
                  <ChevronRight size={16} className="text-gray-400 flex-shrink-0" />
                </div>
              );
            })}
          </div>
        </div>

        {/* COL 3: Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="text-sm font-bold text-[#1a237e] uppercase tracking-wide mb-4 flex items-center gap-2">
            <Activity size={16} className="text-blue-600" /> Performance
          </h3>
          <div className="space-y-1">
            {performanceMetrics.map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <div key={idx} className="flex items-center gap-3 py-2.5 border-b border-gray-100 last:border-b-0">
                  <Icon size={16} className="text-gray-400 flex-shrink-0" />
                  <span className="text-sm text-gray-600 flex-1">{metric.label}</span>
                  <span className={`text-sm font-semibold ${metric.color}`}>{metric.value}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ALERTS & NOTIFICATIONS */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h3 className="text-sm font-bold text-[#1a237e] uppercase tracking-wide mb-4 flex items-center gap-2">
          <AlertTriangle size={16} className="text-blue-600" /> Alerts & Notifications
        </h3>
        <div className="space-y-2">
          {alerts.map((alert, idx) => (
            <div
              key={idx}
              className="flex flex-wrap items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <AlertTriangle size={18} className={alert.iconColor} />
              <span className={`${alert.pillColor} text-[10px] font-bold uppercase px-2.5 py-1 rounded-full flex-shrink-0`}>
                {alert.severity}
              </span>
              <span className="text-sm text-gray-700 flex-1 min-w-[150px]">{alert.message}</span>
              <span className="text-sm text-gray-400 flex-shrink-0">{alert.time}</span>
              <ChevronRight size={16} className="text-gray-400 flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
