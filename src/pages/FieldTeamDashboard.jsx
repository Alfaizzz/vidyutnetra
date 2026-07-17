import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, QrCode, Camera, AlertTriangle, Navigation, Play, Phone, Eye, CalendarClock, Clock, Wifi, Battery, RefreshCw, Home, Briefcase, ScanLine, BarChart3, User, Bell, ChevronRight, ChevronDown, Signal } from 'lucide-react';
import vidyutnetraLockup from '../assets/logos/vidyutnetra-new.png';

const taskSummary = [
  { label: 'Total Cases', value: 8, icon: Briefcase, color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { label: 'In Progress', value: 3, icon: Clock, color: 'bg-orange-50 text-orange-600 border-orange-200' },
  { label: 'Done Today', value: 2, icon: () => <span className="text-green-600 text-lg">✅</span>, color: 'bg-green-50 text-green-700 border-green-200' },
  { label: 'High Priority', value: 1, icon: AlertTriangle, color: 'bg-red-50 text-red-600 border-red-200' },
];

const assignedTasks = [
  {
    priority: 'HIGH', priorityColor: 'bg-red-500', case: 'Case: T-0047', type: 'Bypass',
    code: '0353-8917', time: '2 min ago', distance: '200m away', travel: '3 min walk',
    buttons: [
      { label: 'Navigate', icon: Navigation, variant: 'outlined' },
      { label: 'Start Work', icon: Play, variant: 'outlined' },
      { label: 'Call Supervisor', icon: Phone, variant: 'outlined' },
    ],
  },
  {
    priority: 'MEDIUM', priorityColor: 'bg-yellow-500', case: 'Case: T-0045', type: 'CT Tamper',
    code: '2871-0452', time: '15 min ago', distance: '1.2 km away', travel: '4 min drive',
    buttons: [
      { label: 'Navigate', icon: Navigation, variant: 'outlined' },
      { label: 'View Details', icon: Eye, variant: 'outlined' },
      { label: 'Reschedule', icon: CalendarClock, variant: 'outlined' },
    ],
  },
  {
    priority: 'LOW', priorityColor: 'bg-green-500', case: 'PM: A-102', type: 'Transformer Inspection',
    code: '1945-7328', time: '1 hour ago', distance: '3.5 km away', travel: '8 min drive',
    subtitle: '(Transformer Inspection)',
    buttons: [
      { label: 'Navigate', icon: Navigation, variant: 'outlined' },
      { label: 'View Schedule', icon: CalendarClock, variant: 'outlined' },
    ],
  },
];

const bottomNav = [
  { label: 'Home', sub: '(Active)', icon: Home, active: true },
  { label: 'Cases', sub: '(3 Pending)', icon: Briefcase, badge: 3 },
  { label: 'Scan', sub: '(QR Scanner)', icon: QrCode, center: true },
  { label: 'Stats', sub: '(Daily)', icon: BarChart3 },
  { label: 'Profile', sub: '(Settings)', icon: User },
];

export default function FieldTeamDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Status Bar */}
      <div className="bg-white px-4 py-1 flex items-center justify-between text-xs text-gray-600 border-b">
        <span className="font-semibold">12:45 PM</span>
        <div className="flex items-center gap-2">
          <Signal className="w-3.5 h-3.5" />
          <span className="font-medium">5G</span>
          <Battery className="w-4 h-4" />
          <span>87%</span>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b shadow-sm">
        <div className="flex items-center gap-3">
          <img src={vidyutnetraLockup} alt="Jistoka VidyutNetra" className="h-9 w-auto object-contain" />
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">3</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-gray-700">Rajesh K.</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Online Status */}
      <div className="bg-white px-4 py-2 flex items-center justify-center gap-3 text-sm border-b">
        <span className="text-green-600 font-medium">✅ ● Online (CloudSync)</span>
        <span className="text-gray-400">|</span>
        <span className="text-gray-500">Last Sync: 12:40 PM</span>
        <RefreshCw className="w-3.5 h-3.5 text-blue-500 cursor-pointer" />
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        {/* Welcome Banner */}
        <div className="mx-4 mt-4 bg-green-50 border border-green-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-lg font-bold text-gray-800">
              <span>👋</span> Good Afternoon, Rajesh
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 mt-1">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Assigned Zone: Noida Sector 132</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Shift: 09:00 - 18:00</span>
            </div>
          </div>
          {/* Task summary cards */}
          <div className="flex gap-2 flex-wrap">
            {taskSummary.map((s) => (
              <div key={s.label} className={`flex flex-col items-center px-4 py-2 rounded-xl border ${s.color} min-w-[80px]`}>
                <div className="text-[10px] font-medium uppercase">{s.label}</div>
                <div className="text-2xl font-extrabold">{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
          {/* LEFT Column */}
          <div className="space-y-4">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-4">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span className="text-yellow-500">⚡</span> QUICK ACTIONS
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Navigate to Site', sub: '(AimLocate)', icon: MapPin, color: 'text-blue-600 bg-blue-50' },
                  { label: 'Scan Asset', sub: '(QR Code)', icon: QrCode, color: 'text-green-600 bg-green-50' },
                  { label: 'Collect Evidence', sub: '', icon: Camera, color: 'text-teal-600 bg-teal-50' },
                  { label: 'Report Violation', sub: '', icon: AlertTriangle, color: 'text-red-600 bg-red-50' },
                ].map((a) => (
                  <button key={a.label} className="flex flex-col items-center gap-2 p-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors">
                    <div className={`w-12 h-12 rounded-xl ${a.color} flex items-center justify-center`}>
                      <a.icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-gray-700 text-center">{a.label}</span>
                    {a.sub && <span className="text-[10px] text-gray-400">{a.sub}</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Current Location */}
            <div className="bg-white rounded-xl shadow-sm p-4">
              <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" /> Your Current Location
              </h3>
              <div className="flex gap-4">
                <div className="flex-1 h-40 bg-gray-100 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: 'linear-gradient(#ccc 1px, transparent 1px), linear-gradient(90deg, #ccc 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }} />
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center animate-pulse">
                    <div className="w-3 h-3 rounded-full bg-blue-600" />
                  </div>
                  <div className="absolute bottom-2 left-2 text-[10px] text-gray-500">GPS Accuracy: 5m</div>
                </div>
                <div className="flex flex-col justify-center gap-2">
                  <div>
                    <div className="text-xs text-blue-500 font-medium">AimLocate Code</div>
                    <div className="text-xl font-extrabold text-[#0a1628]">2871-6621</div>
                  </div>
                  <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
                    <Signal className="w-4 h-4" /> Strong Signal
                  </div>
                  <button className="flex items-center gap-1 text-sm text-blue-600 border border-blue-200 rounded-lg px-3 py-1.5 hover:bg-blue-50">
                    <RefreshCw className="w-3.5 h-3.5" /> Refresh Location
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT Column - Assigned Tasks */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-blue-600" /> MY ASSIGNED TASKS
                <span className="text-xs text-gray-400 font-normal">(Priority Order)</span>
              </h3>
            </div>
            <div className="space-y-3">
              {assignedTasks.map((task, i) => (
                <div key={i} className="border border-gray-200 rounded-xl p-3 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${task.priorityColor}`} />
                      <span className={`font-bold text-sm ${task.priority === 'HIGH' ? 'text-red-600' : task.priority === 'MEDIUM' ? 'text-yellow-600' : 'text-green-600'}`}>
                        {task.priority}
                      </span>
                    </div>
                    <span className="font-bold text-sm text-gray-800">{task.case}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-600 mb-2">
                    <span>Type: {task.type}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Code: <span className="text-blue-600 font-semibold">{task.code}</span></span>
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-gray-500 mb-3">
                    <span>⏱ {task.time}</span>
                    <span>📍 {task.distance}</span>
                    <span>🚶 {task.travel}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {task.buttons.map((btn) => (
                      <button key={btn.label} className="flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
                        <btn.icon className="w-3.5 h-3.5" /> {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full text-center text-sm text-blue-600 font-medium mt-3 hover:underline">
              View All Tasks <ChevronRight className="w-4 h-4 inline" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg flex items-end justify-around px-2 py-1 z-50">
        {bottomNav.map((item) => (
          <button
            key={item.label}
            className={`flex flex-col items-center gap-0.5 py-1 px-3 relative ${item.active ? 'text-blue-600' : 'text-gray-500'} ${item.center ? '-mt-5' : ''}`}
          >
            {item.center ? (
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg border-4 border-white -mt-2">
                <item.icon className="w-7 h-7 text-white" />
              </div>
            ) : (
              <div className="relative">
                <item.icon className="w-5 h-5" />
                {item.badge && (
                  <span className="absolute -top-1 -right-2 w-4 h-4 bg-red-500 text-white text-[9px] rounded-full flex items-center justify-center font-bold">{item.badge}</span>
                )}
              </div>
            )}
            <span className="text-[10px] font-semibold">{item.label}</span>
            <span className={`text-[9px] ${item.active ? 'text-blue-400' : 'text-gray-400'}`}>{item.sub}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
