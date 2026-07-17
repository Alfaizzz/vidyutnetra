import React from 'react';
import {
  LayoutGrid,
  ShieldAlert,
  BarChart3,
  TrendingUp,
  Zap,
  AlertTriangle,
  CheckCircle,
  Wrench,
  Eye,
  Calendar,
  FileText,
  Download,
  Network,
  BrainCircuit,
  Shield,
  ScrollText,
  Bell,
  Activity,
  ChevronRight,
  Clock,
  GitBranch,
  Cpu,
  CircleDot,
  Settings,
} from 'lucide-react';
import {
  ComposedChart,
  Scatter,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
  Legend,
} from 'recharts';
import DashboardLayout from '../components/layout/DashboardLayout';

// --- Nav Tabs ---
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: Eye, path: '/theft-detection' },
  { label: 'Predictive Maintenance', icon: Wrench, path: '/predictive-maintenance' },
  { label: 'Topology', icon: Network, path: '/topology' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Reports', icon: FileText, path: '/reports' },
  { label: 'Admin', icon: Settings, path: '/admin' },
];

// --- Sidebar Items ---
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
      { label: 'Consumption', icon: BarChart3, path: '/consumption' },
      { label: 'Theft Analytics', icon: ShieldAlert, path: '/theft-analytics' },
      { label: 'Energy Flow', icon: Zap, path: '/energy-flow' },
      { label: 'Loss Analysis', icon: Activity, path: '/loss-analysis' },
      { label: 'ML Insights', icon: BrainCircuit, path: '/ml-insights' },
    ],
  },
  {
    section: 'AI SUITE',
    items: [
      { label: 'AI Applications', icon: Cpu, path: '/ai-applications' },
      { label: 'Predictive Maintenance', icon: Wrench, path: '/predictive-maintenance', active: true },
    ],
  },
  {
    section: 'ZERO-DAY PROTECTION',
    items: [
      { label: 'Zero-Day Defense', icon: Shield, path: '/zero-day-protection' },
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
];

// --- Action Buttons ---
const actionButtons = [
  { label: 'View Asset', icon: Eye, variant: 'primary', onClick: () => {} },
  { label: 'Schedule Maintenance', icon: Calendar, variant: 'success', onClick: () => {} },
  { label: 'Generate Report', icon: FileText, variant: 'danger', onClick: () => {} },
  { label: 'Export Data', icon: Download, variant: 'warning', onClick: () => {} },
];

// --- KPI Data ---
const kpiCards = [
  {
    label: 'Critical',
    value: '3',
    unit: 'Assets',
    Icon: AlertTriangle,
    cardBg: 'bg-red-50',
    cardBorder: 'border-red-100',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-500',
    labelColor: 'text-red-600',
    badge: 'Action Required',
    badgeColor: 'bg-red-500 text-white',
  },
  {
    label: 'At Risk',
    value: '12',
    unit: 'Assets',
    Icon: Zap,
    cardBg: 'bg-amber-50',
    cardBorder: 'border-amber-100',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-500',
    labelColor: 'text-amber-600',
    badge: 'Monitor Closely',
    badgeColor: 'bg-amber-100 text-amber-700',
  },
  {
    label: 'Healthy',
    value: '234',
    unit: 'Assets',
    Icon: CheckCircle,
    cardBg: 'bg-green-50',
    cardBorder: 'border-green-100',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    labelColor: 'text-green-700',
    badge: 'All Good',
    badgeColor: 'bg-green-100 text-green-700',
  },
  {
    label: 'Accuracy',
    value: '96.2%',
    Icon: TrendingUp,
    cardBg: 'bg-white',
    cardBorder: 'border-gray-200',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    labelColor: 'text-blue-700',
    changeText: '2.1% from last week',
    changeColor: 'text-green-600',
  },
];

// --- Asset Health Data ---
const assetHealthData = [
  { id: 'DT-001-03', type: 'Transformer', health: 28, risk: 'critical', action: 'Replace', actionColor: 'text-red-600' },
  { id: 'DT-001-07', type: 'Transformer', health: 35, risk: 'critical', action: 'Inspect', actionColor: 'text-red-600' },
  { id: 'FD-002-01', type: 'Feeder', health: 41, risk: 'warning', action: 'Monitor', actionColor: 'text-amber-600' },
  { id: 'FD-001-12', type: 'Feeder', health: 55, risk: 'warning', action: 'Monitor', actionColor: 'text-amber-600' },
  { id: 'DT-002-04', type: 'Transformer', health: 67, risk: 'good', action: 'Routine', actionColor: 'text-green-600' },
  { id: 'DT-003-09', type: 'Transformer', health: 78, risk: 'good', action: 'OK', actionColor: 'text-green-600' },
];

// --- Scatter Chart Data ---
const highRiskPoints = [
  { days: 10, probability: 92 },
  { days: 18, probability: 88 },
  { days: 25, probability: 82 },
  { days: 35, probability: 78 },
  { days: 45, probability: 72 },
  { days: 55, probability: 70 },
];

const mediumRiskPoints = [
  { days: 100, probability: 55 },
  { days: 120, probability: 48 },
  { days: 140, probability: 45 },
  { days: 155, probability: 40 },
  { days: 170, probability: 38 },
  { days: 180, probability: 35 },
];

const lowRiskPoints = [
  { days: 200, probability: 25 },
  { days: 215, probability: 22 },
  { days: 230, probability: 18 },
  { days: 245, probability: 15 },
  { days: 260, probability: 12 },
  { days: 270, probability: 10 },
];

// S-curve (sigmoid) data
const sCurveData = Array.from({ length: 28 }, (_, i) => {
  const days = i * 10;
  const x = (days - 135) / 30;
  const probability = 100 / (1 + Math.exp(x));
  return { days, probability: Math.round(probability * 10) / 10 };
});

// Combined chart data
const chartData = sCurveData.map((point) => {
  const high = highRiskPoints.find((p) => p.days === point.days);
  const medium = mediumRiskPoints.find((p) => p.days === point.days);
  const low = lowRiskPoints.find((p) => p.days === point.days);
  return {
    ...point,
    highRisk: high ? high.probability : undefined,
    mediumRisk: medium ? medium.probability : undefined,
    lowRisk: low ? low.probability : undefined,
  };
});

// --- Recommended Actions ---
const recommendedActions = [
  { text: 'Replace transformer DT-001-03', priority: 'High Priority', priorityColor: 'bg-red-100 text-red-600', time: 'Today' },
  { text: 'Inspect transformer DT-001-07', priority: 'High Priority', priorityColor: 'bg-red-100 text-red-600', time: 'Today' },
  { text: 'Monitor feeder FD-002-01', priority: 'Medium Priority', priorityColor: 'bg-amber-100 text-amber-700', time: 'Weekly' },
  { text: 'Calibrate feeder FD-001-12', priority: 'Medium Priority', priorityColor: 'bg-amber-100 text-amber-700', time: 'Soon' },
];

// --- Maintenance Schedule ---
const maintenanceSchedule = [
  { period: 'Today', tasks: '3 Critical Tasks', dotColor: 'bg-red-500', textColor: 'text-red-600' },
  { period: 'Tomorrow', tasks: '2 High Priority Tasks', dotColor: 'bg-amber-500', textColor: 'text-amber-600' },
  { period: 'This Week', tasks: '7 Scheduled Tasks', dotColor: 'bg-blue-500', textColor: 'text-blue-600' },
  { period: 'Next Week', tasks: '12 Planned Tasks', dotColor: 'bg-blue-500', textColor: 'text-blue-600' },
];

// --- Helper: Health bar color ---
function getHealthColor(health) {
  if (health < 40) return 'bg-red-500';
  if (health <= 60) return 'bg-orange-500';
  return 'bg-green-500';
}

// --- Helper: Risk icon ---
function RiskIcon({ risk }) {
  if (risk === 'critical') return <AlertTriangle className="w-4 h-4 text-red-500" />;
  if (risk === 'warning') return <AlertTriangle className="w-4 h-4 text-amber-500" />;
  return <CircleDot className="w-4 h-4 text-green-500" />;
}

// --- Custom Tooltip ---
function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-lg">
        <p className="text-gray-500 text-xs">Days to Failure: <span className="text-gray-900 font-semibold">{data.days}</span></p>
        <p className="text-gray-500 text-xs">Probability: <span className="text-gray-900 font-semibold">{data.probability ?? data.highRisk ?? data.mediumRisk ?? data.lowRisk}%</span></p>
      </div>
    );
  }
  return null;
}

