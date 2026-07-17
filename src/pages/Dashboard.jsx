import React from "react";
import { Link } from "react-router-dom";
import {
  LayoutGrid,
  ShieldAlert,
  BarChart3,
  FileText,
  Settings,
  Box,
  AlertTriangle,
  Cog,
  Users,
  ScrollText,
  HelpCircle,
  Zap,
  Activity,
  Eye,
  Crosshair,
  IndianRupee,
  Layers,
  Expand,
  MoreHorizontal,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  List,
  FileDown,
  Download,
  RefreshCw,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Plus, Minus, LocateFixed } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";

// --- Inline Data ---
const theftTrendData = [
  { month: "Jan", value: 2 },
  { month: "Feb", value: 35 },
  { month: "Mar", value: 25 },
  { month: "Apr", value: 40 },
  { month: "May", value: 25 },
  { month: "Jun", value: 85 },
];

const kpiCards = [
  {
    label: "AT&C Losses",
    value: "18.5%",
    change: "2.1%",
    changeDir: "down",
    changeNote: "vs last month",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    Icon: Activity,
  },
  {
    label: "Energy Flow",
    value: "2.4 GW",
    change: "5.6%",
    changeDir: "up",
    changeNote: "vs last month",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    Icon: Zap,
  },
  {
    label: "Theft Detected",
    value: "47 Cases",
    change: "+12",
    changeDir: "up",
    changeNote: "new this month",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    Icon: Eye,
  },
  {
    label: "Sub-3m Accuracy",
    value: "98.7%",
    change: "Target Achieved",
    changeDir: "neutral",
    changeNote: "",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    Icon: Crosshair,
  },
  {
    label: "Revenue Saved",
    value: "₹245 Cr",
    change: "8%",
    changeDir: "up",
    changeNote: "vs last month",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    Icon: IndianRupee,
  },
];

const recentAlerts = [
  {
    severity: "HIGH",
    location: "Feeder 03",
    code: "0353-8917",
    message: "Active theft detected",
    time: "3 min ago",
    color: "red",
  },
  {
    severity: "MEDIUM",
    location: "Sector 07",
    code: "2871-0452",
    message: "Abnormal energy flow",
    time: "15 min ago",
    color: "orange",
  },
  {
    severity: "MEDIUM",
    location: "Feeder 11",
    code: "1142-7789",
    message: "Voltage imbalance detected",
    time: "28 min ago",
    color: "orange",
  },
];

const systemStatusItems = [
  { label: "Fog Gateway", status: "Online (12)" },
  { label: "AI Models", status: "All Operational" },
  { label: "Cloud Sync", status: "Active" },
  { label: "Digital Twin", status: "Synced 100%" },
  { label: "Sensors", status: "2,847 Active" },
  { label: "Command Center", status: "Online" },
];

// Sidebar nav items (matches Sidebar component's expected format)
const sidebarItems = [
  {
    section: "Main",
    items: [
      {
        label: "Dashboard",
        icon: LayoutGrid,
        path: "/dashboard",
        active: true,
      },
      { label: "Theft Detection", icon: ShieldAlert, path: "/theft-detection" },
      { label: "Analytics", icon: BarChart3, path: "/analytics" },
      { label: "Reports", icon: FileText, path: "/reports" },
      { label: "Admin", icon: Settings, path: "/admin" },
    ],
  },
  {
    section: "Tools",
    items: [
      { label: "Digital Twin", icon: Box, path: "/digital-twin" },
      { label: "Alerts", icon: AlertTriangle, path: "/alerts" },
      { label: "Settings", icon: Cog, path: "/settings" },
    ],
  },
  {
    section: "System",
    items: [
      { label: "User Management", icon: Users, path: "/users" },
      { label: "System Logs", icon: ScrollText, path: "/system-health" },
      { label: "Help & Support", icon: HelpCircle, path: "/help" },
    ],
  },
];

// Action buttons for bottom bar
const actionButtons = [
  {
    label: "View All Alerts",
    icon: List,
    variant: "primary",
    onClick: () => {},
  },
  {
    label: "Generate Report",
    icon: FileText,
    variant: "success",
    onClick: () => {},
  },
  {
    label: "Export Data",
    icon: Download,
    variant: "danger",
    onClick: () => {},
  },
  { label: "Refresh", icon: RefreshCw, variant: "info", onClick: () => {} },
];

