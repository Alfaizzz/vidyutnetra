import React, { useState } from "react";
import {
  Network,
  Building2,
  Zap,
  CircleDot,
  ChevronRight,
  ChevronDown,
  AlertTriangle,
  Info,
  RefreshCw,
  Download,
  Route,
  Gauge,
  Box,
  ShieldAlert,
  BarChart3,
  FileText,
  Settings,
  Activity,
  Eye,
  TrendingUp,
  ScrollText,
  Bell,
  MapPin,
  Clock,
  LayoutGrid,
} from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";

// Top nav tabs
const navTabs = [
  { label: "Dashboard", icon: LayoutGrid, path: "/dashboard" },
  { label: "Theft Detection", icon: Eye, path: "/theft-detection" },
  { label: "Topology", icon: Network, path: "/topology" },
  { label: "Analytics", icon: BarChart3, path: "/analytics" },
  { label: "Reports", icon: FileText, path: "/reports" },
  { label: "Admin", icon: Settings, path: "/admin" },
];

// Sidebar nav items
const sidebarItems = [
  {
    section: "OVERVIEW",
    items: [
      { label: "Dashboard", icon: LayoutGrid, path: "/dashboard" },
      { label: "Theft Detection", icon: ShieldAlert, path: "/theft-detection" },
    ],
  },
  {
    section: "NETWORK ANALYSIS",
    items: [
      {
        label: "Topology Verification",
        icon: Network,
        path: "/topology",
        active: true,
      },
      { label: "Energy Balance", icon: Activity, path: "/energy-balance" },
      { label: "Digital Twin", icon: Box, path: "/digital-twin" },
      { label: "Violations", icon: AlertTriangle, path: "/violations" },
    ],
  },
  {
    section: "ANALYTICS",
    items: [
      { label: "Theft Analytics", icon: Eye, path: "/theft-analytics" },
      { label: "Energy Flow", icon: Zap, path: "/energy-flow" },
      { label: "Loss Analysis", icon: TrendingUp, path: "/loss-analysis" },
    ],
  },
  {
    section: "REPORTS",
    items: [
      { label: "Reports", icon: FileText, path: "/reports" },
      { label: "Audit Logs", icon: ScrollText, path: "/audit-logs" },
    ],
  },
];

// Action buttons for bottom bar
const actionButtons = [
  { label: "Trace Path", icon: Route, variant: "primary", onClick: () => {} },
  {
    label: "Verify Sensors",
    icon: Gauge,
    variant: "success",
    onClick: () => {},
  },
  {
    label: "Update Digital Twin",
    icon: Box,
    variant: "info",
    onClick: () => {},
  },
  { label: "Export", icon: Download, variant: "warning", onClick: () => {} },
];

// Tree data
const treeData = [
  {
    id: "zone-03",
    label: "ZONE 03",
    level: 1,
    icon: Building2,
    status: null,
    children: [
      {
        id: "sector-07",
        label: "SECTOR 07",
        level: 2,
        icon: Building2,
        status: null,
        children: [
          {
            id: "feeder-01",
            label: "FEEDER 01",
            level: 3,
            icon: Zap,
            status: null,
            children: [
              {
                id: "device-02",
                label: "DEVICE 02",
                level: 4,
                icon: CircleDot,
                status: "violation",
                statusText: "Violation Detected",
                children: [
                  {
                    id: "child-01",
                    label: "Child 01",
                    level: 5,
                    energy: "12.7 kW",
                    status: null,
                  },
                  {
                    id: "child-02",
                    label: "Child 02",
                    level: 5,
                    energy: "8.3 kW",
                    status: null,
                  },
                  {
                    id: "child-03",
                    label: "Child 03",
                    level: 5,
                    energy: "5.1 kW",
                    status: null,
                  },
                ],
              },
              {
                id: "device-03",
                label: "DEVICE 03",
                level: 4,
                icon: CircleDot,
                status: "ok",
                children: [],
              },
            ],
          },
          {
            id: "feeder-02",
            label: "FEEDER 02",
            level: 3,
            icon: Zap,
            status: "ok",
            children: [],
          },
        ],
      },
      {
        id: "sector-08",
        label: "SECTOR 08",
        level: 2,
        icon: Building2,
        status: null,
        expandable: true,
        children: [],
      },
    ],
  },
];

