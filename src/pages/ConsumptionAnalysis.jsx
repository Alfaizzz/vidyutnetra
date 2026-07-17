import React, { useState } from 'react';
import {
  Activity,
  Play,
  Download,
  Eye,
  Settings,
  BarChart3,
  FileText,
  ScrollText,
  Bell,
  ShieldAlert,
  Network,
  Zap,
  TrendingUp,
  Brain,
  AlertTriangle,
  RefreshCw,
  ChevronDown,
  Calendar,
  LayoutGrid,
  Cpu,
} from 'lucide-react';

// Top nav tabs
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: Eye, path: '/theft-detection' },
  { label: 'Consumption', icon: Activity, path: '/consumption' },
  { label: 'Topology', icon: Network, path: '/topology' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Reports', icon: FileText, path: '/reports' },
  { label: 'Admin', icon: Settings, path: '/admin' },
];
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
  Dot,
} from 'recharts';
import DashboardLayout from '../components/layout/DashboardLayout';

// Sidebar nav items
const sidebarItems = [
  {
    section: 'OVERVIEW',
    items: [
      { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
      { label: 'Theft Detection', icon: ShieldAlert, path: '/theft-detection' },
      { label: 'Topology', icon: Network, path: '/topology' },
    ],
  },
  {
    section: 'ANALYTICS',
    items: [
      { label: 'Consumption', icon: Activity, path: '/consumption', active: true },
      { label: 'Theft Analytics', icon: Eye, path: '/theft-analytics' },
      { label: 'Energy Flow', icon: Zap, path: '/energy-flow' },
      { label: 'Loss Analysis', icon: TrendingUp, path: '/loss-analysis' },
      { label: 'ML Insights', icon: Brain, path: '/ml-insights' },
    ],
  },
  {
    section: 'REPORTS',
    items: [
      { label: 'Reports', icon: FileText, path: '/reports' },
      { label: 'Audit Logs', icon: ScrollText, path: '/audit-logs' },
      { label: 'Alerts', icon: Bell, path: '/alerts' },
    ],
  },
  {
    section: 'SYSTEM',
    items: [
      { label: 'Admin', icon: Settings, path: '/admin' },
      { label: 'Settings', icon: Cpu, path: '/settings' },
    ],
  },
];

// Action buttons for bottom bar
const actionButtons = [
  { label: 'Run Analysis', icon: Play, variant: 'primary', onClick: () => {} },
  { label: 'Export Data', icon: Download, variant: 'success', onClick: () => {} },
  { label: 'View Details', icon: Eye, variant: 'info', onClick: () => {} },
  { label: 'Configure Models', icon: Settings, variant: 'purple', onClick: () => {} },
];

// Tab data
const tabs = [
  { key: 'pattern', label: 'Pattern View' },
  { key: 'anomaly', label: 'Anomaly Detection' },
  { key: 'ml', label: 'ML Analysis' },
  { key: 'predictions', label: 'Predictions' },
];

// 24-hour consumption profile data
const consumptionData = [
  { time: '00:00', normal: 18, anomalous: 15 },
  { time: '02:00', normal: 12, anomalous: 10 },
  { time: '04:00', normal: 10, anomalous: 12 },
  { time: '06:00', normal: 22, anomalous: 25 },
  { time: '08:00', normal: 38, anomalous: 42 },
  { time: '10:00', normal: 52, anomalous: 55 },
  { time: '12:00', normal: 60, anomalous: 65 },
  { time: '14:00', normal: 55, anomalous: 58 },
  { time: '16:00', normal: 48, anomalous: 52 },
  { time: '18:00', normal: 42, anomalous: 48 },
  { time: '20:00', normal: 35, anomalous: 38 },
  { time: '22:00', normal: 25, anomalous: 22 },
  { time: '24:00', normal: 18, anomalous: 16 },
];

// Anomaly score timeline data
const anomalyTimelineData = [
  { month: 'Jan', score: 0.12, aboveThreshold: false },
  { month: 'Feb', score: 0.18, aboveThreshold: false },
  { month: 'Mar', score: 0.25, aboveThreshold: false },
  { month: 'Apr', score: 0.32, aboveThreshold: false },
  { month: 'May', score: 0.55, aboveThreshold: true },
  { month: 'Jun', score: 0.85, aboveThreshold: true },
  { month: 'Jul', score: 0.72, aboveThreshold: true },
  { month: 'Aug', score: 0.35, aboveThreshold: false },
  { month: 'Sep', score: 0.22, aboveThreshold: false },
  { month: 'Oct', score: 0.15, aboveThreshold: false },
  { month: 'Nov', score: 0.18, aboveThreshold: false },
  { month: 'Dec', score: 0.10, aboveThreshold: false },
];

// Supervised classification data
const classificationModels = [
  { name: 'Random Forest', accuracy: 89, color: 'text-blue-600', highlight: false },
  { name: 'XGBoost', accuracy: 92, color: 'text-blue-600', highlight: false },
  { name: 'LightGBM', accuracy: 91, color: 'text-blue-600', highlight: false },
  { name: 'SVM', accuracy: 87, color: 'text-orange-500', highlight: false },
  { name: 'Ensemble (Voting Classifier)', accuracy: 94, color: 'text-green-600', highlight: true },
];

// Custom dot for anomaly chart
function CustomDot(props) {
  const { cx, cy, payload } = props;
  const color = payload.aboveThreshold ? '#ef4444' : '#22c55e';
  return <circle cx={cx} cy={cy} r={4} fill={color} stroke={color} strokeWidth={1} />;
}

// Custom tooltip for anomaly chart
function AnomalyTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs shadow-sm">
      <p className="text-gray-800 font-semibold">{label}</p>
      <p className={data.aboveThreshold ? 'text-red-500' : 'text-green-600'}>
        Score: {data.score.toFixed(2)}
      </p>
      {data.aboveThreshold && (
        <p className="text-red-500 flex items-center gap-1 mt-1">
          <AlertTriangle size={10} /> Above Threshold
        </p>
      )}
    </div>
  );
}

