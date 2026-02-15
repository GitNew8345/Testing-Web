
import { Project, Service, PRD } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Dashboard',
    description: 'A real-time analytics suite for global retail brands, featuring multi-region data visualization and predictive inventory scaling.',
    image: 'https://picsum.photos/seed/dash/800/600',
    tags: ['React', 'D3.js', 'Node.js'],
    link: '#'
  },
  {
    id: '2',
    title: 'HealthTrack App',
    description: 'A mobile-first health monitoring application with AI-driven personalized routine suggestions and wearable device synchronization.',
    image: 'https://picsum.photos/seed/health/800/600',
    tags: ['TypeScript', 'Tailwind', 'Gemini API'],
    link: '#'
  },
  {
    id: '3',
    title: 'LegalTech Automation',
    description: 'Document processing automation tool that leverages LLMs to summarize complex contracts and highlight risk factors.',
    image: 'https://picsum.photos/seed/legal/800/600',
    tags: ['Python', 'PostgreSQL', 'Next.js'],
    link: '#'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Full-Stack Web Dev',
    description: 'Building scalable, high-performance web applications from ground up using modern frameworks like React and Node.js.',
    icon: 'fa-code'
  },
  {
    id: 's2',
    title: 'UI/UX Engineering',
    description: 'Crafting pixel-perfect, accessible, and highly responsive user interfaces that delight and convert customers.',
    icon: 'fa-layer-group'
  },
  {
    id: 's3',
    title: 'AI Integration',
    description: 'Augmenting business processes by integrating Gemini and other generative AI models for intelligent automation.',
    icon: 'fa-brain'
  }
];

export const PORTFOLIO_PRD: PRD = {
  overview: 'A sleek, personal portfolio landing page designed for a freelance software developer to showcase expertise and capture leads.',
  targetUsers: [
    'Potential clients (startup founders, project managers)',
    'Hiring managers looking for contract developers',
    'Tech recruiters seeking specific skill sets'
  ],
  problemStatement: 'Potential clients need a quick, friction-less way to understand a developer’s services, past work quality, and availability without navigating complex multi-page sites.',
  goals: [
    'Establish immediate professional credibility',
    'Clearly communicate value proposition and services',
    'Showcase high-quality work through selected case studies',
    'Provide a direct, high-conversion contact mechanism'
  ],
  keyFeatures: [
    'Hero section with clear tagline and personal branding',
    'Service cards explaining core competencies',
    'Project showcase with tags and visual previews',
    'Interactive contact form with validation'
  ],
  userStories: [
    'As a busy founder, I want to see a developer\'s stack immediately so I can decide if they fit my tech needs.',
    'As a project manager, I want to see examples of previous work to assess code quality and design aesthetic.',
    'As a lead, I want a simple form to inquire about availability without switching to my email client.'
  ],
  scopeIn: [
    'Responsive single-page landing layout',
    'Service overview section',
    'Project gallery (2-3 items)',
    'Contact form section',
    'Navigation menu'
  ],
  scopeOut: [
    'Full blog or CMS integration',
    'User authentication or client portal',
    'Complex multi-step project booking system'
  ]
};
