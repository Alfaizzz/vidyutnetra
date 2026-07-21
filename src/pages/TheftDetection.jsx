import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  LayoutDashboard,
  Briefcase,
  Users,
  BarChart3,
  Activity,
  FileText,
  ClipboardList,
  Settings as SettingsIcon,
  UserCog,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  IndianRupee,
  Flag,
  Target,
  Layers,
  Expand,
  Eye,
  UserPlus,
  FileBarChart,
} from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";

const sidebarItems = [
  {
    section: "Overview",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
      { label: "Theft Detection", icon: Shield, path: "/theft-detection" },
    ],
  },
  {
    section: "Theft Management",
    items: [
      { label: "Case Management", icon: Briefcase, path: "/case-management" },
      { label: "Team Assignment", icon: Users, path: "/team-assignment" },
    ],
  },
  {
    section: "Analytics",
    items: [
      { label: "Theft Analytics", icon: BarChart3, path: "/theft-analytics" },
      { label: "Energy Flow", icon: Activity, path: "/energy-flow" },
    ],
  },
  {
    section: "Reports",
    items: [
      { label: "Reports", icon: FileText, path: "/reports" },
      { label: "Audit Logs", icon: ClipboardList, path: "/audit-logs" },
    ],
  },
  {
    section: "System",
    items: [
      { label: "Admin", icon: UserCog, path: "/admin" },
      { label: "Settings", icon: SettingsIcon, path: "/settings" },
    ],
  },
];

const gridData = [
  ["03", "53", "89", "17"],
  ["28", "71", "04", "52"],
  ["19", "45", "73", "28"],
  ["11", "67", "84", "92"],
  ["06", "23", "95", "17"],
];

const theftCells = [
  { row: 0, col: 0 },
  { row: 1, col: 0 },
];

const casesData = [
  {
    priority: "HIGH",
    prColor: "bg-red-500",
    caseId: "T-0047",
    code: "0353-8917",
    type: "Bypass",
    status: "Active",
    detected: "3 min ago",
  },
  {
    priority: "HIGH",
    prColor: "bg-red-500",
    caseId: "T-0046",
    code: "2871-0452",
    type: "CT Tamper",
    status: "Investigation",
    detected: "15 min ago",
  },
  {
    priority: "MED",
    prColor: "bg-orange-500",
    caseId: "T-0045",
    code: "1945-7328",
    type: "Illegal Tap",
    status: "Resolved",
    detected: "1 hr ago",
  },
  {
    priority: "MED",
    prColor: "bg-orange-500",
    caseId: "T-0044",
    code: "1167-8492",
    type: "Meter Tilt",
    status: "Resolved",
    detected: "2 hr ago",
  },
  {
    priority: "LOW",
    prColor: "bg-blue-500",
    caseId: "T-0043",
    code: "0623-9517",
    type: "Neutral Tap",
    status: "Active",
    detected: "2 hr ago",
  },
];

const sparklinePath1 = "M0,20 L8,15 L16,18 L24,10 L32,12 L40,5 L48,8 L56,3";
const sparklinePath2 = "M0,18 L8,20 L16,14 L24,16 L32,8 L40,12 L48,6 L56,4";
const sparklinePath3 = "M0,22 L8,18 L16,20 L24,12 L32,14 L40,8 L48,10 L56,2";
const sparklinePath4 = "M0,20 L8,16 L16,22 L24,14 L32,10 L40,18 L48,6 L56,4";

