import { Link } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Home, Eye, Brain, Bell, Monitor, BarChart3, Zap, Settings, MapPin, Camera, Mic, Video, FileText, Shield, Search, AlertTriangle, CheckCircle, Clock, Navigation, Map, Share2, Send, Wifi, Battery, RefreshCw, User, ChevronRight, LayoutGrid } from 'lucide-react';

// Top nav tabs (contextual sliding window for this page)
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: Eye, path: '/theft-detection' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Roadmap', icon: Map, path: '#' },
  { label: 'Field App', icon: User, path: '/field-app' },
];

const sidebarItems = [
  { section: 'OVERVIEW', items: [{ label: 'Dashboard', icon: Home, path: '/dashboard' }] },
  { section: 'DETECTION', items: [
    { label: 'Theft Detection', icon: Eye, path: '/theft-detection' },
    { label: 'AI Applications', icon: Brain, path: '/ai-applications' },
    { label: 'Alerts', icon: Bell, path: '#' },
  ]},
  { section: 'OPERATIONS', items: [
    { label: 'Command Center', icon: Monitor, path: '/command-center' },
    { label: 'Load Forecasting', icon: BarChart3, path: '/load-forecasting' },
    { label: 'Grid Optimization', icon: Zap, path: '#' },
    { label: 'Maintenance', icon: Settings, path: '/predictive-maintenance' },
  ]},
  { section: 'SYSTEM & DATA', items: [
    { label: 'Digital Twin', icon: Monitor, path: '/digital-twin' },
    { label: 'Asset Management', icon: Settings, path: '#' },
    { label: 'GIS View', icon: MapPin, path: '/gis' },
  ]},
  { section: 'REPORTS', items: [
    { label: 'Reports', icon: FileText, path: '/reports' },
    { label: 'Analytics', icon: BarChart3, path: '#' },
  ]},
  { section: 'FIELD', items: [
    { label: 'Field App', icon: User, path: '/field-app' },
  ]},
];

const actionButtons = [
  { icon: AlertTriangle, label: 'Confirm Theft', variant: 'danger' },
  { icon: CheckCircle, label: 'Confirmed', variant: 'success' },
  { icon: Clock, label: 'Investigation', variant: 'info' },
  { icon: Send, label: 'Submit Report', variant: 'primary' },
];

