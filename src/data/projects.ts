import { ProjectItem } from '../types/portfolio';

export const CORE_PROJECTS: ProjectItem[] = [
  {
    id: 'meddelivery',
    title: 'MedDelivery',
    subtitle: 'Healthcare Logistics & Pharmacy Coordination Platform',
    categoryLabel: 'Healthcare Technology | Full-Stack Development',
    galleryGroup: 'Featured Projects',
    filterCategories: ['Full-Stack', 'Backend'],
    featured: true,
    summary:
      'A medicine delivery platform designed to connect patients with licensed pharmacies and simplify medicine ordering and pharmacy coordination through web and mobile applications.',
    problemStatement:
      'Patients often face delays locating licensed pharmacies with stocked prescriptions and coordinating reliable order fulfillment, while pharmacies need structured inventory and order verification workflows.',
    proposedSolution:
      'Built a unified platform connecting patient ordering workflows with pharmacy management tools, backed by a secure, modular Spring Boot API layer, caching, and containerized deployment.',
    systemArchitecture:
      'Client requests from mobile and web interfaces route through stateless JWT-authenticated Spring Boot REST endpoints. PostgreSQL handles transactional pharmacy, medicine, and order records, Redis supports fast caching and session/token operations, Firebase handles real-time messaging/notifications, and Docker standardizes deployment.',
    architectureNodes: [
      {
        layer: 'Client Layer',
        title: 'React Native Mobile & Web Clients',
        detail: 'Patient ordering flows and pharmacy management interfaces.',
      },
      {
        layer: 'Application API',
        title: 'Spring Boot + JWT Security',
        detail: 'Role-scoped RESTful endpoints, validation, and order state transitions.',
      },
      {
        layer: 'Data & Caching',
        title: 'PostgreSQL + Redis + Firebase',
        detail: 'Relational persistence, low-latency caching, and real-time event sync.',
      },
      {
        layer: 'Runtime',
        title: 'Dockerized Services',
        detail: 'Reproducible service containers for consistent environment parity.',
      },
    ],
    keyFeatures: [
      'Pharmacy management and onboarding workflows',
      'Medicine catalog and availability management',
      'Patient prescription and medicine ordering workflows',
      'Role-based JWT authentication and authorization',
      'Structured backend REST API architecture',
      'Pharmacy and delivery coordination tracking',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'React Native',
      'JWT Authentication',
      'Redis',
      'Firebase',
      'Docker',
    ],
    myContributions: [
      'Designed the core backend REST API architecture in Java and Spring Boot.',
      'Modeled relational PostgreSQL schemas for pharmacies, medicines, users, and orders.',
      'Implemented JWT authentication, role guards, and Redis integration.',
      'Collaborated on pharmacy-to-delivery coordination workflows and Docker setup.',
    ],
    visualKind: 'meddelivery',
    screenshotUrl: '',
    githubUrl: 'https://github.com/Samillah47',
    liveDemoUrl: '',
  },
  {
    id: 'ecotrace-rwanda',
    title: 'EcoTrace Rwanda',
    subtitle: 'Coffee Value-Chain Traceability Desktop Application',
    categoryLabel: 'Agricultural Technology | Code 1001 Program',
    galleryGroup: 'Featured Projects',
    filterCategories: ['Backend', 'Full-Stack'],
    featured: true,
    programBadge: 'Code 1001 Program',
    contextNote: 'Developed through the Code 1001 program.',
    summary:
      "A coffee traceability solution developed through the Code 1001 program to improve transparency in Rwanda's coffee value chain from farmers and cooperatives through washing stations and subsequent stages.",
    problemStatement:
      'Smallholder coffee supply chains rely on fragmented paper records, making it difficult for cooperatives and washing stations to trace cherry batches accurately across processing stages.',
    proposedSolution:
      'Created a desktop traceability system using Java Swing, JDBC, and SQLite paired with ZXing QR code generation so every coffee batch carries scannable provenance metadata.',
    systemArchitecture:
      'A Java Swing desktop interface communicates via a JDBC data-access layer with a local SQLite database for resilient offline-friendly record keeping, while ZXing encodes and decodes batch identifiers into printable QR codes.',
    architectureNodes: [
      {
        layer: 'Desktop UI',
        title: 'Java Swing Interface',
        detail: 'Forms for farmer registration, cooperative records, and batch logs.',
      },
      {
        layer: 'Traceability Core',
        title: 'ZXing QR Code Engine',
        detail: 'Generates and reads unique QR identifiers per coffee batch.',
      },
      {
        layer: 'Data Access',
        title: 'JDBC Layer',
        detail: 'Parameterized SQL queries bridging application models and storage.',
      },
      {
        layer: 'Storage',
        title: 'SQLite Database',
        detail: 'Lightweight embedded persistence for washing station records.',
      },
    ],
    keyFeatures: [
      'QR-based coffee batch traceability',
      'Farmer and cooperative profile records',
      'Coffee batch tracking across processing stages',
      'Washing station metadata management',
      'Structured traceability information reporting',
    ],
    technologies: ['Java', 'Java Swing', 'SQLite', 'JDBC', 'ZXing', 'QR Codes'],
    myContributions: [
      'Built relational SQLite schema and JDBC data-access operations.',
      'Integrated ZXing library to generate QR codes linked to coffee batch records.',
      'Implemented farmer, cooperative, and washing station management views.',
    ],
    visualKind: 'ecotrace',
    screenshotUrl: '',
    githubUrl: 'https://github.com/Samillah47',
    liveDemoUrl: '',
  },
  {
    id: 'link',
    title: 'LINK',
    subtitle: 'Multilingual AI Cross-Border Payment Concept',
    categoryLabel: 'Fintech | AI Innovation | Hackathon Project',
    galleryGroup: 'Hackathon & Innovation Projects',
    filterCategories: ['AI & Innovation', 'Full-Stack'],
    featured: true,
    programBadge: 'Hackathon Project',
    contextNote:
      'Hackathon innovation concept. Designed as a proof-of-concept prototype; live banking and mobile money integrations are conceptual and not commercially active.',
    summary:
      'An AI-powered cross-border payment concept developed during a hackathon to simplify financial transactions across African banking and mobile money ecosystems using natural language.',
    problemStatement:
      'Cross-border payments across fragmented African banking and mobile money networks often involve complex USSD codes, language barriers, and multi-step forms.',
    proposedSolution:
      'Prototyped a conversational interface powered by the Google Gemini API that interprets natural-language payment requests across multiple regional languages and maps them to structured transaction intents.',
    systemArchitecture:
      'User prompts in Kinyarwanda, Kiswahili, French, or English pass to an NLP intent-extraction layer powered by the Google Gemini API, converting conversational requests into structured recipient, amount, currency, and corridor parameters for conceptual mobile money and banking adapters.',
    architectureNodes: [
      {
        layer: 'Conversational Input',
        title: 'Multilingual User Interface',
        detail: 'Supports Kinyarwanda, Kiswahili, French, and English prompts.',
      },
      {
        layer: 'AI Layer',
        title: 'Google Gemini API Intent Parser',
        detail: 'Extracts structured payment intent, corridor, and confirmation steps.',
      },
      {
        layer: 'Integration Concept',
        title: 'Mobile Money & Banking Adapters',
        detail: 'Conceptual routing blueprint across regional payment rails.',
      },
    ],
    keyFeatures: [
      'Natural-language transaction request interpretation',
      'AI-powered payment intent extraction via Gemini API',
      'Multilingual support in Kinyarwanda, Kiswahili, French, and English',
      'Simplified payment confirmation UX concept',
      'Cross-border African payment interoperability concept',
    ],
    technologies: [
      'Google Gemini API',
      'AI Intent Recognition',
      'Natural Language Processing',
      'Multilingual Interaction',
      'Fintech Architecture Concepts',
    ],
    myContributions: [
      'Collaborated on system architecture and natural-language payment intent design.',
      'Structured prompt engineering and validation flows for multilingual requests.',
      'Designed the conceptual mapping between parsed intents and mobile money workflows.',
    ],
    visualKind: 'link',
    screenshotUrl: '',
    githubUrl: 'https://github.com/Samillah47',
    liveDemoUrl: '',
  },
  {
    id: 'parksphere',
    title: 'ParkSphere',
    subtitle: 'Distributed Parking Management System',
    categoryLabel: 'Academic Project | Full-Stack Development | Distributed Systems',
    galleryGroup: 'Academic Projects',
    filterCategories: ['Academic', 'Full-Stack', 'Backend'],
    programBadge: 'Academic Project',
    summary:
      'A distributed parking management system built using React, Spring Boot, RESTful APIs, and PostgreSQL, emphasizing clean MVC and DAO architectural separation.',
    problemStatement:
      'Manual parking lot tracking creates bottlenecks in slot allocation, access verification, session auditing, and operational reporting.',
    proposedSolution:
      'Engineered a structured full-stack system with a Spring Boot backend following MVC and DAO patterns, OTP-verified access, active session tracking, and downloadable PDF operational reports.',
    systemArchitecture:
      'A React frontend consumes Spring Boot REST controllers (MVC), which delegate business rules to service classes and persistence to explicit Data Access Objects (DAO) backed by PostgreSQL.',
    architectureNodes: [
      {
        layer: 'Frontend',
        title: 'React Web Client',
        detail: 'Slot monitoring, OTP verification screens, and report exports.',
      },
      {
        layer: 'Controller & Service',
        title: 'Spring Boot MVC REST API',
        detail: 'OTP authentication, session lifecycle rules, and PDF generation.',
      },
      {
        layer: 'Persistence',
        title: 'DAO Pattern + PostgreSQL',
        detail: 'Structured data access objects managing parking records and logs.',
      },
    ],
    keyFeatures: [
      'OTP-based user authentication flow',
      'Active parking session management and tracking',
      'Automated PDF reporting for parking records',
      'Clean Java MVC architectural separation',
      'Explicit DAO layer backed by PostgreSQL',
    ],
    technologies: ['React', 'Spring Boot', 'RESTful APIs', 'PostgreSQL', 'MVC', 'DAO'],
    myContributions: [
      'Architected Spring Boot REST endpoints using MVC and DAO separation.',
      'Implemented OTP verification, session state management, and PDF report generation.',
      'Designed PostgreSQL tables and integrated the React frontend.',
    ],
    visualKind: 'parksphere',
    screenshotUrl: '',
    githubUrl: 'https://github.com/Samillah47',
    liveDemoUrl: '',
  },
  {
    id: 'devops-deployment-system',
    title: 'DevOps Deployment System',
    subtitle: 'Containerized Hosting & Reverse-Proxy Routing Infrastructure',
    categoryLabel: 'DevOps | Infrastructure Engineering',
    galleryGroup: 'DevOps & Technical Projects',
    filterCategories: ['DevOps', 'Backend'],
    programBadge: 'Infrastructure Project',
    summary:
      'A practical deployment and infrastructure project focused on containerizing static and dynamic websites and configuring secure reverse-proxy traffic routing.',
    problemStatement:
      'Hosting multiple static and dynamic web applications on a single Linux host without isolation or automated HTTPS routing leads to port conflicts and fragile manual configuration.',
    proposedSolution:
      'Built a containerized deployment stack using Docker, Traefik, and Nginx on Linux with automated HTTPS routing, reverse-proxy rules, firewall hardening, and load-balancing configuration.',
    systemArchitecture:
      'Incoming HTTPS traffic passes through host firewall rules into Traefik, which terminates TLS and routes requests by host/path rules across containerized Nginx static sites and dynamic application services.',
    architectureNodes: [
      {
        layer: 'Edge & Security',
        title: 'Linux Firewall + HTTPS TLS',
        detail: 'Restricted inbound ports and encrypted HTTPS termination.',
      },
      {
        layer: 'Ingress Router',
        title: 'Traefik Reverse Proxy',
        detail: 'Dynamic service discovery, HTTPS routing, and load balancing.',
      },
      {
        layer: 'Workloads',
        title: 'Docker + Nginx Containers',
        detail: 'Isolated containers serving static builds and dynamic web apps.',
      },
    ],
    keyFeatures: [
      'Containerized static and dynamic website deployment',
      'Traefik reverse-proxy routing and service discovery',
      'Automated HTTPS routing and TLS configuration',
      'Nginx static asset serving and upstream proxying',
      'Linux firewall security rules and load balancing',
    ],
    technologies: [
      'Docker',
      'Traefik',
      'Nginx',
      'Linux',
      'HTTPS',
      'Firewall Configuration',
    ],
    myContributions: [
      'Wrote Dockerfiles and multi-service container definitions for web workloads.',
      'Configured Traefik reverse-proxy routing, HTTPS entrypoints, and load balancing.',
      'Hardened Linux host firewall rules and verified Nginx upstream behavior.',
    ],
    visualKind: 'devops',
    screenshotUrl: '',
    githubUrl: 'https://github.com/Samillah47',
    liveDemoUrl: '',
  },
  {
    id: 'securenet',
    title: 'SecureNet — Network Threat Detection System',
    subtitle: 'Machine Learning Anomaly Detection & Threat Monitoring',
    categoryLabel: 'Machine Learning | Network Security | Data Analytics',
    galleryGroup: 'Academic Projects',
    filterCategories: ['AI & Innovation', 'Academic'],
    programBadge: 'Technical Project',
    summary:
      'A machine-learning-based network threat detection project designed for real-time anomaly detection, supervised model evaluation, and network traffic monitoring.',
    problemStatement:
      'Traditional signature-based intrusion checks struggle to surface anomalous traffic patterns without structured feature preprocessing and comparative supervised classification.',
    proposedSolution:
      'Implemented and evaluated supervised ML pipelines using Random Forest, XGBoost, and LightGBM in Python, paired with interactive threat intelligence visualizations tracking classification performance.',
    systemArchitecture:
      'Raw network traffic features undergo cleaning and preprocessing in Python before training and benchmarking Random Forest, XGBoost, and LightGBM classifiers, surfacing accuracy, precision, recall, F1-score, and anomaly alerts in a monitoring view.',
    architectureNodes: [
      {
        layer: 'Data Pipeline',
        title: 'Feature Cleaning & Preprocessing',
        detail: 'Normalizes and prepares network flow attributes for classification.',
      },
      {
        layer: 'ML Models',
        title: 'Random Forest · XGBoost · LightGBM',
        detail: 'Supervised classification and comparative metric evaluation.',
      },
      {
        layer: 'Monitoring UI',
        title: 'Threat Intelligence Dashboard',
        detail: 'Visualizes anomaly detections and precision/recall/F1 metrics.',
      },
    ],
    keyFeatures: [
      'Supervised network anomaly detection pipeline',
      'Comparative modeling with Random Forest, XGBoost, and LightGBM',
      'Rigorous evaluation using accuracy, precision, recall, and F1-score',
      'Interactive threat intelligence and traffic visualization views',
    ],
    technologies: [
      'Python',
      'Random Forest',
      'XGBoost',
      'LightGBM',
      'Data Visualization',
    ],
    myContributions: [
      'Preprocessed network security datasets and engineered classification features.',
      'Trained and evaluated Random Forest, XGBoost, and LightGBM models.',
      'Built threat intelligence visualizations to interpret model outputs.',
    ],
    visualKind: 'securenet',
    screenshotUrl: '',
    githubUrl: 'https://github.com/Samillah47',
    liveDemoUrl: '',
  },
];

/**
 * EXPANDABLE GALLERY DATA
 * Add additional university assignments, group projects, bootcamp builds,
 * or independent experiments to `MORE_PROJECTS` below. They will automatically
 * appear in the expandable "More Projects & Experiments" section and integrate
 * with category filtering and case-study modals.
 */
export const MORE_PROJECTS: ProjectItem[] = [];
