// Reports & Compliance Data - Jistoka VidyutNetra

export const availableReports = [
  { id: 'RPT-001', name: 'Daily Theft Detection Summary', type: 'PDF', generatedAt: '2026-05-21T06:00:00', generatedLabel: 'Today, 06:00 AM', size: '2.4 MB', status: 'Ready', actions: ['Download', 'Email', 'Print'] },
  { id: 'RPT-002', name: 'Weekly AT&C Loss Report', type: 'PDF', generatedAt: '2026-05-19T00:00:00', generatedLabel: 'May 19, 2026', size: '4.8 MB', status: 'Ready', actions: ['Download', 'Email', 'Print'] },
  { id: 'RPT-003', name: 'Monthly Grid Performance Report', type: 'PDF', generatedAt: '2026-05-01T00:00:00', generatedLabel: 'May 1, 2026', size: '12.3 MB', status: 'Ready', actions: ['Download', 'Email', 'Print'] },
  { id: 'RPT-004', name: 'Predictive Maintenance Report', type: 'PDF', generatedAt: '2026-05-21T08:00:00', generatedLabel: 'Today, 08:00 AM', size: '3.1 MB', status: 'Ready', actions: ['Download', 'Email', 'Print'] },
  { id: 'RPT-005', name: 'AI Model Performance Report', type: 'PDF', generatedAt: '2026-05-20T12:00:00', generatedLabel: 'May 20, 2026', size: '5.6 MB', status: 'Ready', actions: ['Download', 'Email', 'Print'] },
  { id: 'RPT-006', name: 'Regulatory Compliance Report (UPERC)', type: 'PDF', generatedAt: '2026-05-15T00:00:00', generatedLabel: 'May 15, 2026', size: '8.9 MB', status: 'Ready', actions: ['Download', 'Email', 'Print'] },
  { id: 'RPT-007', name: 'Revenue Recovery Report', type: 'PDF', generatedAt: '2026-05-21T07:00:00', generatedLabel: 'Today, 07:00 AM', size: '1.8 MB', status: 'Ready', actions: ['Download', 'Email', 'Print'] },
  { id: 'RPT-008', name: 'Field Team Activity Report', type: 'PDF', generatedAt: '2026-05-21T09:00:00', generatedLabel: 'Today, 09:00 AM', size: '2.2 MB', status: 'Generating', actions: ['Download', 'Email', 'Print'] },
];

export const performanceMetrics = {
  totalTheftCases: { label: 'Total Theft Cases', value: 47, icon: 'AlertTriangle' },
  revenueRecovered: { label: 'Revenue Recovered', value: '₹245 Cr', icon: 'IndianRupee' },
  fieldEfficiency: { label: 'Field Efficiency', value: '85%', numericValue: 85, icon: 'Users' },
  responseTime: { label: 'Avg Response Time', value: '2.7s', numericValue: 2.7, icon: 'Clock' },
};

export const trendAnalysis = [
  { metric: 'Theft Detection Rate', currentValue: '94.7%', trend: 'up', trendPositive: true, description: 'Improving detection accuracy through model updates' },
  { metric: 'AT&C Loss', previousValue: '18.5%', currentValue: '16.2%', trend: 'down', trendPositive: true, description: 'Losses reduced by 2.3% through targeted interventions' },
  { metric: 'Grid Reliability', currentValue: '94.3%', trend: 'up', trendPositive: true, description: 'Improved uptime through predictive maintenance' },
  { metric: 'Maintenance Savings', currentValue: '₹12 Cr', trend: 'up', trendPositive: true, description: 'Cost savings from predictive vs reactive maintenance' },
];
