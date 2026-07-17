import React from 'react';
import {
  LayoutGrid,
  ShieldAlert,
  Share2,
  BarChart3,
  FileText,
  Settings,
  Users,
  ScrollText,
  HelpCircle,
  Shield,
  Radar,
  History,
  Router,
  Brain,
  Layers,
  Crosshair,
  AlertTriangle,
  Clock,
  Info,
  CheckCircle,
  MoreHorizontal,
  ChevronRight,
  Download,
  Search,
  Cpu,
  RefreshCw,
  Activity,
} from 'lucide-react';

// Top nav tabs
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: ShieldAlert, path: '/theft-detection' },
  { label: 'Zero-Day', icon: Shield, path: '/zero-day' },
  { label: 'Topology', icon: Share2, path: '/topology' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Reports', icon: FileText, path: '/reports' },
  { label: 'Admin', icon: Settings, path: '/admin' },
];
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import DashboardLayout from '../components/layout/DashboardLayout';

// --- Chart Data ---
const noveltyDetectionData = [
  { time: '00:00', error: 0.005 },
  { time: '01:00', error: 0.008 },
  { time: '02:00', error: 0.006 },
  { time: '03:00', error: 0.010 },
  { time: '04:00', error: 0.007 },
  { time: '05:00', error: 0.012 },
  { time: '06:00', error: 0.009 },
  { time: '07:00', error: 0.011 },
  { time: '08:00', error: 0.008 },
  { time: '09:00', error: 0.013 },
  { time: '10:00', error: 0.010 },
  { time: '11:00', error: 0.015 },
  { time: '12:00', error: 0.025 },
  { time: '13:00', error: 0.038 },
  { time: '14:00', error: 0.052 },
  { time: '15:00', error: 0.068 },
  { time: '16:00', error: 0.072 },
  { time: '17:00', error: 0.058 },
  { time: '18:00', error: 0.042 },
  { time: '19:00', error: 0.018 },
  { time: '20:00', error: 0.012 },
  { time: '21:00', error: 0.009 },
  { time: '22:00', error: 0.007 },
  { time: '23:00', error: 0.006 },
  { time: '24:00', error: 0.008 },
];

