import React, { useState } from "react";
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
} from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";

// Top nav tabs (contextual sliding window for this page)
const navTabs = [
  { label: "Dashboard", icon: LayoutGrid, path: "/dashboard" },
  { label: "Theft Detection", icon: ShieldAlert, path: "/theft-detection" },
  {
    label: "Predictive Maintenance",
    icon: Wrench,
    path: "/predictive-maintenance",
  },
  { label: "Analytics", icon: BarChart3, path: "/analytics" },
  { label: "Reports", icon: FileText, path: "/reports" },
];

// Sidebar navigation
const sidebarItems = [
  {
    section: "OVERVIEW",
    items: [{ label: "Dashboard", icon: LayoutGrid, path: "/dashboard" }],
  },
  {
    section: "DETECTION",
    items: [
      { label: "Theft Detection", icon: ShieldAlert, path: "/theft-detection" },
      { label: "AI Applications", icon: Brain, path: "/ai-applications" },
      { label: "Alerts", icon: AlertTriangle, path: "/alerts" },
    ],
  },
  {
    section: "OPERATIONS",
    items: [
      { label: "Command Center", icon: Radio, path: "/command-center" },
      {
        label: "Load Forecasting",
        icon: TrendingUp,
        path: "/load-forecasting",
      },
      { label: "Grid Optimization", icon: Settings, path: "#" },
      { label: "Maintenance", icon: Wrench, path: "/predictive-maintenance" },
    ],
  },
  {
    section: "SYSTEM & DATA",
    items: [
      { label: "Digital Twin", icon: Box, path: "/digital-twin" },
      { label: "Asset Management", icon: Package, path: "#" },
      { label: "GIS View", icon: Map, path: "/gis" },
    ],
  },
  {
    section: "REPORTS",
    items: [
      { label: "Reports", icon: FileText, path: "/reports", active: true },
      { label: "Analytics", icon: BarChart3, path: "#" },
    ],
  },
];

// Action buttons
const actionButtons = [
  {
    label: "Generate Report",
    icon: FilePlus,
    variant: "primary",
    onClick: () => {},
  },
  {
    label: "Schedule Report",
    icon: CalendarClock,
    variant: "success",
    onClick: () => {},
  },
  {
    label: "Export Data",
    icon: Download,
    variant: "danger",
    onClick: () => {},
  },
  {
    label: "Share Dashboard",
    icon: Share2,
    variant: "purple",
    onClick: () => {},
  },
];

// Tabs
const tabs = [
  { label: "Theft Reports", icon: ShieldAlert },
  { label: "Performance", icon: Activity },
  { label: "Financial", icon: IndianRupee },
  { label: "Audit", icon: ClipboardCheck },
  { label: "Custom", icon: SlidersHorizontal },
];

// Report data
const reports = [
  { name: "Theft Detection Summary", type: "PDF", generated: "10:32 AM" },
  { name: "AT&C Loss Analysis", type: "PDF", generated: "09:00 AM" },
  { name: "Monthly Performance", type: "PDF", generated: "01 Jan 2026" },
  { name: "Revenue Recovery", type: "PDF", generated: "28 Dec 2025" },
  { name: "Predictive Maintenance", type: "PDF", generated: "15 Dec 2025" },
  { name: "Zero-Day Attack Analysis", type: "PDF", generated: "10 Dec 2025" },
  { name: "Annual Compliance Audit", type: "PDF", generated: "30 Nov 2025" },
];

// Performance metrics
const performanceMetrics = [
  {
    label: "Total Theft Cases",
    value: "47",
    icon: ShieldAlert,
    color: "text-red-600",
    bg: "bg-red-100",
  },
  {
    label: "Revenue Recovered",
    value: "₹245 Cr",
    icon: IndianRupee,
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    label: "Field Efficiency",
    value: "85%",
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    label: "Response Time (Avg)",
    value: "2.7s",
    icon: Clock,
    color: "text-amber-600",
    bg: "bg-amber-100",
  },
];

