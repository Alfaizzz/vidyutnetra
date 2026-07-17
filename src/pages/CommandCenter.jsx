import React from 'react';
import {
  LayoutGrid,
  ShieldAlert,
  Cpu,
  AlertTriangle,
  Monitor,
  TrendingUp,
  Zap,
  Wrench,
  Box,
  Database,
  Map,
  FileText,
  BarChart3,
  Bell,
  Shield,
  Activity,
  Waves,
  Settings,
  CheckCircle,
  Eye,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';

// --- Nav Tabs ---
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: Eye, path: '/theft-detection' },
  { label: 'Predictive Maintenance', icon: Wrench, path: '/predictive-maintenance' },
  { label: 'Load Forecasting', icon: TrendingUp, path: '/load-forecasting' },
  { label: 'Command Center', icon: Monitor, path: '/command-center' },
  { label: 'System', icon: Settings, path: '#' },
];

const sidebarItems = [
  {
    section: 'OVERVIEW',
    items: [{ label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' }],
  },
  {
    section: 'DETECTION',
    items: [
      { label: 'Theft Detection', icon: ShieldAlert, path: '/theft-detection' },
      { label: 'AI Applications', icon: Cpu, path: '/ai-applications' },
      { label: 'Alerts', icon: AlertTriangle, path: '/alerts' },
    ],
  },
  {
    section: 'OPERATIONS',
    items: [
      { label: 'Command Center', icon: Monitor, path: '/command-center', active: true },
      { label: 'Load Forecasting', icon: TrendingUp, path: '/load-forecasting' },
      { label: 'Grid Optimization', icon: Zap, path: '/grid-optimization' },
      { label: 'Maintenance', icon: Wrench, path: '/maintenance' },
    ],
  },
  {
    section: 'SYSTEM & DATA',
    items: [
      { label: 'Digital Twin', icon: Box, path: '/digital-twin' },
      { label: 'Asset Management', icon: Database, path: '/asset-management' },
      { label: 'GIS View', icon: Map, path: '/gis-view' },
    ],
  },
  {
    section: 'REPORTS',
    items: [
      { label: 'Reports', icon: FileText, path: '/reports' },
      { label: 'Analytics', icon: BarChart3, path: '/analytics' },
    ],
  },
];

const actionButtons = [
  { label: 'Acknowledge Alert', icon: CheckCircle, variant: 'danger', onClick: () => {} },
  { label: 'Take Control', icon: Shield, variant: 'primary', onClick: () => {} },
  { label: 'Run Diagnostics', icon: Activity, variant: 'purple', onClick: () => {} },
  { label: 'System Logs', icon: FileText, variant: 'dark', onClick: () => {} },
];

const scadaRows = [
  { zone: 'Z1', feeder: 'F1', dt: 'DT', consumer: 'C1', warning: false },
  { zone: 'Z2', feeder: 'F2', dt: 'DT', consumer: 'C2', warning: false },
  { zone: 'Z3', feeder: 'F3', dt: 'DT', consumer: 'C3', warning: false },
  { zone: null, feeder: 'F4', dt: 'DT', consumer: null, warning: true },
];

const realTimeParams = [
  { icon: Waves, label: 'System Frequency', value: '50.2 Hz' },
  { icon: Zap, label: 'Voltage', value: '11.8 kV' },
  { icon: Activity, label: 'Current', value: '4,200 A' },
  { icon: Settings, label: 'Power Factor', value: '0.94' },
  { icon: BarChart3, label: 'Load', value: '2,400 MW' },
];

const commStatus = [
  { label: 'Fog Network', status: '12/12 Online' },
  { label: 'Sensors', status: '2,847/2,900 Active' },
  { label: 'Cloud Sync', status: 'Active' },
  { label: 'SCADA', status: 'Connected' },
  { label: 'GIS', status: 'Synced' },
];

const alerts = [
  { priority: 'CRITICAL', alert: 'Overload', location: 'Zone 03', time: '10:32 AM' },
  { priority: 'HIGH', alert: 'Theft', location: 'Feeder 01', time: '10:28 AM' },
  { priority: 'HIGH', alert: 'Voltage Dip', location: 'Sector 07', time: '10:15 AM' },
  { priority: 'MEDIUM', alert: 'CT Error', location: 'DT-003', time: '09:45 AM' },
];

function ScadaNode({ label, warning }) {
  if (!label) return <div className="w-14 h-10 flex-shrink-0" />;
  const borderColor = warning ? 'border-orange-500' : 'border-green-500';
  const textColor = warning ? 'text-orange-500' : 'text-green-600';
  return (
    <div
      className={`w-14 h-10 rounded-lg border-2 ${borderColor} flex items-center justify-center text-xs font-bold ${textColor} bg-white flex-shrink-0`}
    >
      {label}
    </div>
  );
}

function Connector() {
  return <div className="h-0.5 w-8 bg-green-500 flex-shrink-0" />;
}

export default function CommandCenter() {
  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="COMMAND CENTER"
      pageSubtitle="Real-time Grid Control"
      pageIcon={Monitor}
      actionButtons={actionButtons}
      userName="Admin"
      userRole="DISCOM Administrator"
    >
      <div className="space-y-6">
        {/* SCADA Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[#1a237e] mb-1 tracking-wide">
            <Monitor className="w-4 h-4" />
            SCADA - Supervisory Control System
          </h2>
          <p className="text-center text-xs text-gray-500 mb-4">Grid Status Overview</p>

          <div className="overflow-x-auto">
            <div className="min-w-[560px]">
              {/* Column Headers */}
              <div className="flex items-center justify-center mb-3">
                <div className="w-14 text-center text-xs text-gray-500 flex-shrink-0">Zones</div>
                <div className="w-8 flex-shrink-0" />
                <div className="w-14 text-center text-xs text-gray-500 flex-shrink-0">Feeders</div>
                <div className="w-8 flex-shrink-0" />
                <div className="w-14 text-center text-xs text-gray-500 flex-shrink-0">DTs</div>
                <div className="w-8 flex-shrink-0" />
                <div className="w-14 text-center text-xs text-gray-500 flex-shrink-0">Consumers</div>
              </div>

              {/* SCADA Rows */}
              <div className="flex flex-col items-center gap-3">
                {scadaRows.map((row, idx) => (
                  <div key={idx} className="flex items-center">
                    <ScadaNode label={row.zone} warning={false} />
                    <Connector />
                    <ScadaNode label={row.feeder} warning={row.warning} />
                    <Connector />
                    <ScadaNode label={row.dt} warning={row.warning} />
                    <Connector />
                    <ScadaNode label={row.consumer} warning={false} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Status Legend */}
          <div className="flex items-center justify-center gap-6 mt-4 flex-wrap">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              <span className="text-xs text-gray-500">Normal</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
              <span className="text-xs text-gray-500">Warning</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="text-xs text-gray-500">Critical</span>
            </div>
          </div>
        </div>

        {/* Two Column Middle */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Real-Time Parameters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#1a237e] mb-4 tracking-wide">
              <Zap className="w-4 h-4" />
              REAL-TIME PARAMETERS
            </h2>
            <div className="space-y-3">
              {realTimeParams.map((param, idx) => {
                const Icon = param.icon;
                return (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-sm text-gray-600 flex-1">{param.label}</span>
                    <span className="text-blue-600 font-bold text-sm">{param.value}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Communication Status */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#1a237e] mb-4 tracking-wide">
              <Activity className="w-4 h-4" />
              COMMUNICATION STATUS
            </h2>
            <div className="space-y-3">
              {commStatus.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-3">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-800 font-medium">{item.status}</span>
                    <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Active Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Alert Header */}
          <div className="bg-red-50 border-l-4 border-red-500 px-5 py-3 flex items-center gap-2">
            <Bell className="w-4 h-4 text-red-500" />
            <h2 className="text-sm font-bold text-red-700">ACTIVE ALERTS</h2>
          </div>

          {/* Alert Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left text-xs text-gray-500 font-semibold uppercase tracking-wider px-5 py-2.5">Priority</th>
                  <th className="text-left text-xs text-gray-500 font-semibold uppercase tracking-wider px-5 py-2.5">Alert</th>
                  <th className="text-left text-xs text-gray-500 font-semibold uppercase tracking-wider px-5 py-2.5">Location</th>
                  <th className="text-left text-xs text-gray-500 font-semibold uppercase tracking-wider px-5 py-2.5">Time</th>
                </tr>
              </thead>
              <tbody>
                {alerts.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-red-50/40' : ''}>
                    <td className="px-5 py-2.5">
                      {row.priority === 'CRITICAL' ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600">
                          <span className="w-2 h-2 rounded-full bg-red-500" />
                          CRITICAL
                        </span>
                      ) : row.priority === 'HIGH' ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-500">
                          <span className="w-2 h-2 rounded-full bg-orange-500" />
                          HIGH
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-500">
                          <span className="w-2 h-2 rounded-full bg-amber-400" />
                          MEDIUM
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-2.5 text-sm text-gray-700">{row.alert}</td>
                    <td className="px-5 py-2.5 text-sm text-gray-700">{row.location}</td>
                    <td className="px-5 py-2.5 text-sm text-gray-500">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
