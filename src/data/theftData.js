// Theft Detection Data - Jistoka VidyutNetra

export const theftSummary = {
  totalCases: 47,
  activeCases: 12,
  resolvedCases: 35,
  revenueRecovered: '₹245 Cr',
  revenueRecoveredValue: 24500000000,
};

export const theftCases = [
  { caseId: 'T-0047', priority: 'HIGH', locationCode: 'ALC-0353-8917', type: 'Meter Bypass', status: 'Active', detectedOn: '2026-05-21T10:32:00', zone: 'Zone 03', feeder: 'FD-001' },
  { caseId: 'T-0046', priority: 'HIGH', locationCode: 'ALC-0412-7823', type: 'CT Tamper', status: 'Investigation', detectedOn: '2026-05-20T14:15:00', zone: 'Zone 03', feeder: 'FD-003' },
  { caseId: 'T-0045', priority: 'MEDIUM', locationCode: 'ALC-0291-5541', type: 'Illegal Tap', status: 'Active', detectedOn: '2026-05-19T09:45:00', zone: 'Zone 01', feeder: 'FD-002' },
  { caseId: 'T-0044', priority: 'HIGH', locationCode: 'ALC-0178-3392', type: 'Meter Bypass', status: 'Investigation', detectedOn: '2026-05-18T16:20:00', zone: 'Zone 02', feeder: 'FD-004' },
  { caseId: 'T-0043', priority: 'LOW', locationCode: 'ALC-0567-1204', type: 'Meter Tilt', status: 'Resolved', detectedOn: '2026-05-17T11:10:00', zone: 'Zone 01', feeder: 'FD-005' },
  { caseId: 'T-0042', priority: 'MEDIUM', locationCode: 'ALC-0634-2298', type: 'Neutral Tap', status: 'Resolved', detectedOn: '2026-05-16T08:30:00', zone: 'Zone 02', feeder: 'FD-002' },
  { caseId: 'T-0041', priority: 'HIGH', locationCode: 'ALC-0353-9021', type: 'Illegal Tap', status: 'Active', detectedOn: '2026-05-15T22:10:00', zone: 'Zone 03', feeder: 'FD-001' },
  { caseId: 'T-0040', priority: 'MEDIUM', locationCode: 'ALC-0489-6712', type: 'CT Tamper', status: 'Resolved', detectedOn: '2026-05-14T13:55:00', zone: 'Zone 01', feeder: 'FD-003' },
  { caseId: 'T-0039', priority: 'LOW', locationCode: 'ALC-0712-4401', type: 'Meter Tilt', status: 'Resolved', detectedOn: '2026-05-13T07:40:00', zone: 'Zone 02', feeder: 'FD-005' },
  { caseId: 'T-0038', priority: 'HIGH', locationCode: 'ALC-0823-5590', type: 'Meter Bypass', status: 'Active', detectedOn: '2026-05-12T19:25:00', zone: 'Zone 03', feeder: 'FD-001' },
  { caseId: 'T-0037', priority: 'MEDIUM', locationCode: 'ALC-0145-8834', type: 'Neutral Tap', status: 'Resolved', detectedOn: '2026-05-11T10:05:00', zone: 'Zone 01', feeder: 'FD-004' },
  { caseId: 'T-0036', priority: 'LOW', locationCode: 'ALC-0956-3317', type: 'CT Tamper', status: 'Resolved', detectedOn: '2026-05-10T15:30:00', zone: 'Zone 02', feeder: 'FD-002' },
];

export const caseDetail = {
  caseId: 'T-0047',
  priority: 'HIGH',
  aimLocateCode: '0353-8917',
  coordinates: {
    lat: 28.6139,
    lng: 77.2090,
  },
  address: '23 Main Road, Sector 132, Noida, UP 201301',
  detectionTime: '10:32 AM, May 21, 2026',
  confidence: 94,
  theftType: 'Meter Bypass',
  duration: '3 hours 12 min',
  energyLost: 127, // kWh
  financialLoss: 8500, // ₹
  financialLossFormatted: '₹8,500',
  status: 'Active',
  assignedTo: 'Field Team 1',
  sensorData: {
    supplyCurrent: { label: 'Supply CT (Sensor-A)', value: 45.2, unit: 'A' },
    loadCurrent: { label: 'Load CT (Sensor-B)', value: 28.7, unit: 'A' },
    differential: { label: 'Differential', value: 16.5, unit: 'A' },
  },
  evidence: [
    { id: 'EV-001', type: 'Sensor Data', description: 'Current differential of 16.5A detected between supply and load CTs', timestamp: '2026-05-21T10:32:00' },
    { id: 'EV-002', type: 'AI Analysis', description: 'Autoencoder reconstruction error 0.047 exceeds threshold 0.02', timestamp: '2026-05-21T10:32:15' },
    { id: 'EV-003', type: 'Pattern Match', description: 'Consumption pattern matches known Meter Bypass signature with 94% confidence', timestamp: '2026-05-21T10:32:30' },
    { id: 'EV-004', type: 'Satellite Image', description: 'Unauthorized physical modification visible on meter housing', timestamp: '2026-05-21T10:45:00' },
    { id: 'EV-005', type: 'Historical', description: 'Consumer showed irregular consumption patterns over past 72 hours', timestamp: '2026-05-21T10:33:00' },
  ],
  timeline: [
    { time: '10:32 AM', event: 'Anomaly detected by fog layer autoencoder' },
    { time: '10:32 AM', event: 'Alert generated - HIGH priority' },
    { time: '10:33 AM', event: 'AI ensemble classifier confirmed: Meter Bypass (94%)' },
    { time: '10:35 AM', event: 'Case T-0047 created automatically' },
    { time: '10:40 AM', event: 'Field Team 1 notified via mobile app' },
    { time: '10:45 AM', event: 'Satellite image captured for evidence' },
  ],
};

export const consumptionPatternData = Array.from({ length: 24 }, (_, i) => {
  const hour = i;
  const label = `${String(hour).padStart(2, '0')}:00`;
  // Normal (expected) consumption pattern
  let normal;
  if (hour >= 0 && hour < 6) normal = 15 + Math.random() * 5;
  else if (hour >= 6 && hour < 9) normal = 25 + Math.random() * 8;
  else if (hour >= 9 && hour < 17) normal = 35 + Math.random() * 10;
  else if (hour >= 17 && hour < 21) normal = 40 + Math.random() * 12;
  else normal = 20 + Math.random() * 5;

  // Actual consumption - anomaly between 10:00-12:00
  let actual;
  if (hour >= 10 && hour <= 12) {
    actual = normal * 0.45; // Significant drop indicating theft/bypass
  } else {
    actual = normal + (Math.random() * 4 - 2);
  }

  return {
    hour: label,
    normal: parseFloat(normal.toFixed(1)),
    actual: parseFloat(actual.toFixed(1)),
    anomaly: hour >= 10 && hour <= 12,
  };
});