export default function TheftDetection() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("All Cases");

  const actionButtons = [
    { label: "View Case", icon: Eye, variant: "primary", onClick: () => {} },
    {
      label: "Assign Team",
      icon: UserPlus,
      variant: "success",
      onClick: () => {},
    },
    {
      label: "Mark Resolved",
      icon: CheckCircle,
      variant: "warning",
      onClick: () => {},
    },
    {
      label: "Generate Report",
      icon: FileBarChart,
      variant: "purple",
      onClick: () => {},
    },
  ];

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      pageTitle="THEFT DETECTION & LOCALIZATION"
      pageIcon={Target}
      showDatePicker={true}
      showRegionSelector={true}
      userName="Admin"
      userRole="DISCOM Administrator"
      actionButtons={actionButtons}
    >
      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.5); }
        }
        .pulse-dot {
          animation: pulse-dot 1.5s ease-in-out infinite;
        }
      `}</style>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-1 mb-2">
        {[
          { name: "All Cases", dot: null },
          { name: "Active", dot: "bg-red-500" },
          { name: "Under Investigation", dot: "bg-yellow-500" },
          { name: "Resolved", dot: "bg-green-500" },
          { name: "High Priority", dot: null, icon: Flag },
        ].map((filter) => {
          const isActive = activeFilter === filter.name;
          return (
            <button
              key={filter.name}
              onClick={() => setActiveFilter(filter.name)}
              className={`flex items-center gap-1 px-4 py-0.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {filter.dot && (
                <span className={`w-2 h-2 rounded-full ${filter.dot}`} />
              )}
              {filter.icon && <Flag className="w-3.5 h-3.5" />}
              {filter.name}
            </button>
          );
        })}
      </div>

      {/* KPI Cards */}
      {/* KPI Cards - Very Compact (Same as Dashboard) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
        {/* Total Cases */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 flex items-center gap-3 hover:shadow-md transition-all">
          <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
            <Briefcase className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-gray-500 font-medium">Total Cases</div>
            <div className="text-2xl font-bold text-gray-900">47</div>
            <div className="text-[10px] text-gray-400">vs last month</div>
          </div>
        </div>

        {/* Active */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 flex items-center gap-3 hover:shadow-md transition-all">
          <div className="w-9 h-9 bg-red-100 rounded-xl flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-red-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-gray-500 font-medium">Active</div>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold text-gray-900">12</span>
              <span className="text-xs text-green-600 font-medium flex items-center">
                <TrendingUp className="w-3 h-3" /> +3
              </span>
            </div>
            <div className="text-[10px] text-gray-400">vs last month</div>
          </div>
        </div>

        {/* Resolved */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 flex items-center gap-3 hover:shadow-md transition-all">
          <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-gray-500 font-medium">Resolved</div>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold text-gray-900">35</span>
              <span className="text-xs text-green-600 font-medium flex items-center">
                <TrendingUp className="w-3 h-3" /> +8
              </span>
            </div>
            <div className="text-[10px] text-gray-400">vs last month</div>
          </div>
        </div>

        {/* Revenue Recovered */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 flex items-center gap-3 hover:shadow-md transition-all">
          <div className="w-9 h-9 bg-purple-100 rounded-xl flex items-center justify-center shrink-0">
            <IndianRupee className="w-5 h-5 text-purple-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-gray-500 font-medium">
              Revenue Recovered
            </div>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold text-gray-900">₹245 Cr</span>
              <span className="text-xs text-green-600 font-medium flex items-center">
                <TrendingUp className="w-3 h-3" /> +8%
              </span>
            </div>
            <div className="text-[10px] text-gray-400">vs last month</div>
          </div>
        </div>
      </div>

      {/* Two Column: Map + Cases */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Localization Map (dark widget) */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100">
            <h2 className="text-sm font-bold text-[#1a237e] tracking-wide flex items-center gap-2">
              <Target className="w-4 h-4" />
              SUB-3-METER LOCALIZATION MAP
            </h2>
            <div className="flex items-center gap-2 text-gray-400">
              <Layers className="w-4 h-4 cursor-pointer" />
              <Expand className="w-4 h-4 cursor-pointer" />
              <MoreVertical className="w-4 h-4 cursor-pointer" />
            </div>
          </div>
          <div className="p-4 bg-[#0a1628]">
            <div className="relative">
              {/* Grid */}
              <div className="grid grid-cols-4 gap-2">
                {gridData.map((row, ri) =>
                  row.map((cell, ci) => {
                    const isTheft = theftCells.some(
                      (t) => t.row === ri && t.col === ci,
                    );
                    return (
                      <div
                        key={`${ri}-${ci}`}
                        className={`relative flex items-center justify-center h-14 rounded-lg border text-sm font-mono font-bold ${
                          isTheft
                            ? "bg-red-500/20 border-red-500 text-red-400"
                            : "bg-green-500/20 border-green-500/30 text-green-400"
                        }`}
                      >
                        {isTheft && (
                          <span className="pulse-dot absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                        )}
                        {cell}
                      </div>
                    );
                  }),
                )}
              </div>

              {/* Tooltips */}
              <div className="absolute top-0 left-[26%] bg-red-900/90 text-white text-[10px] px-2 py-1 rounded shadow-lg whitespace-nowrap z-10">
                <div className="font-bold">Theft Location</div>
                <div>Code: 0353-8917 | Feeder: 03 | 3 min ago</div>
              </div>
              <div className="absolute top-[22%] left-[26%] bg-red-900/90 text-white text-[10px] px-2 py-1 rounded shadow-lg whitespace-nowrap z-10">
                <div className="font-bold">Theft Location</div>
                <div>Code: 2871-0452 | Feeder: 07 | 15 min ago</div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-gray-300">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-green-500" /> Normal
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-yellow-500" /> Monitoring
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-red-500" /> Theft
                Detected
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-blue-500" /> Maintenance
              </span>
            </div>

            {/* Footer */}
            <div className="mt-3 text-[10px] text-gray-400">
              Latitude: 28.6139°N &nbsp; Longitude: 77.2090°E &nbsp;|&nbsp; Grid
              Resolution: 3m x 3m
            </div>
          </div>
        </div>

        {/* Theft Cases List */}
        {/* Theft Cases List - Compact & Fits on Screen */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100">
            <h2 className="text-sm font-bold text-[#1a237e] tracking-wide">
              THEFT CASES LIST
            </h2>
            <span className="text-xs font-medium bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
              Total: 47 Cases
            </span>
          </div>

          <div className="flex-1 overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs">
                  <th className="text-left px-3 py-2 font-medium">Priority</th>
                  <th className="text-left px-3 py-2 font-medium">Case ID</th>
                  <th className="text-left px-3 py-2 font-medium">Code</th>
                  <th className="text-left px-3 py-2 font-medium">Type</th>
                  <th className="text-left px-3 py-2 font-medium">Status</th>
                  <th className="text-left px-3 py-2 font-medium">Detected</th>
                  <th className="text-left px-3 py-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {casesData.map((c) => (
                  <tr
                    key={c.caseId}
                    className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-3 py-2">
                      <span
                        className={`${c.prColor} text-white text-[10px] font-bold px-2 py-0.5 rounded-full`}
                      >
                        {c.priority}
                      </span>
                    </td>
                    <td className="px-3 py-2 font-medium text-gray-800">
                      {c.caseId}
                    </td>
                    <td className="px-3 py-2">
                      <span
                        className="text-blue-600 cursor-pointer hover:underline font-medium"
                        onClick={() => navigate(`/theft-detection/${c.caseId}`)}
                      >
                        {c.code}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-gray-600 text-sm">
                      {c.type}
                    </td>
                    <td className="px-3 py-2">
                      <span
                        className="text-xs font-medium px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor:
                            c.status === "Investigation"
                              ? "rgba(234,179,8,0.15)"
                              : "rgba(34,197,94,0.15)",
                          color:
                            c.status === "Investigation"
                              ? "#ca8a04"
                              : "#16a34a",
                        }}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-gray-500 text-xs">
                      {c.detected}
                    </td>
                    <td className="px-3 py-2">
                      <MoreVertical className="w-4 h-4 text-gray-400 cursor-pointer" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 flex-wrap gap-2">
            <div className="flex items-center gap-1">
              <button className="w-8 h-8 flex items-center justify-center rounded text-gray-400 hover:bg-gray-100">
                <ChevronLeft className="w-4 h-4" />
              </button>
              {[1, 2, 3, 4, 5].map((p) => (
                <button
                  key={p}
                  className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium ${
                    p === 1
                      ? "bg-blue-600 text-white"
                      : "text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button className="w-8 h-8 flex items-center justify-center rounded text-gray-400 hover:bg-gray-100">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <button className="flex items-center gap-1 text-sm text-gray-500 border border-gray-200 rounded px-3 py-1">
              10 / page <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>  
      </div>
    </DashboardLayout>
  );
}
