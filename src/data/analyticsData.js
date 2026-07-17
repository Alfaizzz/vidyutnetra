// Analytics Data - Jistoka VidyutNetra

export const consumptionProfiles = Array.from({ length: 24 }, (_, i) => {
  const hour = `${String(i).padStart(2, '0')}:00`;

  // Normal cluster - follows expected residential pattern
  let normalCluster;
  if (i >= 0 && i < 6) normalCluster = 12 + Math.sin(i * 0.5) * 3;
  else if (i >= 6 && i < 9) normalCluster = 25 + (i - 6) * 5;
  else if (i >= 9 && i < 17) normalCluster = 38 + Math.sin(i * 0.3) * 5;
  else if (i >= 17 && i < 21) normalCluster = 42 + Math.sin(i * 0.4) * 6;
  else normalCluster = 18 - (i - 21) * 2;

  // Anomalous cluster - irregular pattern with theft signatures
  let anomalousCluster;
  if (i >= 0 && i < 6) anomalousCluster = 10 + Math.random() * 8;
  else if (i >= 6 && i < 10) anomalousCluster = 22 + Math.random() * 6;
  else if (i >= 10 && i < 14) anomalousCluster = 15 + Math.random() * 5; // Sudden drop
  else if (i >= 14 && i < 18) anomalousCluster = 38 + Math.random() * 10; // Spike
  else anomalousCluster = 14 + Math.random() * 4;

  return {
    hour,
    normalCluster: parseFloat(normalCluster.toFixed(1)),
    anomalousCluster: parseFloat(anomalousCluster.toFixed(1)),
  };
});

export const mlModels = {
  unsupervised: [
    { name: 'DBSCAN', type: 'Clustering', metric: 'Clusters Identified', value: 6, description: 'Density-based spatial clustering of applications with noise', status: 'Active' },
    { name: 'Isolation Forest', type: 'Outlier Detection', metric: 'Outliers Detected', value: 24, description: 'Isolation-based anomaly detection in consumption data', status: 'Active' },
    { name: 'Autoencoder', type: 'Reconstruction', metric: 'Reconstruction Error', value: 0.0042, description: 'Deep autoencoder for anomaly detection via reconstruction error', status: 'Active' },
  ],
  supervised: [
    { name: 'Random Forest', type: 'Classification', metric: 'Accuracy', value: 89, unit: '%', description: 'Ensemble of decision trees for theft classification', status: 'Active' },
    { name: 'XGBoost', type: 'Classification', metric: 'Accuracy', value: 92, unit: '%', description: 'Gradient boosting for high-accuracy theft prediction', status: 'Active' },
    { name: 'LightGBM', type: 'Classification', metric: 'Accuracy', value: 91, unit: '%', description: 'Light gradient boosting machine for fast inference', status: 'Active' },
    { name: 'SVM', type: 'Classification', metric: 'Accuracy', value: 87, unit: '%', description: 'Support vector machine with RBF kernel', status: 'Active' },
    { name: 'Ensemble Voting Classifier', type: 'Ensemble', metric: 'Accuracy', value: 94, unit: '%', description: 'Weighted voting ensemble of all supervised models', status: 'Active', isPrimary: true },
  ],
};

export const anomalyTimeline = [
  { month: 'Jan', score: 0.28, threshold: 0.4 },
  { month: 'Feb', score: 0.31, threshold: 0.4 },
  { month: 'Mar', score: 0.35, threshold: 0.4 },
  { month: 'Apr', score: 0.42, threshold: 0.4 },
  { month: 'May', score: 0.51, threshold: 0.4 },
  { month: 'Jun', score: 0.48, threshold: 0.4 },
  { month: 'Jul', score: 0.55, threshold: 0.4 },
  { month: 'Aug', score: 0.62, threshold: 0.4 },
  { month: 'Sep', score: 0.47, threshold: 0.4 },
  { month: 'Oct', score: 0.39, threshold: 0.4 },
  { month: 'Nov', score: 0.44, threshold: 0.4 },
  { month: 'Dec', score: 0.58, threshold: 0.4 },
];

export const physicalTamperingData = {
  sensorStatus: [
    { id: 'Sensor-A', type: 'Supply CT', reading: 45.2, unit: 'A', status: 'Active', health: 'Normal' },
    { id: 'Sensor-B', type: 'Load CT', reading: 28.7, unit: 'A', status: 'Active', health: 'Normal' },
    { id: 'Enclosure', type: 'Tamper Switch', reading: null, unit: null, status: 'Closed', health: 'Normal' },
    { id: 'Terminal', type: 'Connection Monitor', reading: null, unit: null, status: 'Secure', health: 'Normal' },
  ],
  differential: {
    value: 16.5,
    unit: 'A',
    threshold: 5.0,
    status: 'VIOLATION',
  },
  tamperSignatures: {
    currentVariance: { label: 'Current Variance', value: 16.5, unit: 'A', status: 'Abnormal' },
    phaseAngle: { label: 'Phase Angle Deviation', value: 12.3, unit: '°', status: 'Abnormal' },
    harmonicDistortion: { label: 'Harmonic Distortion', type: 'Odd-order', status: 'Suspicious' },
    flatlineDuration: { label: 'Flatline Duration', value: 2.5, unit: 'hours', status: 'Abnormal' },
    tamperEvents: [
      { time: '07:20 AM', type: 'Enclosure opened', severity: 'HIGH' },
      { time: '07:35 AM', type: 'Current signature changed', severity: 'HIGH' },
    ],
  },
};

export const currentSignatureData = Array.from({ length: 24 }, (_, i) => {
  const hour = `${String(i).padStart(2, '0')}:00`;

  // Sensor-A (Supply CT) - relatively stable
  let sensorA;
  if (i >= 0 && i < 6) sensorA = 30 + Math.random() * 5;
  else if (i >= 6 && i < 18) sensorA = 42 + Math.random() * 8;
  else sensorA = 35 + Math.random() * 5;

  // Sensor-B (Load CT) - shows bypass between 12:00-18:00
  let sensorB;
  if (i >= 12 && i < 18) {
    sensorB = sensorA * 0.55 + Math.random() * 3; // Bypass - significant current drop
  } else {
    sensorB = sensorA - (2 + Math.random() * 3); // Normal technical loss
  }

  return {
    hour,
    sensorA: parseFloat(sensorA.toFixed(1)),
    sensorB: parseFloat(sensorB.toFixed(1)),
    bypass: i >= 12 && i < 18,
  };
});
