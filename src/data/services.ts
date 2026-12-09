export const services = [
  {
    id: 'tutoring',
    number: '01',
    title: 'Tutoring',
    subtitle: 'One-on-one · $30/hour',
    description: 'Math, science, and computing support, online or in person from Athens to Tyler, Texas.',
    href: '/tutoring/',
    color: 'pink',
    action: 'Explore tutoring',
  },
  {
    id: 'web-development',
    number: '02',
    title: 'Web development',
    subtitle: 'Small-business websites & Shopify',
    description: 'New websites, storefront improvements, and updates to an existing site.',
    href: '/web-development/',
    color: 'green',
    action: 'Explore web development',
  },
] as const;

export type ServiceId = (typeof services)[number]['id'];
