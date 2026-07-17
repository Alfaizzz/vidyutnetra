// Predictive Maintenance Data - Jistoka VidyutNetra

export const maintenanceSummary = {
  critical: { label: 'Critical Assets', count: 3, color: '#EF4444' },
  atRisk: { label: 'At Risk', count: 12, color: '#F59E0B' },
  healthy: { label: 'Healthy', count: 234, color: '#10B981' },
  accuracy: { label: 'Prediction Accuracy', value: 96.2, unit: '%' },
};

export const assetHealthScorecard = [
  { assetId: 'DT-001-03', type: 'Transformer', healthScore: 28, status: 'Critical', action: 'Replace', zone: 'Zone 03', feeder: 'FD-001', lastInspection: '2026-05-06', nextAction: 'Immediate replacement required' },
  { assetId: 'DT-001-07', type: 'Transformer', healthScore: 35, status: 'Critical', action: 'Inspect', zone: 'Zone 03', feeder: 'FD-001', lastInspection: '2026-05-10', nextAction: 'Urgent inspection and oil analysis' },
  { assetId: 'FD-002-01', type: 'Feeder', healthScore: 41, status: 'At Risk', action: 'Monitor', zone: 'Zone 01', feeder: 'FD-002', lastInspection: '2026-05-12', nextAction: 'Increase monitoring frequency to hourly' },
  { assetId: 'FD-001-12', type: 'Feeder', healthScore: 55, status: 'At Risk', action: 'Monitor', zone: 'Zone 03', feeder: 'FD-001', lastInspection: '2026-05-15', nextAction: 'Schedule preventive maintenance within 2 weeks' },
  { assetId: 'DT-002-04', type: 'Transformer', healthScore: 67, status: 'Fair', action: 'Routine', zone: 'Zone 02', feeder: 'FD-004', lastInspection: '2026-05-18', nextAction: 'Include in next routine maintenance cycle' },
  { assetId: 'DT-003-09', type: 'Transformer', healthScore: 78, status: 'Good', action: 'OK', zone: 'Zone 01', feeder: 'FD-005', lastInspection: '2026-05-20', nextAction: 'No immediate action required' },
];

export const failurePredictionData = [
  { days: 0, probability: 0.02 },
  { days: 30, probability: 0.05 },
  { days: 60, probability: 0.10 },
  { days: 90, probability: 0.18 },
  { days: 120, probability: 0.30 },
  { days: 150, probability: 0.45 },
  { days: 180, probability: 0.58 },
  { days: 210, probability: 0.72 },
  { days: 240, probability: 0.85 },
  { days: 270, probability: 0.93 },
];

export const recommendedActions = [
  { id: 'RA-001', assetId: 'DT-001-03', priority: 'CRITICAL', action: 'Replace transformer - oil degradation and winding insulation failure predicted within 15 days', schedule: 'Immediate', estimatedCost: '₹4.5 Lakhs', team: 'Field Team 1' },
  { id: 'RA-002', assetId: 'DT-001-07', priority: 'HIGH', action: 'Conduct oil analysis and DGA test - abnormal gas generation detected', schedule: 'Within 48 hours', estimatedCost: '₹15,000', team: 'Field Team 2' },
  { id: 'RA-003', assetId: 'FD-002-01', priority: 'HIGH', action: 'Inspect feeder connections - hot spot detected via thermal imaging', schedule: 'Within 72 hours', estimatedCost: '₹8,000', team: 'Field Team 1' },
  { id: 'RA-004', assetId: 'FD-001-12', priority: 'MEDIUM', action: 'Clean and tighten feeder bus bar connections - increased contact resistance', schedule: 'This week', estimatedCost: '₹5,000', team: 'Field Team 2' },
  { id: 'RA-005', assetId: 'DT-002-04', priority: 'LOW', action: 'Schedule routine transformer oil top-up during next maintenance window', schedule: 'Next 2 weeks', estimatedCost: '₹3,000', team: 'Field Team 1' },
];

export const maintenanceSchedule = {
  today: { label: 'Today', count: 3, priority: 'Critical', tasks: ['DT-001-03 Replacement', 'DT-001-07 Inspection', 'FD-002-01 Thermal Check'] },
  tomorrow: { label: 'Tomorrow', count: 2, priority: 'High Priority', tasks: ['FD-001-12 Bus Bar Service', 'DT-002-04 Oil Analysis'] },
  thisWeek: { label: 'This Week', count: 7, priority: 'Mixed', tasks: ['5 routine inspections', '2 sensor recalibrations'] },
  nextWeek: { label: 'Next Week', count: 12, priority: 'Scheduled', tasks: ['8 routine inspections', '3 oil top-ups', '1 winding test'] },
};