// Map dots for the live grid
const mapDots = [
  { x: 15, y: 20, color: "#22c55e", type: "Normal" },
  { x: 30, y: 45, color: "#22c55e", type: "Normal" },
  { x: 55, y: 30, color: "#22c55e", type: "Normal" },
  { x: 70, y: 60, color: "#22c55e", type: "Normal" },
  { x: 85, y: 25, color: "#22c55e", type: "Normal" },
  { x: 25, y: 65, color: "#eab308", type: "Monitoring" },
  { x: 60, y: 70, color: "#eab308", type: "Monitoring" },
  { x: 40, y: 50, color: "#ef4444", type: "Theft" },
  { x: 75, y: 40, color: "#ef4444", type: "Theft" },
  { x: 20, y: 80, color: "#ef4444", type: "Theft" },
  { x: 50, y: 15, color: "#3b82f6", type: "Maintenance" },
  { x: 90, y: 75, color: "#3b82f6", type: "Maintenance" },
];

export default function Dashboard() {
  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      pageTitle="👋 Welcome back, Admin"
      pageSubtitle="Last login: 2 min ago | User Role: DISCOM Administrator"
      showDatePicker={true}
      showRegionSelector={true}
      userName="Admin"
      userRole="DISCOM Administrator"
      actionButtons={actionButtons}
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
        {kpiCards.map((card, idx) => {
          const CardIcon = card.Icon;
          return (
            <div
              key={idx}
              className="kpi-card bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-full ${card.iconBg} flex items-center justify-center`}
                >
                  <CardIcon size={20} className={card.iconColor} />
                </div>
                <span className="text-[10px] text-gray-400 uppercase tracking-wider text-right">
                  {card.label}
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">
                {card.value}
              </p>
              <div className="flex items-center gap-1.5 text-xs flex-wrap">
                {card.changeDir === "up" && (
                  <>
                    <TrendingUp size={14} className="text-green-600" />
                    <span className="text-green-600 font-medium">
                      {card.change}
                    </span>
                  </>
                )}
                {card.changeDir === "down" && (
                  <>
                    <TrendingDown size={14} className="text-red-500" />
                    <span className="text-red-500 font-medium">
                      {card.change}
                    </span>
                  </>
                )}
                {card.changeDir === "neutral" && (
                  <>
                    <CheckCircle size={14} className="text-green-600" />
                    <span className="text-green-600 font-medium">
                      {card.change}
                    </span>
                  </>
                )}
                {card.changeNote && (
                  <span className="text-gray-400">{card.changeNote}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle Row: Live Grid Map + Theft Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* Live Grid Map */}
        <div className="bg-[#111c3d] rounded-xl border border-gray-700/30 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700/30">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              LIVE GRID MAP
            </h3>
            <div className="flex items-center gap-2">
              <button className="text-gray-400 hover:text-white cursor-pointer">
                <Layers size={16} />
              </button>
              <button className="text-gray-400 hover:text-white cursor-pointer">
                <Expand size={16} />
              </button>
              <button className="text-gray-400 hover:text-white cursor-pointer">
                <MoreHorizontal size={16} />
              </button>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="relative h-[260px] bg-[#0b1726] rounded-b-xl overflow-hidden">
            {/* subtle "roads" grid (curved-looking via path) */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity: 0.75 }}
            >
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0" stopColor="#091827" />
                  <stop offset="1" stopColor="#0b2430" />
                </linearGradient>
                <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="0.5" />
                </filter>
              </defs>

              {/* faint winding "roads" lines to mimic image */}
              <path
                d="M2,18 C18,8 30,26 46,22 C62,18 72,6 90,14"
                stroke="#102634"
                strokeWidth="0.9"
                fill="none"
              />
              <path
                d="M6,44 C22,36 34,56 52,50 C70,44 78,30 94,38"
                stroke="#102634"
                strokeWidth="0.9"
                fill="none"
              />
              <path
                d="M0,72 C20,62 28,86 48,80 C68,74 76,66 98,74"
                stroke="#102634"
                strokeWidth="0.9"
                fill="none"
              />
              <path
                d="M10,10 C20,18 14,36 30,34 C46,32 54,14 70,18"
                stroke="#0f3340"
                strokeWidth="0.6"
                fill="none"
              />
              <rect
                x="0"
                y="0"
                width="100"
                height="100"
                fill="url(#g1)"
                opacity="0.9"
              />
            </svg>

            {/* container for SVG connections + nodes so everything scales consistently */}
            <svg
              className="absolute inset-0 w-full h-full z-10"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="0.9" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Example node positions (percent-scale 0-100). Edit as needed */}
              {/* central red theft node */}
              <circle
                cx="48"
                cy="40"
                r="3.5"
                fill="#ef4444"
                stroke="#ff6b6b"
                strokeWidth="0.4"
                filter="url(#glow)"
              />
              {/* red outer pulsing rings (visual only, static) */}
              <g>
                <circle
                  cx="48"
                  cy="40"
                  r="6"
                  fill="none"
                  stroke="#ff6b6b"
                  strokeOpacity="0.18"
                  strokeWidth="1.5"
                />
                <circle
                  cx="48"
                  cy="40"
                  r="10"
                  fill="none"
                  stroke="#ff6b6b"
                  strokeOpacity="0.08"
                  strokeWidth="2"
                />
              </g>

              {/* green nodes positions */}
              <g id="nodes" fill="#22c55e" stroke="#0f2b1f" strokeWidth="0.15">
                <circle cx="14" cy="18" r="1.3" />
                <circle cx="20" cy="12" r="1.3" />
                <circle cx="26" cy="16" r="1.3" />
                <circle cx="34" cy="10" r="1.3" />
                <circle cx="40" cy="14" r="1.3" />
                <circle cx="56" cy="12" r="1.3" />
                <circle cx="62" cy="18" r="1.3" />
                <circle cx="70" cy="22" r="1.3" />
                <circle cx="78" cy="18" r="1.3" />
                <circle cx="86" cy="14" r="1.3" />
                <circle cx="12" cy="44" r="1.3" />
                <circle cx="22" cy="48" r="1.3" />
                <circle cx="30" cy="54" r="1.3" />
                <circle cx="40" cy="50" r="1.3" />
                <circle cx="52" cy="46" r="1.3" />
                <circle cx="60" cy="50" r="1.3" />
                <circle cx="70" cy="46" r="1.3" />
                <circle cx="82" cy="52" r="1.3" />
                <circle cx="28" cy="74" r="1.3" />
                <circle cx="46" cy="78" r="1.3" />
                <circle cx="64" cy="74" r="1.3" />
                <circle cx="86" cy="76" r="1.3" />
              </g>

              {/* monitoring yellow nodes */}
              <g fill="#f59e0b" stroke="#4a3f06" strokeWidth="0.12">
                <circle cx="34" cy="22" r="1.2" />
                <circle cx="58" cy="20" r="1.2" />
                <circle cx="50" cy="30" r="1.2" />
              </g>

              {/* maintenance blue nodes */}
              <g fill="#3b82f6" stroke="#0f2b4a" strokeWidth="0.12">
                <circle cx="76" cy="28" r="1.2" />
                <circle cx="18" cy="70" r="1.2" />
              </g>

              {/* a few small red nodes */}
              <g fill="#ef4444" stroke="#7f1d1d" strokeWidth="0.12">
                <circle cx="24" cy="20" r="1.25" />
                <circle cx="64" cy="30" r="1.25" />
                <circle cx="36" cy="46" r="1.25" />
              </g>

              {/* green connection lines (thin) between selected nodes */}
              <g
                stroke="#22c55e"
                strokeWidth="0.2"
                strokeOpacity="0.95"
                fill="none"
              >
                <line x1="14" y1="18" x2="20" y2="12" />
                <line x1="20" y1="12" x2="26" y2="16" />
                <line x1="26" y1="16" x2="34" y2="10" />
                <line x1="34" y1="10" x2="40" y2="14" />
                <line x1="40" y1="14" x2="48" y2="40" />
                <line x1="48" y1="40" x2="56" y2="12" />
                <line x1="56" y1="12" x2="62" y2="18" />
                <line x1="62" y1="18" x2="70" y2="22" />
                <line x1="34" y1="22" x2="24" y2="20" />
                <line x1="34" y1="22" x2="48" y2="40" />
                <line x1="30" y1="54" x2="40" y2="50" />
                <line x1="40" y1="50" x2="48" y2="40" />
                <line x1="48" y1="40" x2="36" y2="46" />
                <line x1="48" y1="40" x2="52" y2="46" />
                <line x1="46" y1="78" x2="48" y2="40" />
                <line x1="28" y1="74" x2="46" y2="78" />
                <line x1="64" y1="74" x2="86" y2="76" />
                <line x1="64" y1="74" x2="48" y2="40" />
              </g>
            </svg>
            {/* left-side vertical control bar (zoom / locate / layers) */}
            <div className="absolute top-3 left-3 z-30 flex flex-col items-center gap-2">
              {/* zoom in/out group */}
              <div className="flex flex-col bg-[#0f1b2b] border border-gray-600/40 rounded-md overflow-hidden shadow-md">
                <button className="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/5">
                  <Plus size={14} />
                </button>
                <div className="h-px bg-gray-600/40" />
                <button className="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/5">
                  <Minus size={14} />
                </button>
              </div>

              {/* locate button */}
              <button className="w-7 h-7 flex items-center justify-center bg-[#0f1b2b] border border-gray-600/40 rounded-md shadow-md text-gray-300 hover:text-white hover:bg-white/5">
                <LocateFixed size={14} />
              </button>

              {/* layers button */}
              <button className="w-7 h-7 flex items-center justify-center bg-[#0f1b2b] border border-gray-600/40 rounded-md shadow-md text-gray-300 hover:text-white hover:bg-white/5">
                <Layers size={14} />
              </button>
            </div>
            {/* tooltip card near the red node */}
            <div className="absolute top-[30%] left-[80%] transform -translate-x-1/2 -translate-y-1/2 z-30">
              <div
                className="bg-[#0f1b2b] border border-gray-600/40 rounded-md px-3 py-2 text-xs text-gray-200 shadow-xl"
                style={{ minWidth: 160 }}
              >
                <div className="text-[#ff7b7b] font-semibold mb-1">
                  Theft Detected
                </div>
                <div className="text-gray-300">
                  Code: <span className="text-white">0353-8917</span>
                </div>
                <div className="text-gray-300">
                  Feeder: <span className="text-white">03</span>
                </div>
                <div className="text-gray-400 mt-1">3 min ago</div>
              </div>
              {/* <div className="w-3 h-3 bg-[#0f1b2b] border border-gray-600/40 transform rotate-45 -mt-1 mx-auto" /> */}
            </div>

            {/* bottom legend row overlay (floating inside the map area) */}
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 z-30 bg-[#071425]/60 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-4 border border-gray-600/30">
              <div className="flex items-center gap-2 text-xs text-gray-200">
                <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />{" "}
                Normal
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-200">
                <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" />{" "}
                Monitoring
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-200">
                <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />{" "}
                Theft
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-200">
                <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />{" "}
                Maintenance
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 border-t border-gray-700/30 flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-gray-300">
                  Active Theft:{" "}
                  <span className="text-white font-medium">3</span>
                </span>
              </span>
              <span className="flex items-center gap-1.5"></span>
            </div>
            <span className="flex items-center gap-1.5">
              <span className="flex items-center gap-1.5">
                <BarChart3 size={14} className="text-green-400" />
                <span className="text-gray-300 text-xs">
                  Grid Coverage:{" "}
                  <span className="text-white font-medium">95%</span>
                </span>
              </span>
            </span>
          </div>
        </div>

        {/* Theft Trend Chart */}
        <div className="bg-[#111c3d] rounded-xl border border-gray-700/30 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700/30">
            <h3 className="text-sm font-semibold text-white">THEFT TREND</h3>
            <div className="flex items-center gap-1 bg-[#1a2744] rounded-lg px-3 py-1.5 text-xs text-gray-300 cursor-pointer border border-gray-600/30">
              This Year
              <ChevronDown size={14} className="text-gray-400" />
            </div>
          </div>

          <div className="p-4">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart
                data={theftTrendData}
                margin={{ top: 5, right: 10, left: -10, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="theftGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1e2d4d"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a2744",
                    border: "1px solid rgba(107,114,128,0.3)",
                    borderRadius: "8px",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#ef4444"
                  strokeWidth={2}
                  fill="url(#theftGradient)"
                  dot={{ fill: "#ef4444", strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: "#ef4444" }}
                />
              </AreaChart>
            </ResponsiveContainer>

            <div className="flex items-center gap-2 mt-3 text-xs">
              <ArrowUpRight size={14} className="text-red-400" />
              <span className="text-red-400 font-medium">67% increase</span>
              <span className="text-gray-400">
                this month compared to last month
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Alerts + System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-800">RECENT ALERTS</h3>
            <Link
              to="/alerts"
              className="text-xs text-blue-600 hover:text-blue-700 font-medium"
            >
              View All
            </Link>
          </div>

          <div className="divide-y divide-gray-100">
            {recentAlerts.map((alert, idx) => (
              <div
                key={idx}
                className="px-4 py-3 flex items-start gap-3 hover:bg-gray-50 transition-colors"
              >
                <div
                  className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                    alert.color === "red" ? "bg-red-500" : "bg-orange-500"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        alert.color === "red"
                          ? "bg-red-50 text-red-600"
                          : "bg-orange-50 text-orange-600"
                      }`}
                    >
                      {alert.severity}
                    </span>
                    <span className="text-xs text-gray-800 font-semibold">
                      {alert.location}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      Code: {alert.code}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{alert.message}</p>
                </div>
                <span className="text-[10px] text-gray-400 whitespace-nowrap">
                  {alert.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
    <h3 className="text-sm font-bold text-gray-800">SYSTEM STATUS</h3>
    <span className="text-[10px] text-green-600 flex items-center gap-1 font-medium">
      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
      All Systems Operational
    </span>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 p-4">
  {systemStatusItems.map((item, idx) => (
    <div key={idx} className="flex items-center">
      <p className="text-xs text-gray-500 w-32 shrink-0">{item.label}:</p>
      <p className="text-xs font-semibold text-green-600 flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-green-500" />
        {item.status}
      </p>
    </div>
  ))}
</div>
</div>
      </div>
    </DashboardLayout>
  );
}
