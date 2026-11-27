export interface ElectricalService {
  id: string;
  name: string;
  shortTag: string;
  description: string;
  highlights: string[];
  iconName:
    | 'Zap'
    | 'Cable'
    | 'Wrench'
    | 'ToggleRight'
    | 'Lightbulb'
    | 'Fan'
    | 'ShieldCheck'
    | 'PlugZap'
    | 'CircuitBoard'
    | 'SearchCheck';
}

/**
 * Editable Electrical Services catalog.
 * To add a new electrical service later, simply append a new object
 * following the ElectricalService interface below.
 */
export const ELECTRICAL_SERVICES: ElectricalService[] = [
  {
    id: 'electrical-installation',
    name: 'Electrical Installation',
    shortTag: 'New & Upgrade Work',
    description:
      'Clean, well-planned electrical installations for homes, apartments, shops, and small commercial spaces in Nagaram and Hyderabad.',
    highlights: ['Appliance point setups', 'Inverter & stabilizer connections', 'New room wiring points'],
    iconName: 'Zap',
  },
  {
    id: 'electrical-wiring',
    name: 'Electrical Wiring',
    shortTag: 'Concealed & Surface',
    description:
      'Neat internal and surface conduit wiring, phase balancing, and replacement of damaged or aging cables.',
    highlights: ['Concealed & casing wiring', 'Proper color-coded routing', 'Dedicated heavy-load lines'],
    iconName: 'Cable',
  },
  {
    id: 'electrical-repairs',
    name: 'Electrical Repairs',
    shortTag: 'Fault Resolution',
    description:
      'Prompt repair of dead circuits, flickering supply, burnt terminals, loose joints, and sudden power interruptions.',
    highlights: ['Short-circuit restoration', 'Loose terminal tightening', 'Damaged cable repairs'],
    iconName: 'Wrench',
  },
  {
    id: 'switch-and-socket-repairs',
    name: 'Switch and Socket Repairs',
    shortTag: 'Modular & Standard',
    description:
      'Replacement and repair of sparking switches, loose power sockets, regulator modules, and 16A heavy appliance points.',
    highlights: ['6A & 16A socket replacement', 'Dimmer & fan regulators', 'Switchboard upgrades'],
    iconName: 'ToggleRight',
  },
  {
    id: 'lighting-installation',
    name: 'Lighting Installation',
    shortTag: 'Indoor & Outdoor',
    description:
      'Installation of LED ceiling lights, tube lights, panel fixtures, decorative chandeliers, and exterior security lighting.',
    highlights: ['LED panels & downlights', 'Balcony & gate lighting', 'Fixture replacements'],
    iconName: 'Lightbulb',
  },
  {
    id: 'fan-installation-and-repairs',
    name: 'Fan Installation and Repairs',
    shortTag: 'Ceiling, Exhaust & Wall',
    description:
      'Balanced mounting, capacitor replacement, regulator fitting, and noise/speed troubleshooting for all residential fans.',
    highlights: ['Ceiling & BLDC fan mounting', 'Exhaust fan installation', 'Capacitor & regulator fixes'],
    iconName: 'Fan',
  },
  {
    id: 'electrical-maintenance',
    name: 'Electrical Maintenance',
    shortTag: 'Preventive Care',
    description:
      'Routine inspection of load distribution, earthing continuity, switchboards, and connections to keep systems dependable.',
    highlights: ['Periodic panel checks', 'Load inspection', 'Preventive tightening'],
    iconName: 'ShieldCheck',
  },
  {
    id: 'safe-electrical-connections',
    name: 'Safe Electrical Connections',
    shortTag: 'Safety First',
    description:
      'Proper insulation, earthing checks, surge-safe terminations, and neat connections designed to minimize electrical hazards.',
    highlights: ['Clean insulated terminations', 'Earthing line checks', 'Proper load matching'],
    iconName: 'PlugZap',
  },
  {
    id: 'mcb-and-distribution-board-services',
    name: 'MCB and Distribution Board Services',
    shortTag: 'Protection Panels',
    description:
      'Installation, replacement, and labeling of MCBs, RCCBs/ELCBs, main isolators, and residential distribution boards.',
    highlights: ['MCB & RCCB replacement', 'Circuit labeling', 'Tripping issue resolution'],
    iconName: 'CircuitBoard',
  },
  {
    id: 'electrical-troubleshooting',
    name: 'Electrical Troubleshooting',
    shortTag: 'Diagnostics',
    description:
      'Systematic fault finding for recurring breaker trips, voltage drops, earth leakage, and intermittent circuit faults.',
    highlights: ['Breaker trip diagnostics', 'Earth leakage tracing', 'Phase & neutral testing'],
    iconName: 'SearchCheck',
  },
];
