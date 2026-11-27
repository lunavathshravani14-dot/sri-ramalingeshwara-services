export type PlumbingCategory =
  | 'Installation'
  | 'Repairs'
  | 'Cleaning'
  | 'Leak Detection'
  | 'Maintenance';

export interface PlumbingService {
  id: string;
  name: string;
  category: PlumbingCategory;
  description: string;
  iconName:
    | 'Search'
    | 'Wrench'
    | 'ShowerHead'
    | 'Droplet'
    | 'Pipette'
    | 'Bath'
    | 'Flame'
    | 'Waves'
    | 'Trees'
    | 'ShieldAlert'
    | 'Gauge'
    | 'Cylinder'
    | 'Trash2'
    | 'Settings';
}

export const PLUMBING_CATEGORIES: PlumbingCategory[] = [
  'Installation',
  'Repairs',
  'Cleaning',
  'Leak Detection',
  'Maintenance',
];

/**
 * Complete list of all 22 Plumbing Services.
 * Every service title is preserved verbatim.
 */
export const PLUMBING_SERVICES: PlumbingService[] = [
  {
    id: 'plumbing-leak-detection',
    name: 'Plumbing Leak Detection',
    category: 'Leak Detection',
    description:
      'Accurate inspection to locate hidden water leaks in walls, ceilings, bathrooms, and underground supply lines before damage spreads.',
    iconName: 'Search',
  },
  {
    id: 'plumbing-pipe-repair',
    name: 'Plumbing Pipe Repair',
    category: 'Repairs',
    description:
      'Dependable repair and replacement of cracked, corroded, or leaking PVC, CPVC, UPVC, and GI water supply pipes.',
    iconName: 'Wrench',
  },
  {
    id: 'shower-installation',
    name: 'Shower Installation',
    category: 'Installation',
    description:
      'Clean fitting of overhead showers, hand showers, diverter mixers, and concealed bathroom shower assemblies.',
    iconName: 'ShowerHead',
  },
  {
    id: 'tap-installation',
    name: 'Tap Installation',
    category: 'Installation',
    description:
      'Precision installation of kitchen sink taps, pillar cocks, angle valves, and wall-mounted bathroom faucets with leak-free sealing.',
    iconName: 'Droplet',
  },
  {
    id: 'tap-repair',
    name: 'Tap Repair',
    category: 'Repairs',
    description:
      'Fast resolution for dripping taps, worn-out cartridges, loose handles, and faulty washers in kitchens and bathrooms.',
    iconName: 'Wrench',
  },
  {
    id: 'toilet-installation',
    name: 'Toilet Installation',
    category: 'Installation',
    description:
      'Proper alignment, floor sealing, and flush connection for Western commodes, wall-hung units, and Indian pans.',
    iconName: 'Bath',
  },
  {
    id: 'toilet-repair',
    name: 'Toilet Repair',
    category: 'Repairs',
    description:
      'Repairing running flush tanks, weak flush mechanisms, cistern leaks, jet sprays, and base seal issues.',
    iconName: 'Settings',
  },
  {
    id: 'water-heater-installation',
    name: 'Water Heater Installation',
    category: 'Installation',
    description:
      'Safe plumbing inlet/outlet mounting and pressure valve setup for instant and storage geysers.',
    iconName: 'Flame',
  },
  {
    id: 'drain-cleaning',
    name: 'Drain Cleaning',
    category: 'Cleaning',
    description:
      'Thorough clearing of clogged kitchen sinks, bathroom floor traps, washbasins, and balcony drainage lines.',
    iconName: 'Waves',
  },
  {
    id: 'outdoor-plumbing-system-repair',
    name: 'Outdoor Plumbing System Repair',
    category: 'Repairs',
    description:
      'Repairing exterior garden taps, yard pipelines, boundary water lines, and weather-exposed utility fittings.',
    iconName: 'Trees',
  },
  {
    id: 'plumbing-leak-repair',
    name: 'Plumbing Leak Repair',
    category: 'Repairs',
    description:
      'Targeted sealing and joint replacement for active pipe drips, elbow leaks, valve seepage, and sink traps.',
    iconName: 'ShieldAlert',
  },
  {
    id: 'pool-plumbing-repair',
    name: 'Pool Plumbing Repair',
    category: 'Maintenance',
    description:
      'Service and repair for pool circulation piping, return lines, filtration valves, and water feed connections.',
    iconName: 'Waves',
  },
  {
    id: 'sewer-cleaning',
    name: 'Sewer Cleaning',
    category: 'Cleaning',
    description:
      'Clearing stubborn blockages and buildup from residential and commercial main sewer inspection chambers and lines.',
    iconName: 'Waves',
  },
  {
    id: 'sewer-repair',
    name: 'Sewer Repair',
    category: 'Repairs',
    description:
      'Repairing damaged drainage outlets, broken inspection pipes, and leaking sewage line joints safely and cleanly.',
    iconName: 'Wrench',
  },
  {
    id: 'shower-repair',
    name: 'Shower Repair',
    category: 'Repairs',
    description:
      'Fixing low water pressure, blocked showerheads, leaking mixer diverters, and temperature/flow valve faults.',
    iconName: 'ShowerHead',
  },
  {
    id: 'sump-pump-installation',
    name: 'Sump Pump Installation',
    category: 'Installation',
    description:
      'Complete installation of underground sump motors, suction lines, check valves, and float switches for reliable water pumping.',
    iconName: 'Gauge',
  },
  {
    id: 'sump-pump-repair',
    name: 'Sump Pump Repair',
    category: 'Maintenance',
    description:
      'Troubleshooting and restoring sump pump suction loss, foot-valve leaks, pipe vibration, and motor piping connections.',
    iconName: 'Settings',
  },
  {
    id: 'waste-disposal-installation',
    name: 'Waste Disposal Installation',
    category: 'Installation',
    description:
      'Secure kitchen sink waste disposal unit fitting with proper drain trap alignment and leak testing.',
    iconName: 'Trash2',
  },
  {
    id: 'waste-disposal-repair',
    name: 'Waste Disposal Repair',
    category: 'Repairs',
    description:
      'Clearing jams, fixing under-sink waste line leaks, and servicing disposal unit drainage couplings.',
    iconName: 'Wrench',
  },
  {
    id: 'water-heater-repair',
    name: 'Water Heater Repair',
    category: 'Maintenance',
    description:
      'Servicing geyser water connections, non-return valves, scale blockages, and hot water outlet leaks.',
    iconName: 'Flame',
  },
  {
    id: 'water-tank-installation',
    name: 'Water Tank Installation',
    category: 'Installation',
    description:
      'Overhead and ground water tank installation with inlet/outlet bulkheads, overflow lines, and ball-cock float valves.',
    iconName: 'Cylinder',
  },
  {
    id: 'water-tank-repair',
    name: 'Water Tank Repair',
    category: 'Maintenance',
    description:
      'Fixing leaking tank nipples, faulty float valves, tank overflow problems, and riser pipe connection repairs.',
    iconName: 'Settings',
  },
];
