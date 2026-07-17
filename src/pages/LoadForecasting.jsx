import React, { useState } from 'react';
import {
  LayoutGrid,
  ShieldAlert,
  TrendingUp,
  Zap,
  BarChart3,
  Layers,
  Activity,
  Eye,
  Brain,
  FileText,
  Play,
  RefreshCw,
  Download,
  Moon,
  Clock,
  CheckCircle,
  AlertTriangle,
  Plus,
  Battery,
  AlertCircle,
  Check,
  Settings,
  Wrench,
  ClipboardList,
  Bell,
} from 'lucide-react';
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  ComposedChart,
  ReferenceLine,
} from 'recharts';
import DashboardLayout from '../components/layout/DashboardLayout';

// --- Nav Tabs ---
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: Eye, path: '/theft-detection' },
  { label: 'Predictive Maintenance', icon: Wrench, path: '/predictive-maintenance' },
  { label: 'Load Forecasting', icon: Zap, path: '/load-forecasting' },
  { label: 'Optimization', icon: Settings, path: '#' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Reports', icon: FileText, path: '/reports' },
  { label: 'Admin', icon: Settings, path: '/admin' },
];

const forecastData = [
  { day: 'Mon', historical: 400, forecast: null, upper: null, lower: null },
  { day: 'Tue', historical: 420, forecast: null, upper: null, lower: null },
  { day: 'Wed', historical: 500, forecast: null, upper: null, lower: null },
  { day: 'Thu', historical: 480, forecast: 480, upper: 510, lower: 450 },
  { day: 'Fri', historical: null, forecast: 540, upper: 580, lower: 500 },
  { day: 'Sat', historical: null, forecast: 580, upper: 620, lower: 540 },
  { day: 'Sun', historical: null, forecast: 520, upper: 570, lower: 470 },
];

const feederData = [
  { feeder: 'FD-001', current: 45.2, capacity: 50, utilization: 90.4, status: 'High' },
  { feeder: 'FD-002', current: 38.7, capacity: 50, utilization: 77.4, status: 'Normal' },
  { feeder: 'FD-003', current: 42.1, capacity: 50, utilization: 84.2, status: 'Normal' },
  { feeder: 'FD-004', current: 46.8, capacity: 50, utilization: 93.6, status: 'Critical' },
  { feeder: 'FD-005', current: 35.2, capacity: 50, utilization: 70.4, status: 'Low' },
];

const sidebarItems = [
  {
    section: 'OVERVIEW',
    items: [{ label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' }],
  },
  {
    section: 'ANALYTICS',
    items: [
      { label: 'Theft Detection', icon: ShieldAlert, path: '/theft-detection' },
      { label: 'Load Forecasting', icon: TrendingUp, path: '/load-forecasting', active: true },
      { label: 'Grid Optimization', icon: Zap, path: '/optimization' },
      { label: 'Demand Response', icon: BarChart3, path: '/demand-response' },
      { label: 'Capacity Planning', icon: Layers, path: '/capacity-planning' },
    ],
  },
  {
    section: 'MONITORING',
    items: [
      { label: 'Energy Flow', icon: Activity, path: '/energy-flow' },
      { label: 'Loss Analysis', icon: Eye, path: '/loss-analysis' },
      { label: 'ML Insights', icon: Brain, path: '/ml-insights' },
    ],
  },
  {
    section: 'REPORTS',
    items: [
      { label: 'Reports', icon: FileText, path: '/reports' },
      { label: 'Audit Logs', icon: ClipboardList, path: '#' },
      { label: 'Alerts', icon: Bell, path: '#' },
    ],
  },
];

const actionButtons = [
  { label: 'Run Forecast', icon: Play, variant: 'primary', onClick: () => {} },
  { label: 'Balance Load', icon: RefreshCw, variant: 'success', onClick: () => {} },
  { label: 'Capacity Plan', icon: Layers, variant: 'info', onClick: () => {} },
  { label: 'Export Report', icon: Download, variant: 'purple', onClick: () => {} },
];

function StatusBadge({ status }) {
  if (status === 'Critical') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-600 border border-red-200">
        <AlertCircle className="w-3 h-3" />
        {status}
      </span>
    );
  }
  if (status === 'High') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-orange-50 text-orange-600 border border-orange-200">
        <AlertTriangle className="w-3 h-3" />
        {status}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-600 border border-green-200">
      <Check className="w-3 h-3" />
      {status}
    </span>
  );
}

