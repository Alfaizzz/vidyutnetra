import React, { useState } from "react";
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
} from "lucide-react";

// Top nav tabs
const navTabs = [
  { label: "Dashboard", icon: LayoutGrid, path: "/dashboard" },
  { label: "Theft Detection", icon: Eye, path: "/theft-detection" },
  { label: "Consumption", icon: Activity, path: "/consumption" },
  { label: "Topology", icon: Network, path: "/topology" },
  { label: "Analytics", icon: BarChart3, path: "/analytics" },
  { label: "Reports", icon: FileText, path: "/reports" },
  { label: "Admin", icon: Settings, path: "/admin" },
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
} from "recharts";
import DashboardLayout from "../components/layout/DashboardLayout";

// Sidebar nav items
const sidebarItems = [
  {
    section: "OVERVIEW",
    items: [
      { label: "Dashboard", icon: LayoutGrid, path: "/dashboard" },
      { label: "Theft Detection", icon: ShieldAlert, path: "/theft-detection" },
      { label: "Topology", icon: Network, path: "/topology" },
    ],
  },
  {
    section: "ANALYTICS",
    items: [
      {
        label: "Consumption",
        icon: Activity,
        path: "/consumption",
        active: true,
      },
      { label: "Theft Analytics", icon: Eye, path: "/theft-analytics" },
      { label: "Energy Flow", icon: Zap, path: "/energy-flow" },
      { label: "Loss Analysis", icon: TrendingUp, path: "/loss-analysis" },
      { label: "ML Insights", icon: Brain, path: "/ml-insights" },
    ],
  },
  {
    section: "REPORTS",
    items: [
      { label: "Reports", icon: FileText, path: "/reports" },
      { label: "Audit Logs", icon: ScrollText, path: "/audit-logs" },
      { label: "Alerts", icon: Bell, path: "/alerts" },
    ],
  },
  {
    section: "SYSTEM",
    items: [
      { label: "Admin", icon: Settings, path: "/admin" },
      { label: "Settings", icon: Cpu, path: "/settings" },
    ],
  },
];

// Action buttons for bottom bar
const actionButtons = [
  { label: "Run Analysis", icon: Play, variant: "primary", onClick: () => {} },
  {
    label: "Export Data",
    icon: Download,
    variant: "success",
    onClick: () => {},
  },
  { label: "View Details", icon: Eye, variant: "info", onClick: () => {} },
  {
    label: "Configure Models",
    icon: Settings,
    variant: "purple",
    onClick: () => {},
  },
];

// Tab data
const tabs = [
  { key: "pattern", label: "Pattern View" },
  { key: "anomaly", label: "Anomaly Detection" },
  { key: "ml", label: "ML Analysis" },
  { key: "predictions", label: "Predictions" },
];

// 24-hour consumption profile data
const consumptionData = [
  { time: "00:00", normal: 18, anomalous: 15 },
  { time: "02:00", normal: 12, anomalous: 10 },
  { time: "04:00", normal: 10, anomalous: 12 },
  { time: "06:00", normal: 22, anomalous: 25 },
  { time: "08:00", normal: 38, anomalous: 42 },
  { time: "10:00", normal: 52, anomalous: 55 },
  { time: "12:00", normal: 60, anomalous: 65 },
  { time: "14:00", normal: 55, anomalous: 58 },
  { time: "16:00", normal: 48, anomalous: 52 },
  { time: "18:00", normal: 42, anomalous: 48 },
  { time: "20:00", normal: 35, anomalous: 38 },
  { time: "22:00", normal: 25, anomalous: 22 },
  { time: "24:00", normal: 18, anomalous: 16 },
];

// Anomaly score timeline data
const anomalyTimelineData = [
  { month: "Jan", score: 0.12, aboveThreshold: false },
  { month: "Feb", score: 0.18, aboveThreshold: false },
  { month: "Mar", score: 0.25, aboveThreshold: false },
  { month: "Apr", score: 0.32, aboveThreshold: false },
  { month: "May", score: 0.55, aboveThreshold: true },
  { month: "Jun", score: 0.85, aboveThreshold: true },
  { month: "Jul", score: 0.72, aboveThreshold: true },
  { month: "Aug", score: 0.35, aboveThreshold: false },
  { month: "Sep", score: 0.22, aboveThreshold: false },
  { month: "Oct", score: 0.15, aboveThreshold: false },
  { month: "Nov", score: 0.18, aboveThreshold: false },
  { month: "Dec", score: 0.1, aboveThreshold: false },
];

