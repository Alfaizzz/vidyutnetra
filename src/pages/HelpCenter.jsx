import { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Home, Eye, Brain, Bell, Monitor, BarChart3, Zap, Settings, MapPin, FileText, HelpCircle, Info, Search, ChevronRight, Rocket, Target, Wrench, Shield, Network, BookOpen, Headphones, MessageCircle, Phone, Mail, Smartphone, Download, LayoutGrid, Box, Activity } from 'lucide-react';

// Top nav tabs (contextual sliding window for this page)
const navTabs = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Theft Detection', icon: Eye, path: '/theft-detection' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Digital Twin', icon: Box, path: '/digital-twin' },
  { label: 'System Health', icon: Activity, path: '/system-health' },
  { label: 'Help', icon: HelpCircle, path: '/help' },
  { label: 'About', icon: Info, path: '#' },
];

const sidebarItems = [
  { section: 'OVERVIEW', items: [
    { label: 'Dashboard', icon: Home, path: '/dashboard' },
    { label: 'Theft Detection', icon: Eye, path: '/theft-detection' },
    { label: 'AI Applications', icon: Brain, path: '/ai-applications' },
    { label: 'Alerts', icon: Bell, path: '#' },
  ]},
  { section: 'OPERATIONS', items: [
    { label: 'Command Center', icon: Monitor, path: '/command-center' },
    { label: 'Load Forecasting', icon: BarChart3, path: '/load-forecasting' },
    { label: 'Grid Optimization', icon: Zap, path: '#' },
    { label: 'Maintenance', icon: Wrench, path: '/predictive-maintenance' },
  ]},
  { section: 'DIGITAL TWIN', items: [
    { label: 'Digital Twin', icon: Monitor, path: '/digital-twin' },
    { label: 'Asset Management', icon: Settings, path: '#' },
    { label: 'GIS View', icon: MapPin, path: '/gis' },
  ]},
  { section: 'REPORTS', items: [
    { label: 'Reports', icon: FileText, path: '/reports' },
    { label: 'Analytics', icon: BarChart3, path: '#' },
  ]},
  { section: 'SUPPORT', items: [
    { label: 'Help', icon: HelpCircle, path: '/help' },
  ]},
];

const actionButtons = [
  { icon: Headphones, label: 'Contact Support', variant: 'primary' },
  { icon: FileText, label: 'Submit Ticket', variant: 'success' },
  { icon: MessageCircle, label: 'Feedback', variant: 'info' },
  { icon: Download, label: 'Download User Manual', variant: 'purple' },
];

const categories = [
  { label: 'Getting Started', icon: Rocket },
  { label: 'Theft Detection', icon: Target },
  { label: 'Physical Tampering', icon: Wrench },
  { label: 'Zero-Day Attacks', icon: Shield },
  { label: 'Network Topology', icon: Network },
  { label: 'AI Applications', icon: Brain },
  { label: 'Analytics & Reports', icon: BarChart3 },
  { label: 'Administration', icon: Settings },
  { label: 'FAQ', icon: HelpCircle },
  { label: 'Contact Support', icon: Headphones },
];

const glossary = [
  { term: 'AimLocate', def: 'Location intelligence engine for precise asset identification and mapping.' },
  { term: 'AJIS', def: 'AimLocate-JISTOKA Integrated System.' },
  { term: 'AMI', def: 'Advanced Metering Infrastructure.' },
  { term: 'AT&C', def: 'Aggregate Technical & Commercial Losses.' },
  { term: 'CT', def: 'Current Transformer for current measurement.' },
  { term: 'DISCOM', def: 'Distribution Company (Electricity Distribution Entity).' },
  { term: 'DMS', def: 'Distribution Management System.' },
  { term: 'DT', def: 'Distribution Transformer.' },
  { term: 'Fog', def: 'Edge computing layer for real-time data processing.' },
  { term: 'GIS', def: 'Geographic Information System.' },
];