// --- Legend ---
function CustomLegend() {
  return (
    <div className="flex items-center justify-center flex-wrap gap-6 mt-2">
      <div className="flex items-center gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
        <span className="text-xs text-gray-500">Low Risk (0-30%)</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
        <span className="text-xs text-gray-500">Medium Risk (30-60%)</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
        <span className="text-xs text-gray-500">High Risk (60-100%)</span>
      </div>
    </div>
  );
}

export default function PredictiveMaintenance() {
  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="PREDICTIVE MAINTENANCE"
      pageSubtitle="AI-Powered Failure Prediction & Asset Health Monitoring"
      pageIcon={Wrench}
      actionButtons={actionButtons}
      userName="Ishan"
      userRole="Admin"
    >
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((card) => (
            <div
              key={card.label}
              className={`${card.cardBg} rounded-xl border ${card.cardBorder} shadow-sm p-5`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-full ${card.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <card.Icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
                <p className={`${card.labelColor || 'text-gray-700'} text-base font-bold`}>{card.label}</p>
              </div>
              <p className="text-gray-900 text-2xl font-bold mb-2">
                {card.value} {card.unit && <span className="text-sm font-medium text-gray-500">{card.unit}</span>}
              </p>
              {card.badge && (
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${card.badgeColor}`}>
                  {card.badge}
                </span>
              )}
              {card.changeText && (
                <p className={`text-xs ${card.changeColor} flex items-center`}>
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  {card.changeText}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Middle Section: Asset Health + Failure Prediction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Asset Health Scorecard */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h3 className="text-[#1a237e] text-sm font-bold tracking-wider mb-4">ASSET HEALTH SCORECARD</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-500 text-xs border-b border-gray-200">
                    <th className="text-left pb-2 font-medium">Asset ID</th>
                    <th className="text-left pb-2 font-medium">Type</th>
                    <th className="text-left pb-2 font-medium">Health Score</th>
                    <th className="text-center pb-2 font-medium">Risk</th>
                    <th className="text-left pb-2 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {assetHealthData.map((asset) => (
                    <tr key={asset.id} className="border-b border-gray-100">
                      <td className="py-2.5 text-gray-900 font-mono text-xs">{asset.id}</td>
                      <td className="py-2.5 text-gray-600 text-xs">{asset.type}</td>
                      <td className="py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden min-w-[60px]">
                            <div
                              className={`h-full rounded-full ${getHealthColor(asset.health)}`}
                              style={{ width: `${asset.health}%` }}
                            />
                          </div>
                          <span className="text-gray-500 text-xs w-8 text-right">{asset.health}%</span>
                        </div>
                      </td>
                      <td className="py-2.5 text-center">
                        <RiskIcon risk={asset.risk} />
                      </td>
                      <td className={`py-2.5 text-xs font-medium ${asset.actionColor}`}>
                        {asset.action}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className="mt-4 text-blue-600 text-xs hover:text-blue-700 flex items-center gap-1">
              View All Assets <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          {/* Failure Prediction Chart */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h3 className="text-[#1a237e] text-sm font-bold tracking-wider mb-4">FAILURE PREDICTION CHART</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={chartData} margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  {/* Reference areas for risk zones */}
                  <ReferenceArea y1={0} y2={30} fill="#22c55e" fillOpacity={0.06} />
                  <ReferenceArea y1={30} y2={60} fill="#eab308" fillOpacity={0.06} />
                  <ReferenceArea y1={60} y2={100} fill="#ef4444" fillOpacity={0.06} />
                  <XAxis
                    dataKey="days"
                    type="number"
                    domain={[0, 270]}
                    tick={{ fill: '#6b7280', fontSize: 11 }}
                    axisLine={{ stroke: '#e5e7eb' }}
                    tickLine={{ stroke: '#e5e7eb' }}
                    label={{ value: 'Days to Failure', position: 'insideBottom', offset: -5, fill: '#6b7280', fontSize: 11 }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fill: '#6b7280', fontSize: 11 }}
                    axisLine={{ stroke: '#e5e7eb' }}
                    tickLine={{ stroke: '#e5e7eb' }}
                    label={{ value: 'Probability %', angle: -90, position: 'insideLeft', offset: 10, fill: '#6b7280', fontSize: 11 }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  {/* S-curve line */}
                  <Line
                    type="monotone"
                    dataKey="probability"
                    stroke="#60a5fa"
                    strokeWidth={2}
                    dot={false}
                    strokeDasharray="5 3"
                    name="Prediction Curve"
                  />
                  {/* Scatter points */}
                  <Scatter dataKey="highRisk" fill="#ef4444" name="High Risk" r={5} />
                  <Scatter dataKey="mediumRisk" fill="#f97316" name="Medium Risk" r={5} />
                  <Scatter dataKey="lowRisk" fill="#22c55e" name="Low Risk" r={5} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <CustomLegend />
          </div>
        </div>

        {/* Bottom Section: Recommended Actions + Maintenance Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Recommended Actions */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h3 className="text-[#1a237e] text-sm font-bold tracking-wider mb-4">RECOMMENDED ACTIONS</h3>
            <div className="space-y-3">
              {recommendedActions.map((action, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between flex-wrap gap-2 bg-gray-50 rounded-lg px-4 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <AlertTriangle className="w-4 h-4 text-orange-500 shrink-0" />
                    <span className="text-gray-700 text-sm truncate">{action.text}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${action.priorityColor}`}>
                      {action.priority}
                    </span>
                    <span className="text-gray-400 text-xs">{action.time}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 text-blue-600 text-xs hover:text-blue-700 flex items-center gap-1">
              View All Recommendations <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          {/* Maintenance Schedule */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h3 className="text-[#1a237e] text-sm font-bold tracking-wider mb-4">MAINTENANCE SCHEDULE</h3>
            <div className="space-y-4">
              {maintenanceSchedule.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between flex-wrap gap-2 bg-gray-50 rounded-lg px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${item.dotColor}`} />
                    <span className="text-gray-700 text-sm font-medium">{item.period}</span>
                  </div>
                  <span className={`text-sm font-medium ${item.textColor}`}>{item.tasks}</span>
                </div>
              ))}
            </div>
            <button className="mt-4 text-blue-600 text-xs hover:text-blue-700 flex items-center gap-1">
              View Full Schedule <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
