// Administration Data - Jistoka VidyutNetra

export const users = [
  { id: 'USR-001', name: 'Admin', role: 'Super Admin', status: 'Active', lastLogin: '2026-05-21T10:00:00', email: 'admin@vidyutnetra.in', permissions: ['all'] },
  { id: 'USR-002', name: 'Chief Engineer', role: 'DISCOM Admin', status: 'Active', lastLogin: '2026-05-21T09:30:00', email: 'chief.engr@discom.up.in', permissions: ['dashboard', 'theft', 'analytics', 'reports', 'command-center'] },
  { id: 'USR-003', name: 'Field Team 1', role: 'Field', status: 'Active', lastLogin: '2026-05-21T09:00:00', email: 'field1@vidyutnetra.in', permissions: ['field-ops', 'theft-view', 'reports-view'] },
  { id: 'USR-004', name: 'Analyst', role: 'Analyst', status: 'Active', lastLogin: '2026-05-21T08:45:00', email: 'analyst@vidyutnetra.in', permissions: ['analytics', 'reports', 'ai-view'] },
  { id: 'USR-005', name: 'Field Team 2', role: 'Field', status: 'Away', lastLogin: '2026-05-20T18:00:00', email: 'field2@vidyutnetra.in', permissions: ['field-ops', 'theft-view', 'reports-view'] },
  { id: 'USR-006', name: 'Contractor', role: 'Guest', status: 'Inactive', lastLogin: '2026-05-15T14:20:00', email: 'contractor@external.com', permissions: ['reports-view'] },
];

export const systemSettings = {
  enableRealTimeAlerts: { label: 'Enable Real-time Alerts', value: true, type: 'toggle', description: 'Push notifications for HIGH priority alerts' },
  enableAutoUpdate: { label: 'Enable Auto-Update', value: true, type: 'toggle', description: 'Automatic model and signature updates' },
  enable247Monitoring: { label: 'Enable 24/7 Monitoring', value: false, type: 'toggle', description: 'Round-the-clock automated monitoring mode' },
  enableAIAutoTraining: { label: 'Enable AI Auto-training', value: true, type: 'toggle', description: 'Scheduled automated model retraining' },
  theme: { label: 'Theme', value: 'Dark', type: 'select', options: ['Light', 'Dark', 'System'], description: 'Application theme preference' },
  timezone: { label: 'Timezone', value: 'IST (UTC+5:30)', type: 'select', options: ['IST (UTC+5:30)', 'UTC', 'EST (UTC-5:00)'], description: 'Display timezone for all timestamps' },
};

export const sensorConfig = {
  pollingRate: { label: 'Polling Rate', value: 15, unit: 'seconds', min: 5, max: 60, description: 'Sensor data polling interval' },
  sensorARange: { label: 'Sensor-A Range', value: '0-100', unit: 'A', description: 'Supply CT measurement range' },
  sensorBRange: { label: 'Sensor-B Range', value: '0-100', unit: 'A', description: 'Load CT measurement range' },
  tamperThreshold: { label: 'Tamper Threshold', value: 0.5, unit: 'V', min: 0.1, max: 2.0, description: 'Voltage threshold for tamper detection' },
  ctRatio: { label: 'CT Ratio', value: '1000:1', description: 'Current transformer turns ratio' },
};

export const aiModelConfig = {
  theftDetection: {
    label: 'Theft Detection',
    models: [
      { name: 'Autoencoder', version: 'v2.3.1', status: 'Active', lastUpdated: '2026-05-21' },
      { name: 'Ensemble Classifier', version: 'v2.3.1', status: 'Active', lastUpdated: '2026-05-21' },
    ],
  },
  predictiveMaintenance: {
    label: 'Predictive Maintenance',
    models: [
      { name: 'Random Forest', version: 'v2.2.9', status: 'Active', lastUpdated: '2026-05-14' },
    ],
  },
  loadForecasting: {
    label: 'Load Forecasting',
    models: [
      { name: 'LSTM', version: 'v2.2.8', status: 'Active', lastUpdated: '2026-05-10' },
    ],
  },
  trainingSchedule: {
    frequency: 'Daily',
    time: '02:00 AM',
    timezone: 'IST',
    label: 'Daily at 02:00 AM IST',
  },
};
