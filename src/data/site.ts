export const site = {
  title: 'Rheir Home',
  description:
    'Rheir Home is a design and lifestyle studio sharing interiors, recipes, wellness practices, and the stories behind rare finds.',
  nav: [
    { label: 'Interiors', href: '/interiors/' },
    { label: 'Kitchen', href: '/kitchen/' },
    { label: 'Family', href: '/family/' },
    { label: 'Health + Wellness', href: '/health-wellness/' },
  ],
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/rheirhome/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@Rheir' },
  ],
  forms: {
    formspreeEndpoint: import.meta.env.PUBLIC_FORMSPREE_ENDPOINT ?? '',
    mailerLiteAction: import.meta.env.PUBLIC_MAILERLITE_ACTION ?? '',
  },
};
