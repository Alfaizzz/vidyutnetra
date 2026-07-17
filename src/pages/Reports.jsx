import React, { useState } from 'react';
import {
  LayoutGrid,
  ShieldAlert,
  Brain,
  AlertTriangle,
  Radio,
  TrendingUp,
  Settings,
  Box,
  Package,
  Map,
  FileText,
  BarChart3,
  Download,
  Mail,
  Calendar,
  ChevronDown,
  CheckSquare,
  Square,
  Circle,
  ArrowRight,
  Search,
  Clock,
  IndianRupee,
  Users,
  Zap,
  Activity,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Share2,
  FilePlus,
  CalendarClock,
  FileSpreadsheet,
  FileJson,
  FileType,
  Wrench,
  Save,
  PieChart,
  DollarSign,
  ClipboardCheck,
  SlidersHorizontal,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';

// Top nav tabs (contextual sliding window for this page)
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: ShieldAlert, path: '/theft-detection' },
  { label: 'Predictive Maintenance', icon: Wrench, path: '/predictive-maintenance' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Reports', icon: FileText, path: '/reports' },
];

// Sidebar navigation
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
      { label: 'AI Applications', icon: Brain, path: '/ai-applications' },
      { label: 'Alerts', icon: AlertTriangle, path: '/alerts' },
    ],
  },
  {
    section: 'OPERATIONS',
    items: [
      { label: 'Command Center', icon: Radio, path: '/command-center' },
      { label: 'Load Forecasting', icon: TrendingUp, path: '/load-forecasting' },
      { label: 'Grid Optimization', icon: Settings, path: '#' },
      { label: 'Maintenance', icon: Wrench, path: '/predictive-maintenance' },
    ],
  },
  {
    section: 'SYSTEM & DATA',
    items: [
      { label: 'Digital Twin', icon: Box, path: '/digital-twin' },
      { label: 'Asset Management', icon: Package, path: '#' },
      { label: 'GIS View', icon: Map, path: '/gis' },
    ],
  },
  {
    section: 'REPORTS',
    items: [
      { label: 'Reports', icon: FileText, path: '/reports', active: true },
      { label: 'Analytics', icon: BarChart3, path: '#' },
    ],
  },
];

// Action buttons
const actionButtons = [
  { label: 'Generate Report', icon: FilePlus, variant: 'primary', onClick: () => {} },
  { label: 'Schedule Report', icon: CalendarClock, variant: 'success', onClick: () => {} },
  { label: 'Export Data', icon: Download, variant: 'danger', onClick: () => {} },
  { label: 'Share Dashboard', icon: Share2, variant: 'purple', onClick: () => {} },
];

// Tabs
const tabs = [
  { label: 'Theft Reports', icon: ShieldAlert },
  { label: 'Performance', icon: Activity },
  { label: 'Financial', icon: IndianRupee },
  { label: 'Audit', icon: ClipboardCheck },
  { label: 'Custom', icon: SlidersHorizontal },
];

// Report data
const reports = [
  { name: 'Theft Detection Summary', type: 'PDF', generated: '10:32 AM' },
  { name: 'AT&C Loss Analysis', type: 'PDF', generated: '09:00 AM' },
  { name: 'Monthly Performance', type: 'PDF', generated: '01 Jan 2026' },
  { name: 'Revenue Recovery', type: 'PDF', generated: '28 Dec 2025' },
  { name: 'Predictive Maintenance', type: 'PDF', generated: '15 Dec 2025' },
  { name: 'Zero-Day Attack Analysis', type: 'PDF', generated: '10 Dec 2025' },
  { name: 'Annual Compliance Audit', type: 'PDF', generated: '30 Nov 2025' },
];

