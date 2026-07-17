import React from 'react';
import {
  LayoutGrid,
  ShieldAlert,
  Share2,
  BarChart3,
  Search,
  Zap,
  Activity,
  GitBranch,
  TrendingDown,
  Brain,
  FileText,
  Settings,
  Users,
  ScrollText,
  HelpCircle,
  AlertTriangle,
  CheckCircle,
  ChevronRight,
  Gauge,
  Radio,
  Lock,
  Unlock,
  ShieldCheck,
  FileDown,
  Wrench,
  ClipboardList,
} from 'lucide-react';

// Top nav tabs
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: ShieldAlert, path: '/theft-detection' },
  { label: 'Physical Tampering', icon: Wrench, path: '/physical-tampering' },
  { label: 'Topology', icon: Share2, path: '/topology' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Reports', icon: FileText, path: '/reports' },
  { label: 'Admin', icon: Settings, path: '/admin' },
];
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceArea,
} from 'recharts';
import DashboardLayout from '../components/layout/DashboardLayout';

// --- Chart Data ---
const currentSignatureData = [
  { time: '00:00', supplyA: 42, loadB: 40 },
  { time: '01:00', supplyA: 40, loadB: 38 },
  { time: '02:00', supplyA: 38, loadB: 36 },
  { time: '03:00', supplyA: 36, loadB: 34 },
  { time: '04:00', supplyA: 35, loadB: 33 },
  { time: '05:00', supplyA: 37, loadB: 35 },
  { time: '06:00', supplyA: 40, loadB: 38 },
  { time: '07:00', supplyA: 42, loadB: 40 },
  { time: '08:00', supplyA: 43, loadB: 41 },
  { time: '09:00', supplyA: 44, loadB: 42 },
  { time: '10:00', supplyA: 45, loadB: 43 },
  { time: '11:00', supplyA: 44, loadB: 42 },
  { time: '12:00', supplyA: 45, loadB: 28 },
  { time: '13:00', supplyA: 44, loadB: 20 },
  { time: '14:00', supplyA: 43, loadB: 18 },
  { time: '15:00', supplyA: 44, loadB: 16 },
  { time: '16:00', supplyA: 45, loadB: 15 },
  { time: '17:00', supplyA: 44, loadB: 17 },
  { time: '18:00', supplyA: 43, loadB: 19 },
  { time: '19:00', supplyA: 42, loadB: 38 },
  { time: '20:00', supplyA: 41, loadB: 39 },
  { time: '21:00', supplyA: 40, loadB: 38 },
  { time: '22:00', supplyA: 39, loadB: 37 },
  { time: '23:00', supplyA: 38, loadB: 36 },
  { time: '24:00', supplyA: 37, loadB: 35 },
];

