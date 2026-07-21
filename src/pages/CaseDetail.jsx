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
  ChevronRight,
  MapPin,
  AlertTriangle,
  ArrowLeft,
  UserPlus,
  Send,
  CheckCircle,
  Download,
  Calendar,
  Eye,
  X,
  ShieldCheck,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from "recharts";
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

const chartData = (() => {
  const data = [];
  for (let h = 0; h <= 24; h++) {
    const hour = `${String(h).padStart(2, "0")}:00`;
    let normal, actual;
    if (h <= 6) {
      normal = 10 + h * 1.5;
      actual = 10 + h * 1.5;
    } else if (h <= 10) {
      normal = 19 + (h - 6) * 5;
      actual = 19 + (h - 6) * 5;
    } else if (h <= 14) {
      normal = 39 + (h - 10) * 1.5;
      actual = 18 - (h - 10) * 0.5;
    } else if (h <= 18) {
      normal = 45 - (h - 14) * 4;
      actual = 16 + (h - 14) * 0.3;
    } else if (h <= 22) {
      normal = 29 - (h - 18) * 3;
      actual = 17 - (h - 18) * 0.5;
    } else {
      normal = 17 - (h - 22) * 1;
      actual = 15;
    }
    data.push({
      hour,
      normal: Math.round(normal * 10) / 10,
      actual: Math.round(actual * 10) / 10,
    });
  }
  return data;
})();