// Performance metrics
const performanceMetrics = [
  { label: 'Total Theft Cases', value: '47', icon: ShieldAlert, color: 'text-red-600', bg: 'bg-red-100' },
  { label: 'Revenue Recovered', value: '₹245 Cr', icon: IndianRupee, color: 'text-green-600', bg: 'bg-green-100' },
  { label: 'Field Efficiency', value: '85%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: 'Response Time (Avg)', value: '2.7s', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
];

// Trend analysis
const trendData = [
  { label: 'Theft Detection Rate', value: '94.7%', direction: 'up', color: 'text-green-600' },
  { label: 'AT&C Loss', value: '18.5% → 16.2%', direction: 'down', color: 'text-green-600' },
  { label: 'Grid Reliability', value: '94.3%', direction: 'up', color: 'text-green-600' },
  { label: 'Maintenance Savings', value: '₹12 Cr', direction: 'up', color: 'text-green-600' },
];

export default function Reports() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [metrics, setMetrics] = useState({
    theft: true,
    energy: true,
    cost: true,
    maintenance: false,
  });

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="REPORTS & ANALYTICS CENTER"
      pageIcon={FileText}
      actionButtons={actionButtons}
    >
      {/* Tab Bar */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab, idx) => {
          const TabIcon = tab.icon;
          const isActive = idx === activeTab;
          return (
            <button
              key={tab.label}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                isActive
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-gray-800'
              }`}
            >
              <TabIcon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Top Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Available Reports */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="flex items-center gap-2 text-sm font-bold tracking-wider text-blue-700 uppercase">
              <FileText className="w-4 h-4" />
              Available Reports
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 text-xs uppercase tracking-wider border-b border-gray-100">
                  <th className="text-left px-5 py-3 font-medium">Report Name</th>
                  <th className="text-left px-3 py-3 font-medium">Type</th>
                  <th className="text-left px-3 py-3 font-medium">Generated</th>
                  <th className="text-center px-3 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-5 py-3 text-gray-800 font-medium whitespace-nowrap">{report.name}</td>
                    <td className="px-3 py-3">
                      <span className="flex items-center gap-1 text-gray-500 whitespace-nowrap">
                        <FileText className="w-4 h-4 text-red-500" />
                        {report.type}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-gray-500 whitespace-nowrap">{report.generated}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-green-50 text-green-600 transition-colors">
                          <Mail className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 border-t border-gray-100">
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1 transition-colors">
              View All Reports <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Custom Report Builder */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="flex items-center gap-2 text-sm font-bold tracking-wider text-blue-700 uppercase">
              <SlidersHorizontal className="w-4 h-4" />
              Custom Report Builder
            </h2>
          </div>
          <div className="p-5 space-y-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Parameters:</p>

            {/* Date Range */}
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">Date Range</label>
              <div className="flex items-center gap-2 flex-wrap">
                <div className="relative flex-1 min-w-[140px]">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    defaultValue="01 Jan 2026"
                    className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <span className="text-gray-400 text-sm">to</span>
                <div className="relative flex-1 min-w-[140px]">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    defaultValue="31 Jan 2026"
                    className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Zone & Sector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">Zone</label>
                <div className="relative">
                  <select className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 appearance-none focus:outline-none focus:border-blue-500 pr-8">
                    <option>All Zones</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">Sector</label>
                <div className="relative">
                  <select className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 appearance-none focus:outline-none focus:border-blue-500 pr-8">
                    <option>All Sectors</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Metrics Checkboxes */}
            <div>
              <label className="text-xs text-gray-500 mb-2 block">Metrics</label>
              <div className="flex flex-wrap gap-4">
                {[
                  { key: 'theft', label: 'Theft' },
                  { key: 'energy', label: 'Energy' },
                  { key: 'cost', label: 'Cost' },
                  { key: 'maintenance', label: 'Maintenance' },
                ].map((m) => (
                  <label key={m.key} className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                    <button
                      type="button"
                      onClick={() => setMetrics((prev) => ({ ...prev, [m.key]: !prev[m.key] }))}
                      className="focus:outline-none"
                    >
                      {metrics[m.key] ? (
                        <CheckSquare className="w-4 h-4 text-blue-600" />
                      ) : (
                        <Square className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                    {m.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Format Radio Group */}
            <div>
              <label className="text-xs text-gray-500 mb-2 block">Format</label>
              <div className="flex flex-wrap gap-4">
                {[
                  { key: 'pdf', label: 'PDF' },
                  { key: 'excel', label: 'Excel' },
                  { key: 'csv', label: 'CSV' },
                  { key: 'json', label: 'JSON' },
                ].map((f) => (
                  <label key={f.key} className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                    <button
                      type="button"
                      onClick={() => setSelectedFormat(f.key)}
                      className="focus:outline-none"
                    >
                      <div
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          selectedFormat === f.key
                            ? 'border-blue-600'
                            : 'border-gray-400'
                        }`}
                      >
                        {selectedFormat === f.key && (
                          <div className="w-2 h-2 rounded-full bg-blue-600" />
                        )}
                      </div>
                    </button>
                    {f.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
                <FileText className="w-4 h-4" />
                Generate Report
              </button>
              <button className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                Schedule
              </button>
              <button className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
                <Save className="w-4 h-4" />
                Save Template
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Metrics */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="flex items-center gap-2 text-sm font-bold tracking-wider text-blue-700 uppercase">
              <BarChart3 className="w-4 h-4" />
              Performance Metrics
            </h2>
          </div>
          <div className="p-5 space-y-4">
            {performanceMetrics.map((metric, idx) => {
              const MetricIcon = metric.icon;
              return (
                <div key={idx} className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg ${metric.bg} flex items-center justify-center flex-shrink-0`}>
                    <MetricIcon className={`w-5 h-5 ${metric.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">{metric.label}</p>
                  </div>
                  <p className="text-lg font-bold text-gray-800">{metric.value}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trend Analysis */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="flex items-center gap-2 text-sm font-bold tracking-wider text-blue-700 uppercase">
              <TrendingUp className="w-4 h-4" />
              Trend Analysis
            </h2>
          </div>
          <div className="p-5 space-y-4">
            {trendData.map((trend, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  {trend.direction === 'up' ? (
                    <ArrowUpRight className="w-5 h-5 text-blue-600" />
                  ) : trend.direction === 'down' ? (
                    <ArrowDownRight className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Minus className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">{trend.label}</p>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-lg font-bold text-gray-800">{trend.value}</p>
                  <span className={trend.color}>
                    {trend.direction === 'up' ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : trend.direction === 'down' ? (
                      <TrendingDown className="w-4 h-4" />
                    ) : (
                      <Minus className="w-4 h-4" />
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