const topArticles = [
  'How to Detect Theft Using AimLocate Grid',
  'Understanding Zero-Day Attack Prevention',
  'Physical Tampering Detection Guide',
  'Network Topology Verification Process',
  'AI Models Overview - Which One to Use',
  'Command Center User Manual',
];

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="HELP CENTER & GLOSSARY"
      pageIcon={HelpCircle}
      actionButtons={actionButtons}
    >
      {/* Search Bar */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for help articles, glossary terms, or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <button className="px-6 py-3 bg-[#2962ff] text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Search className="w-5 h-5" />
        </button>
      </div>

      {/* Three Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {/* Categories */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="text-sm font-bold text-[#1a237e] uppercase tracking-wide mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4" /> CATEGORIES
          </h3>
          <div className="space-y-1">
            {categories.map((cat) => (
              <button key={cat.label} className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors group">
                <div className="flex items-center gap-3">
                  <cat.icon className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-gray-700 group-hover:text-blue-600">{cat.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
              </button>
            ))}
          </div>
        </div>

        {/* Glossary */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="text-sm font-bold text-[#1a237e] uppercase tracking-wide mb-4 flex items-center gap-2">
            <span className="text-lg">A̲Z̲</span> GLOSSARY
          </h3>
          <div className="space-y-3">
            {glossary.map((item) => (
              <div key={item.term} className="flex gap-3">
                <span className="text-sm font-bold text-blue-700 min-w-[80px]">{item.term}</span>
                <span className="text-gray-400">:</span>
                <span className="text-sm text-gray-600">{item.def}</span>
              </div>
            ))}
          </div>
          <button className="w-full text-center text-sm text-blue-600 font-medium mt-4 hover:underline">
            View All Terms →
          </button>
        </div>

        {/* Top Articles */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="text-sm font-bold text-[#1a237e] uppercase tracking-wide mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4" /> TOP ARTICLES
          </h3>
          <div className="space-y-1">
            {topArticles.map((article, i) => (
              <button key={i} className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors group">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded bg-blue-600 text-white text-xs flex items-center justify-center font-bold">{i + 1}</span>
                  <span className="text-sm text-gray-700 group-hover:text-blue-600 text-left">{article}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 flex-shrink-0" />
              </button>
            ))}
          </div>
          <button className="w-full text-center text-sm text-blue-600 font-medium mt-4 hover:underline">
            View All Articles →
          </button>
        </div>
      </div>

      {/* Support Options */}
      <div className="bg-white rounded-xl shadow-sm p-5">
        <h3 className="text-sm font-bold text-[#1a237e] uppercase tracking-wide mb-4 flex items-center gap-2">
          <Headphones className="w-4 h-4" /> SUPPORT OPTIONS
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Email */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-blue-50 border border-blue-100">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-sm">Email</div>
              <div className="text-sm text-blue-600">udaya.s@jistoka.com</div>
              <div className="text-xs text-gray-500 mt-0.5">We reply within 24 hrs</div>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-green-50 border border-green-100">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-sm">Phone</div>
              <div className="text-sm text-green-600">+91-9821190541</div>
              <div className="text-xs text-gray-500 mt-0.5">Mon - Sat, 9 AM - 6 PM IST</div>
            </div>
          </div>

          {/* Live Chat */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-teal-50 border border-teal-100">
            <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-6 h-6 text-teal-600" />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-sm">Live Chat</div>
              <div className="text-sm text-gray-700">Available 24/7</div>
              <span className="inline-block mt-0.5 px-2 py-0.5 bg-green-500 text-white text-xs rounded-full font-medium">Online</span>
            </div>
          </div>

          {/* Mobile App */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-purple-50 border border-purple-100">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <Smartphone className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-sm">Mobile App</div>
              <div className="text-xs text-gray-500">Download on</div>
              <div className="flex gap-2 mt-1">
                <span className="px-2 py-0.5 bg-gray-800 text-white text-[10px] rounded font-medium">App Store</span>
                <span className="px-2 py-0.5 bg-gray-800 text-white text-[10px] rounded font-medium">Google Play</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