export default function CaseDetail() {
  const navigate = useNavigate();
  const [activeTimeFilter, setActiveTimeFilter] = useState("24H");

  const actionButtons = [
    {
      label: "Assign Team",
      subtitle: "Assign field team",
      icon: UserPlus,
      variant: "primary",
      onClick: () => {},
    },
    {
      label: "Send Alert",
      subtitle: "Notify concerned team",
      icon: Send,
      variant: "danger",
      onClick: () => {},
    },
    {
      label: "Mark Resolved",
      subtitle: "Close this case",
      icon: CheckCircle,
      variant: "success",
      onClick: () => {},
    },
    {
      label: "Generate Report",
      subtitle: "PDF/Excel Report",
      icon: Download,
      variant: "purple",
      onClick: () => {},
    },
    {
      label: "Close",
      subtitle: "Close this case",
      icon: X,
      variant: "outline",
      onClick: () => {},
    },
  ];

  const badge = (
    <span className="bg-red-500 text-white rounded-full px-3 py-0.5 text-xs font-semibold uppercase flex items-center gap-1">
      <AlertTriangle className="w-3.5 h-3.5" />
      High Priority
    </span>
  );

  const breadcrumb = (
    <div className="flex items-center gap-1 text-sm">
      <button
        onClick={() => navigate("/theft-detection")}
        className="hover:text-blue-600"
      >
        Theft Detection
      </button>
      <ChevronRight size={14} />
      <span className="font-bold text-gray-800">Case T-0047</span>
    </div>
  );

  const headerRight = (
    <button
      onClick={() => navigate("/theft-detection")}
      className="flex items-center gap-1.5 border border-gray-300 text-gray-700 rounded-lg px-4 py-2 text-sm hover:bg-gray-100"
    >
      <ArrowLeft className="w-4 h-4" /> Back to Cases
    </button>
  );

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={[]}
      pageTitle="CASE T-0047"
      pageSubtitle={
        <>
          Detected on: May 21, 2026 | Status:{" "}
          <span className="text-green-500 font-semibold">Active</span>
        </>
      }
      pageIcon={AlertTriangle}
      pageBadge={badge}
      breadcrumb={breadcrumb}
      headerRight={headerRight}
      userName="Admin"
      userRole="DISCOM Administrator"
      actionButtons={actionButtons}
    >
      {/* Two Column Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 h-[186px] shrink-0">
        {/* Theft Location */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 min-w-0 overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-blue-600" />
            <h2 className="text-xs font-bold text-[#1a237e] tracking-wide uppercase">
              Theft Location
            </h2>
          </div>
          <div className="flex gap-4 h-[130px]">
            <div className="flex-1 min-w-0 space-y-1.5 text-xs">
              <div>
                <p className="text-[10px] text-gray-500">AimLocate Code</p>
                <p className="text-blue-600 font-bold text-xs">0353-8917</p>
              </div>
              <div className="flex gap-4">
                <div>
                  <p className="text-[10px] text-gray-500">Latitude</p>
                  <p className="text-xs text-gray-800">28.6139°N</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500">Longitude</p>
                  <p className="text-xs text-gray-800">77.2090°E</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Address</p>
                <p className="text-xs text-gray-800 leading-snug line-clamp-2">
                  23, Main Road, Sector 132, Noida, Uttar Pradesh - 201301
                </p>
              </div>
              <div className="flex gap-2 pt-1">
                <button className="border border-blue-600 text-blue-600 rounded-lg px-3 py-1.5 text-[10px] font-semibold hover:bg-blue-50 flex items-center gap-1 whitespace-nowrap">
                  <Eye className="w-3 h-3" /> View in Map
                </button>
                <button className="bg-blue-600 text-white rounded-lg px-3 py-1.5 text-[10px] font-semibold hover:bg-blue-700 flex items-center gap-1 whitespace-nowrap">
                  <MapPin className="w-3 h-3" /> Get Route
                </button>
              </div>
            </div>
            <div className="w-36 h-full rounded-lg overflow-hidden relative shrink-0 bg-[#0a1628]">
              <svg className="w-full h-full" viewBox="0 0 200 180">
                {[0, 25, 50, 75, 100, 125, 150, 175, 200].map((x) => (
                  <line
                    key={`vl${x}`}
                    x1={x}
                    y1={0}
                    x2={x}
                    y2={180}
                    stroke="#1e3a6e"
                    strokeWidth="0.5"
                  />
                ))}
                {[0, 25, 50, 75, 100, 125, 150, 175].map((y) => (
                  <line
                    key={`hl${y}`}
                    x1={0}
                    y1={y}
                    x2={200}
                    y2={y}
                    stroke="#1e3a6e"
                    strokeWidth="0.5"
                  />
                ))}
                <line
                  x1="0"
                  y1="90"
                  x2="200"
                  y2="90"
                  stroke="#2c4a7c"
                  strokeWidth="3"
                />
                <line
                  x1="100"
                  y1="0"
                  x2="100"
                  y2="180"
                  stroke="#2c4a7c"
                  strokeWidth="3"
                />
                <line
                  x1="30"
                  y1="0"
                  x2="170"
                  y2="180"
                  stroke="#22385e"
                  strokeWidth="1.5"
                />
                <g transform="translate(100, 70)">
                  <circle cx="0" cy="0" r="12" fill="#ef4444" opacity="0.25" />
                  <circle cx="0" cy="0" r="6" fill="#ef4444" />
                  <circle cx="0" cy="0" r="2.5" fill="white" />
                  <path
                    d="M0,-6 L0,-16 C0,-20 -6,-24 0,-28 C6,-24 0,-20 0,-16 Z"
                    fill="#ef4444"
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Anomaly Details */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-blue-600" />
            <h2 className="text-xs font-bold text-[#1a237e] tracking-wide uppercase">
              Anomaly Details
            </h2>
          </div>
          <div className="flex gap-4 h-[130px]">
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs flex-1">
              <div>
                <p className="text-[10px] text-gray-500">Detection Time</p>
                <p className="text-blue-600 font-semibold text-xs">
                  10:32 AM, May 21
                </p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Confidence</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-full h-1.5 bg-gray-200 rounded overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded"
                      style={{ width: "94%" }}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-gray-700">
                    94%
                  </span>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Theft Type</p>
                <p className="text-red-500 font-bold text-xs">Meter Bypass</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Duration</p>
                <p className="text-xs text-gray-800">3 hrs 12 min</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Energy Lost</p>
                <p className="text-red-500 font-bold text-xs">127 kWh</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Financial Loss</p>
                <p className="text-red-500 font-bold text-xs">₹8,500</p>
              </div>
            </div>
            <div className="shrink-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-[#0a1e4a] flex flex-col items-center justify-center gap-0.5 relative">
                <ShieldCheck className="w-4 h-4 text-blue-300 absolute top-3" />
                <span className="text-white text-lg font-bold">94%</span>
                <span className="text-[8px] text-blue-300 text-center px-3 leading-tight">
                  AI Confidence Score
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 h-[300px] shrink-0 mt-2">
        {/* Consumption Pattern */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 min-w-0 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-2 mb-1 shrink-0">
            <h2 className="text-xs font-bold text-[#1a237e] tracking-wide uppercase">
              Consumption Pattern — Before vs After
            </h2>
            <div className="flex items-center gap-1">
              {["24H", "7D", "30D", "90D"].map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveTimeFilter(f)}
                  className={`px-2 py-1 text-[10px] font-medium rounded-md ${
                    activeTimeFilter === f
                      ? "bg-blue-600 text-white"
                      : "text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* FIXED pixel height — this is what stops the recharts resize loop */}
          <div className="w-full" style={{ height: 230 }}>
            <ResponsiveContainer width="100%" height="100%" debounce={200}>
              <AreaChart
                data={chartData}
                margin={{ top: 5, right: 10, left: -10, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="normalGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2962ff" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#2962ff" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f44336" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#f44336" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="hour"
                  tick={{ fontSize: 9, fill: "#9ca3af" }}
                  tickLine={false}
                  axisLine={{ stroke: "#e5e7eb" }}
                  interval={5}
                />
                <YAxis
                  domain={[0, 50]}
                  tick={{ fontSize: 9, fill: "#9ca3af" }}
                  tickLine={false}
                  axisLine={{ stroke: "#e5e7eb" }}
                  width={30}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "none",
                    borderRadius: "8px",
                    color: "#fff",
                    fontSize: "11px",
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={18}
                  iconType="line"
                  wrapperStyle={{ fontSize: "10px" }}
                  formatter={(v) =>
                    v === "normal" ? "Normal (Expected)" : "Actual Consumption"
                  }
                />
                <ReferenceLine
                  x="10:00"
                  stroke="#f44336"
                  strokeDasharray="4 4"
                  label={{
                    value: "Anomaly Detected",
                    position: "top",
                    fill: "#f44336",
                    fontSize: 9,
                    fontWeight: 600,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="normal"
                  stroke="#2962ff"
                  strokeWidth={2}
                  fill="url(#normalGrad)"
                  dot={false}
                  activeDot={{ r: 3 }}
                />
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="#f44336"
                  strokeWidth={2}
                  fill="url(#actualGrad)"
                  dot={false}
                  activeDot={{ r: 3 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Evidence & Investigation */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 min-w-0 overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-blue-600" />
            <h2 className="text-xs font-bold text-[#1a237e] tracking-wide uppercase">
              Evidence &amp; Investigation
            </h2>
          </div>
          <div className="space-y-2">
            {[
              {
                icon: Activity,
                tone: "blue",
                label: "Sensor A (Supply Current)",
                value: "45.2 A",
              },
              {
                icon: Activity,
                tone: "blue",
                label: "Sensor B (Load Current)",
                value: "28.7 A",
              },
              {
                icon: Activity,
                tone: "red",
                label: "Differential (A)",
                value: "16.5 A",
                sub: "(Bypass Confirmed)",
              },
              {
                icon: AlertTriangle,
                tone: "red",
                label: "Digital Twin Violation",
                value: "Parent > Sum of Children",
              },
              {
                icon: Shield,
                tone: "red",
                label: "Tamper Sensor",
                value: "Enclosure opened at 07:20 AM",
              },
            ].map((row, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${row.tone === "red" ? "bg-red-50" : "bg-blue-50"}`}
                >
                  <row.icon
                    className={`w-3.5 h-3.5 ${row.tone === "red" ? "text-red-500" : "text-blue-600"}`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-gray-500 truncate">
                    {row.label}
                  </p>
                  <p
                    className={`font-semibold text-xs ${row.tone === "red" ? "text-red-500" : "text-blue-600"}`}
                  >
                    {row.value}{" "}
                    {row.sub && (
                      <span className="font-normal text-[10px] ml-1">
                        {row.sub}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
