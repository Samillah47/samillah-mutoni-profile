import {
  EducationItem,
  ExperienceItem,
  StrengthItem,
} from '../types/portfolio';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ace-solutions',
    organization: 'ACE Solutions Ltd',
    role: 'Software Engineering / Software Development Intern',
    type: 'Internship Experience',
    location: 'Rwanda',
    summary:
      'Contributed across backend and frontend layers to deliver a production-oriented full-stack web application in an Agile engineering team.',
    highlights: [
      'Contributed to developing a full-stack web application',
      'Developed backend services using Django and Django REST Framework',
      'Built frontend components using React and TypeScript',
      'Designed and consumed RESTful APIs',
      'Implemented state management using Zustand',
      'Used TanStack Query for server-state management',
      'Built responsive interfaces using Tailwind CSS',
      'Integrated PostgreSQL for relational data storage',
      'Integrated Amazon S3 for documents, images, and file assets',
      'Used Swagger/OpenAPI for API documentation and testing',
      'Collaborated in an Agile environment',
    ],
    technologies: [
      'Django',
      'Django REST Framework',
      'React',
      'TypeScript',
      'Zustand',
      'TanStack Query',
      'Tailwind CSS',
      'PostgreSQL',
      'Amazon S3',
      'Swagger/OpenAPI',
    ],
  },
  {
    id: 'igire-shecancode',
    organization: 'IGIRE / SheCanCODE',
    role: 'Advanced Backend Web Development',
    type: 'Technical Training Program',
    location: 'Rwanda',
    summary:
      'Completed intensive hands-on backend engineering training focused on enterprise Java architectures, relational persistence, API design, and deployment.',
    highlights: [
      'Java programming and object-oriented backend architecture',
      'Spring Boot application development and service layering',
      'Relational database management and schema design',
      'REST API development, validation, and testing',
      'DevOps workflows and containerized deployment fundamentals',
    ],
    technologies: ['Java', 'Spring Boot', 'Databases', 'REST APIs', 'DevOps'],
  },
  {
    id: 'code-1001',
    organization: 'Code 1001 Program',
    role: 'Software Innovation Participant',
    type: 'Innovation Program',
    location: 'Rwanda',
    summary:
      'Participated in the Code 1001 program, applying software engineering principles to design and build EcoTrace Rwanda for agricultural supply-chain transparency.',
    highlights: [
      "Built EcoTrace Rwanda to address traceability gaps in Rwanda's coffee value chain",
      'Implemented QR-enabled batch tracking connecting farmers, cooperatives, and washing stations',
    ],
    technologies: ['Java', 'Java Swing', 'SQLite', 'JDBC', 'ZXing'],
    relatedProjectId: 'ecotrace-rwanda',
    relatedProjectLabel: 'View EcoTrace Rwanda Case Study',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'auca',
    degree: 'Bachelor in Software Engineering',
    institution: 'Adventist University of Central Africa (AUCA)',
    location: 'Kigali, Rwanda',
    graduated: 'November 2026',
    coursework: [
      'Data Structures',
      'Algorithms',
      'Software Design',
      'Web Development',
      'Databases',
      'Object-Oriented Programming',
    ],
  },
  {
    id: 'appega',
    degree: 'High School Diploma in Networking',
    institution: 'APPEGA Gahengeri TVET School',
    location: 'Rwamagana, Rwanda',
    graduated: 'August 2022',
  },
];

export const STRENGTHS: StrengthItem[] = [
  {
    id: 'backend-problem-solving',
    title: 'Backend-Focused Problem Solving',
    description:
      'Breaking complex business requirements into clean data models, predictable APIs, and reliable server workflows.',
  },
  {
    id: 'adaptability',
    title: 'Adaptability',
    description:
      'Comfortable moving across Java/Spring Boot, Python/Django, TypeScript/React, and Linux infrastructure environments.',
  },
  {
    id: 'quick-learning',
    title: 'Quick Learning',
    description:
      'Proven ability to pick up new frameworks, tools, and architectural patterns rapidly across internships and bootcamps.',
  },
  {
    id: 'attention-to-detail',
    title: 'Attention to Detail',
    description:
      'Careful focus on schema integrity, edge-case validation, API documentation, and maintainable code structure.',
  },
  {
    id: 'team-collaboration',
    title: 'Team Collaboration',
    description:
      'Experienced working within Agile development workflows, coordinating cleanly across frontend, backend, and product needs.',
  },
  {
    id: 'communication',
    title: 'Communication',
    description:
      'Translating technical constraints, API contracts, and system behavior clearly for teammates and stakeholders.',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning',
    description:
      'Actively strengthening foundations in backend architecture, networking, DevOps, and applied AI tools.',
  },
];
