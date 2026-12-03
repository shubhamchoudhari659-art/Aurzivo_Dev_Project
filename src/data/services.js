import {
  AppWindow,
  Bot,
  Camera,
  ChartNoAxesCombined,
  ClipboardCheck,
  Sun,
} from 'lucide-react';

export const digitalCategories = [
  {
    title: 'Website & Software Development',
    description: 'Websites, e-commerce and applications for businesses across every industry.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80',
    icon: AppWindow,
    services: [
      ['Business Website Development', 'Professional websites for businesses, startups, real estate and more.'],
      ['Real Estate Website Development', 'Property listings, project showcases and enquiry-focused websites for real estate businesses.'],
      ['E-commerce Website Development', 'Online stores for retail, grocery and other businesses, with product catalogues and shopping functionality.'],
      ['Landing Page Development', 'Focused landing pages for products and campaigns.'],
      ['Portfolio Website', 'Professional personal and business portfolios.'],
      ['Custom Software Development', 'Software solutions shaped around business requirements.'],
      ['CRM Development', 'Customer relationship and enquiry management systems.'],
      ['Billing & Inventory Systems', 'Digital billing and inventory management solutions.'],
      ['Web Application Development', 'Custom web applications for business workflows, including real estate and retail.'],
      ['Mobile App Development', 'Mobile apps designed around your business and customer workflows.'],
    ],
  },
  {
    title: 'AI & Business Automation',
    description: 'Reduce repetitive work with useful, carefully scoped automation.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80',
    icon: Bot,
    services: [
      ['AI Chatbot Development', 'Website chatbots to help answer customer enquiries.'],
      ['WhatsApp Automation', 'Automated customer communication and enquiry workflows.'],
      ['Excel Automation', 'Automate repetitive spreadsheet tasks and reports.'],
      ['Business Process Automation', 'Simplify repetitive manual business processes.'],
      ['Lead Management Systems', 'Organize and track customer enquiries.'],
      ['Email Automation', 'Automate routine business email workflows.'],
      ['AI Content Solutions', 'AI-assisted content creation and business productivity.'],
    ],
  },
  {
    title: 'Creative Studio',
    description: 'Photography and video services for brands, products and events.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=80',
    icon: Camera,
    services: [
      ['Professional Photography', 'Business, personal, product and event photography.'],
      ['Videography', 'Video production planned around your brief.'],
      ['Wedding Photography', 'Thoughtful coverage of wedding celebrations.'],
      ['Pre-Wedding Shoots', 'Creative pre-wedding photo and video shoots.'],
      ['Product Photography', 'Product visuals for businesses and online stores.'],
      ['Event Photography & Videography', 'Coverage for corporate and personal events.'],
      ['Video Editing', 'Edited video content for brands and creators.'],
      ['Instagram Reels Editing', 'Short-form video edits for social platforms.'],
      ['YouTube Video Editing', 'Long-form videos and short-form cutdowns.'],
      ['Corporate Promotional Videos', 'Promotional videos for businesses and brands.'],
      ['Drone Videography', 'Aerial photo and video, subject to applicable permissions.'],
    ],
  },
  {
    title: 'Digital Marketing & Branding',
    description: 'Build a consistent brand presence across digital channels.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
    icon: ChartNoAxesCombined,
    services: [
      ['Social Media Management', 'Social account management and content planning.'],
      ['Instagram Marketing', 'Instagram campaigns tailored to your objectives.'],
      ['Facebook & Instagram Ads', 'Paid campaign setup and management.'],
      ['Google Ads', 'Search and advertising campaigns for your business.'],
      ['SEO Optimization', 'Improve your website’s search visibility.'],
      ['Google Business Profile Setup', 'Set up a local business profile.'],
      ['Logo Design', 'A professional logo developed from your brief.'],
      ['Graphic Design', 'Creative assets for digital marketing.'],
      ['Brand Identity', 'A consistent visual identity for your business.'],
      ['Brochure & Catalogue Design', 'Promotional material for products and services.'],
      ['Content Creation', 'Social media and promotional content.'],
    ],
  },
  {
    title: 'IT & Software Testing',
    description: 'Testing and quality support for websites, applications and APIs.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80',
    icon: ClipboardCheck,
    services: [
      ['Manual Testing', 'Functional and usability testing.'],
      ['Selenium Automation Testing', 'Automated browser testing for web applications.'],
      ['API Testing', 'Validation of API functionality and responses.'],
      ['Website Testing', 'Website functionality and compatibility checks.'],
      ['Regression Testing', 'Check existing functionality after software updates.'],
      ['Test Automation Framework Development', 'Maintainable automation frameworks for testing needs.'],
      ['QA Consulting', 'Software quality and testing consultation.'],
    ],
  },
];

export const energyCategories = [
  {
    title: 'Residential Solar',
    description: 'Explore solar options for residential properties.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80',
    icon: Sun,
    services: [
      ['1kW Solar Systems', 'Enquire about a 1kW residential system option.'],
      ['2kW Solar Systems', 'Enquire about a 2kW residential system option.'],
      ['3kW Solar Systems', 'Enquire about a 3kW residential system option.'],
      ['5kW Solar Systems', 'Enquire about a 5kW residential system option.'],
      ['10kW Solar Systems', 'Enquire about a 10kW residential system option.'],
      ['Rooftop Solar Solutions', 'Discuss rooftop solar possibilities for your property.'],
    ],
  },
  {
    title: 'Commercial Solar',
    description: 'Discuss solar requirements for business and industrial sites.',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1400&q=80',
    icon: Sun,
    services: [
      ['Commercial Rooftop Solar', 'Discuss rooftop solar for a commercial property.'],
      ['Industrial Solar Solutions', 'Share your industrial site requirements for assessment.'],
      ['Business Solar Consultation', 'Talk through your business energy requirements.'],
    ],
  },
  {
    title: 'Solar System Types',
    description: 'Learn about different system configurations with a partner.',
    image: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1400&q=80',
    icon: Sun,
    services: [
      ['On-Grid Solar Systems', 'Enquire about an on-grid system configuration.'],
      ['Off-Grid Solar Systems', 'Enquire about an off-grid system configuration.'],
      ['Hybrid Solar Systems', 'Enquire about a hybrid system configuration.'],
    ],
  },
  {
    title: 'Additional Services',
    description: 'Coordination and support for the next steps in your enquiry.',
    image: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=1400&q=80',
    icon: Sun,
    services: [
      ['Solar Consultation', 'Discuss your property and solar requirements.'],
      ['Site Assessment Coordination', 'Coordinate a site assessment with an installation partner.'],
      ['Solar System Design Coordination', 'Coordinate system design discussions with a partner.'],
      ['Installation Coordination', 'Coordinate installation discussions with a partner.'],
      ['Solar Maintenance', 'Ask about maintenance options through a partner.'],
      ['After-Sales Support', 'Request after-sales support coordination.'],
    ],
  },
];

export const digitalServiceOptions = digitalCategories.flatMap((category) =>
  category.services.map(([name]) => ({name, division: 'Digital'})),
);

export const energyServiceOptions = energyCategories.flatMap((category) =>
  category.services.map(([name]) => ({name, division: 'Energy'})),
);
