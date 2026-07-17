// Load Forecasting & Grid Optimization Data - Jistoka VidyutNetra

export const loadForecastData = [
  { day: 'Mon', historical: 2.1, forecast: 2.2, confidenceLow: 2.0, confidenceHigh: 2.4 },
  { day: 'Tue', historical: 2.3, forecast: 2.3, confidenceLow: 2.1, confidenceHigh: 2.5 },
  { day: 'Wed', historical: 2.2, forecast: 2.4, confidenceLow: 2.2, confidenceHigh: 2.6 },
  { day: 'Thu', historical: 2.4, forecast: 2.5, confidenceLow: 2.3, confidenceHigh: 2.7 },
  { day: 'Fri', historical: 2.5, forecast: 2.4, confidenceLow: 2.2, confidenceHigh: 2.6 },
  { day: 'Sat', historical: 2.0, forecast: 2.1, confidenceLow: 1.9, confidenceHigh: 2.3 },
  { day: 'Sun', historical: 1.8, forecast: 1.9, confidenceLow: 1.7, confidenceHigh: 2.1 },
];

export const gridOptimization = [
  { feederId: 'FD-001', feederName: 'Feeder 01', currentLoad: 42, capacity: 50, utilization: 84, unit: 'MW', status: 'High Load', color: '#F59E0B' },
  { feederId: 'FD-002', feederName: 'Feeder 02', currentLoad: 35, capacity: 50, utilization: 70, unit: 'MW', status: 'Normal', color: '#10B981' },
  { feederId: 'FD-003', feederName: 'Feeder 03', currentLoad: 47, capacity: 50, utilization: 94, unit: 'MW', status: 'Critical', color: '#EF4444' },
  { feederId: 'FD-004', feederName: 'Feeder 04', currentLoad: 28, capacity: 50, utilization: 56, unit: 'MW', status: 'Normal', color: '#10B981' },
  { feederId: 'FD-005', feederName: 'Feeder 05', currentLoad: 38, capacity: 50, utilization: 76, unit: 'MW', status: 'Moderate', color: '#3B82F6' },
];

export const demandResponse = {
  currentDemand: { value: 2.4, unit: 'GW', label: 'Current Demand' },
  availableCapacity: { value: 2.6, unit: 'GW', label: 'Available Capacity' },
  reserveMargin: { value: 7.7, unit: '%', label: 'Reserve Margin', status: 'Low' },
  peakWindow: { start: '18:00', end: '20:00', label: 'Peak Window: 18:00 - 20:00' },
};

export const capacityPlanning = {
  peakDemandProjection: { value: 2.8, unit: 'GW', label: 'Peak Demand Projection' },
  currentCapacity: { value: 2.6, unit: 'GW', label: 'Current Capacity' },
  shortfall: { value: 200, unit: 'MW', label: 'Shortfall', timeline: '2026 Q3' },
  recommended: { value: 250, unit: 'MW', label: 'Recommended Addition', note: 'Including 20% safety margin' },
};