// --- Sidebar Items ---
const sidebarItems = [
  {
    section: 'OVERVIEW',
    items: [
      { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
      { label: 'Theft Detection', icon: ShieldAlert, path: '/theft-detection' },
      { label: 'Topology', icon: Share2, path: '/topology' },
    ],
  },
  {
    section: 'ANALYTICS',
    items: [
      { label: 'Consumption', icon: BarChart3, path: '/consumption' },
      { label: 'Theft Analytics', icon: Search, path: '/theft-analytics', active: true },
      { label: 'Energy Flow', icon: Zap, path: '/energy-flow' },
      { label: 'Loss Analysis', icon: TrendingDown, path: '/loss-analysis' },
      { label: 'ML Insights', icon: Brain, path: '/ml-insights' },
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
      { label: 'Settings', icon: Settings, path: '/settings' },
      { label: 'User Management', icon: Users, path: '/users' },
      { label: 'System Logs', icon: ScrollText, path: '/system-logs' },
      { label: 'Help & Support', icon: HelpCircle, path: '/help' },
    ],
  },
];

// --- Action Buttons ---
const actionButtons = [
  { label: 'Verify Sensors', icon: CheckCircle, variant: 'success', onClick: () => {} },
  { label: 'Calibrate CT', icon: Wrench, variant: 'primary', onClick: () => {} },
  { label: 'Log Tamper', icon: ClipboardList, variant: 'danger', onClick: () => {} },
  { label: 'Generate Report', icon: FileDown, variant: 'info', onClick: () => {} },
];

// --- Sensor Cards Data ---
const sensorCards = [
  {
    name: 'Sensor-A',
    subtitle: 'Supply CT',
    status: 'Active',
    statusColor: 'green',
    value: '45.2A',
    iconColor: 'text-slate-500',
    Icon: Radio,
  },
  {
    name: 'Sensor-B',
    subtitle: 'Load CT',
    status: 'Active',
    statusColor: 'green',
    value: '28.7A',
    iconColor: 'text-slate-500',
    Icon: Radio,
  },
  {
    name: 'Enclosure',
    subtitle: 'Tamper',
    status: 'Closed',
    statusColor: 'green',
    value: '',
    iconColor: 'text-slate-500',
    Icon: Lock,
  },
  {
    name: 'Terminal',
    subtitle: 'Cover',
    status: 'Secure',
    statusColor: 'green',
    value: '',
    iconColor: 'text-slate-500',
    Icon: ShieldCheck,
  },
];

// --- Tamper Signature Details ---
const tamperDetails = [
  {
    icon: Activity,
    label: 'Current Variance',
    sublabel: 'Bypass Confirmed',
    value: '16.5A',
    color: 'text-red-500',
  },
  {
    icon: Gauge,
    label: 'Phase Angle Deviation',
    sublabel: 'Magnetic Tamper Suspected',
    value: '12.3°',
    color: 'text-orange-500',
  },
  {
    icon: Activity,
    label: 'Harmonic Distortion',
    sublabel: 'CT Saturation',
    value: 'Odd-order Harmonics Detected',
    color: 'text-orange-500',
  },
  {
    icon: Activity,
    label: 'Flatline Detection',
    sublabel: 'No load-side current for',
    value: '2.5 hours',
    color: 'text-red-500',
  },
  {
    icon: Unlock,
    label: 'Tamper Events',
    sublabel: 'Enclosure opened',
    value: '07:20 AM / 07:35 AM',
    color: 'text-[#1a237e]',
    hasArrow: true,
  },
];

export default function PhysicalTampering() {
  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="PHYSICAL TAMPERING DETECTION SYSTEM"
      pageSubtitle="Real-time sensor monitoring and tamper signature analysis"
      pageIcon={ShieldAlert}
      showDatePicker={true}
      showRegionSelector={true}
      userName="Admin"
      userRole="DISCOM Administrator"
      actionButtons={actionButtons}
    >
      {/* SENSOR STATUS & HEALTH */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Radio size={18} className="text-[#1a237e]" />
          <h2 className="text-sm font-bold text-[#1a237e] uppercase tracking-wider">
            Sensor Status &amp; Health
          </h2>
        </div>

        {/* 4 Sensor Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {sensorCards.map((card, idx) => {
            const CardIcon = card.Icon;
            return (
              <div
                key={idx}
                className="bg-green-50 rounded-xl p-4 border border-green-200 hover:border-green-300 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-lg bg-white border border-gray-200 flex items-center justify-center">
                    <CardIcon size={26} className={card.iconColor} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{card.name}</p>
                    {card.subtitle && (
                      <p className="text-[10px] text-gray-500">{card.subtitle}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        card.statusColor === 'green' ? 'bg-green-500' : 'bg-red-500'
                      }`}
                    />
                    <span className={card.statusColor === 'green' ? 'text-green-600' : 'text-red-500'}>
                      {card.status}
                    </span>
                  </span>
                  {card.value && (
                    <span className="text-lg font-bold text-green-700">{card.value}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Differential Current Banner */}
        <div className="bg-amber-50 border border-amber-300 rounded-xl px-5 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm font-semibold text-gray-700">
              Differential Current:
            </span>
            <span className="text-2xl font-bold text-red-600">16.5A</span>
            <AlertTriangle size={18} className="text-amber-500" />
          </div>
        </div>
      </div>

      {/* TWO COLUMN MIDDLE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* LEFT: Current Signature Analysis */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-bold text-[#1a237e] flex items-center gap-2 uppercase tracking-wide">
              <Activity size={16} className="text-blue-700" />
              Current Signature Analysis
            </h3>
          </div>
          <div className="p-4">
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={currentSignatureData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                {/* Bypass zone - pink/red tint */}
                <ReferenceArea
                  x1="12:00"
                  x2="18:00"
                  y1={0}
                  y2={50}
                  fill="#ef4444"
                  fillOpacity={0.08}
                />
                <XAxis
                  dataKey="time"
                  stroke="#9ca3af"
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                  ticks={['00:00', '06:00', '12:00', '18:00', '24:00']}
                />
                <YAxis
                  stroke="#9ca3af"
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                  domain={[0, 50]}
                  label={{
                    value: 'Current (A)',
                    angle: -90,
                    position: 'insideLeft',
                    style: { fill: '#6b7280', fontSize: 11 },
                  }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                  labelStyle={{ color: '#374151' }}
                />
                <Legend
                  wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
                />
                <Line
                  type="monotone"
                  dataKey="supplyA"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#3b82f6' }}
                  name="Sensor-A (Supply)"
                />
                <Line
                  type="monotone"
                  dataKey="loadB"
                  stroke="#f97316"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#f97316' }}
                  name="Sensor-B (Load)"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-3 justify-center mt-2">
              <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-green-50 text-green-700 border border-green-200">
                Normal
              </span>
              <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-red-50 text-red-600 border border-red-200">
                Bypass Detected
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT: Tamper Signature Details */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-bold text-[#1a237e] flex items-center gap-2 uppercase tracking-wide">
              <Search size={16} className="text-blue-700" />
              Tamper Signature Details
            </h3>
          </div>
          <div className="p-4 space-y-3">
            {tamperDetails.map((item, idx) => {
              const ItemIcon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 border border-gray-100"
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                    <ItemIcon size={18} className="text-gray-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800">{item.label}</p>
                    <p className="text-[10px] text-gray-500">{item.sublabel}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`text-sm font-bold ${item.color}`}>{item.value}</span>
                    {item.hasArrow ? (
                      <ChevronRight size={16} className="text-gray-400" />
                    ) : (
                      <AlertTriangle size={14} className="text-amber-500" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
