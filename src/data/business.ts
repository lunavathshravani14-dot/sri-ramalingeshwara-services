export const BUSINESS_INFO = {
  name: 'Sri Ramalingeshwara Plumbing & Electric Services Inc',
  shortName: 'Sri Ramalingeshwara Services',
  tagline: 'Quality Service | Safe Connections | Lasting Trust',
  contactPerson: 'Krishna',
  phoneDisplay: '9912959409',
  phoneHref: 'tel:+919912959409',
  whatsappNumber: '919912959409',
  whatsappBaseUrl: 'https://wa.me/919912959409',
  addressLines: [
    'Ravindra Nagar Colony,',
    'Nagaram,',
    'Hyderabad, Telangana,',
    'India - 500083.',
  ],
  fullAddress: 'Ravindra Nagar Colony, Nagaram, Hyderabad, Telangana, India - 500083',
  serviceArea: 'Nagaram, Hyderabad, Telangana',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ravindra+Nagar+Colony,+Nagaram,+Hyderabad,+Telangana+500083',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Ravindra%20Nagar%20Colony,%20Nagaram,%20Hyderabad,%20Telangana%20500083&t=&z=15&ie=UTF8&iwloc=&output=embed',
  siteUrl: 'https://sri-ramalingeshwara-services.netlify.app',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
