export type GalleryCategory =
  | 'Plumbing Work'
  | 'Pipe Fitting'
  | 'Bathroom Plumbing'
  | 'Water Tank Installation'
  | 'Shower Installation'
  | 'Electrical Installation'
  | 'Wiring and Repairs'
  | 'Home Maintenance';

export interface ProjectShowcaseItem {
  id: string;
  title: string;
  category: GalleryCategory;
  trade: 'Plumbing' | 'Electrical';
  summary: string;
  scopeDetails: string;
  /**
   * Set to true and provide `imageSrc` when an actual photograph
   * from Sri Ramalingeshwara Plumbing & Electric Services Inc is added.
   */
  isActualProjectPhoto: boolean;
  imageSrc?: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Plumbing Work',
  'Pipe Fitting',
  'Bathroom Plumbing',
  'Water Tank Installation',
  'Shower Installation',
  'Electrical Installation',
  'Wiring and Repairs',
  'Home Maintenance',
];

/**
 * Honest service-scope showcase items.
 * No stock photos or demo images are presented as completed company projects.
 * Replace `isActualProjectPhoto: false` with `true` and add `imageSrc` once actual
 * on-site photographs from Krishna are placed in `public/images/projects/`.
 */
export const PROJECT_GALLERY_ITEMS: ProjectShowcaseItem[] = [
  {
    id: 'proj-pipe-fitting',
    title: 'CPVC & UPVC Supply Line Fitting',
    category: 'Pipe Fitting',
    trade: 'Plumbing',
    summary: 'Clean residential hot & cold water distribution routing with pressure-tested elbow and tee joints.',
    scopeDetails: 'Service Scope Showcase: Concealed & exposed supply lines, gate valves, and union joints.',
    isActualProjectPhoto: false,
  },
  {
    id: 'proj-bathroom-plumbing',
    title: 'Complete Bathroom Fixture Setup',
    category: 'Bathroom Plumbing',
    trade: 'Plumbing',
    summary: 'Aligned commode installation, angle valves, health faucet setup, and floor drain trap sealing.',
    scopeDetails: 'Service Scope Showcase: Washbasin traps, cistern fittings, and leak-free sealing.',
    isActualProjectPhoto: false,
  },
  {
    id: 'proj-water-tank',
    title: 'Overhead Water Tank & Float Valve Assembly',
    category: 'Water Tank Installation',
    trade: 'Plumbing',
    summary: 'Secure tank inlet/outlet bulkhead installation, air vent piping, and automatic overflow control.',
    scopeDetails: 'Service Scope Showcase: Overhead tank mounting, riser lines, and ball-cock valve setup.',
    isActualProjectPhoto: false,
  },
  {
    id: 'proj-shower-install',
    title: 'Overhead Shower & Mixer Diverter Fitment',
    category: 'Shower Installation',
    trade: 'Plumbing',
    summary: 'Balanced water flow calibration and neat wall flange sealing for modern bathroom showers.',
    scopeDetails: 'Service Scope Showcase: Overhead rain heads, hand showers, and mixer cartridges.',
    isActualProjectPhoto: false,
  },
  {
    id: 'proj-plumbing-work',
    title: 'Leak Detection & Sump Pump Line Repair',
    category: 'Plumbing Work',
    trade: 'Plumbing',
    summary: 'Targeted fault isolation for wall seepage, kitchen drain clogs, and underground sump suction lines.',
    scopeDetails: 'Service Scope Showcase: Leak pinpointing, drain clearing, and non-return valve replacement.',
    isActualProjectPhoto: false,
  },
  {
    id: 'proj-electrical-install',
    title: 'MCB Distribution Board & RCCB Protection',
    category: 'Electrical Installation',
    trade: 'Electrical',
    summary: 'Organized circuit breaker layout with clear circuit labeling and dedicated heavy-appliance protection.',
    scopeDetails: 'Service Scope Showcase: Distribution box dressing, isolators, and safety breaker upgrades.',
    isActualProjectPhoto: false,
  },
  {
    id: 'proj-wiring-repairs',
    title: 'Modular Switchboard & Room Rewiring',
    category: 'Wiring and Repairs',
    trade: 'Electrical',
    summary: 'Safe terminal terminations, 16A AC/geyser socket points, and clean conduit wire routing.',
    scopeDetails: 'Service Scope Showcase: Switch/socket replacements, earthing checks, and fault clearing.',
    isActualProjectPhoto: false,
  },
  {
    id: 'proj-home-maintenance',
    title: 'Lighting, Ceiling Fan & Home Utility Maintenance',
    category: 'Home Maintenance',
    trade: 'Electrical',
    summary: 'Combined home plumbing and electrical upkeep including LED fixtures, fan servicing, and tap repairs.',
    scopeDetails: 'Service Scope Showcase: Routine residential inspection and preventive maintenance.',
    isActualProjectPhoto: false,
  },
];
