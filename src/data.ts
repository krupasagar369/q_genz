export const ENQUIRE_EVENT = 'qgenz:enquire';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICE_OPTIONS = [
  'Permanent Staffing',
  'Contract Staffing',
  'Executive Search',
  'Digital Marketing',
  'Content Creation',
  'Market Research',
  'General Enquiry',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const IMAGES = {
  heroSemiconductor:
    'https://images.pexels.com/photos/36169774/pexels-photo-36169774.jpeg?auto=compress&cs=tinysrgb&w=1800',
  heroTalent:
    '/images/hero-talent.jpeg',
  heroWafer:
    'https://images.pexels.com/photos/6755078/pexels-photo-6755078.jpeg?auto=compress&cs=tinysrgb&w=1800',
  heroStrategy:
    'https://images.pexels.com/photos/7793118/pexels-photo-7793118.jpeg?auto=compress&cs=tinysrgb&w=1800',
  aboutMain:
    '/images/about-main.jpeg',
  aboutSecondary:
    '/images/about-secondary.jpeg',
  industries: {
    semiconductors:
      'https://images.pexels.com/photos/163170/board-printed-circuit-board-computer-electronics-163170.jpeg?auto=compress&cs=tinysrgb&w=900',
    embedded:
      'https://images.pexels.com/photos/11679113/pexels-photo-11679113.jpeg?auto=compress&cs=tinysrgb&w=900',
    it: 'https://images.pexels.com/photos/37730212/pexels-photo-37730212.jpeg?auto=compress&cs=tinysrgb&w=900',
    ai: 'https://images.pexels.com/photos/34194567/pexels-photo-34194567.jpeg?auto=compress&cs=tinysrgb&w=900',
    finance:
      'https://images.pexels.com/photos/7567434/pexels-photo-7567434.jpeg?auto=compress&cs=tinysrgb&w=900',
    insurance:
      'https://images.pexels.com/photos/7734574/pexels-photo-7734574.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  services: {
    permanent:
      '/images/permanent-staffing.jpg',
    contract:
      '/images/contract-staffing.jpeg',
    executive:
      '/images/executive-search.jpeg',
    marketing:
      '/images/digital-marketing.jpeg',
    content:
      '/images/content-creation.jpeg',
    research:
      '/images/market-research.jpeg',
  },
};

export interface Industry {
  name: string;
  description: string;
  image: string;
  alt: string;
}

export const INDUSTRIES: Industry[] = [
  {
    name: 'Semiconductors',
    description:
      'Specialized talent sourcing for semiconductor technology and engineering organizations.',
    image: IMAGES.industries.semiconductors,
    alt: 'Close-up of a semiconductor circuit board with microchip components, representing semiconductor recruitment services',
  },
  {
    name: 'Embedded Systems',
    description:
      'Connect businesses with professionals specializing in embedded hardware, firmware and software technologies.',
    image: IMAGES.industries.embedded,
    alt: 'Engineer examining a printed circuit board in an electronics lab, illustrating embedded systems recruitment',
  },
  {
    name: 'IT & Digital Technologies',
    description:
      'Talent sourcing solutions for information technology, software and digital business environments.',
    image: IMAGES.industries.it,
    alt: 'Modern data center server racks with blue lighting, representing Content creation services',
  },
  {
    name: 'Generative AI',
    description:
      'Connect organizations with professionals across artificial intelligence and emerging generative technologies.',
    image: IMAGES.industries.ai,
    alt: 'Industrial robotic automation arm in a modern facility, representing generative AI recruitment',
  },
  {
    name: 'Finance',
    description: 'Recruitment solutions supporting financial services and business operations.',
    image: IMAGES.industries.finance,
    alt: 'Professional analyzing market trends on a laptop and digital display, representing finance recruitment',
  },
  {
    name: 'Insurance',
    description:
      'Connect insurance organizations with professionals aligned with their business and operational requirements.',
    image: IMAGES.industries.insurance,
    alt: 'Professional reviewing insurance policy documents, representing insurance recruitment services',
  },
];

export interface ServiceItem {
  name: string;
  description: string;
  bullets?: string[];
  image: string;
  alt: string;
}

export const TALENT_SERVICES: ServiceItem[] = [
  {
    name: 'Permanent Staffing',
    description:
      'Connect with qualified full-time professionals who align with your company’s vision, goals and culture. Candidates are hired directly by your organization under your payroll.',
    image: IMAGES.services.permanent,
    alt: 'Diverse professionals collaborating in a modern office, representing permanent staffing services',
  },
  {
    name: 'Contract Staffing',
    description:
      'Find qualified professionals for temporary projects, short-term roles and flexible workforce needs, hired directly by your organization.',
    image: IMAGES.services.contract,
    alt: 'Technicians collaborating on an electronics project, representing contract staffing solutions',
  },
  {
    name: 'Executive Search',
    description:
      'Find experienced executives and senior leaders who can drive innovation, strategic direction and business growth.',
    image: IMAGES.services.executive,
    alt: 'Two business leaders shaking hands in a professional office, representing executive search services',
  },
];

export const EMPOWERMENT_SERVICES: ServiceItem[] = [
  {
    name: 'Digital Marketing',
    description:
      'Enhance your online presence and support business growth through tailored email marketing, content marketing and social media marketing strategies.',
    bullets: ['Email Marketing', 'Content Marketing', 'Social Media Marketing'],
    image: IMAGES.services.marketing,
    alt: 'Marketing team celebrating a successful digital campaign, representing digital marketing services',
  },
  {
    name: 'Content Creation',
    description:
      'Engage your target audience through professional social media content, video production and graphic design that reflects your brand.',
    bullets: ['Social Media Content', 'Video Production', 'Graphic Design'],
    image: IMAGES.services.content,
    alt: 'Creative designers working on a visual project, representing content creation services',
  },
  {
    name: 'Market Research',
    description:
      'Make informed business decisions through actionable market research, customer analysis, competitive analysis and industry trend analysis.',
    bullets: ['Customer Analysis', 'Competitive Analysis', 'Industry Trend Analysis'],
    image: IMAGES.services.research,
    alt: 'Two professionals reviewing business analytics on a laptop, representing market research services',
  },
];

export const VALUE_PROPS = [
  {
    title: 'Specialized Talent Sourcing',
    description:
      'Personalized talent sourcing aligned with your workforce and business requirements.',
  },
  {
    title: 'Personalized Recruitment Solutions',
    description:
      'Recruitment services tailored to organizational requirements and business objectives.',
  },
  {
    title: 'Flexible Workforce Solutions',
    description:
      'Permanent staffing, contract staffing and executive search services designed around different hiring needs.',
  },
  {
    title: 'Technology-Driven Perspective',
    description:
      'An approach that recognizes evolving technologies and specialized industry requirements.',
  },
  {
    title: 'Integrated Business Solutions',
    description:
      'Recruitment, digital marketing, content creation and market research services under one brand.',
  },
  {
    title: 'Client-Focused Approach',
    description:
      'Professional collaboration focused on understanding business requirements and delivering relevant solutions.',
  },
];

export const FAQS = [
  {
    q: 'What services does QGENZ DESIGN offer?',
    a: 'QGENZ DESIGN offers permanent staffing, contract staffing, executive search, digital marketing, content creation and market research services.',
  },
  {
    q: 'What talent sourcing solutions do you provide?',
    a: 'We provide permanent staffing, contract staffing and executive search tailored to your workforce requirements.',
  },
  {
    q: 'Can QGENZ DESIGN help businesses find leadership talent?',
    a: 'Yes. Our executive search services help businesses identify experienced leaders and senior-level professionals.',
  },
  {
    q: 'What is the difference between permanent and contract staffing?',
    a: 'Permanent staffing supports direct full-time hiring under your payroll, while contract staffing supports direct hiring for temporary and project-based roles.',
  },
  {
    q: 'Do you provide executive search services?',
    a: 'Yes. Our executive search services focus on identifying senior-level professionals and leadership talent aligned with business objectives.',
  },
  {
    q: 'Can QGENZ DESIGN help improve our digital presence?',
    a: 'Our digital marketing and content creation services support businesses through email marketing, social media marketing, content marketing, video production and graphic design.',
  },
  {
    q: 'What market research services are available?',
    a: 'Our market research services include customer analysis, competitive analysis and industry trend analysis.',
  },
  {
    q: 'How can I discuss my business requirements?',
    a: 'Submit your requirements through the website contact form to connect with the QGENZ DESIGN team.',
  },
];




