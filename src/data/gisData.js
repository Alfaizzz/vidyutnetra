// GIS & Mapping Data - Jistoka VidyutNetra

export const layerControl = [
  { id: 'theft-locations', label: 'Theft Locations', count: 47, enabled: true, color: '#EF4444', icon: 'AlertTriangle' },
  { id: 'substations', label: 'Substations', count: 12, enabled: true, color: '#3B82F6', icon: 'Building' },
  { id: 'feeders', label: 'Feeders', count: 45, enabled: true, color: '#F59E0B', icon: 'GitBranch' },
  { id: 'transformers', label: 'Transformers', count: 234, enabled: true, color: '#10B981', icon: 'Box' },
  { id: 'consumer-points', label: 'Consumer Points', count: '5,000+', enabled: false, color: '#8B5CF6', icon: 'Users' },
  { id: 'aimlocate-grid', label: 'AimLocate Grid Overlay', count: null, enabled: true, color: '#06B6D4', icon: 'Grid' },
];

export const selectedAsset = {
  assetId: 'DT-001-03',
  name: 'Distribution Transformer DT-001-03',
  healthScore: 28,
  healthStatus: 'Critical',
  lastInspection: '15 days ago',
  lastInspectionDate: '2026-05-06',
  theftRisk: 'High',
  type: 'Transformer',
  feeder: 'FD-001',
  zone: 'Zone 03',
  coordinates: { lat: 28.6139, lng: 77.2090 },
  specifications: {
    rating: '250 kVA',
    voltage: '11/0.4 kV',
    coolingType: 'ONAN',
    yearInstalled: 2018,
  },
};

export const mapStatistics = {
  theftCases: { label: 'Theft Cases', value: 47, icon: 'AlertTriangle', color: '#EF4444' },
  substations: { label: 'Substations', value: 12, icon: 'Building', color: '#3B82F6' },
  transformers: { label: 'Transformers', value: 234, icon: 'Box', color: '#10B981' },
  feeders: { label: 'Feeders', value: 45, icon: 'GitBranch', color: '#F59E0B' },
};
