export interface TestimonialItem {
  id: string;
  placeholderLabel: string;
  customerLabel: string;
  area: string;
  serviceType: 'Plumbing' | 'Electrical';
  quote: string;
  isDemoPlaceholder: boolean;
}

/**
 * Placeholder testimonial cards clearly marked as demo placeholders
 * until verified Google Reviews or real customer feedback are added.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'demo-1',
    placeholderLabel: 'Demo Placeholder — Awaiting Verified Review',
    customerLabel: 'Homeowner (Sample Layout)',
    area: 'Nagaram, Hyderabad',
    serviceType: 'Plumbing',
    quote:
      'Space reserved for verified customer feedback on pipe repair, leak detection, and bathroom plumbing work in Nagaram.',
    isDemoPlaceholder: true,
  },
  {
    id: 'demo-2',
    placeholderLabel: 'Demo Placeholder — Awaiting Verified Review',
    customerLabel: 'Residential Client (Sample Layout)',
    area: 'Ravindra Nagar Colony, Nagaram',
    serviceType: 'Electrical',
    quote:
      'Space reserved for verified customer feedback on MCB distribution board upgrades, wiring, and safe electrical installations.',
    isDemoPlaceholder: true,
  },
  {
    id: 'demo-3',
    placeholderLabel: 'Demo Placeholder — Awaiting Verified Review',
    customerLabel: 'Local Business (Sample Layout)',
    area: 'Hyderabad, Telangana',
    serviceType: 'Plumbing',
    quote:
      'Ready for future Google Reviews integration once verified customer reviews are published on Google Business Profile.',
    isDemoPlaceholder: true,
  },
];