// Supervised classification data
const classificationModels = [
  {
    name: "Random Forest",
    accuracy: 89,
    color: "text-blue-600",
    highlight: false,
  },
  { name: "XGBoost", accuracy: 92, color: "text-blue-600", highlight: false },
  { name: "LightGBM", accuracy: 91, color: "text-blue-600", highlight: false },
  { name: "SVM", accuracy: 87, color: "text-orange-500", highlight: false },
  {
    name: "Ensemble (Voting Classifier)",
    accuracy: 94,
    color: "text-green-600",
    highlight: true,
  },
];

// Custom dot for anomaly chart
function CustomDot(props) {
  const { cx, cy, payload } = props;
  const color = payload.aboveThreshold ? "#ef4444" : "#22c55e";
  return (
    <circle cx={cx} cy={cy} r={4} fill={color} stroke={color} strokeWidth={1} />
  );
}

// Custom tooltip for anomaly chart
function AnomalyTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs shadow-sm">
      <p className="text-gray-800 font-semibold">{label}</p>
      <p className={data.aboveThreshold ? "text-red-500" : "text-green-600"}>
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
  const [activeTab, setActiveTab] = useState("pattern");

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
      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
        <div className="flex gap-2 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                tab.key === activeTab
                  ? "bg-[#2962ff] text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 bg-white rounded-lg px-2.5 py-1.5 border border-gray-200">
            <Calendar size={12} className="text-gray-400" />
            <span className="text-xs text-gray-600">May 21 – May 28, 2026</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white rounded-lg px-2.5 py-1.5 border border-gray-200">
            <Zap size={12} className="text-gray-400" />
            <select className="bg-transparent text-xs text-gray-600 outline-none border-none appearance-none cursor-pointer pr-3">
              <option>All Feeder/Devices</option>
              <option>Feeder 01</option>
              <option>Feeder 02</option>
            </select>
            <ChevronDown size={10} className="text-gray-400 -ml-2" />
          </div>
          <button className="p-1.5 bg-white rounded-lg border border-gray-200 text-gray-400 hover:text-gray-700 cursor-pointer">
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {/* Top Row - Three Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 h-[230px] mb-3 shrink-0">
        {/* COLUMN 1: 24-Hour Consumption Profiles */}
        <div className="lg:col-span-6 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100 flex-wrap gap-1 shrink-0">
            <div className="flex items-center gap-1.5">
              <BarChart3 size={14} className="text-blue-700" />
              <h3 className="text-xs font-bold uppercase tracking-wide text-[#1a237e]">
                24-Hour Consumption Profiles
              </h3>
            </div>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-0.5 bg-green-500 rounded-full inline-block" />
                <span className="text-gray-500">Normal</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-0.5 bg-red-500 rounded-full inline-block" />
                <span className="text-gray-500">Anomalous</span>
              </span>
            </div>
          </div>

          <div className="flex-1 px-2 pb-1" style={{ minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%" debounce={200}>
              <LineChart
                data={consumptionData}
                margin={{ top: 8, right: 15, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="time"
                  stroke="#9ca3af"
                  tick={{ fill: "#6b7280", fontSize: 9 }}
                  interval={2}
                />
                <YAxis
                  stroke="#9ca3af"
                  tick={{ fill: "#6b7280", fontSize: 9 }}
                  domain={[0, 70]}
                  width={28}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    fontSize: "11px",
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
                  dot={{ r: 3, fill: "#22c55e" }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="anomalous"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#ef4444" }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* COLUMN 2: Unsupervised Learning */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-gray-100 shrink-0">
            <Brain size={14} className="text-blue-700" />
            <h3 className="text-xs font-bold uppercase tracking-wide text-[#1a237e]">
              Unsupervised Learning
            </h3>
          </div>
          <div className="p-2 space-y-1.5 flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-2.5 px-2.5 py-1.5 bg-gray-50 rounded-lg border border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                  <circle cx="5" cy="5" r="2.5" fill="#2563eb" />
                  <circle cx="14" cy="6" r="2" fill="#2563eb" />
                  <circle cx="8" cy="13" r="2.5" fill="#2563eb" />
                  <circle cx="15" cy="14" r="1.5" fill="#2563eb" />
                  <circle cx="10" cy="8" r="1.5" fill="#2563eb" />
                </svg>
              </div>
              <div>
                <p className="text-[9px] text-gray-500 font-medium leading-tight">
                  DBSCAN
                </p>
                <p className="text-base font-bold text-blue-700 leading-tight">
                  6
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 px-2.5 py-1.5 bg-gray-50 rounded-lg border border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                <AlertTriangle size={14} className="text-orange-500" />
              </div>
              <div>
                <p className="text-[9px] text-gray-500 font-medium leading-tight">
                  Isolation Forest
                </p>
                <p className="text-base font-bold text-red-600 leading-tight">
                  24
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 px-2.5 py-1.5 bg-gray-50 rounded-lg border border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
                <Brain size={14} className="text-purple-500" />
              </div>
              <div>
                <p className="text-[9px] text-gray-500 font-medium leading-tight">
                  Autoencoder
                </p>
                <p className="text-base font-bold text-green-600 leading-tight">
                  0.0042
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* COLUMN 3: Supervised Classification */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-gray-100 shrink-0">
            <BarChart3 size={14} className="text-blue-700" />
            <h3 className="text-xs font-bold uppercase tracking-wide text-[#1a237e]">
              Supervised Classification
            </h3>
          </div>
          <div className="p-2 space-y-1 flex-1 flex flex-col justify-center">
            {classificationModels.map((model) => (
              <div
                key={model.name}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg gap-2 ${
                  model.highlight
                    ? "bg-green-50 border border-green-200"
                    : "bg-gray-50 border border-gray-100"
                }`}
              >
                <span
                  className={`text-[10px] ${model.highlight ? "text-green-700 font-semibold" : "text-gray-600"}`}
                >
                  {model.name}
                </span>
                <div className="flex items-center gap-1">
                  <span className={`text-xs font-bold ${model.color}`}>
                    {model.accuracy}%
                  </span>
                  {model.highlight && (
                    <span className="text-green-600 text-xs">&#10003;</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Anomaly Score Timeline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 h-[190px] flex flex-col overflow-hidden shrink-0">
        <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100 flex-wrap gap-1 shrink-0">
          <div className="flex items-center gap-1.5">
            <Activity size={14} className="text-blue-700" />
            <h3 className="text-xs font-bold uppercase tracking-wide text-[#1a237e]">
              Anomaly Score Timeline
            </h3>
          </div>
          <div className="flex items-center gap-3 text-[10px] flex-wrap">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
              <span className="text-gray-500">Normal</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
              <span className="text-gray-500">Anomaly</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-5 h-0 border-t-2 border-dashed border-red-400 inline-block" />
              <span className="text-gray-500">Threshold (0.4)</span>
            </span>
          </div>
        </div>

        <div className="flex-1 px-2 pb-1" style={{ minHeight: 0 }}>
          <ResponsiveContainer width="100%" height="100%" debounce={200}>
            <AreaChart
              data={anomalyTimelineData}
              margin={{ top: 14, right: 20, left: 0, bottom: 0 }}
            >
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
                tick={{ fill: "#6b7280", fontSize: 9 }}
              />
              <YAxis
                stroke="#9ca3af"
                tick={{ fill: "#6b7280", fontSize: 9 }}
                domain={[0, 1]}
                ticks={[0, 0.2, 0.4, 0.6, 0.8, 1.0]}
                width={26}
              />
              <Tooltip content={<AnomalyTooltip />} />
              <ReferenceLine
                y={0.4}
                stroke="#ef4444"
                strokeDasharray="8 4"
                strokeWidth={1.5}
                label={{
                  value: "Threshold",
                  position: "right",
                  fill: "#ef4444",
                  fontSize: 9,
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
                activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }}
              />
              <ReferenceLine
                x="Jun"
                stroke="transparent"
                label={{
                  value: "  Theft Detected",
                  position: "top",
                  fill: "#ef4444",
                  fontSize: 10,
                  fontWeight: "bold",
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}
