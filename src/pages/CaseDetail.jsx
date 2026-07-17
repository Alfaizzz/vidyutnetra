import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield, LayoutDashboard, Briefcase, Users, BarChart3, Activity,
  FileText, ClipboardList, Settings as SettingsIcon, UserCog,
  ChevronRight, MapPin, AlertTriangle,
  ArrowLeft, UserPlus, Send, CheckCircle, Download, Calendar, Eye, X, ShieldCheck
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Legend
} from 'recharts';
import DashboardLayout from '../components/layout/DashboardLayout';

const sidebarItems = [
  {
    section: 'Overview',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
      { label: 'Theft Detection', icon: Shield, path: '/theft-detection' },
    ],
  },
  {
    section: 'Theft Management',
    items: [
      { label: 'Case Management', icon: Briefcase, path: '/case-management' },
      { label: 'Team Assignment', icon: Users, path: '/team-assignment' },
    ],
  },
  {
    section: 'Analytics',
    items: [
      { label: 'Theft Analytics', icon: BarChart3, path: '/theft-analytics' },
      { label: 'Energy Flow', icon: Activity, path: '/energy-flow' },
    ],
  },
  {
    section: 'Reports',
    items: [
      { label: 'Reports', icon: FileText, path: '/reports' },
      { label: 'Audit Logs', icon: ClipboardList, path: '/audit-logs' },
    ],
  },
  {
    section: 'System',
    items: [
      { label: 'Admin', icon: UserCog, path: '/admin' },
      { label: 'Settings', icon: SettingsIcon, path: '/settings' },
    ],
  },
];

const chartData = (() => {
  const data = [];
  for (let h = 0; h <= 24; h++) {
    const hour = `${String(h).padStart(2, '0')}:00`;
    let normal, actual;
    if (h <= 6) { normal = 10 + h * 1.5; actual = 10 + h * 1.5; }
    else if (h <= 10) { normal = 19 + (h - 6) * 5; actual = 19 + (h - 6) * 5; }
    else if (h <= 14) { normal = 39 + (h - 10) * 1.5; actual = 18 - (h - 10) * 0.5; }
    else if (h <= 18) { normal = 45 - (h - 14) * 4; actual = 16 + (h - 14) * 0.3; }
    else if (h <= 22) { normal = 29 - (h - 18) * 3; actual = 17 - (h - 18) * 0.5; }
    else { normal = 17 - (h - 22) * 1; actual = 15; }
    data.push({ hour, normal: Math.round(normal * 10) / 10, actual: Math.round(actual * 10) / 10 });
  }
  return data;
})();

