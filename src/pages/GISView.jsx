import React, { useState } from "react";
import {
  LayoutDashboard,
  Shield,
  Brain,
  Bell,
  Monitor,
  TrendingUp,
  Settings,
  Wrench,
  Map,
  Box,
  Database,
  FileText,
  Download,
  Printer,
  Layers,
  RefreshCw,
  Search,
  ZoomIn,
  ZoomOut,
  AlertTriangle,
  Building,
  Zap,
  MapPin,
  Users,
  Grid3X3,
  Navigation,
  Home,
  PieChart,
  LayoutGrid,
  Eye,
} from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";

// --- Nav Tabs ---
const navTabs = [
  { label: "Dashboard", icon: LayoutGrid, path: "/dashboard" },
  { label: "Theft Detection", icon: Eye, path: "/theft-detection" },
  {
    label: "Predictive Maintenance",
    icon: Wrench,
    path: "/predictive-maintenance",
  },
  { label: "Load Forecasting", icon: TrendingUp, path: "/load-forecasting" },
  { label: "GIS", icon: Map, path: "/gis" },
  { label: "Reports", icon: FileText, path: "/reports" },
];

// Sidebar navigation
const sidebarItems = [
  {
    section: "OVERVIEW",
    items: [{ label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" }],
  },
  {
    section: "DETECTION",
    items: [
      { label: "Theft Detection", icon: Shield, path: "/theft-detection" },
      { label: "AI Applications", icon: Brain, path: "/ai-applications" },
      { label: "Alerts", icon: Bell, path: "/alerts" },
    ],
  },
  {
    section: "OPERATIONS",
    items: [
      { label: "Command Center", icon: Monitor, path: "/command-center" },
      {
        label: "Load Forecasting",
        icon: TrendingUp,
        path: "/load-forecasting",
      },
      {
        label: "Grid Optimization",
        icon: Settings,
        path: "/grid-optimization",
      },
      { label: "Maintenance", icon: Wrench, path: "/maintenance" },
    ],
  },
  {
    section: "GIS & MAPPING",
    items: [
      { label: "GIS View", icon: Map, path: "/gis", active: true },
      { label: "Digital Twin", icon: Box, path: "/digital-twin" },
      { label: "Asset Management", icon: Database, path: "/asset-management" },
    ],
  },
  {
    section: "REPORTS",
    items: [{ label: "Reports", icon: FileText, path: "/reports" }],
  },
];

// Action buttons
const actionButtons = [
  {
    label: "Export Map",
    icon: Download,
    variant: "success",
    onClick: () => {},
  },
  { label: "Print", icon: Printer, variant: "primary", onClick: () => {} },
  { label: "Add Layer", icon: Layers, variant: "info", onClick: () => {} },
  {
    label: "Sync with Digital Twin",
    icon: RefreshCw,
    variant: "purple",
    onClick: () => {},
  },
];

// Map nodes data
const theftNodes = [
  { x: "28%", y: "22%", label: "Sector 15" },
  { x: "38%", y: "18%" },
  { x: "32%", y: "35%" },
  { x: "25%", y: "48%" },
  { x: "60%", y: "58%", label: "Indrapuram" },
];

const normalNodes = [
  { x: "15%", y: "30%" },
  { x: "22%", y: "25%" },
  { x: "30%", y: "30%" },
  { x: "45%", y: "20%" },
  { x: "52%", y: "25%" },
  { x: "70%", y: "30%" },
  { x: "62%", y: "22%" },
  { x: "50%", y: "70%" },
  { x: "80%", y: "55%" },
  { x: "43%", y: "35%" },
  { x: "30%", y: "45%" },
  { x: "38%", y: "60%" },
  { x: "58%", y: "48%" },
  { x: "65%", y: "65%" },
  { x: "18%", y: "52%" },
  { x: "48%", y: "78%" },
  { x: "72%", y: "75%" },
];

const warningNodes = [
  { x: "72%", y: "42%", label: "Vasundhara" },
  { x: "68%", y: "52%" },
  { x: "75%", y: "62%" },
];

const substationNodes = [
  { x: "20%", y: "60%", label: "Majuri Vihar" },
  { x: "55%", y: "40%" },
];

const feederNodes = [
  { x: "40%", y: "55%", label: "Crossings Republik" },
  { x: "85%", y: "35%", label: "Raj Nagar Extension" },
];

const transformerNodes = [
  { x: "35%", y: "42%" },
  { x: "48%", y: "52%" },
];

// Background place-name labels to simulate a light street map
const mapPlaceLabels = [
  { x: "14%", y: "17%", label: "Sector 15" },
  { x: "52%", y: "15%", label: "Indrapuram" },
  { x: "87%", y: "18%", label: "Rajnagar" },
  { x: "78%", y: "32%", label: "Vasundhara" },
  { x: "33%", y: "65%", label: "Majuri Vihar" },
  { x: "17%", y: "78%", label: "Anand Vihar" },
  { x: "33%", y: "85%", label: "Kaushambi" },
  { x: "88%", y: "82%", label: "Raj Nagar" },
];

// Grid lines connecting nodes
const gridLines = [
  { x1: "15%", y1: "30%", x2: "22%", y2: "25%" },
  { x1: "22%", y1: "25%", x2: "28%", y2: "22%" },
  { x1: "28%", y1: "22%", x2: "38%", y2: "18%" },
  { x1: "38%", y1: "18%", x2: "45%", y2: "20%" },
  { x1: "45%", y1: "20%", x2: "52%", y2: "25%" },
  { x1: "52%", y1: "25%", x2: "62%", y2: "22%" },
  { x1: "62%", y1: "22%", x2: "70%", y2: "30%" },
  { x1: "70%", y1: "30%", x2: "85%", y2: "35%" },
  { x1: "22%", y1: "25%", x2: "30%", y2: "30%" },
  { x1: "30%", y1: "30%", x2: "32%", y2: "35%" },
  { x1: "32%", y1: "35%", x2: "43%", y2: "35%" },
  { x1: "43%", y1: "35%", x2: "35%", y2: "42%" },
  { x1: "35%", y1: "42%", x2: "48%", y2: "52%" },
  { x1: "48%", y1: "52%", x2: "58%", y2: "48%" },
  { x1: "58%", y1: "48%", x2: "55%", y2: "40%" },
  { x1: "55%", y1: "40%", x2: "52%", y2: "25%" },
  { x1: "55%", y1: "40%", x2: "72%", y2: "42%" },
  { x1: "72%", y1: "42%", x2: "68%", y2: "52%" },
  { x1: "68%", y1: "52%", x2: "80%", y2: "55%" },
  { x1: "80%", y1: "55%", x2: "75%", y2: "62%" },
  { x1: "75%", y1: "62%", x2: "65%", y2: "65%" },
  { x1: "65%", y1: "65%", x2: "60%", y2: "58%" },
  { x1: "60%", y1: "58%", x2: "48%", y2: "52%" },
  { x1: "25%", y1: "48%", x2: "30%", y2: "45%" },
  { x1: "30%", y1: "45%", x2: "20%", y2: "60%" },
  { x1: "20%", y1: "60%", x2: "18%", y2: "52%" },
  { x1: "20%", y1: "60%", x2: "40%", y2: "55%" },
  { x1: "40%", y1: "55%", x2: "38%", y2: "60%" },
  { x1: "38%", y1: "60%", x2: "48%", y2: "78%" },
  { x1: "48%", y1: "78%", x2: "50%", y2: "70%" },
  { x1: "50%", y1: "70%", x2: "40%", y2: "55%" },
  { x1: "65%", y1: "65%", x2: "72%", y2: "75%" },
];

export default function GISView() {
  const [layers, setLayers] = useState({
    theftLocations: true,
    substations: true,
    feeders: true,
    transformers: true,
    consumerPoints: false,
    gridOverlay: true,
  });

  const [mapBase, setMapBase] = useState("satellite");
  const [searchQuery, setSearchQuery] = useState("");

  const toggleLayer = (key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      navTabs={navTabs}
      pageTitle="GIS - Geographic Information System"
      pageIcon={Map}
      actionButtons={actionButtons}
    >
      <div className="h-full flex flex-col gap-2 overflow-hidden">
        {/* Map Controls Bar */}
        <div className="flex items-center gap-1.5 flex-wrap shrink-0">
          <span className="text-xs font-semibold text-gray-700 mr-1">
            Map Controls:
          </span>
          <button className="flex items-center gap-1 px-2.5 py-1 bg-white border border-gray-300 rounded-full text-[10px] font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
            <ZoomIn className="w-3 h-3" /> Zoom In
          </button>
          <button className="flex items-center gap-1 px-2.5 py-1 bg-white border border-gray-300 rounded-full text-[10px] font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
            <ZoomOut className="w-3 h-3" /> Zoom Out
          </button>
          <button className="flex items-center gap-1 px-2.5 py-1 bg-white border border-gray-300 rounded-full text-[10px] font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
            <Search className="w-3 h-3" /> Search
          </button>
          <button className="flex items-center gap-1 px-2.5 py-1 bg-white border border-gray-300 rounded-full text-[10px] font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
            <Layers className="w-3 h-3" /> Layers
          </button>
        </div>

        {/* Three Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_210px_210px] gap-2 h-[300px] shrink-0">
          {/* LEFT - Map Area */}
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden flex flex-col h-full">
            {/* Map Canvas */}
            <div
              className="relative w-full flex-1 overflow-hidden"
              style={{
                minHeight: 0,
                backgroundColor: "#eef1ea",
                backgroundImage:
                  "linear-gradient(rgba(180,195,170,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(180,195,170,0.5) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            >
              {/* Faint curved road network (background) */}
              <svg
                className="absolute inset-0 w-full h-full"
                style={{ zIndex: 1 }}
                preserveAspectRatio="none"
              >
                <path
                  d="M0,25 C15,20 30,32 50,24 C70,16 85,30 100,22"
                  stroke="#c9d3bd"
                  strokeWidth="6"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M5,55 C20,48 35,62 55,54 C75,46 88,58 98,50"
                  stroke="#c9d3bd"
                  strokeWidth="6"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M10,80 C25,72 45,85 60,76 C78,68 88,80 95,74"
                  stroke="#c9d3bd"
                  strokeWidth="5"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M20,5 C25,25 15,45 30,65 C40,80 35,95 40,100"
                  stroke="#c9d3bd"
                  strokeWidth="5"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M65,0 C60,20 75,35 65,55 C58,72 68,88 62,100"
                  stroke="#c9d3bd"
                  strokeWidth="5"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Zoom / locate controls */}
              <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
                <button className="w-6 h-6 flex items-center justify-center bg-white border border-gray-300 rounded shadow text-gray-600 hover:bg-gray-50">
                  <Home className="w-3 h-3" />
                </button>
                <button className="w-6 h-6 flex items-center justify-center bg-white border border-gray-300 rounded shadow text-gray-600 hover:bg-gray-50">
                  <span className="text-xs leading-none">+</span>
                </button>
                <button className="w-6 h-6 flex items-center justify-center bg-white border border-gray-300 rounded shadow text-gray-600 hover:bg-gray-50">
                  <span className="text-xs leading-none">−</span>
                </button>
                <button className="w-6 h-6 flex items-center justify-center bg-white border border-gray-300 rounded shadow text-gray-600 hover:bg-gray-50">
                  <Navigation className="w-3 h-3" />
                </button>
              </div>

              {/* Place name labels */}
              {mapPlaceLabels.map((p, i) => (
                <span
                  key={`place-${i}`}
                  className="absolute text-[9px] text-gray-500 font-medium select-none"
                  style={{
                    left: p.x,
                    top: p.y,
                    transform: "translate(-50%, -50%)",
                    zIndex: 1,
                  }}
                >
                  {p.label}
                </span>
              ))}

              {/* Connection lines (mesh) */}
              <svg
                className="absolute inset-0 w-full h-full"
                style={{ zIndex: 1 }}
                preserveAspectRatio="none"
              >
                {gridLines.map((line, i) => (
                  <line
                    key={i}
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    stroke="#1a3d8f"
                    strokeOpacity="0.55"
                    strokeWidth="1.3"
                  />
                ))}
              </svg>

              {/* Theft nodes */}
              {theftNodes.map((node, i) => (
                <div
                  key={`theft-${i}`}
                  className="absolute flex flex-col items-center"
                  style={{
                    left: node.x,
                    top: node.y,
                    zIndex: 2,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div className="w-3 h-3 rounded-full bg-white border-2 border-red-500 shadow" />
                  {node.label && (
                    <span className="mt-0.5 text-[8px] text-red-600 font-semibold whitespace-nowrap bg-white/90 px-1 py-0.5 rounded shadow-sm">
                      {node.label}
                    </span>
                  )}
                </div>
              ))}

              {/* Normal nodes */}
              {normalNodes.map((node, i) => (
                <div
                  key={`normal-${i}`}
                  className="absolute"
                  style={{
                    left: node.x,
                    top: node.y,
                    zIndex: 2,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-green-600 border border-white shadow" />
                </div>
              ))}

              {/* Warning nodes */}
              {warningNodes.map((node, i) => (
                <div
                  key={`warning-${i}`}
                  className="absolute flex flex-col items-center"
                  style={{
                    left: node.x,
                    top: node.y,
                    zIndex: 2,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div className="w-3 h-3 rounded-full bg-orange-500 border border-white shadow" />
                  {node.label && (
                    <span className="mt-0.5 text-[8px] text-orange-600 font-semibold whitespace-nowrap bg-white/90 px-1 py-0.5 rounded shadow-sm">
                      {node.label}
                    </span>
                  )}
                </div>
              ))}

              {/* Substations */}
              {substationNodes.map((node, i) => (
                <div
                  key={`sub-${i}`}
                  className="absolute flex flex-col items-center"
                  style={{
                    left: node.x,
                    top: node.y,
                    zIndex: 2,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div className="w-4 h-4 rounded bg-white border-2 border-blue-700 flex items-center justify-center shadow">
                    <Building className="w-2.5 h-2.5 text-blue-800" />
                  </div>
                  {node.label && (
                    <span className="mt-0.5 text-[8px] text-blue-800 font-semibold whitespace-nowrap bg-white/90 px-1 py-0.5 rounded shadow-sm">
                      {node.label}
                    </span>
                  )}
                </div>
              ))}

              {/* Feeders */}
              {feederNodes.map((node, i) => (
                <div
                  key={`feeder-${i}`}
                  className="absolute flex flex-col items-center"
                  style={{
                    left: node.x,
                    top: node.y,
                    zIndex: 2,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div className="w-3.5 h-3.5 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center shadow">
                    <MapPin className="w-2 h-2 text-blue-600" />
                  </div>
                  {node.label && (
                    <span className="mt-0.5 text-[8px] text-blue-800 font-semibold whitespace-nowrap bg-white/90 px-1 py-0.5 rounded shadow-sm">
                      {node.label}
                    </span>
                  )}
                </div>
              ))}

              {/* Transformers */}
              {transformerNodes.map((node, i) => (
                <div
                  key={`transformer-${i}`}
                  className="absolute"
                  style={{
                    left: node.x,
                    top: node.y,
                    zIndex: 2,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div className="w-4 h-4 rounded-full bg-white border-2 border-blue-700 flex items-center justify-center shadow">
                    <Zap className="w-2.5 h-2.5 text-blue-700" />
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-2.5 flex-wrap px-3 py-1.5 bg-white border-t border-gray-100 shrink-0">
              <span className="text-[10px] font-semibold text-gray-700">
                Legend:
              </span>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-white border-2 border-red-500" />
                <span className="text-[9px] text-gray-600">Theft</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-600" />
                <span className="text-[9px] text-gray-600">Normal</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-orange-500" />
                <span className="text-[9px] text-gray-600">Warning</span>
              </div>
              <div className="flex items-center gap-1">
                <Zap className="w-2.5 h-2.5 text-blue-700" />
                <span className="text-[9px] text-gray-600">Transformer</span>
              </div>
              <div className="flex items-center gap-1">
                <Building className="w-2.5 h-2.5 text-blue-800" />
                <span className="text-[9px] text-gray-600">Substation</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5 text-blue-600" />
                <span className="text-[9px] text-gray-600">Feeder</span>
              </div>
            </div>

            {/* Footer */}
            <div className="px-3 py-1 bg-white border-t border-gray-100 shrink-0">
              <p className="text-[10px] text-gray-600 font-medium">
                Location: 28.6139°N, 77.2090°E | Scale: 1:10,000
              </p>
            </div>
          </div>

          {/* CENTER - Layer Control */}
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-2.5 h-full overflow-hidden flex flex-col">
            <h3 className="flex items-center gap-1.5 text-[10px] font-bold text-blue-700 tracking-wider mb-2 uppercase shrink-0">
              <Layers className="w-3.5 h-3.5" />
              Layer Control
            </h3>

            <div className="space-y-1.5 flex-1">
              <label className="flex items-center gap-1.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={layers.theftLocations}
                  onChange={() => toggleLayer("theftLocations")}
                  className="sr-only"
                />
                <div
                  className={`w-3.5 h-3.5 rounded border-2 flex items-center justify-center shrink-0 ${layers.theftLocations ? "bg-blue-600 border-blue-600" : "border-gray-300 bg-white"}`}
                >
                  {layers.theftLocations && (
                    <span className="text-white text-[8px] font-bold">✓</span>
                  )}
                </div>
                <span className="w-4 h-4 rounded bg-red-50 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-white border-2 border-red-500" />
                </span>
                <span className="text-[10px] text-gray-700 truncate">
                  Theft Locations
                </span>
                <span className="text-[9px] text-gray-400 ml-auto shrink-0">
                  (47)
                </span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={layers.substations}
                  onChange={() => toggleLayer("substations")}
                  className="sr-only"
                />
                <div
                  className={`w-3.5 h-3.5 rounded border-2 flex items-center justify-center shrink-0 ${layers.substations ? "bg-blue-600 border-blue-600" : "border-gray-300 bg-white"}`}
                >
                  {layers.substations && (
                    <span className="text-white text-[8px] font-bold">✓</span>
                  )}
                </div>
                <span className="w-4 h-4 rounded bg-blue-50 flex items-center justify-center shrink-0">
                  <Building className="w-2.5 h-2.5 text-blue-700" />
                </span>
                <span className="text-[10px] text-gray-700 truncate">
                  Substations
                </span>
                <span className="text-[9px] text-gray-400 ml-auto shrink-0">
                  (12)
                </span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={layers.feeders}
                  onChange={() => toggleLayer("feeders")}
                  className="sr-only"
                />
                <div
                  className={`w-3.5 h-3.5 rounded border-2 flex items-center justify-center shrink-0 ${layers.feeders ? "bg-blue-600 border-blue-600" : "border-gray-300 bg-white"}`}
                >
                  {layers.feeders && (
                    <span className="text-white text-[8px] font-bold">✓</span>
                  )}
                </div>
                <span className="w-4 h-4 rounded bg-blue-50 flex items-center justify-center shrink-0">
                  <MapPin className="w-2.5 h-2.5 text-blue-600" />
                </span>
                <span className="text-[10px] text-gray-700 truncate">
                  Feeders
                </span>
                <span className="text-[9px] text-gray-400 ml-auto shrink-0">
                  (45)
                </span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={layers.transformers}
                  onChange={() => toggleLayer("transformers")}
                  className="sr-only"
                />
                <div
                  className={`w-3.5 h-3.5 rounded border-2 flex items-center justify-center shrink-0 ${layers.transformers ? "bg-blue-600 border-blue-600" : "border-gray-300 bg-white"}`}
                >
                  {layers.transformers && (
                    <span className="text-white text-[8px] font-bold">✓</span>
                  )}
                </div>
                <span className="w-4 h-4 rounded bg-amber-50 flex items-center justify-center shrink-0">
                  <Zap className="w-2.5 h-2.5 text-amber-600" />
                </span>
                <span className="text-[10px] text-gray-700 truncate">
                  Transformers
                </span>
                <span className="text-[9px] text-gray-400 ml-auto shrink-0">
                  (234)
                </span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={layers.consumerPoints}
                  onChange={() => toggleLayer("consumerPoints")}
                  className="sr-only"
                />
                <div
                  className={`w-3.5 h-3.5 rounded border-2 flex items-center justify-center shrink-0 ${layers.consumerPoints ? "bg-blue-600 border-blue-600" : "border-gray-300 bg-white"}`}
                >
                  {layers.consumerPoints && (
                    <span className="text-white text-[8px] font-bold">✓</span>
                  )}
                </div>
                <span className="w-4 h-4 rounded bg-gray-100 flex items-center justify-center shrink-0">
                  <Users className="w-2.5 h-2.5 text-gray-500" />
                </span>
                <span className="text-[10px] text-gray-700 truncate">
                  Consumer Points
                </span>
                <span className="text-[9px] text-gray-400 ml-auto shrink-0">
                  (5,000+)
                </span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={layers.gridOverlay}
                  onChange={() => toggleLayer("gridOverlay")}
                  className="sr-only"
                />
                <div
                  className={`w-3.5 h-3.5 rounded border-2 flex items-center justify-center shrink-0 ${layers.gridOverlay ? "bg-blue-600 border-blue-600" : "border-gray-300 bg-white"}`}
                >
                  {layers.gridOverlay && (
                    <span className="text-white text-[8px] font-bold">✓</span>
                  )}
                </div>
                <span className="w-4 h-4 rounded bg-blue-50 flex items-center justify-center shrink-0">
                  <Grid3X3 className="w-2.5 h-2.5 text-blue-600" />
                </span>
                <span className="text-[10px] text-gray-700 truncate">
                  Grid Overlay
                </span>
              </label>
            </div>

            <div className="pt-1.5 mt-1.5 border-t border-gray-100 shrink-0">
              <label className="text-[8px] text-gray-500 uppercase tracking-wider mb-1 block">
                Map Base
              </label>
              <select
                value={mapBase}
                onChange={(e) => setMapBase(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-[10px] text-gray-700 focus:outline-none focus:border-blue-500"
              >
                <option value="satellite">Satellite</option>
                <option value="street">Street Map</option>
                <option value="terrain">Terrain</option>
              </select>
            </div>
          </div>

          {/* RIGHT - Data Overlay */}
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-2.5 h-full overflow-hidden flex flex-col">
            <h3 className="flex items-center gap-1.5 text-[10px] font-bold text-blue-700 tracking-wider mb-2 uppercase shrink-0">
              <Database className="w-3.5 h-3.5" />
              Data Overlay
            </h3>

            <div className="space-y-1.5 flex-1 text-[10px]">
              <div>
                <span className="text-[9px] text-gray-500">Selected Asset</span>
                <div className="mt-0.5 bg-blue-50 border border-blue-200 rounded px-2 py-1">
                  <span className="text-xs font-semibold text-blue-700">
                    DT-001-03
                  </span>
                </div>
              </div>

              <div>
                <span className="text-[9px] text-gray-500">Health Score</span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-xs font-semibold text-red-600">
                    28%
                  </span>
                  <span className="text-[8px] bg-red-100 text-red-600 px-1 py-0.5 rounded font-medium">
                    Critical
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                  <div
                    className="bg-red-500 h-1 rounded-full"
                    style={{ width: "28%" }}
                  />
                </div>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Last Inspection</span>
                <span className="text-gray-700">15 days ago</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Theft Risk</span>
                <span className="text-[8px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-semibold">
                  High
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Asset Type</span>
                <span className="text-gray-700">Transformer</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Feeder</span>
                <span className="text-gray-700">FD-001</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Zone</span>
                <span className="text-gray-700">Zone 03</span>
              </div>
            </div>

            <div className="flex gap-1.5 pt-1.5 mt-1.5 border-t border-gray-100 shrink-0">
              <button className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 border border-green-500 text-green-600 rounded text-[9px] font-medium hover:bg-green-50">
                <Search className="w-2.5 h-2.5" /> View
              </button>
              <button className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 border border-blue-500 text-blue-600 rounded text-[9px] font-medium hover:bg-blue-50">
                <Navigation className="w-2.5 h-2.5" /> Navigate
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 h-[110px] shrink-0">
          {/* Search & Locate */}
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-2.5 flex flex-col justify-center">
            <h3 className="flex items-center gap-1.5 text-[10px] font-bold text-blue-700 tracking-wider mb-1.5 uppercase">
              <Search className="w-3.5 h-3.5" /> Search &amp; Locate
            </h3>
            <div className="flex gap-1.5 flex-wrap">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter AimLocate Code: 0353-8917"
                className="flex-1 min-w-[140px] bg-white border border-gray-300 rounded px-2 py-1.5 text-[10px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500"
              />
              <button className="px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white text-[10px] font-medium rounded flex items-center gap-1">
                <Search className="w-3 h-3" /> Search
              </button>
            </div>
            <p className="text-[9px] text-gray-500 mt-1.5">
              Results: <span className="text-red-600 font-medium">1 Theft</span>
              , <span className="text-blue-600 font-medium">2 Assets</span>,{" "}
              <span className="text-green-600 font-medium">3 Points</span>
            </p>
          </div>

          {/* Map Statistics */}
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-2.5 flex flex-col justify-center">
            <h3 className="flex items-center gap-1.5 text-[10px] font-bold text-blue-700 tracking-wider mb-1.5 uppercase">
              <PieChart className="w-3.5 h-3.5" /> Map Statistics
            </h3>
            <div className="grid grid-cols-4 gap-1.5">
              <div className="bg-red-50 border border-red-100 rounded-lg p-1.5 flex flex-col items-center text-center">
                <AlertTriangle className="w-3.5 h-3.5 text-red-600 mb-0.5" />
                <p className="text-sm font-bold text-red-600 leading-none">
                  47
                </p>
                <p className="text-[8px] text-gray-500 mt-0.5">Theft</p>
              </div>
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-1.5 flex flex-col items-center text-center">
                <Building className="w-3.5 h-3.5 text-blue-700 mb-0.5" />
                <p className="text-sm font-bold text-gray-900 leading-none">
                  12
                </p>
                <p className="text-[8px] text-gray-500 mt-0.5">Substations</p>
              </div>
              <div className="bg-amber-50 border border-amber-100 rounded-lg p-1.5 flex flex-col items-center text-center">
                <Zap className="w-3.5 h-3.5 text-amber-600 mb-0.5" />
                <p className="text-sm font-bold text-gray-900 leading-none">
                  234
                </p>
                <p className="text-[8px] text-gray-500 mt-0.5">Transformers</p>
              </div>
              <div className="bg-green-50 border border-green-100 rounded-lg p-1.5 flex flex-col items-center text-center">
                <MapPin className="w-3.5 h-3.5 text-green-600 mb-0.5" />
                <p className="text-sm font-bold text-gray-900 leading-none">
                  45
                </p>
                <p className="text-[8px] text-gray-500 mt-0.5">Feeders</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
