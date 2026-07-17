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
  Monitor,
  Building2,
  TowerControl,
  ChevronDown,
  ChevronRight,
  CheckCircle,
  Clock,
  ArrowDown,
  RefreshCw,
  Play,
  Upload,
  Zap,
  Search,
  Eye,
  Network,
  Settings,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';

// Top nav tabs (contextual sliding window for this page)
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: Eye, path: '/theft-detection' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Digital Twin', icon: Box, path: '/digital-twin' },
  { label: 'Topology', icon: Network, path: '/topology' },
  { label: 'Settings', icon: Settings, path: '#' },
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
      { label: 'Digital Twin', icon: Box, path: '/digital-twin', active: true },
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
];

// --- Action Buttons ---
const actionButtons = [
  { label: 'Sync Twin', icon: RefreshCw, variant: 'primary', onClick: () => {} },
  { label: 'Reconcile', icon: CheckCircle, variant: 'success', onClick: () => {} },
  { label: 'Update Asset', icon: Upload, variant: 'info', onClick: () => {} },
  { label: 'Run Simulation', icon: Play, variant: 'purple', onClick: () => {} },
];

// --- Energy Flow Nodes ---
const flowNodes = [
  { icon: Building2, label: 'Zone 03', value: '45.2 kW' },
  { icon: Building2, label: 'Sector 07', value: '42.7 kW' },
  { icon: TowerControl, label: 'Feeder 01', value: '38.5 kW' },
  { icon: Monitor, label: 'Device 02', value: '26.1 kW' },
];

// --- Header Right Content ---
const HeaderRight = () => (
  <div className="flex items-center gap-3 flex-wrap">
    <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200 cursor-pointer">
      <span className="text-sm text-gray-600">Noida Discom</span>
      <ChevronDown size={14} className="text-gray-400" />
    </div>
    <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200 cursor-pointer">
      <span className="text-sm text-gray-600">Today</span>
      <ChevronDown size={14} className="text-gray-400" />
    </div>
    <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
      <span className="text-xs text-green-700 font-medium">Auto Refresh: ON</span>
    </div>
  </div>
);

export default function DigitalTwin() {
  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="DIGITAL TWIN"
      pageSubtitle="Network Topology Simulation"
      pageIcon={Box}
      headerRight={<HeaderRight />}
      showDatePicker={false}
      showRegionSelector={false}
      actionButtons={actionButtons}
    >
      {/* DIGITAL TWIN STATUS — 4 Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Sync Status */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 uppercase tracking-wider">Sync Status</span>
            <CheckCircle size={18} className="text-green-600" />
          </div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl font-bold text-gray-900">Synced</span>
            <span className="text-sm text-gray-500">/ 100%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2 mt-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }} />
          </div>
        </div>

        {/* Twin Version */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 uppercase tracking-wider">Twin Version</span>
            <Monitor size={18} className="text-blue-600" />
          </div>
          <span className="text-xl font-bold text-gray-900">v2.3.1</span>
        </div>

        {/* Deviation */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 uppercase tracking-wider">Deviation</span>
            <ArrowDown size={18} className="text-green-600" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900">0.4%</span>
            <span className="flex items-center text-sm text-green-600">
              <ArrowDown size={14} /> 0.1%
            </span>
          </div>
        </div>

        {/* Last Update */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 uppercase tracking-wider">Last Update</span>
            <Clock size={18} className="text-blue-600" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900">10:32 AM</span>
            <span className="text-sm text-gray-500">/ Today</span>
          </div>
        </div>
      </div>

      {/* HIERARCHICAL ENERGY FLOW */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-blue-700" />
          <h2 className="text-xs font-bold tracking-wider text-[#1a237e] uppercase">
            Hierarchical Energy Flow
          </h2>
        </div>

        {/* Animation Label */}
        <div className="text-center mb-4">
          <span className="text-xs text-gray-500 bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
            Energy Flow Animation
          </span>
        </div>

        {/* Flow Boxes */}
        <div className="flex flex-wrap items-center justify-center gap-2 lg:gap-4 overflow-x-auto">
          {flowNodes.map((node, idx) => {
            const Icon = node.icon;
            return (
              <React.Fragment key={idx}>
                <div className="flex flex-col items-center">
                  <div className="border-2 border-blue-200 rounded-xl p-4 text-center min-w-[120px] bg-blue-50/40">
                    <Icon size={24} className="text-blue-600 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-gray-900">{node.label}</p>
                    <p className="text-lg font-bold text-blue-600 mt-1">{node.value}</p>
                  </div>
                  {idx < flowNodes.length - 1 && (
                    <span className="mt-2 text-[10px] bg-red-50 text-red-600 border border-red-200 px-2 py-0.5 rounded-full whitespace-nowrap">
                      <AlertTriangle size={10} className="inline mr-1" />
                      Theft Detected
                    </span>
                  )}
                </div>
                {idx < flowNodes.length - 1 && (
                  <ChevronRight size={28} className="text-blue-500 flex-shrink-0 hidden sm:block" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Banners */}
        <div className="mt-6 flex flex-col md:flex-row gap-3">
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-4 py-3 flex-1">
            <CheckCircle size={18} className="text-green-600 flex-shrink-0" />
            <span className="text-sm text-green-700">
              Digital Twin: Energy Balance Verified
            </span>
          </div>
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3 flex-1">
            <AlertTriangle size={18} className="text-red-600 flex-shrink-0" />
            <span className="text-sm text-red-700">
              Violation: Positive Variance at Level 4 -- Device 02
            </span>
          </div>
        </div>
      </div>

      {/* Two Columns Bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT: Expected vs Actual */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-blue-700" />
            <h3 className="text-xs font-bold tracking-wider text-[#1a237e] uppercase">
              Expected vs Actual
            </h3>
          </div>

          {/* Expected */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-500">Expected</span>
              <span className="text-sm font-semibold text-blue-600">38.5 kW</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div className="bg-blue-500 h-3 rounded-full" style={{ width: '70%' }} />
            </div>
          </div>

          {/* Actual */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-500">Actual</span>
              <span className="text-sm font-semibold text-green-600">26.1 kW</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div className="bg-green-500 h-3 rounded-full" style={{ width: '50%' }} />
            </div>
          </div>

          {/* Deviation & Status */}
          <div className="border-t border-gray-100 pt-4 mt-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Deviation</span>
              <span className="text-sm font-bold text-red-600">12.4 kW (32%)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Status</span>
              <span className="flex items-center gap-1 text-sm font-bold text-orange-500">
                <AlertTriangle size={14} /> Violation
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT: Twin Comparison */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Search className="w-5 h-5 text-blue-700" />
            <h3 className="text-xs font-bold tracking-wider text-[#1a237e] uppercase">
              Twin Comparison
            </h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Physical Asset</span>
              <span className="text-sm font-semibold text-gray-900">DT-001-03</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Digital Twin</span>
              <span className="text-sm font-semibold text-gray-900">DT-001-03</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Match</span>
              <span className="flex items-center gap-1 text-sm font-semibold text-green-600">
                <CheckCircle size={14} /> 98.7%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Discrepancy</span>
              <span className="text-sm font-semibold text-orange-600">GPS Offset 2.3 m</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