export default function CaseDetail() {
  const navigate = useNavigate();
  const [activeTimeFilter, setActiveTimeFilter] = useState('24H');

  const actionButtons = [
    { label: 'Assign Team', subtitle: 'Assign field team', icon: UserPlus, variant: 'primary', onClick: () => {} },
    { label: 'Send Alert', subtitle: 'Notify concerned team', icon: Send, variant: 'danger', onClick: () => {} },
    { label: 'Mark Resolved', subtitle: 'Close this case', icon: CheckCircle, variant: 'success', onClick: () => {} },
    { label: 'Generate Report', subtitle: 'PDF/Excel Report', icon: Download, variant: 'purple', onClick: () => {} },
    { label: 'Close', subtitle: 'Close this case', icon: X, variant: 'outline', onClick: () => {} },
  ];

  const badge = (
    <span className="bg-red-500 text-white rounded-full px-3 py-1 text-xs font-semibold uppercase flex items-center gap-1">
      <AlertTriangle className="w-3 h-3" />
      High Priority
    </span>
  );

  const breadcrumb = (
    <>
      <button
        onClick={() => navigate('/theft-detection')}
        className="hover:text-gray-800 transition-colors cursor-pointer"
      >
        Theft Detection
      </button>
      <ChevronRight size={14} />
      <b className="text-gray-800">Case T-0047</b>
    </>
  );

  const headerRight = (
    <button
      onClick={() => navigate('/theft-detection')}
      className="flex items-center gap-1.5 border border-gray-300 text-gray-700 rounded-lg px-3 py-2 text-sm hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap"
    >
      <ArrowLeft className="w-4 h-4" />
      Back to Cases
    </button>
  );

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={[]}
      pageTitle="CASE T-0047"
      pageSubtitle={
        <>
          Detected on: May 21, 2026 | Status: <span className="text-green-500 font-semibold">Active</span>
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Theft Location */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 min-w-0">
          <div className="flex items-center gap-2 mb-5">
            <MapPin className="w-5 h-5 text-blue-600" />
            <h2 className="text-sm font-bold text-[#1a237e] tracking-wide uppercase">Theft Location</h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="flex-1 min-w-0 space-y-3">
              <div>
                <p className="text-xs text-gray-500 mb-0.5">AimLocate Code</p>
                <p className="text-blue-600 font-bold text-sm">0353-8917</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Latitude</p>
                <p className="text-sm text-gray-800">28.6139°N</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Longitude</p>
                <p className="text-sm text-gray-800">77.2090°E</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Address</p>
                <p className="text-sm text-gray-800 leading-snug">
                  23, Main Road, Sector 132, Noida, Uttar Pradesh - 201301
                </p>
              </div>
              <div className="flex gap-2 pt-2 flex-wrap">
                <button className="border border-blue-600 text-blue-600 bg-transparent rounded-lg px-4 py-2 text-xs font-semibold hover:bg-blue-50 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap">
                  <Eye className="w-3.5 h-3.5" />
                  View in Map
                </button>
                <button className="bg-blue-600 text-white rounded-lg px-4 py-2 text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap">
                  <MapPin className="w-3.5 h-3.5" />
                  Get Route
                </button>
              </div>
            </div>
            {/* Dark map thumbnail (kept dark per spec) */}
            <div className="w-full sm:w-48 h-44 rounded-lg overflow-hidden relative flex-shrink-0 bg-[#0a1628]">
              <svg className="w-full h-full" viewBox="0 0 200 180">
                {[0, 25, 50, 75, 100, 125, 150, 175, 200].map((x) => (
                  <line key={`vl${x}`} x1={x} y1={0} x2={x} y2={180} stroke="#1e3a6e" strokeWidth="0.5" />
                ))}
                {[0, 25, 50, 75, 100, 125, 150, 175].map((y) => (
                  <line key={`hl${y}`} x1={0} y1={y} x2={200} y2={y} stroke="#1e3a6e" strokeWidth="0.5" />
                ))}
                <line x1="0" y1="90" x2="200" y2="90" stroke="#2c4a7c" strokeWidth="3" />
                <line x1="100" y1="0" x2="100" y2="180" stroke="#2c4a7c" strokeWidth="3" />
                <line x1="30" y1="0" x2="170" y2="180" stroke="#22385e" strokeWidth="1.5" />
                <g transform="translate(100, 70)">
                  <circle cx="0" cy="0" r="12" fill="#ef4444" opacity="0.25" />
                  <circle cx="0" cy="0" r="6" fill="#ef4444" />
                  <circle cx="0" cy="0" r="2.5" fill="white" />
                  <path d="M0,-6 L0,-16 C0,-20 -6,-24 0,-28 C6,-24 0,-20 0,-16 Z" fill="#ef4444" />
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Anomaly Details */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 min-w-0">
          <div className="flex items-center gap-2 mb-5">
            <Activity className="w-5 h-5 text-blue-600" />
            <h2 className="text-sm font-bold text-[#1a237e] tracking-wide uppercase">Anomaly Details</h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="flex-1 min-w-0 space-y-3">
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Detection Time</p>
                <p className="text-blue-600 font-semibold text-sm">10:32 AM, May 21, 2026</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Confidence</p>
                <div className="flex items-center gap-2">
                  <div className="w-full h-2 bg-gray-200 rounded overflow-hidden">
                    <div className="h-full bg-blue-600 rounded" style={{ width: '94%' }} />
                  </div>
                  <span className="text-xs font-bold text-gray-700">94%</span>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Theft Type</p>
                <p className="text-red-500 font-bold text-sm">Meter Bypass</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Duration</p>
                <p className="text-sm text-gray-800">3 hours 12 min</p>
              </div>
              <div className="flex gap-6 flex-wrap">
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Energy Lost</p>
                  <p className="text-red-500 font-bold text-sm">127 kWh</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Financial Loss</p>
                  <p className="text-red-500 font-bold text-sm">&#8377;8,500</p>
                </div>
              </div>
            </div>
            {/* AI Confidence badge */}
            <div className="flex-shrink-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-[#0a1e4a] flex flex-col items-center justify-center gap-1 shadow-inner relative">
                <ShieldCheck className="w-6 h-6 text-blue-300 absolute top-4" />
                <span className="text-white text-2xl font-bold mt-3">94%</span>
                <span className="text-[9px] text-blue-300 text-center px-3 leading-tight">
                  AI Confidence Score
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Consumption Pattern */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <h2 className="text-sm font-bold text-[#1a237e] tracking-wide uppercase">
              Consumption Pattern &mdash; Before vs After
            </h2>
            <div className="flex items-center gap-1 flex-wrap">
              {['24H', '7D', '30D', '90D'].map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveTimeFilter(f)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    activeTimeFilter === f ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {f}
                </button>
              ))}
              <button className="p-1.5 text-gray-400 hover:text-gray-600 cursor-pointer">
                <Calendar className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="h-64 w-full overflow-x-auto">
            <ResponsiveContainer width="100%" height="100%" minWidth={300}>
              <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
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
                  tick={{ fontSize: 10, fill: '#9ca3af' }}
                  tickLine={false}
                  axisLine={{ stroke: '#e5e7eb' }}
                  interval={3}
                />
                <YAxis
                  domain={[0, 50]}
                  tick={{ fontSize: 10, fill: '#9ca3af' }}
                  tickLine={false}
                  axisLine={{ stroke: '#e5e7eb' }}
                  unit=" kWh"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  iconType="line"
                  wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
                  formatter={(value) => (value === 'normal' ? 'Normal (Expected)' : 'Actual Consumption')}
                />
                <ReferenceLine
                  x="10:00"
                  stroke="#f44336"
                  strokeDasharray="4 4"
                  label={{
                    value: 'Anomaly Detected',
                    position: 'top',
                    fill: '#f44336',
                    fontSize: 10,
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
                  activeDot={{ r: 4 }}
                />
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="#f44336"
                  strokeWidth={2}
                  fill="url(#actualGrad)"
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Evidence & Investigation */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 min-w-0">
          <div className="flex items-center gap-2 mb-5">
            <FileText className="w-5 h-5 text-blue-600" />
            <h2 className="text-sm font-bold text-[#1a237e] tracking-wide uppercase">Evidence &amp; Investigation</h2>
          </div>
          <div className="space-y-4">
            {/* Sensor readings */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 truncate">Sensor A (Supply Current)</p>
                  <p className="text-blue-600 font-semibold text-sm">45.2 A</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 truncate">Sensor B (Load Current)</p>
                  <p className="text-blue-600 font-semibold text-sm">28.7 A</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4 h-4 text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 truncate">Differential (A)</p>
                  <p className="text-red-500 font-bold text-sm">
                    16.5 A <span className="text-red-500 font-normal text-xs ml-1">(Bypass Confirmed)</span>
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Violations */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 truncate">Digital Twin Violation</p>
                  <p className="text-red-500 font-semibold text-sm">Parent &gt; Sum of Children</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 truncate">Tamper Sensor</p>
                  <p className="text-red-500 font-semibold text-sm">Enclosure opened at 07:20 AM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
