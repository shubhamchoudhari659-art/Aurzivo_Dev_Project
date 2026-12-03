export const SOCIAL_IMAGE = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&h=630&q=85';

export const COMING_SOON_PAGE = {
  title: 'Something Amazing Is Coming',
  description: 'AURZIVO is preparing worldwide digital solutions and solar solutions for Pune and PCMC. Technology. Creativity. Energy.',
  path: '/',
};

export const SEO_PAGES = {
  home: {
    title: 'Websites, Apps & Solar Solutions',
    description: 'AURZIVO builds websites, e-commerce stores and applications for real estate, gyms, grocery, retail and businesses across industries, and coordinates solar enquiries in Pune and PCMC.',
    path: '/',
  },
  digital: {
    title: 'Websites, E-commerce & App Development',
    description: 'Explore websites and applications for real estate and businesses across industries, e-commerce stores, mobile apps, software development, AI automation, marketing, creative media and software testing.',
    path: '/digital',
    schemaType: 'digital',
  },
  energy: {
    title: 'Solar Consultation in Pune & PCMC',
    description: 'Explore residential and commercial solar enquiries in Pune and Pimpri-Chinchwad (PCMC). AURZIVO coordinates with an installation partner; site assessment confirms options and eligibility.',
    path: '/energy',
    schemaType: 'energy',
  },
  about: {
    title: 'About AURZIVO',
    description: 'Learn about AURZIVO’s digital, creative and energy divisions, our approach to projects and our partner-coordinated solar enquiry support.',
    path: '/about',
  },
  work: {
    title: 'AURZIVO Work & Concepts',
    description: 'Browse clearly labelled AURZIVO demo concepts for websites, photography, video, social campaigns and solar. These are illustrative samples, not client projects.',
    path: '/work',
  },
  contact: {
    title: 'Contact AURZIVO',
    description: 'Contact AURZIVO about remote digital and creative services across India and internationally, or partner-coordinated solar enquiries in Pune and PCMC.',
    path: '/contact',
  },
  insights: {
    title: 'Practical Guides for Digital Projects and Solar',
    description: 'Read practical AURZIVO guides on websites, AI automation, marketing, software testing and solar planning for Pune and PCMC.',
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
