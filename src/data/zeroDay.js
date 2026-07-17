// Zero-Day Attack Detection Data - Jistoka VidyutNetra

export const fogLayerStatus = {
  fogGateway: { label: 'Fog Gateways', count: 12, status: 'Online' },
  autoencoder: { label: 'Autoencoder Error', value: 0.0042, threshold: 0.02, status: 'Normal' },
  buffer: {
    label: 'Edge Buffer',
    used: 87,
    free: 13,
    unit: '%',
    status: 'Healthy',
  },
  accuracy: { label: 'Detection Accuracy', value: 98.7, unit: '%', status: 'Optimal' },
};

export const noveltyDetectionData = Array.from({ length: 24 }, (_, i) => {
  const hour = `${String(i).padStart(2, '0')}:00`;
  const threshold = 0.02;

  let reconstructionError;
  if (i >= 10 && i <= 11) {
    // Spike indicating novel/zero-day attack
    reconstructionError = 0.035 + Math.random() * 0.02;
  } else if (i >= 9 && i < 10) {
    reconstructionError = 0.018 + Math.random() * 0.005;
  } else {
    reconstructionError = 0.005 + Math.random() * 0.008;
  }

  return {
    hour,
    reconstructionError: parseFloat(reconstructionError.toFixed(4)),
    threshold,
    isAnomaly: reconstructionError > threshold,
  };
});

export const zeroDayEvents = [
  {
    id: 'ZD-001',
    title: 'High Frequency Current Injection',
    description: 'Novel attack pattern: high-frequency current injection detected on CT sensor, causing measurement drift. Previously unknown technique.',
    detectedAt: '10:32 AM, May 28, 2026',
    timestamp: '2026-05-28T10:32:00',
    severity: 'HIGH',
    status: 'Under Analysis',
    confidence: 87,
    reconstructionError: 0.047,
    affectedSensors: ['Sensor-A', 'Sensor-B'],
    location: 'ALC-0353-8917',
    autoEncoderFlag: true,
    forensicData: {
      frequency: '15 kHz',
      injectedCurrent: '0.3 A',
      driftObserved: '2.1 A',
      duration: '4 min 22 sec',
    },
  },
  {
    id: 'ZD-002',
    title: 'Phase Shift Attack',
    description: 'Deliberate phase shift introduced to reduce measured power factor, resulting in under-billing. Attack formalized and signature added to model.',
    detectedAt: '09:15 AM, May 28, 2026',
    timestamp: '2026-05-28T09:15:00',
    severity: 'MEDIUM',
    status: 'Formalized',
    confidence: 92,
    reconstructionError: 0.038,
    affectedSensors: ['Sensor-A'],
    location: 'ALC-0412-7823',
    autoEncoderFlag: true,
    forensicData: {
      phaseShift: '18.7°',
      powerFactorDrop: '0.94 → 0.78',
      billingImpact: '₹12,400/month',
      duration: '12 min 08 sec',
    },
  },
];

export const cloudAggregation = {
  newSignatureFormalized: true,
  modelUpdate: {
    version: 'v2.3.1',
    status: 'Deployed',
  },
  accuracy: { value: 98, unit: '%' },
  falsePositives: { value: 0.3, unit: '%' },
  distributed: true,
  distributionStatus: 'All 12 fog gateways updated',
  autoUpdate: {
    status: 'Successful',
    timestamp: '2026-05-28T11:00:00',
    label: '11:00 AM, May 28, 2026',
  },
  pipeline: [
    { step: 'Detection', status: 'Complete', time: '10:32 AM' },
    { step: 'Analysis', status: 'Complete', time: '10:45 AM' },
    { step: 'Signature Extraction', status: 'Complete', time: '10:52 AM' },
    { step: 'Cloud Validation', status: 'Complete', time: '10:58 AM' },
    { step: 'Model Retraining', status: 'Complete', time: '11:00 AM' },
    { step: 'Edge Distribution', status: 'Complete', time: '11:05 AM' },
  ],
};
