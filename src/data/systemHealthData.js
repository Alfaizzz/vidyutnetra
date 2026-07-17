// System Health Data - Jistoka VidyutNetra

export const systemStatusOverview = {
  coreSystems: { label: 'Core Systems', value: 100, unit: '%', status: 'Operational', color: '#10B981' },
  edgeSystems: { label: 'Edge Systems', value: 98.7, unit: '%', status: 'Operational', color: '#10B981' },
  cloudServices: { label: 'Cloud Services', value: 99.9, unit: '%', status: 'Operational', color: '#10B981' },
  securityStatus: { label: 'Security Status', value: 'Secure', status: 'Secure', color: '#10B981' },
};

export const systemMetrics = {
  cpu: { label: 'CPU Usage', value: 80, unit: '%', status: 'High', color: '#F59E0B', threshold: 90 },
  memory: { label: 'Memory Usage', value: 90, unit: '%', status: 'Warning', color: '#EF4444', threshold: 85 },
  disk: { label: 'Disk Usage', value: 60, unit: '%', status: 'Normal', color: '#10B981', threshold: 80 },
  network: { label: 'Network Usage', value: 50, unit: '%', status: 'Normal', color: '#10B981', threshold: 75 },
  sensors: { label: 'Sensor Availability', value: 98, unit: '%', status: 'Normal', color: '#10B981', threshold: 95 },
};

export const recentEvents = [
  { id: 'EVT-001', time: '10:32 AM', timestamp: '2026-05-21T10:32:00', description: 'HIGH alert generated - Meter bypass detected at ALC-0353-8917', type: 'alert', severity: 'high' },
  { id: 'EVT-002', time: '10:30 AM', timestamp: '2026-05-21T10:30:00', description: 'Cloud sync completed successfully - 2,847 sensor readings processed', type: 'system', severity: 'info' },
  { id: 'EVT-003', time: '10:28 AM', timestamp: '2026-05-21T10:28:00', description: 'GIS layer updated with latest transformer positions', type: 'system', severity: 'info' },
  { id: 'EVT-004', time: '10:15 AM', timestamp: '2026-05-21T10:15:00', description: 'Fog Gateway FG-07 reconnected after 12-second timeout', type: 'network', severity: 'warning' },
  { id: 'EVT-005', time: '09:45 AM', timestamp: '2026-05-21T09:45:00', description: 'CT tamper signature detected at FD-003 - Case T-0046 created', type: 'alert', severity: 'high' },
  { id: 'EVT-006', time: '09:00 AM', timestamp: '2026-05-21T09:00:00', description: 'Daily model validation completed - all models within SLA', type: 'ai', severity: 'info' },
  { id: 'EVT-007', time: '06:00 AM', timestamp: '2026-05-21T06:00:00', description: 'Scheduled model retraining completed - loss improved to 0.0027', type: 'ai', severity: 'info' },
];

export const performanceStats = {
  apiResponse: { label: 'API Response', value: 45, unit: 'ms', status: 'Excellent' },
  dataThroughput: { label: 'Data Throughput', value: 2.4, unit: 'GB/s', status: 'Normal' },
  errorRate: { label: 'Error Rate', value: 0.02, unit: '%', status: 'Excellent' },
  activeUsers: { label: 'Active Users', value: 47, unit: '', status: 'Normal' },
  pendingEvents: { label: 'Pending Events', value: 3, unit: '', status: 'Normal' },
};

export const alertsNotifications = [
  { id: 'NOTIF-001', severity: 'HIGH', message: 'Memory usage at 90% - consider scaling up or clearing cache', time: '10:25 AM', timestamp: '2026-05-21T10:25:00', acknowledged: false },
  { id: 'NOTIF-002', severity: 'MEDIUM', message: 'CPU usage trending upward - 80% utilization sustained for 15 minutes', time: '10:20 AM', timestamp: '2026-05-21T10:20:00', acknowledged: false },
  { id: 'NOTIF-003', severity: 'LOW', message: 'Scheduled maintenance window approaching - Sunday 02:00-04:00 AM', time: '09:00 AM', timestamp: '2026-05-21T09:00:00', acknowledged: true },
  { id: 'NOTIF-004', severity: 'LOW', message: '53 sensors offline - 98% availability maintained', time: '08:30 AM', timestamp: '2026-05-21T08:30:00', acknowledged: true },
];
