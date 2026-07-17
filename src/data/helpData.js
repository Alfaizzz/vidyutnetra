// Help & Documentation Data - Jistoka VidyutNetra

export const categories = [
  { id: 'getting-started', label: 'Getting Started', icon: 'PlayCircle', articleCount: 8, description: 'Quick start guides and system overview' },
  { id: 'theft-detection', label: 'Theft Detection', icon: 'Shield', articleCount: 15, description: 'Understanding theft detection workflows and alerts' },
  { id: 'physical-tampering', label: 'Physical Tampering', icon: 'Tool', articleCount: 10, description: 'Sensor-based tamper detection and CT analysis' },
  { id: 'zero-day', label: 'Zero-Day Attacks', icon: 'Zap', articleCount: 7, description: 'Novel attack detection and fog layer operations' },
  { id: 'network-topology', label: 'Network Topology', icon: 'GitBranch', articleCount: 12, description: 'Grid structure, energy balance, and topology analysis' },
  { id: 'ai-applications', label: 'AI Applications', icon: 'Brain', articleCount: 18, description: 'AI/ML models, training, and performance monitoring' },
  { id: 'analytics-reports', label: 'Analytics & Reports', icon: 'BarChart2', articleCount: 14, description: 'Data analytics, consumption profiling, and report generation' },
  { id: 'administration', label: 'Administration', icon: 'Settings', articleCount: 9, description: 'User management, system configuration, and security' },
  { id: 'faq', label: 'FAQ', icon: 'HelpCircle', articleCount: 25, description: 'Frequently asked questions and troubleshooting' },
  { id: 'contact-support', label: 'Contact Support', icon: 'MessageCircle', articleCount: 3, description: 'Reach our support team for assistance' },
];

export const glossary = [
  { term: 'AimLocate', definition: 'Proprietary sub-3m geospatial coding system by Jistoka for precise asset and theft location identification on the grid.' },
  { term: 'AJIS', definition: 'AI-powered Jistoka Integrated System - the core AI engine powering VidyutNetra\'s detection and analytics capabilities.' },
  { term: 'AMI', definition: 'Advanced Metering Infrastructure - a network of smart meters, communication systems, and data management systems enabling two-way communication between utilities and consumers.' },
  { term: 'AT&C', definition: 'Aggregate Technical & Commercial losses - a comprehensive measure of total electricity losses including technical (transmission/distribution) and commercial (theft, billing errors) losses.' },
  { term: 'CT', definition: 'Current Transformer - a sensor device used to measure alternating current. In VidyutNetra, dual CTs (supply and load) detect energy theft via differential analysis.' },
  { term: 'DISCOM', definition: 'Distribution Company - the electricity distribution utility responsible for delivering power to end consumers in a designated area.' },
  { term: 'DMS', definition: 'Distribution Management System - software platform for monitoring and controlling the electrical distribution network.' },
  { term: 'DT', definition: 'Distribution Transformer - transforms high-voltage electricity from feeders to low-voltage for consumer use. Key monitoring point in VidyutNetra.' },
  { term: 'Fog', definition: 'Fog Computing Layer - edge computing infrastructure deployed at substations for real-time data processing, reducing latency and enabling zero-day attack detection at the edge.' },
  { term: 'GIS', definition: 'Geographic Information System - spatial mapping system used to visualize grid infrastructure, theft locations, and asset positions on interactive maps.' },
];

export const topArticles = [
  { id: 'ART-001', title: 'How to Interpret Theft Detection Alerts', category: 'theft-detection', readTime: '5 min' },
  { id: 'ART-002', title: 'Understanding CT Differential Analysis', category: 'physical-tampering', readTime: '8 min' },
  { id: 'ART-003', title: 'Zero-Day Attack: What Happens When a Novel Threat is Detected', category: 'zero-day', readTime: '6 min' },
  { id: 'ART-004', title: 'Reading the Network Topology Energy Balance', category: 'network-topology', readTime: '7 min' },
  { id: 'ART-005', title: 'AI Model Performance: What the Numbers Mean', category: 'ai-applications', readTime: '10 min' },
  { id: 'ART-006', title: 'Field Team Mobile App Quick Start Guide', category: 'getting-started', readTime: '4 min' },
];

export const supportOptions = {
  email: { label: 'Email', value: 'udaya.s@jistoka.com', icon: 'Mail' },
  phone: { label: 'Phone', value: '+91-9821190541', icon: 'Phone' },
  liveChat: { label: 'Live Chat', value: '24/7', availability: 'Available 24/7', icon: 'MessageCircle' },
  mobileApp: { label: 'Mobile App', value: 'VidyutNetra Field', platform: 'Android & iOS', icon: 'Smartphone' },
};
