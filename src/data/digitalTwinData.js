// Digital Twin Data - Jistoka VidyutNetra

export const twinStatus = {
  syncStatus: { label: 'Sync Status', value: 'Synced', percentage: 100, icon: 'RefreshCw' },
  twinVersion: { label: 'Twin Version', value: 'v2.3.1' },
  deviation: { label: 'Deviation', value: 0.4, unit: '%', change: -0.1, changeLabel: 'Down 0.1% from last sync' },
  lastUpdate: { label: 'Last Update', value: '10:32 AM Today', timestamp: '2026-05-21T10:32:00' },
};

export const energyFlowNodes = [
  {
    id: 'flow-zone-03',
    label: 'Zone 03',
    type: 'zone',
    power: 45.2,
    unit: 'kW',
    status: 'active',
    theftDetected: false,
  },
  {
    id: 'flow-sector-07',
    label: 'Sector 07',
    type: 'sector',
    power: 42.7,
    unit: 'kW',
    status: 'active',
    theftDetected: false,
    parent: 'flow-zone-03',
  },
  {
    id: 'flow-feeder-01',
    label: 'Feeder 01',
    type: 'feeder',
    power: 38.5,
    unit: 'kW',
    status: 'alert',
    theftDetected: true,
    parent: 'flow-sector-07',
  },
  {
    id: 'flow-device-02',
    label: 'Device 02',
    type: 'device',
    power: 26.1,
    unit: 'kW',
    status: 'violation',
    theftDetected: true,
    parent: 'flow-feeder-01',
    lossDetected: 12.4,
    lossPercentage: 32,
  },
];

export const expectedVsActual = {
  expected: { label: 'Expected', value: 38.5, unit: 'kW' },
  actual: { label: 'Actual', value: 26.1, unit: 'kW' },
  deviation: { value: 12.4, unit: 'kW', percentage: 32 },
  status: 'Violation',
};

export const twinComparison = {
  physicalAsset: {
    id: 'DT-001-03',
    label: 'Physical Asset',
    type: 'Distribution Transformer',
    location: 'Sector 132, Noida',
    coordinates: { lat: 28.6139, lng: 77.2090 },
  },
  digitalTwin: {
    id: 'DT-001-03',
    label: 'Digital Twin',
    type: 'Distribution Transformer',
    location: 'Sector 132, Noida (Virtual)',
    coordinates: { lat: 28.6139, lng: 77.2090 },
  },
  matchPercentage: 98.7,
  discrepancy: {
    type: 'GPS Offset',
    value: 2.3,
    unit: 'm',
    description: 'Minor positional offset between physical asset GPS and digital twin placement',
  },
};