export default function LoadForecasting() {
  const [activeTab, setActiveTab] = useState('Forecast');

  const contentTabs = [
    { label: 'Forecast', icon: TrendingUp },
    { label: 'Optimization', icon: Zap },
    { label: 'Capacity Planning', icon: Layers },
    { label: 'Demand Response', icon: BarChart3 },
  ];

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="LOAD FORECASTING & GRID OPTIMIZATION"
      pageIcon={Zap}
      actionButtons={actionButtons}
      userName="Admin"
      userRole="DISCOM Administrator"
    >
      <div className="space-y-6">
        {/* Content Tab Bar */}
        <div className="flex items-center gap-2 flex-wrap">
          {contentTabs.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.label;
            return (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.label)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#2962ff] text-white shadow-sm'
                    : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <TabIcon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Load Forecast Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#1a237e] mb-4 tracking-wide">
              <TrendingUp className="w-4 h-4" />
              LOAD FORECAST - Next 7 Days
            </h2>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={forecastData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                    axisLine={{ stroke: '#e5e7eb' }}
                    tickLine={{ stroke: '#e5e7eb' }}
                  />
                  <YAxis
                    domain={[350, 620]}
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                    axisLine={{ stroke: '#e5e7eb' }}
                    tickLine={{ stroke: '#e5e7eb' }}
                    label={{ value: 'MW', angle: -90, position: 'insideLeft', fill: '#6b7280', fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      color: '#111827',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', color: '#6b7280' }} />
                  <ReferenceLine
                    x="Thu"
                    stroke="#9ca3af"
                    strokeDasharray="5 5"
                    label={{ value: 'Today', fill: '#6b7280', fontSize: 10, position: 'top' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="upper"
                    stroke="none"
                    fill="#22c55e"
                    fillOpacity={0.15}
                    name="Confidence Interval"
                    connectNulls={false}
                  />
                  <Area
                    type="monotone"
                    dataKey="lower"
                    stroke="none"
                    fill="#ffffff"
                    fillOpacity={1}
                    legendType="none"
                    connectNulls={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="historical"
                    stroke="#2563eb"
                    strokeWidth={2}
                    dot={{ fill: '#2563eb', r: 4 }}
                    name="Historical"
                    connectNulls={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="forecast"
                    stroke="#16a34a"
                    strokeWidth={2}
                    strokeDasharray="6 3"
                    dot={{ fill: '#16a34a', r: 4 }}
                    name="Forecast"
                    connectNulls={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            {/* Stat Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-4 h-4 text-yellow-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">Peak Load</p>
                  <p className="text-sm font-semibold text-gray-800">
                    580 MW <span className="text-gray-400 font-normal">at 18:00</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Moon className="w-4 h-4 text-blue-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">Min Load</p>
                  <p className="text-sm font-semibold text-gray-800">
                    320 MW <span className="text-gray-400 font-normal">at 04:00</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Grid Optimization Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#1a237e] mb-4 tracking-wide">
              <Zap className="w-4 h-4" />
              GRID OPTIMIZATION - Real-time Load Balancing
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[500px]">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wider rounded-tl-lg">Feeder</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Current (MW)</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Capacity (MW)</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Utilization (%)</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wider rounded-tr-lg">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {feederData.map((row, idx) => (
                    <tr key={row.feeder} className={idx % 2 === 1 ? 'bg-gray-50/60' : ''}>
                      <td className="px-3 py-2.5 font-medium text-gray-800">{row.feeder}</td>
                      <td className="px-3 py-2.5 text-gray-600">{row.current}</td>
                      <td className="px-3 py-2.5 text-gray-600">{row.capacity}</td>
                      <td
                        className={`px-3 py-2.5 font-semibold ${
                          row.utilization >= 90 ? 'text-red-600' : 'text-green-600'
                        }`}
                      >
                        {row.utilization}%
                      </td>
                      <td className="px-3 py-2.5">
                        <StatusBadge status={row.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Optimization Action Banner */}
            <div className="mt-4 flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <p className="text-sm text-amber-700">
                <span className="font-semibold">Optimization Action:</span> Shift 4.2 MW from FD-004 to FD-005
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Demand Response */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#1a237e] mb-4 tracking-wide">
              <BarChart3 className="w-4 h-4" />
              DEMAND RESPONSE
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-4 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">Current Demand</p>
                  <p className="text-lg font-bold text-blue-600">2.4 GW</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Battery className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">Available Capacity</p>
                  <p className="text-lg font-bold text-green-600">2.6 GW</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">Reserve Margin</p>
                  <p className="text-lg font-bold text-green-600">7.7%</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">Peak Demand Window</p>
                  <p className="text-lg font-bold text-red-600">18:00 - 20:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Capacity Planning */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#1a237e] mb-4 tracking-wide">
              <Layers className="w-4 h-4" />
              CAPACITY PLANNING
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-4 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">Peak Demand Projection</p>
                  <p className="text-lg font-bold text-red-600">2.8 GW</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">Current Capacity</p>
                  <p className="text-lg font-bold text-blue-600">2.6 GW</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">Projected Shortfall</p>
                  <p className="text-lg font-bold text-red-600">
                    200 MW <span className="text-sm font-normal text-gray-400">by 2026 Q3</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Plus className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">Recommended Capacity Addition</p>
                  <p className="text-lg font-bold text-blue-600">250 MW</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