const THRESHOLD = 0.02;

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
      { label: 'Energy Flow', icon: Activity, path: '/energy-flow' },
      { label: 'Loss Analysis', icon: Search, path: '/loss-analysis' },
    ],
  },
  {
    section: 'SECURITY',
    items: [
      { label: 'Zero-Day Protection', icon: Shield, path: '/zero-day', active: true },
      { label: 'Threat Intelligence', icon: Radar, path: '/threat-intelligence' },
      { label: 'Attack History', icon: History, path: '/attack-history' },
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
  { label: 'Update Models', icon: RefreshCw, variant: 'primary', onClick: () => {} },
  { label: 'Analyze Event', icon: Search, variant: 'success', onClick: () => {} },
  { label: 'Download Report', icon: Download, variant: 'danger', onClick: () => {} },
  { label: 'Configure', icon: Settings, variant: 'purple', onClick: () => {} },
];

// --- Fog Layer Cards ---
const fogCards = [
  {
    label: 'Fog Gateway',
    value: '12',
    Icon: Router,
    status: 'Online',
    statusColor: 'green',
    iconBg: 'bg-gray-50 border border-gray-200',
    iconColor: 'text-slate-500',
  },
  {
    label: 'Autoencoder',
    value: '0.0042',
    Icon: Brain,
    status: 'Normal',
    statusColor: 'green',
    iconBg: 'bg-gray-50 border border-gray-200',
    iconColor: 'text-green-500',
  },
  {
    label: 'Buffer',
    value: '87% Used / 13% Free',
    Icon: Layers,
    status: '',
    statusColor: '',
    iconBg: 'bg-gray-50 border border-gray-200',
    iconColor: 'text-slate-500',
  },
  {
    label: 'Accuracy',
    value: '98.7%',
    Icon: Crosshair,
    status: '',
    statusColor: 'green',
    iconBg: 'bg-gray-50 border border-gray-200',
    iconColor: 'text-slate-500',
    hasCheckmark: true,
  },
];

// --- Zero-Day Events ---
const zeroDayEvents = [
  {
    id: '#001',
    icon: Activity,
    attackType: 'High Freq Current Injection',
    discovered: '10:32 AM May 28 2026',
    status: 'Under Analysis',
    statusColor: 'bg-amber-50 text-amber-600 border border-amber-200',
  },
  {
    id: '#002',
    icon: Crosshair,
    attackType: 'Phase Shift Attack',
    discovered: '09:15 AM May 28 2026',
    status: 'Formalized',
    statusColor: 'bg-green-50 text-green-600 border border-green-200',
  },
];

// --- Cloud Aggregation Items ---
const cloudItems = [
  { label: 'New Signature Formalized', value: 'Yes', hasCheck: true },
  { label: 'Model Update', value: 'v2.3.1', hasDots: true },
  { label: 'Accuracy Maintained', value: '98%', hasCheck: true },
  { label: 'False Positives', value: '0.3%', hasDots: true },
  { label: 'Distributed to all Fog Gateways', value: 'Yes', hasCheck: true },
  { label: 'Auto-update Status', value: 'Successful', isGreen: true, hasDots: true },
];

// Custom dot for the chart
function CustomDot(props) {
  const { cx, cy, payload } = props;
  if (!cx || !cy) return null;
  const isAbove = payload.error > THRESHOLD;
  return (
    <circle
      cx={cx}
      cy={cy}
      r={4}
      fill={isAbove ? '#ef4444' : '#22c55e'}
      stroke={isAbove ? '#ef4444' : '#22c55e'}
      strokeWidth={2}
    />
  );
}

export default function ZeroDayProtection() {
  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="ZERO-DAY ATTACK PREVENTION SYSTEM"
      pageSubtitle="Fog-layer anomaly detection and automated response"
      pageIcon={Shield}
      showDatePicker={true}
      showRegionSelector={false}
      userName="Admin"
      userRole="DISCOM Administrator"
      actionButtons={actionButtons}
    >
      {/* FOG LAYER STATUS */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <Router size={18} className="text-[#1a237e]" />
          <h2 className="text-sm font-bold text-[#1a237e] uppercase tracking-wider">
            Fog Layer Status
          </h2>
          <span className="text-xs text-gray-500 ml-1">- Local Edge Processing</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {fogCards.map((card, idx) => {
            const CardIcon = card.Icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:border-gray-200 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg ${card.iconBg} flex items-center justify-center`}>
                    <CardIcon size={20} className={card.iconColor} />
                  </div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider">
                    {card.label}
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-800 mb-1">{card.value}</p>
                <div className="flex items-center gap-1.5 text-xs">
                  {card.status && (
                    <>
                      <span className={`w-2 h-2 rounded-full ${card.statusColor === 'green' ? 'bg-green-500' : 'bg-gray-400'}`} />
                      <span className={card.statusColor === 'green' ? 'text-green-600' : 'text-gray-400'}>
                        {card.status}
                      </span>
                    </>
                  )}
                  {card.hasCheckmark && (
                    <CheckCircle size={14} className="text-green-500" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* NOVELTY DETECTION SECTION */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <Radar size={18} className="text-[#1a237e]" />
          <h2 className="text-sm font-bold text-[#1a237e] uppercase tracking-wider">
            Novelty Detection
          </h2>
          <span className="text-xs text-gray-500 ml-1">- Zero-Day Attack Identification</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Chart - 2 cols */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <h3 className="text-sm font-bold text-[#1a237e] flex items-center gap-2 uppercase tracking-wide">
                <Radar size={16} className="text-blue-700" />
                Reconstruction Error Over Time
              </h3>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={noveltyDetectionData} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
                  <defs>
                    <linearGradient id="errorGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#ef4444" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="time"
                    stroke="#9ca3af"
                    tick={{ fill: '#6b7280', fontSize: 11 }}
                    ticks={['00:00', '06:00', '12:00', '18:00', '24:00']}
                  />
                  <YAxis
                    stroke="#9ca3af"
                    tick={{ fill: '#6b7280', fontSize: 11 }}
                    domain={[0, 0.08]}
                    tickFormatter={(v) => v.toFixed(2)}
                    label={{
                      value: 'Reconstruction Error',
                      angle: -90,
                      position: 'insideLeft',
                      style: { fill: '#6b7280', fontSize: 10 },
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
                    formatter={(value) => [value.toFixed(4), 'Error']}
                  />
                  <ReferenceLine
                    y={THRESHOLD}
                    stroke="#ef4444"
                    strokeDasharray="6 4"
                    strokeWidth={2}
                    label={{
                      value: `Threshold (${THRESHOLD})`,
                      position: 'right',
                      fill: '#ef4444',
                      fontSize: 10,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="error"
                    stroke="#ef4444"
                    strokeWidth={2}
                    fill="url(#errorGradient)"
                    dot={<CustomDot />}
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-4 justify-center mt-2 flex-wrap text-[11px] text-gray-500">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-4 border-t-2 border-dashed border-red-500" /> Threshold
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-4 border-t-2 border-red-500" /> Reconstruction Error
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Callout Boxes */}
          <div className="flex flex-col gap-4">
            {/* Warning Box */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex-1">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <AlertTriangle size={20} className="text-amber-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-amber-700 mb-1">Novelty Detected</p>
                  <p className="text-xs text-amber-700/80 leading-relaxed">
                    Pattern does not match known signatures. Autoencoder reconstruction error exceeds
                    threshold across multiple time windows.
                  </p>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex-1">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-800 mb-1">Detection Time</p>
                  <p className="text-xs text-blue-800/80 leading-relaxed">
                    <span className="text-xl font-bold text-blue-800">2.7</span>{' '}
                    <span className="text-blue-800">seconds</span>
                  </p>
                  <p className="text-[10px] text-blue-600/70 mt-1">
                    85% faster than cloud-only processing
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* LEFT: Zero-Day Events Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-bold text-[#1a237e] flex items-center gap-2 uppercase tracking-wide">
              <Shield size={16} className="text-blue-700" />
              Zero-Day Events
            </h3>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[520px]">
              {/* Table Header */}
              <div className="grid grid-cols-[60px_1fr_140px_120px_40px] gap-2 px-4 py-2 border-b border-gray-100 text-[10px] text-gray-400 uppercase tracking-wider">
                <span>ID</span>
                <span>Attack Type</span>
                <span>Discovered</span>
                <span>Status</span>
                <span></span>
              </div>

              {/* Table Rows */}
              {zeroDayEvents.map((event, idx) => {
                const EventIcon = event.icon;
                return (
                  <div
                    key={idx}
                    className="grid grid-cols-[60px_1fr_140px_120px_40px] gap-2 px-4 py-3 border-b border-gray-50 items-center hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-sm font-bold text-red-500">{event.id}</span>
                    <div className="flex items-center gap-2">
                      <EventIcon size={14} className="text-gray-400" />
                      <span className="text-xs text-gray-800">{event.attackType}</span>
                    </div>
                    <span className="text-[11px] text-gray-500">{event.discovered}</span>
                    <span
                      className={`text-[10px] px-2 py-1 rounded-full font-medium text-center ${event.statusColor}`}
                    >
                      {event.status}
                    </span>
                    <button className="text-gray-400 hover:text-gray-700 cursor-pointer">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer Link */}
          <div className="px-4 py-3">
            <button className="text-xs text-blue-700 hover:text-blue-900 flex items-center gap-1 cursor-pointer">
              View All Events <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* RIGHT: Cloud Aggregation */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-bold text-[#1a237e] flex items-center gap-2 uppercase tracking-wide">
              <Cpu size={16} className="text-blue-700" />
              Cloud Aggregation
            </h3>
          </div>

          <div className="p-4 space-y-3">
            {cloudItems.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-gray-50 rounded-lg p-3 border border-gray-100"
              >
                <span className="text-xs text-gray-600">{item.label}</span>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-semibold ${
                      item.isGreen ? 'text-green-600' : 'text-gray-800'
                    }`}
                  >
                    {item.value}
                  </span>
                  {item.hasCheck && (
                    <CheckCircle size={14} className="text-green-500" />
                  )}
                  {item.hasDots && (
                    <button className="text-gray-400 hover:text-gray-700 cursor-pointer">
                      <MoreHorizontal size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Footer Link */}
          <div className="px-4 py-3 border-t border-gray-100">
            <button className="text-xs text-blue-700 hover:text-blue-900 flex items-center gap-1 cursor-pointer">
              View Update History <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
