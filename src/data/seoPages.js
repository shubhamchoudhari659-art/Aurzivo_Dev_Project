export const SOCIAL_IMAGE = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&h=630&q=85';

export const COMING_SOON_PAGE = {
  title: 'Something Amazing Is Coming',
  description: 'AURZIVO is preparing worldwide digital solutions and solar solutions for Pune and PCMC. Technology. Creativity. Energy.',
  path: '/',
};

export const SEO_PAGES = {
  home: {
    title: 'Web Design, E-commerce & Solar Enquiries',
    description: 'AURZIVO builds websites, e-commerce stores and custom apps for businesses across India, and coordinates residential and commercial solar enquiries in Pune and PCMC.',
    path: '/',
  },
  digital: {
    title: 'Digital Services for India & Global Clients',
    description: 'Explore web and app development, e-commerce, automation, creative media, marketing and software testing for projects across India and internationally.',
    path: '/digital',
    schemaType: 'digital',
  },
  energy: {
    title: 'Solar Consultation in Pune & PCMC',
    description: 'Explore residential and commercial solar options in Pune and PCMC. AURZIVO coordinates enquiries with an installation partner; site assessment confirms suitability and next steps.',
    path: '/energy',
    schemaType: 'energy',
  },
  about: {
    title: 'About AURZIVO: Digital & Creative Solutions',
    description: 'Learn about AURZIVO’s digital and creative services, our approach to projects, and how we coordinate solar enquiries with an installation partner.',
    path: '/about',
  },
  work: {
    title: 'AURZIVO Portfolio: Sample Projects & Concepts',
    description: 'Browse illustrative website, photography, video, social and solar concepts. These are sample works, not completed or commissioned client projects.',
    path: '/work',
  },
  contact: {
    title: 'Contact AURZIVO | Project Enquiries',
    description: 'Contact AURZIVO about digital or creative projects across India and internationally, or residential and commercial solar enquiries in Pune and PCMC.',
    path: '/contact',
  },
  insights: {
    title: 'Digital & Solar Guides for Businesses',
    description: 'Read practical AURZIVO articles on websites, automation, marketing, software testing and solar planning. Solar guidance is general; verify current rules.',
    path: '/insights',
    schemaType: 'collection',
  },
  notFound: {
    title: 'Page not found',
    description: 'The page you’re looking for could not be found.',
    path: '/404',
    noindex: true,
  },
};

export function getDocumentTitle(title) {
  return /aurzivo/i.test(title) ? title : `${title} | AURZIVO`;
}