function TreeNode({ node, isLast = false, prefix = "" }) {
  const [expanded, setExpanded] = useState(node.id !== "sector-08");
  const hasChildren = node.children && node.children.length > 0;
  const isExpandable = hasChildren || node.expandable;

  const connector = isLast ? "└── " : "├── ";
  const childPrefix = prefix + (isLast ? "    " : "│   ");

  return (
    <div className="font-mono text-sm">
      <div
        className={`flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-gray-50 cursor-pointer group flex-wrap ${
          node.status === "violation" ? "bg-red-50" : ""
        }`}
        onClick={() => isExpandable && setExpanded(!expanded)}
      >
        {/* Tree connectors */}
        <span className="text-gray-300 whitespace-pre select-none">
          {prefix}
          {connector}
        </span>

        {/* Expand/collapse */}
        {isExpandable && (
          <span className="text-gray-400">
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </span>
        )}
        {!isExpandable && <span className="w-[14px]" />}

        {/* Level label */}
        <span className="text-gray-400 text-xs">Level {node.level}:</span>

        {/* Icon */}
        {node.icon && (
          <node.icon
            size={16}
            className={
              node.status === "violation"
                ? "text-red-500"
                : node.status === "ok"
                  ? "text-green-500"
                  : "text-blue-500"
            }
          />
        )}

        {/* Label */}
        <span
          className={`font-semibold ${
            node.status === "violation"
              ? "text-red-600"
              : node.status === "ok"
                ? "text-green-600"
                : "text-blue-700"
          }`}
        >
          {node.label}
        </span>

        {/* Status indicators */}
        {node.status === "violation" && (
          <>
            <span className="text-red-500 text-lg">&#x1F534;</span>
            <span className="text-xs text-red-500 flex items-center gap-1">
              <AlertTriangle size={12} /> {node.statusText}
            </span>
          </>
        )}
        {node.status === "ok" && (
          <>
            <span className="text-green-500 text-lg">&#x1F7E2;</span>
            <Info size={14} className="text-blue-500" />
          </>
        )}

        {/* Energy reading for leaf nodes */}
        {node.energy && (
          <span className="ml-auto text-gray-500 text-xs">
            Energy:{" "}
            <span className="text-emerald-600 font-semibold">
              {node.energy}
            </span>
          </span>
        )}

        {/* Expandable indicator */}
        {node.expandable && !hasChildren && (
          <span className="text-gray-400 text-xs">(+expandable)</span>
        )}
      </div>

      {/* Children */}
      {expanded && hasChildren && (
        <div>
          {node.children.map((child, idx) => (
            <TreeNode
              key={child.id}
              node={child}
              isLast={idx === node.children.length - 1}
              prefix={childPrefix}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Tab data
const tabs = [
  { key: "hierarchical", label: "Hierarchical View" },
  { key: "energy-balance", label: "Energy Balance" },
  { key: "digital-twin", label: "Digital Twin" },
  { key: "violations", label: "Violations" },
];

export default function Topology() {
  const [activeTab, setActiveTab] = useState("hierarchical");

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="NETWORK TOPOLOGY VERIFICATION"
      pageSubtitle="Hierarchical grid structure analysis and energy balance verification"
      pageIcon={Network}
      actionButtons={actionButtons}
    >
      {/* Tab Bar */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex gap-2 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                tab.key === activeTab
                  ? "bg-[#2962ff] text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-gray-200">
            <MapPin size={14} className="text-gray-400" />
            <select className="bg-transparent text-sm text-gray-600 outline-none border-none appearance-none cursor-pointer pr-4">
              <option>All Regions</option>
              <option>North Region</option>
              <option>South Region</option>
            </select>
            <ChevronDown size={12} className="text-gray-400 -ml-3" />
          </div>

          <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-gray-200">
            <Clock size={14} className="text-gray-400" />
            <select className="bg-transparent text-sm text-gray-600 outline-none border-none appearance-none cursor-pointer pr-4">
              <option>Last 24 Hours</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
            <ChevronDown size={12} className="text-gray-400 -ml-3" />
          </div>

          <button className="p-2 bg-white rounded-lg border border-gray-200 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer">
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* LEFT: Hierarchical Grid Structure (3/5 width) */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Network size={18} className="text-blue-700" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#1a237e]">
                Hierarchical Grid Structure
              </h3>
            </div>
            <span className="text-xs text-gray-400">Live Topology</span>
          </div>

          <div className="p-5 overflow-x-auto">
            {treeData.map((node, idx) => (
              <TreeNode
                key={node.id}
                node={node}
                isLast={idx === treeData.length - 1}
                prefix=""
              />
            ))}
          </div>

          {/* Bottom stats */}
          <div className="border-t border-gray-100 px-5 py-4">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-3 flex-wrap">
                {/* Total Energy IN */}
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">Total Energy IN:</span>
                  <span className="text-green-600 font-bold">45.2 kW</span>
                </div>

                <div className="w-px h-4 bg-gray-200 shrink-0" />

                {/* Total Energy OUT */}
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">Total Energy OUT:</span>
                  <span className="text-blue-600 font-bold">26.1 kW</span>
                </div>

                <div className="w-px h-4 bg-gray-200 shrink-0" />

                {/* Deviation — now stacks its badge underneath */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Deviation:</span>
                    <span className="text-red-600 font-bold">
                      19.1 kW (42.2%)
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <AlertTriangle
                      size={14}
                      className="text-red-500 shrink-0"
                    />
                    <span className="text-red-600 text-xs font-semibold bg-red-50 px-2 py-0.5 rounded shrink-0">
                      Theft Suspected
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Energy Balance Calculator (2/5 width) */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 h-fit">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Activity size={18} className="text-blue-700" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#1a237e]">
                Energy Balance Calculator
              </h3>
            </div>
          </div>

          <div className="p-5 space-y-4">
            {/* Parent Node */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-500 text-sm">Parent Node</span>
              <span className="text-gray-900 font-mono font-semibold text-sm">
                200123-1001-01-02
              </span>
            </div>

            {/* Input Energy */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-500 text-sm">Input Energy</span>
              <span className="text-green-600 font-bold text-lg">45.2 kW</span>
            </div>

            {/* Child Sum */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-500 text-sm">Child Sum</span>
              <span className="text-blue-600 font-bold text-lg">26.1 kW</span>
            </div>

            {/* Technical Loss */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-500 text-sm">Technical Loss</span>
              <div className="text-right">
                <span className="text-purple-600 font-bold text-lg">
                  2.5 kW
                </span>
                <span className="text-purple-600 text-xs ml-2">(5.5%)</span>
              </div>
            </div>

            {/* Unaccounted Energy - Highlighted */}
            <div className="flex items-center justify-between py-3 px-4 -mx-4 bg-red-50 border border-red-100 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertTriangle size={16} className="text-red-500" />
                <span className="text-red-600 text-sm font-semibold">
                  Unaccounted Energy
                </span>
              </div>
              <span className="text-red-600 font-bold text-lg">16.6 kW</span>
            </div>

            {/* Violation Type */}
            <div className="flex items-center justify-between py-3 border-t border-gray-100 flex-wrap gap-2">
              <span className="text-gray-500 text-sm">Violation Type</span>
              <span className="text-red-600 text-xs font-semibold bg-red-50 px-3 py-1 rounded-full text-right">
                Positive Variance (Theft Signature)
              </span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
