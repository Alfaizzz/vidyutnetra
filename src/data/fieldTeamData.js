// Field Team Data - Jistoka VidyutNetra

export const fieldTeamProfile = {
  name: 'Rajesh K.',
  designation: 'Senior Field Engineer',
  zone: 'Noida Sector 132',
  shift: '09:00 - 18:00',
  shiftStart: '09:00',
  shiftEnd: '18:00',
  aimLocateCode: '2871-6621',
  contactNumber: '+91-98211-XXXXX',
  teamId: 'FT-001',
};

export const taskSummary = {
  total: { label: 'Total Tasks', value: 8 },
  inProgress: { label: 'In Progress', value: 3, color: '#3B82F6' },
  doneToday: { label: 'Done Today', value: 2, color: '#10B981' },
  highPriority: { label: 'High Priority', value: 1, color: '#EF4444' },
};

export const assignedTasks = [
  {
    id: 'FT-001',
    caseId: 'T-0047',
    type: 'Physical Audit',
    description: 'Verify meter bypass at consumer premises. Current differential 16.5A detected.',
    aimLocateCode: 'ALC-0353-8917',
    priority: 'HIGH',
    distance: '2.3 km',
    estimatedTime: '45 min',
    address: '23 Main Road, Sector 132, Noida',
    status: 'Assigned',
    assignedAt: '2026-05-21T10:40:00',
  },
  {
    id: 'FT-002',
    caseId: 'T-0045',
    type: 'Verify Illegal Tap',
    description: 'Confirm unauthorized LT line connection flagged by satellite analysis.',
    aimLocateCode: 'ALC-0291-5541',
    priority: 'MEDIUM',
    distance: '4.1 km',
    estimatedTime: '1 hour',
    address: '15 Industrial Area, Sector 118, Noida',
    status: 'In Progress',
    assignedAt: '2026-05-21T09:00:00',
  },
  {
    id: 'FT-003',
    caseId: 'T-0044',
    type: 'Report Violation',
    description: 'Document and file FIR for confirmed meter bypass case.',
    aimLocateCode: 'ALC-0178-3392',
    priority: 'MEDIUM',
    distance: '6.8 km',
    estimatedTime: '1.5 hours',
    address: '42 Residential Colony, Sector 45, Noida',
    status: 'Pending',
    assignedAt: '2026-05-21T08:30:00',
  },
];

export const fieldActions = [
  { id: 'action-audit', label: 'Physical Audit', icon: 'ClipboardCheck', description: 'Conduct on-site physical inspection of meter and connections', color: '#3B82F6' },
  { id: 'action-verify', label: 'Verify Bypass', icon: 'Search', description: 'Verify suspected bypass using portable CT and clamp meter', color: '#F59E0B' },
  { id: 'action-report', label: 'Report Violation', icon: 'FileText', description: 'File violation report with photographic evidence', color: '#EF4444' },
  { id: 'action-resolve', label: 'Resolve', icon: 'CheckCircle', description: 'Mark case as resolved after corrective action', color: '#10B981' },
];
