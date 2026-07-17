// Network Topology Data - Jistoka VidyutNetra

export const gridStructure = {
  id: 'zone-03',
  label: 'Zone 03',
  type: 'zone',
  status: 'active',
  children: [
    {
      id: 'sector-07',
      label: 'Sector 07',
      type: 'sector',
      status: 'active',
      children: [
        {
          id: 'feeder-01',
          label: 'Feeder 01',
          type: 'feeder',
          feederId: 'FD-001',
          status: 'alert',
          children: [
            {
              id: 'device-02',
              label: 'Device 02',
              type: 'device',
              deviceId: 'DT-001-03',
              status: 'violation',
              aimLocateCode: '200123-1001-01-02',
              violation: 'Positive Variance (Theft Signature)',
              inputPower: 45.2,
              childSum: 26.1,
              technicalLoss: 2.5,
              unaccounted: 16.6,
              children: [
                { id: 'child-01', label: 'Child 01', type: 'consumer', power: 12.7, unit: 'kW', status: 'normal' },
                { id: 'child-02', label: 'Child 02', type: 'consumer', power: 8.3, unit: 'kW', status: 'normal' },
                { id: 'child-03', label: 'Child 03', type: 'consumer', power: 5.1, unit: 'kW', status: 'normal' },
              ],
            },
            {
              id: 'device-03',
              label: 'Device 03',
              type: 'device',
              deviceId: 'DT-001-07',
              status: 'normal',
              inputPower: 32.4,
              childSum: 30.1,
              technicalLoss: 1.8,
              unaccounted: 0.5,
              children: [],
            },
          ],
        },
        {
          id: 'feeder-02',
          label: 'Feeder 02',
          type: 'feeder',
          feederId: 'FD-002',
          status: 'normal',
          children: [],
        },
      ],
    },
    {
      id: 'sector-08',
      label: 'Sector 08',
      type: 'sector',
      status: 'normal',
      children: [],
    },
  ],
};

export const energyBalance = {
  parentNode: '200123-1001-01-02',
  parentLabel: 'Device 02 (DT-001-03)',
  inputPower: { value: 45.2, unit: 'kW' },
  childSum: { value: 26.1, unit: 'kW' },
  technicalLoss: { value: 2.5, unit: 'kW', percentage: 5.5 },
  unaccounted: { value: 16.6, unit: 'kW', percentage: 36.7 },
  violationType: 'Positive Variance (Theft Signature)',
  status: 'VIOLATION',
  breakdown: [
    { label: 'Child 01', value: 12.7, unit: 'kW', percentage: 28.1 },
    { label: 'Child 02', value: 8.3, unit: 'kW', percentage: 18.4 },
    { label: 'Child 03', value: 5.1, unit: 'kW', percentage: 11.3 },
    { label: 'Technical Loss', value: 2.5, unit: 'kW', percentage: 5.5 },
    { label: 'Unaccounted (Theft)', value: 16.6, unit: 'kW', percentage: 36.7 },
  ],
};