// Trend analysis
const trendData = [
  {
    label: "Theft Detection Rate",
    value: "94.7%",
    direction: "up",
    color: "text-green-600",
  },
  {
    label: "AT&C Loss",
    value: "18.5% → 16.2%",
    direction: "down",
    color: "text-green-600",
  },
  {
    label: "Grid Reliability",
    value: "94.3%",
    direction: "up",
    color: "text-green-600",
  },
  {
    label: "Maintenance Savings",
    value: "₹12 Cr",
    direction: "up",
    color: "text-green-600",
  },
];

export default function Reports() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedFormat, setSelectedFormat] = useState("pdf");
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
      <div className="h-full flex flex-col gap-2 overflow-hidden">
        {/* Tab Bar */}
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {tabs.map((tab, idx) => {
            const TabIcon = tab.icon;
            const isActive = idx === activeTab;
            return (
              <button
                key={tab.label}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                  isActive
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-gray-800"
                }`}
              >
                <TabIcon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Top Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 h-[290px] shrink-0">
          {/* Available Reports */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
            <div className="px-3 py-2 border-b border-gray-100 shrink-0">
              <h2 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-blue-700 uppercase">
                <FileText className="w-3.5 h-3.5" />
                Available Reports
              </h2>
            </div>
            <div className="overflow-y-auto flex-1">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-gray-500 text-[10px] uppercase tracking-wider border-b border-gray-100 sticky top-0 bg-white">
                    <th className="text-left px-3 py-1.5 font-medium">
                      Report Name
                    </th>
                    <th className="text-left px-2 py-1.5 font-medium">Type</th>
                    <th className="text-left px-2 py-1.5 font-medium">
                      Generated
                    </th>
                    <th className="text-center px-2 py-1.5 font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((report, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-3 py-1 text-gray-800 font-medium whitespace-nowrap">
                        {report.name}
                      </td>
                      <td className="px-2 py-1">
                        <span className="flex items-center gap-1 text-gray-500 whitespace-nowrap">
                          <FileText className="w-3 h-3 text-red-500" />
                          {report.type}
                        </span>
                      </td>
                      <td className="px-2 py-1 text-gray-500 whitespace-nowrap">
                        {report.generated}
                      </td>
                      <td className="px-2 py-1">
                        <div className="flex items-center justify-center gap-1">
                          <button className="p-1 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors">
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button className="p-1 rounded-lg hover:bg-green-50 text-green-600 transition-colors">
                            <Mail className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-3 py-1.5 border-t border-gray-100 shrink-0 text-center">
              <button className="text-blue-600 hover:text-blue-700 text-xs font-medium inline-flex items-center gap-1 transition-colors">
                View All Reports <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Custom Report Builder */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
            <div className="px-3 py-2 border-b border-gray-100 shrink-0">
              <h2 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-blue-700 uppercase">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Custom Report Builder
              </h2>
            </div>
            <div className="p-3 space-y-2 overflow-y-auto flex-1">
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                Parameters:
              </p>

              <div>
                <label className="text-[10px] text-gray-500 mb-1 block">
                  Date Range
                </label>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <div className="relative flex-1 min-w-[110px]">
                    <Calendar className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                    <input
                      type="text"
                      defaultValue="01 Jan 2026"
                      className="w-full bg-white border border-gray-300 rounded-lg pl-7 pr-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <span className="text-gray-400 text-xs">to</span>
                  <div className="relative flex-1 min-w-[110px]">
                    <Calendar className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                    <input
                      type="text"
                      defaultValue="31 Jan 2026"
                      className="w-full bg-white border border-gray-300 rounded-lg pl-7 pr-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex-1 min-w-[100px]">
                  <label className="text-[10px] text-gray-500 mb-1 block">
                    Zone
                  </label>
                  <div className="relative">
                    <select className="w-full bg-white border border-gray-300 rounded-lg px-2 py-1.5 text-xs text-gray-700 appearance-none focus:outline-none focus:border-blue-500 pr-6">
                      <option>All Zones</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="flex-1 min-w-[100px]">
                  <label className="text-[10px] text-gray-500 mb-1 block">
                    Sector
                  </label>
                  <div className="relative">
                    <select className="w-full bg-white border border-gray-300 rounded-lg px-2 py-1.5 text-xs text-gray-700 appearance-none focus:outline-none focus:border-blue-500 pr-6">
                      <option>All Sectors</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <label className="text-[10px] text-gray-500 shrink-0">
                  Metrics:
                </label>
                {[
                  { key: "theft", label: "Theft" },
                  { key: "energy", label: "Energy" },
                  { key: "cost", label: "Cost" },
                  { key: "maintenance", label: "Maintenance" },
                ].map((m) => (
                  <label
                    key={m.key}
                    className="flex items-center gap-1 cursor-pointer text-xs text-gray-700"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setMetrics((prev) => ({
                          ...prev,
                          [m.key]: !prev[m.key],
                        }))
                      }
                      className="focus:outline-none"
                    >
                      {metrics[m.key] ? (
                        <CheckSquare className="w-3.5 h-3.5 text-blue-600" />
                      ) : (
                        <Square className="w-3.5 h-3.5 text-gray-400" />
                      )}
                    </button>
                    {m.label}
                  </label>
                ))}
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <label className="text-[10px] text-gray-500 shrink-0">
                  Format:
                </label>
                {[
                  { key: "pdf", label: "PDF" },
                  { key: "excel", label: "Excel" },
                  { key: "csv", label: "CSV" },
                  { key: "json", label: "JSON" },
                ].map((f) => (
                  <label
                    key={f.key}
                    className="flex items-center gap-1 cursor-pointer text-xs text-gray-700"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedFormat(f.key)}
                      className="focus:outline-none"
                    >
                      <div
                        className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${selectedFormat === f.key ? "border-blue-600" : "border-gray-400"}`}
                      >
                        {selectedFormat === f.key && (
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                        )}
                      </div>
                    </button>
                    {f.label}
                  </label>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                <button className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" /> Generate Report
                </button>
                <button className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition-colors flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Schedule
                </button>
                <button className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition-colors flex items-center gap-1">
                  <Save className="w-3.5 h-3.5" /> Save Template
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 h-[165px] shrink-0">
          {/* Performance Metrics */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
            <div className="px-3 py-2 border-b border-gray-100 shrink-0">
              <h2 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-blue-700 uppercase">
                <BarChart3 className="w-3.5 h-3.5" /> Performance Metrics
              </h2>
            </div>
            <div className="px-3 py-1.5 space-y-1 flex-1 flex flex-col justify-center">
              {performanceMetrics.map((metric, idx) => {
                const MetricIcon = metric.icon;
                return (
                  <div key={idx} className="flex items-center gap-2.5">
                    <div
                      className={`w-6 h-6 rounded-lg ${metric.bg} flex items-center justify-center flex-shrink-0`}
                    >
                      <MetricIcon className={`w-3.5 h-3.5 ${metric.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] text-gray-500">
                        {metric.label}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-gray-800">
                      {metric.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Trend Analysis */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
            <div className="px-3 py-2 border-b border-gray-100 shrink-0">
              <h2 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-blue-700 uppercase">
                <TrendingUp className="w-3.5 h-3.5" /> Trend Analysis
              </h2>
            </div>
            <div className="px-3 py-1.5 space-y-1 flex-1 flex flex-col justify-center">
              {trendData.map((trend, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                    {trend.direction === "up" ? (
                      <ArrowUpRight className="w-3.5 h-3.5 text-blue-600" />
                    ) : trend.direction === "down" ? (
                      <ArrowDownRight className="w-3.5 h-3.5 text-blue-600" />
                    ) : (
                      <Minus className="w-3.5 h-3.5 text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] text-gray-500">{trend.label}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-bold text-gray-800">
                      {trend.value}
                    </p>
                    <span className={trend.color}>
                      {trend.direction === "up" ? (
                        <TrendingUp className="w-3.5 h-3.5" />
                      ) : trend.direction === "down" ? (
                        <TrendingDown className="w-3.5 h-3.5" />
                      ) : (
                        <Minus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