export default function ConsumptionAnalysis() {
  const [activeTab, setActiveTab] = useState('pattern');

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="CONSUMPTION PATTERN ANALYSIS"
      pageSubtitle="AI-powered consumption profiling, anomaly detection, and ML classification"
      pageIcon={Activity}
      actionButtons={actionButtons}
    >
      {/* Tab Bar */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex gap-2 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                tab.key === activeTab
                  ? 'bg-[#2962ff] text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-gray-200">
            <Calendar size={14} className="text-gray-400" />
            <span className="text-sm text-gray-600">May 21 – May 28, 2026</span>
          </div>

          <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-gray-200">
            <Zap size={14} className="text-gray-400" />
            <select className="bg-transparent text-sm text-gray-600 outline-none border-none appearance-none cursor-pointer pr-4">
              <option>All Feeder/Devices</option>
              <option>Feeder 01</option>
              <option>Feeder 02</option>
            </select>
            <ChevronDown size={12} className="text-gray-400 -ml-3" />
          </div>

          <button className="p-2 bg-white rounded-lg border border-gray-200 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer">
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      {/* Top Row - Three Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* COLUMN 1: 24-Hour Consumption Profiles (wider) */}
        <div className="lg:col-span-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <BarChart3 size={18} className="text-blue-700" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#1a237e]">
                24-Hour Consumption Profiles
              </h3>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-green-500 rounded-full inline-block" />
                <span className="text-gray-500">Normal Cluster</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-red-500 rounded-full inline-block" />
                <span className="text-gray-500">Anomalous Cluster</span>
              </span>
            </div>
          </div>

          <div className="p-5">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={consumptionData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="time"
                  stroke="#9ca3af"
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                />
                <YAxis
                  stroke="#9ca3af"
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                  label={{ value: 'kW', angle: -90, position: 'insideLeft', fill: '#6b7280', fontSize: 11 }}
                  domain={[0, 70]}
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
                <ReferenceLine
                  x="12:00"
                  stroke="#9ca3af"
                  strokeDasharray="5 5"
                  strokeWidth={1}
                />
                <Line
                  type="monotone"
                  dataKey="normal"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={{ r: 4, fill: '#22c55e', stroke: '#22c55e' }}
                  activeDot={{ r: 6 }}
                  name="Normal Cluster"
                />
                <Line
                  type="monotone"
                  dataKey="anomalous"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ r: 4, fill: '#ef4444', stroke: '#ef4444' }}
                  activeDot={{ r: 6 }}
                  name="Anomalous Cluster"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* COLUMN 2: Unsupervised Learning */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Brain size={18} className="text-blue-700" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#1a237e]">
                Unsupervised Learning
              </h3>
            </div>
          </div>

          <div className="p-5 space-y-5">
            {/* DBSCAN */}
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="5" cy="5" r="2.5" fill="#2563eb" />
                  <circle cx="14" cy="6" r="2" fill="#2563eb" />
                  <circle cx="8" cy="13" r="2.5" fill="#2563eb" />
                  <circle cx="15" cy="14" r="1.5" fill="#2563eb" />
                  <circle cx="10" cy="8" r="1.5" fill="#2563eb" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1">DBSCAN</p>
                <p className="text-2xl font-bold text-blue-700">6</p>
                <p className="text-xs text-gray-400">Clusters Identified</p>
              </div>
            </div>

            {/* Isolation Forest */}
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0">
                <AlertTriangle size={20} className="text-orange-500" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1">Isolation Forest</p>
                <p className="text-2xl font-bold text-red-600">24</p>
                <p className="text-xs text-gray-400">Outliers Detected</p>
              </div>
            </div>

            {/* Autoencoder */}
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                <Brain size={20} className="text-purple-500" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1">Autoencoder</p>
                <p className="text-2xl font-bold text-green-600">0.0042</p>
                <p className="text-xs text-gray-400">Reconstruction Error (Normal)</p>
              </div>
            </div>
          </div>
        </div>

        {/* COLUMN 3: Supervised Classification */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <BarChart3 size={18} className="text-blue-700" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#1a237e]">
                Supervised Classification
              </h3>
            </div>
          </div>

          <div className="p-5 space-y-2">
            {classificationModels.map((model) => (
              <div
                key={model.name}
                className={`flex items-center justify-between px-4 py-3 rounded-lg flex-wrap gap-2 ${
                  model.highlight
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-gray-50 border border-gray-100'
                }`}
              >
                <span className={`text-sm ${model.highlight ? 'text-green-700 font-semibold' : 'text-gray-600'}`}>
                  {model.name}
                </span>
                <div className="flex items-center gap-2">
                  <span className={`text-lg font-bold ${model.color}`}>
                    {model.accuracy}%
                  </span>
                  {model.highlight && (
                    <span className="text-green-600 text-sm">&#10003;</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Anomaly Score Timeline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Activity size={18} className="text-blue-700" />
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#1a237e]">
              Anomaly Score Timeline
            </h3>
          </div>
          <div className="flex items-center gap-4 text-xs flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
              <span className="text-gray-500">Normal</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
              <span className="text-gray-500">Anomaly</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-6 h-0 border-t-2 border-dashed border-red-400 inline-block" />
              <span className="text-gray-500">Threshold (0.4)</span>
            </span>
          </div>
        </div>

        <div className="p-5">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={anomalyTimelineData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="month"
                stroke="#9ca3af"
                tick={{ fill: '#6b7280', fontSize: 12 }}
              />
              <YAxis
                stroke="#9ca3af"
                tick={{ fill: '#6b7280', fontSize: 12 }}
                domain={[0, 1]}
                ticks={[0, 0.2, 0.4, 0.6, 0.8, 1.0]}
                label={{ value: 'Score', angle: -90, position: 'insideLeft', fill: '#6b7280', fontSize: 12 }}
              />
              <Tooltip content={<AnomalyTooltip />} />
              <ReferenceLine
                y={0.4}
                stroke="#ef4444"
                strokeDasharray="8 4"
                strokeWidth={2}
                label={{
                  value: 'Threshold',
                  position: 'right',
                  fill: '#ef4444',
                  fontSize: 11,
                }}
              />
              <Area
                type="monotone"
                dataKey="score"
                stroke="none"
                fill="url(#scoreGradient)"
                fillOpacity={1}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#94a3b8"
                strokeWidth={0}
                dot={<CustomDot />}
                activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }}
              />
              {/* Theft Detected annotation - rendered as a reference line with label */}
              <ReferenceLine
                x="Jun"
                stroke="transparent"
                label={{
                  value: '  Theft Detected',
                  position: 'top',
                  fill: '#ef4444',
                  fontSize: 12,
                  fontWeight: 'bold',
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}