export default function FieldApp() {
  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="Field Team - Noida Sector 132"
      pageIcon={User}
      actionButtons={actionButtons}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT Column */}
        <div className="space-y-6">
          {/* Field Team Profile */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
                <User className="w-8 h-8 text-gray-500" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-bold text-gray-800">Field Team - Noida Sector 132</h2>
                <div className="space-y-1 mt-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-500" />
                    <span>AimLocate: <span className="text-blue-600 font-semibold">0353-8917</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-green-500" />
                    <span>Current Task: Theft Investigation - Case T-0047</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-gray-400" /> Assigned: 10:32 AM</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-gray-400" /> Time: 2.5 hours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Case Details */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-sm font-bold text-[#1a237e] uppercase tracking-wide mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4" /> CASE T-0047 DETAILS
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Zap className="w-4 h-4 text-red-500" />
                <span className="text-sm text-gray-600">Theft Type:</span>
                <span className="text-sm font-bold text-red-600">Meter Bypass</span>
              </div>
              <div className="flex items-center gap-3">
                <BarChart3 className="w-4 h-4 text-red-500" />
                <span className="text-sm text-gray-600">Evidence:</span>
                <span className="text-sm font-bold text-red-600">Differential Current = 16.5A</span>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-4 h-4 text-blue-500" />
                <span className="text-sm text-gray-600">Sensor Data:</span>
                <span className="text-sm">Supply: <span className="font-semibold text-blue-600">45.2A</span> | Load: <span className="font-semibold text-blue-600">28.7A</span></span>
              </div>
              <div className="flex items-center gap-3">
                <Monitor className="w-4 h-4 text-red-500" />
                <span className="text-sm text-gray-600">Digital Twin:</span>
                <span className="text-sm font-bold text-red-600">Energy Balance Violation</span>
              </div>
            </div>

            {/* Evidence Buttons */}
            <div className="flex flex-wrap gap-2 mt-4">
              {[
                { icon: Camera, label: 'Take Photo', color: 'text-blue-600 border-blue-200' },
                { icon: Mic, label: 'Voice Note', color: 'text-purple-600 border-purple-200' },
                { icon: Video, label: 'Video Evidence', color: 'text-green-600 border-green-200' },
                { icon: FileText, label: 'Add Notes', color: 'text-orange-600 border-orange-200' },
              ].map((btn) => (
                <button key={btn.label} className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border ${btn.color} hover:bg-gray-50`}>
                  <btn.icon className="w-4 h-4" /> {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Field Action */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-sm font-bold text-[#1a237e] uppercase tracking-wide mb-4 flex items-center gap-2">
              <Settings className="w-4 h-4" /> FIELD ACTION
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              {[
                { icon: Shield, label: 'Physical Audit', color: 'border-green-300 text-green-700' },
                { icon: Search, label: 'Verify Bypass', color: 'border-blue-300 text-blue-700' },
                { icon: AlertTriangle, label: 'Report Violation', color: 'border-red-300 text-red-700' },
                { icon: CheckCircle, label: 'Resolve', color: 'border-green-300 text-green-700' },
              ].map((action) => (
                <button key={action.label} className={`flex flex-col items-center gap-2 p-3 rounded-xl border ${action.color} hover:bg-gray-50 transition-colors`}>
                  <action.icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{action.label}</span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <button className="py-2.5 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs font-semibold flex items-center justify-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Confirm Theft
              </button>
              <button className="py-2.5 rounded-lg bg-green-50 border border-green-200 text-green-600 text-xs font-semibold flex items-center justify-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Confirmed
              </button>
              <button className="py-2.5 rounded-lg bg-gray-50 border border-gray-200 text-gray-600 text-xs font-semibold flex items-center justify-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Investigation
              </button>
            </div>
            <button className="w-full py-3 bg-[#0a1628] text-white font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-[#1a2d5e] transition-colors">
              <Send className="w-5 h-5" /> Submit Report
            </button>
          </div>
        </div>

        {/* RIGHT Column - Navigation */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-bold text-[#1a237e] uppercase tracking-wide mb-4 flex items-center gap-2">
            <Map className="w-4 h-4" /> NAVIGATION
          </h3>

          <div className="space-y-3 mb-4">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-sm text-gray-600">Destination:</span>
              <span className="text-sm font-bold text-red-600">0353-8917</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm text-gray-600">Current:</span>
              <span className="text-sm font-bold text-green-600">0352-8917</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-blue-500" />
              <span className="text-sm">28.6139°N, 77.2090°E</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <span>Distance: <span className="font-bold text-blue-600">100m</span></span>
              <span>Time: <span className="font-bold text-blue-600">2 min</span></span>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="h-64 bg-gray-100 rounded-xl relative overflow-hidden mb-4">
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'linear-gradient(#999 1px, transparent 1px), linear-gradient(90deg, #999 1px, transparent 1px)',
              backgroundSize: '30px 30px'
            }} />
            {/* Route line */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 250">
              <path d="M 100 200 Q 150 150 200 120 Q 250 90 300 50" stroke="#2962ff" strokeWidth="3" fill="none" strokeDasharray="8,4" />
              <circle cx="100" cy="200" r="8" fill="#22c55e" stroke="white" strokeWidth="2" />
              <circle cx="300" cy="50" r="8" fill="#ef4444" stroke="white" strokeWidth="2" />
            </svg>
            {/* Labels */}
            <div className="absolute top-6 right-8 text-xs font-semibold text-gray-600">Sector 135</div>
            <div className="absolute bottom-12 left-12 text-xs font-semibold text-gray-600">Noida Sec 132</div>
            <div className="absolute top-12 right-20 text-xs bg-white px-2 py-1 rounded shadow text-gray-700">
              🚶 200 m<br />(3 min walk)
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="grid grid-cols-3 gap-3">
            <button className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50">
              <Navigation className="w-4 h-4 text-blue-600" /> Get Directions
            </button>
            <button className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50">
              <Map className="w-4 h-4 text-blue-600" /> View on Map
            </button>
            <button className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50">
              <Share2 className="w-4 h-4 text-blue-600" /> Share Location
            </button>
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="mt-6 bg-white rounded-xl shadow-sm px-6 py-3 flex items-center justify-center gap-8 text-sm text-gray-500">
        <span className="flex items-center gap-1"><Wifi className="w-4 h-4 text-green-500" /> Connected</span>
        <span className="flex items-center gap-1"><Battery className="w-4 h-4 text-green-500" /> 87%</span>
        <span className="flex items-center gap-1"><RefreshCw className="w-4 h-4 text-green-500" /> Sync: Up to date</span>
      </div>
    </DashboardLayout>
  );
}
