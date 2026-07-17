// Command Center Data - Jistoka VidyutNetra

export const scadaGrid = [
  { id: 'Z1', label: 'Zone 01', type: 'zone', status: 'normal', color: '#10B981' },
  { id: 'Z2', label: 'Zone 02', type: 'zone', status: 'normal', color: '#10B981' },
  { id: 'Z3', label: 'Zone 03', type: 'zone', status: 'alert', color: '#EF4444' },
  { id: 'F1', label: 'Feeder 01', type: 'feeder', parentZone: 'Z3', status: 'alert', color: '#EF4444' },
  { id: 'F2', label: 'Feeder 02', type: 'feeder', parentZone: 'Z1', status: 'normal', color: '#10B981' },
  { id: 'F3', label: 'Feeder 03', type: 'feeder', parentZone: 'Z2', status: 'warning', color: '#F59E0B' },
  { id: 'F4', label: 'Feeder 04', type: 'feeder', parentZone: 'Z1', status: 'normal', color: '#10B981' },
  { id: 'DT-001', label: 'DT-001-03', type: 'transformer', parentFeeder: 'F1', status: 'critical', color: '#EF4444' },
  { id: 'DT-002', label: 'DT-001-07', type: 'transformer', parentFeeder: 'F1', status: 'warning', color: '#F59E0B' },
  { id: 'DT-003', label: 'DT-002-04', type: 'transformer', parentFeeder: 'F3', status: 'normal', color: '#10B981' },
  { id: 'C1', label: 'Consumer C1', type: 'consumer', parentDT: 'DT-001', status: 'alert', color: '#EF4444' },
  { id: 'C2', label: 'Consumer C2', type: 'consumer', parentDT: 'DT-001', status: 'normal', color: '#10B981' },
  { id: 'C3', label: 'Consumer C3', type: 'consumer', parentDT: 'DT-002', status: 'normal', color: '#10B981' },
];

export const realTimeParams = {
  systemFrequency: { label: 'System Frequency', value: 50.2, unit: 'Hz', normal: 50.0, status: 'Normal' },
  voltage: { label: 'Voltage', value: 11.8, unit: 'kV', normal: 11.0, status: 'Normal' },
  current: { label: 'Current', value: 4200, unit: 'A', normal: 4000, status: 'Normal' },
  powerFactor: { label: 'Power Factor', value: 0.94, unit: '', normal: 0.95, status: 'Marginal' },
  load: { label: 'Load', value: 2400, unit: 'MW', normal: 2200, status: 'High' },
};

export const communicationStatus = {
  fogNetwork: { label: 'Fog Network', active: 12, total: 12, status: 'All Online' },
  sensors: { label: 'Sensors', active: 2847, total: 2900, status: 'Active', offline: 53 },
  cloudSync: { label: 'Cloud Sync', status: 'Active', lastSync: '2026-05-21T10:30:00' },
  scada: { label: 'SCADA', status: 'Connected', latency: '12ms' },
  gis: { label: 'GIS', status: 'Synced', lastUpdate: '2026-05-21T10:28:00' },
};

export const activeAlerts = [
  { id: 'CA-001', priority: 'HIGH', alertType: 'Theft Detected', location: 'Sector 132, FD-001', time: '10:32 AM', description: 'Meter bypass - 16.5A differential', icon: 'AlertTriangle' },
  { id: 'CA-002', priority: 'HIGH', alertType: 'CT Tamper', location: 'Sector 118, FD-003', time: '09:45 AM', description: 'Phase angle deviation 12.3°', icon: 'AlertTriangle' },
  { id: 'CA-003', priority: 'MEDIUM', alertType: 'Overload Warning', location: 'Feeder 03', time: '09:20 AM', description: 'Utilization at 94% capacity', icon: 'AlertCircle' },
  { id: 'CA-004', priority: 'MEDIUM', alertType: 'Asset Health', location: 'DT-001-03, Zone 03', time: '08:15 AM', description: 'Transformer health score 28%', icon: 'Activity' },
  { id: 'CA-005', priority: 'LOW', alertType: 'Voltage Fluctuation', location: 'Feeder 05', time: '06:30 AM', description: 'Minor fluctuation within limits', icon: 'Zap' },
];
