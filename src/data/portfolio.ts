/**
 * Single source of truth for the portfolio.
 * Edit values here to update the website — no component edits required.
 * Facts are sourced from the supplied resume and public GitHub repositories.
 */

export type SkillLevel = 'core' | 'practical' | 'developing'
export type ProjectStatus = 'Complete' | 'In progress' | 'Prototype' | 'Research prototype'
export type ProjectCategory =
  | 'Full Stack'
  | 'Backend'
  | 'AI & Machine Learning'
  | 'Computer Vision'
  | 'Research'
  | 'Hackathons'

export interface Skill {
  name: string
  level: SkillLevel
}

export interface SkillGroup {
  title: string
  description: string
  icon: 'code' | 'server' | 'layout' | 'database' | 'ai' | 'book' | 'tools'
  skills: Skill[]
}

export interface Project {
  id: string
  title: string
  subtitle: string
  year: string
  status: ProjectStatus
  team?: boolean
  featured?: boolean
  categories: ProjectCategory[]
  cover: string
  coverAlt: string
  summary: string
  problem: string
  solution: string
  architecture: string
  features: string[]
  planned?: string[]
  technologies: string[]
  outcome: string
  github?: string
  live?: string
  note?: string
}

export interface Education {
  school: string
  degree: string
  period: string
  score: string
  location: string
  kind: 'university' | 'school'
}

export interface Achievement {
  title: string
  organisation: string
  year: string
  description: string
  icon: 'trophy' | 'award' | 'medal' | 'badge'
}

export interface Leadership {
  organisation: string
  role: string
  period: string
  description: string
  icon: 'rocket' | 'heart'
}

export interface ResearchItem {
  title: string
  type: string
  status: string
  summary: string
  approach: string[]
  contribution: string
  recognition: string
  link?: string
  note?: string
}

export interface Personal {
  name: string
  initials: string
  location: string
  roles: string[]
  tagline: string
  intro: string
  availability: string | null
  resume: string
}

export interface Links {
  github: string
  linkedin: string
  email: string
  maps: string
}

export interface Contact {
  email: string
  showPhone: boolean
  phone: string
  message: string
}

export const portfolio: {
  personal: Personal
  links: Links
  contact: Contact
  stats: { value: number; suffix: string; label: string; decimals?: number }[]
  education: Education[]
  skillGroups: SkillGroup[]
  projects: Project[]
  achievements: Achievement[]
  leadership: Leadership[]
  research: ResearchItem[]
  buildAreas: { title: string; description: string; tech: string[]; icon: string }[]
} = {
  personal: {
    name: 'Samarth Darak',
    initials: 'SD',
    location: 'Pune, Maharashtra, India',
    roles: ['Software Engineer', 'Backend Developer', 'Full-Stack Developer', 'Applied AI Enthusiast'],
    tagline: 'Building intelligent applications and scalable software solutions.',
    intro:
      'I am a Computer Engineering student at VIT Pune who enjoys turning complex problems into practical software. I work across backend systems, full-stack applications and applied AI — from computer-vision prototypes to research-driven tools. I learn by building, and I care about code that holds up beyond the demo.',
    availability: 'Open to internship & full-time opportunities',
    resume: './assets/resume/Samarth-Darak-Resume.pdf',
  },

  links: {
    github: 'https://github.com/samarthdarak24-cpu',
    linkedin: 'https://linkedin.com/in/samarth-darak',
    email: 'daraksamarth00@gmail.com',
    maps: 'https://maps.google.com/?q=Pune,Maharashtra,India',
  },

  contact: {
    email: 'daraksamarth00@gmail.com',
    showPhone: false, // Enable after you decide to publish your number.
    phone: '+91 9322449155',
    message: "Have an opportunity, an interesting idea, or a project in mind? Let's connect.",
  },

  stats: [
    { value: 9, suffix: '', label: 'Projects' },
    { value: 4, suffix: '', label: 'Recognitions' },
    { value: 2, suffix: '', label: 'Leadership roles' },
    { value: 8.8, suffix: '/10', label: 'CGPA', decimals: 1 },
  ],

  education: [
    {
      school: 'Vishwakarma Institute of Technology (VIT), Pune',
      degree: 'B.Tech in Computer Engineering',
      period: 'Sep 2024 — Present',
      score: 'CGPA 8.8/10',
      location: 'Pune, Maharashtra',
      kind: 'university',
    },
    {
      school: 'Vasant College, Kaij',
      degree: 'Class XII',
      period: '2023',
      score: '82.67%',
      location: 'Kaij, Maharashtra',
      kind: 'school',
    },
    {
      school: 'Swami Vivekanand Vidya Mandir, Kaij',
      degree: 'Class X',
      period: '2021',
      score: '95.20%',
      location: 'Kaij, Maharashtra',
      kind: 'school',
    },
  ],

  skillGroups: [
    {
      title: 'Programming Languages',
      description: 'Foundations used across coursework and projects.',
      icon: 'code',
      skills: [
        { name: 'Java', level: 'core' },
        { name: 'C++', level: 'core' },
        { name: 'Python', level: 'core' },
        { name: 'JavaScript', level: 'core' },
        { name: 'SQL', level: 'core' },
      ],
    },
    {
      title: 'Backend Development',
      description: 'APIs, services and secure application layers.',
      icon: 'server',
      skills: [
        { name: 'Spring Boot', level: 'core' },
        { name: 'Spring MVC', level: 'core' },
        { name: 'Spring Security', level: 'core' },
        { name: 'Express.js', level: 'practical' },
        { name: 'REST APIs', level: 'core' },
      ],
    },
    {
      title: 'Frontend Development',
      description: 'Interfaces built for clarity and responsiveness.',
      icon: 'layout',
      skills: [
        { name: 'React.js', level: 'core' },
        { name: 'HTML5', level: 'core' },
        { name: 'CSS3', level: 'core' },
        { name: 'Bootstrap', level: 'practical' },
        { name: 'Tailwind CSS', level: 'practical' },
      ],
    },
    {
      title: 'Databases',
      description: 'Relational and document data modelling.',
      icon: 'database',
      skills: [
        { name: 'MySQL', level: 'core' },
        { name: 'PostgreSQL', level: 'practical' },
        { name: 'MongoDB', level: 'practical' },
      ],
    },
    {
      title: 'AI, ML & Computer Vision',
      description: 'Practical vision work and actively developing AI skills.',
      icon: 'ai',
      skills: [
        { name: 'MediaPipe', level: 'practical' },
        { name: 'Three.js', level: 'practical' },
        { name: 'LLM APIs', level: 'developing' },
        { name: 'Prompt Engineering', level: 'developing' },
        { name: 'Embeddings', level: 'developing' },
        { name: 'Vector Search', level: 'developing' },
        { name: 'pgvector', level: 'developing' },
        { name: 'LangChain', level: 'developing' },
      ],
    },
    {
      title: 'Core Computer Science',
      description: 'CS fundamentals that inform design decisions.',
      icon: 'book',
      skills: [
        { name: 'Data Structures & Algorithms', level: 'core' },
        { name: 'Object-Oriented Programming', level: 'core' },
        { name: 'Database Management Systems', level: 'core' },
        { name: 'Operating Systems', level: 'core' },
        { name: 'Computer Networks', level: 'core' },
      ],
    },
    {
      title: 'Development Tools',
      description: 'Everyday workflow and container tooling.',
      icon: 'tools',
      skills: [
        { name: 'Git', level: 'core' },
        { name: 'GitHub', level: 'core' },
        { name: 'Docker', level: 'developing' },
      ],
    },
  ],

  buildAreas: [
    {
      title: 'Backend Engineering',
      description: 'REST services, authentication and data modelling with Java, Spring and relational databases.',
      tech: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL'],
      icon: 'server',
    },
    {
      title: 'Full-Stack Web Development',
      description: 'End-to-end products with considered front ends and dependable APIs.',
      tech: ['React.js', 'TypeScript', 'Express.js', 'MongoDB'],
      icon: 'layout',
    },
    {
      title: 'AI-Powered Applications',
      description: 'Applying embeddings, retrieval and language models to useful product workflows.',
      tech: ['LLM APIs', 'Embeddings', 'LangChain', 'pgvector'],
      icon: 'sparkles',
    },
    {
      title: 'Computer Vision & 3D Experiences',
      description: 'Real-time landmark detection and 3D visualisation for interactive experiences.',
      tech: ['MediaPipe', 'Three.js', 'TensorFlow.js'],
      icon: 'eye',
    },
    {
      title: 'Research & Innovation',
      description: 'Exploring practical research questions through prototypes and documented experiments.',
      tech: ['OpenCV', 'Python', 'Documentation'],
      icon: 'flask',
    },
  ],

  projects: [
    {
      id: 'jewelfit-3d',
      title: 'JewelFit 3D',
      subtitle: 'AI-Powered Virtual Jewelry Try-On System',
      year: '2026',
      status: 'Complete',
      featured: true,
      categories: ['Computer Vision', 'AI & Machine Learning', 'Research'],
      cover: './assets/projects/jewelfit-cover.svg',
      coverAlt: 'Illustrative cover showing a face landmark mesh with a jewellery overlay',
      summary: 'A real-time virtual try-on system that places and renders jewellery using facial landmarks and 3D graphics.',
      problem:
        'Online jewellery shopping gives buyers little sense of fit or appearance before purchase. The project explores a browser-based way to preview pieces on a face.',
      solution:
        'A web application that detects facial landmarks from a camera feed or photo, maps jewellery anchors to those landmarks, and renders 3D pieces over the result.',
      architecture:
        'React / Next.js front end with TypeScript, MediaPipe Face Mesh for landmark detection, Three.js for 3D rendering, and an Express REST API with Prisma-backed product data. Docker Compose runs the web and API services together.',
      features: [
        'Real-time facial landmark detection',
        'Live camera and photo try-on modes',
        'Jewellery positioning on ears, nose and neck',
        'Three.js 3D viewer with lighting',
        'Multiple jewellery categories',
        'Snapshot capture and product browsing',
      ],
      planned: ['Advanced AR mode enhancements', 'E-commerce integration', 'Native mobile applications'],
      technologies: ['React / Next.js', 'TypeScript', 'MediaPipe', 'Three.js', 'TensorFlow.js', 'Express.js', 'PostgreSQL', 'Docker'],
      outcome:
        'Research published by the Department of Computer Engineering, VIT Pune, and recipient of the Best Paper Presentation Award.',
      github: 'https://github.com/samarthdarak24-cpu/virtuall-jwellery-',
    },
    {
      id: 'trustdrive',
      title: 'TrustDrive',
      subtitle: 'AI-Powered Vehicle History Passport',
      year: '2026',
      status: 'Prototype',
      team: true,
      featured: true,
      categories: ['Full Stack', 'AI & Machine Learning', 'Hackathons'],
      cover: './assets/projects/trustdrive-cover.svg',
      coverAlt: 'Illustrative cover showing a vehicle outline, verification shield and data cards',
      summary: 'A used-vehicle verification platform with buyer and seller views, evidence-backed checks and a 3D inspection layer.',
      problem:
        'Used-vehicle buyers often cannot see a reliable, consolidated history of a vehicle before making a decision.',
      solution:
        'A role-based portal where sellers register vehicles and upload records, while buyers investigate history, fraud indicators and trust signals in one place.',
      architecture:
        'Next.js 14 App Router with REST endpoints and role-based access, a FastAPI intelligence service for OCR and detection models, a shared SQLite store, and React Three Fiber components for 3D inspection.',
      features: [
        'Buyer and seller dashboards',
        'Document OCR adapters with evidence tracking',
        'Mileage anomaly and fraud-detection signals',
        'Trust scoring with cited evidence',
        '3D vehicle damage inspection',
        'PDF verification reports and QR sharing',
      ],
      technologies: ['Next.js', 'TypeScript', 'FastAPI', 'React Three Fiber', 'OCR', 'YOLO', 'XGBoost', 'SQLite'],
      outcome: 'A running team prototype with documented architecture and demo workflows.',
      github: 'https://github.com/samarthdarak24-cpu/we-duo',
      note: 'Team hackathon project. Individual responsibilities are not claimed here.',
    },
    {
      id: 'farmlink',
      title: 'Farmlink',
      subtitle: 'Farmer-to-Buyer Digital Marketplace',
      year: '2025',
      status: 'Prototype',
      team: true,
      categories: ['Full Stack', 'Hackathons'],
      cover: './assets/projects/farmlink-cover.svg',
      coverAlt: 'Illustrative cover showing farmland rows connected to marketplace nodes',
      summary: 'A digital marketplace concept that connects farmers directly with buyers for more transparent agricultural trade.',
      problem:
        'Farmers and buyers are separated by intermediaries, which can obscure pricing and slow down the supply chain.',
      solution:
        'A marketplace with listings, requests, negotiation, order tracking and real-time communication between farmers and buyers.',
      architecture:
        'Next.js / React and TypeScript front end, Node.js + Express services, MongoDB, Redis for real-time state, Socket.IO, a Python AI service and Docker deployment configuration.',
      features: [
        'Product listings and buyer carts',
        'RFQ, negotiation and contract flows',
        'Order and logistics tracking',
        'Buyer and seller dashboards',
        'Real-time messaging',
        'Payments, reviews and rating models',
      ],
      technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'Python', 'Docker'],
      outcome: 'Winner — MVPM Heera Software Startup Hackathon and Innovation Challenge.',
      github: 'https://github.com/samarthdarak24-cpu/Farmlink',
      note: 'Team hackathon project. Individual responsibilities are not claimed here.',
    },
    {
      id: 'docutrace',
      title: 'DocuTrace',
      subtitle: 'Intelligent Document Verification',
      year: '2025',
      status: 'Complete',
      categories: ['Backend', 'Full Stack'],
      cover: './assets/projects/docutrace-cover.svg',
      coverAlt: 'Illustrative cover showing stacked documents, hash lines and a magnifier',
      summary: 'A deterministic document verification and similarity system built on algorithms implemented from first principles.',
      problem:
        'Document verification tools can be opaque; it is often unclear why a document was flagged as duplicate or inconsistent.',
      solution:
        'A local pipeline that extracts, normalises, fingerprints and compares documents, then explains the exact rule or measurement behind each result.',
      architecture:
        'FastAPI with SQLAlchemy and SQLite on the backend, a React + TypeScript + Vite frontend, a 13-stage processing pipeline and 14 data-structures and algorithms modules implemented in Python.',
      features: [
        'PDF, DOCX and image text extraction with optional OCR',
        'Field detection with KMP and Rabin–Karp',
        'Rule-based template validation',
        'SHA-256 file and normalised-text fingerprints',
        'Staged duplicate detection: hash → Jaccard → LCS → edit distance',
        'PDF and JSON reports with raw measurements',
      ],
      technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'React', 'TypeScript', 'SQLite', 'Docker'],
      outcome: 'A complete local system with documented architecture and 309 automated tests noted in the repository.',
      github: 'https://github.com/samarthdarak24-cpu/document-verification',
    },
    {
      id: 'ai-job-agent',
      title: 'AI Job Agent on Telegram',
      subtitle: 'Intelligent Job Discovery Assistant',
      year: '2026',
      status: 'In progress',
      categories: ['AI & Machine Learning', 'Backend'],
      cover: './assets/projects/ai-job-agent-cover.svg',
      coverAlt: 'Illustrative cover showing chat bubbles, ranking bars and an AI spark',
      summary: 'A Python assistant that collects public job listings, removes duplicates and ranks roles against a candidate profile.',
      problem:
        'Job searches produce repeated and loosely relevant listings, making it hard to focus on roles that actually fit a candidate.',
      solution:
        'A chat-based agent that gathers public listings, de-duplicates them, ranks them by embedding similarity and delivers the best matches through Telegram.',
      architecture:
        'Python services for collection and ranking, embedding-based similarity, an LLM API for tailored resume bullets, PostgreSQL with pgvector for storage and similarity search, and a Telegram bot for delivery.',
      features: [
        'Automated collection from public job sources',
        'Duplicate-opportunity detection',
        'Embedding-based relevance ranking',
        'LLM-generated resume bullet suggestions',
        'Telegram delivery of top matches',
      ],
      planned: ['Docker deployment', 'Expanded documentation'],
      technologies: ['Python', 'LLM APIs', 'Embeddings', 'PostgreSQL', 'pgvector', 'Telegram Bot API'],
      outcome: 'Under active development. No completed deployment is claimed.',
    },
    {
      id: 'ghost-job-detector',
      title: 'Ghost Job Detector API',
      subtitle: 'Job Posting Credibility Scoring Service',
      year: '2026',
      status: 'In progress',
      categories: ['Backend', 'AI & Machine Learning'],
      cover: './assets/projects/ghost-job-detector-cover.svg',
      coverAlt: 'Illustrative cover showing a faded job card and signal rings',
      summary: 'A Spring Boot API designed to score job postings for signs of being stale, duplicated or fake.',
      problem:
        'Candidates waste time on job advertisements that are outdated, repeated or missing basic company information.',
      solution:
        'A REST service that applies transparent, rule-based signals to produce a credibility score for each posting.',
      architecture:
        'Spring Boot REST API with Spring Security JWT authentication, PostgreSQL persistence, and a design that leaves room for an ML classifier and a separate review dashboard.',
      features: [
        'Posting-age signals',
        'Duplicate-description detection',
        'Missing company information checks',
        'Job credibility scoring',
        'PostgreSQL integration',
        'JWT authentication with Spring Security',
      ],
      planned: ['ML-based classification', 'React review dashboard'],
      technologies: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'JWT'],
      outcome: 'Under active development. Planned ML and dashboard work is not presented as implemented.',
    },
    {
      id: 'gridheal',
      title: 'GridHeal',
      subtitle: 'Self-Healing Renewable Energy Grid',
      year: '2025',
      status: 'Prototype',
      categories: ['AI & Machine Learning', 'Hackathons'],
      cover: './assets/projects/gridheal-cover.svg',
      coverAlt: 'Illustrative cover showing renewable energy nodes and a pulse line',
      summary: 'A renewable-energy grid simulation exploring detect → predict → reallocate → recover workflows.',
      problem:
        'Renewable grids need ways to reason about faults, forecasts and recovery before real-world deployment.',
      solution:
        'A simulation prototype that models generation, demand, batteries, EVs and faults, then evaluates recovery decisions.',
      architecture:
        'A Vite front end with a Python FastAPI backend containing fault, forecast, optimizer, verifier and executor modules, plus simulation components for solar, battery, EV, demand and network behaviour.',
      features: [
        'Fault injection and detection modules',
        'Forecasting and optimisation engines',
        'Recovery verification and execution flow',
        'Solar, battery, EV and demand simulation',
        'Weather support and benchmark runner',
      ],
      technologies: ['Python', 'FastAPI', 'React', 'Vite', 'Simulation', 'Docker'],
      outcome: 'A documented working prototype. It is not presented as a deployed production grid system.',
      github: 'https://github.com/samarthdarak24-cpu/energy-simulation',
    },
    {
      id: 'kolam-ai',
      title: 'Kolam-AI',
      subtitle: 'Traditional Pattern Recognition & Generation',
      year: '2025',
      status: 'Research prototype',
      categories: ['Research', 'Computer Vision'],
      cover: './assets/projects/kolam-cover.svg',
      coverAlt: 'Illustrative cover showing a symmetric dotted Kolam-style pattern',
      summary: 'A computer-vision and web prototype for analysing, classifying and generating traditional Kolam patterns.',
      problem:
        'Traditional Kolam / Rangoli patterns are rich in geometry but difficult to catalogue, analyse and reproduce digitally.',
      solution:
        'An experimental pipeline for pattern recognition, structure analysis and generation, paired with a MERN-based interface for exploration.',
      architecture:
        'Python with OpenCV and TensorFlow for pattern analysis, an Express + Node.js service, React front end and MongoDB storage.',
      features: [
        'Pattern recognition and classification experiments',
        'Symmetry and structure analysis',
        'Similarity search across a pattern database',
        'Generation and restoration concepts',
        'Web interface for exploration',
      ],
      technologies: ['Python', 'OpenCV', 'TensorFlow', 'React', 'Node.js', 'MongoDB'],
      outcome: 'Research prototype. Conference acceptance and publication status have not been verified.',
      github: 'https://github.com/samarthdarak24-cpu/kolam-design',
      note: 'Academic status is intentionally unconfirmed pending documentation from you.',
    },
    {
      id: 'razorpay-commerce',
      title: 'Razorpay Commerce',
      subtitle: 'Full-Stack E-Commerce Platform',
      year: '2025',
      status: 'Complete',
      categories: ['Full Stack', 'Backend'],
      cover: './assets/projects/razorpay-cover.svg',
      coverAlt: 'Illustrative cover showing a checkout card and payment flow',
      summary: 'A Java Spring Boot and React commerce platform with secure checkout and order workflows.',
      problem:
        'A commerce backend needs more than a cart: authentication, roles, inventory, payments and order states all have to work together.',
      solution:
        'A full-stack application implementing catalog, cart, checkout, payment verification and order management behind a secure API.',
      architecture:
        'Spring Boot REST API with Spring Security and JWT, MySQL persistence, React front end and Razorpay payment integration.',
      features: [
        'JWT authentication and role-based authorisation',
        'Product catalog and inventory management',
        'Shopping cart and secure checkout',
        'Razorpay payment verification',
        'Order and address management',
        'Coupons, reviews and analytics endpoints',
      ],
      technologies: ['Java', 'Spring Boot', 'Spring Security', 'React', 'MySQL', 'Razorpay'],
      outcome: 'A complete full-stack implementation documented in the repository.',
      github: 'https://github.com/samarthdarak24-cpu/Razorpay',
    },
  ],

  achievements: [
    {
      title: 'Winner — ISIH 2026',
      organisation: 'VIT Pune',
      year: '2026',
      description: 'Winner at ISIH 2026, VIT Pune.',
      icon: 'trophy',
    },
    {
      title: 'Winner — MVPM Heera Hackathon',
      organisation: 'MVPM Heera Software Startup Hackathon & Innovation Challenge',
      year: '2025',
      description: 'Winner for Farmlink, a digital marketplace connecting farmers directly with buyers.',
      icon: 'award',
    },
    {
      title: 'Best Paper Presentation Award',
      organisation: 'Real-Time Augmented Reality Jewelry Try-On System',
      year: '2026',
      description: 'Awarded for the research work on the real-time AR jewellery try-on system.',
      icon: 'medal',
    },
    {
      title: 'Research Publication Recognition',
      organisation: 'Department of Computer Engineering, VIT Pune',
      year: '2026',
      description: 'Research publication for the Real-Time Augmented Reality Jewelry Try-On System.',
      icon: 'badge',
    },
  ],

  leadership: [
    {
      organisation: 'Entrepreneurship Development Cell (EDC), VIT Pune',
      role: 'Startup Domain Coordinator',
      period: '2025 — Present',
      description:
        'Organised startup events, innovation workshops and entrepreneurship awareness programmes, working with student founders and industry mentors.',
      icon: 'rocket',
    },
    {
      organisation: 'Social Welfare Development Committee, VIT Pune',
      role: 'Social Activity Coordinator',
      period: '2025 — Present',
      description:
        'Coordinated social welfare initiatives, community outreach programmes and student engagement activities.',
      icon: 'heart',
    },
  ],

  research: [
    {
      title: 'Real-Time Augmented Reality Jewelry Try-On System',
      type: 'Computer Vision · Applied Research',
      status: 'Published by the Department of Computer Engineering, VIT Pune',
      summary:
        'A dual-mode virtual try-on study exploring how facial landmark detection and 3D rendering can make online jewellery evaluation more interactive.',
      approach: [
        'MediaPipe Face Mesh for real-time facial landmark detection',
        'Three.js for 3D jewellery rendering and lighting',
        'React-based interface with camera and photo try-on flows',
        'Anchoring and coordinate mapping between landmarks and jewellery models',
      ],
      contribution:
        'A practical pipeline combining 2D landmark tracking with 3D product visualisation inside a browser-based application.',
      recognition: 'Best Paper Presentation Award; research publication recognised by the Department of Computer Engineering, VIT Pune.',
      link: 'https://github.com/samarthdarak24-cpu/virtuall-jwellery-',
      note: 'Paper PDF not supplied yet — add it to public/assets/research/ and link it here when available.',
    },
    {
      title: 'Kolam-AI',
      type: 'Pattern Recognition · Cultural Heritage',
      status: 'Research prototype — conference status unverified',
      summary:
        'An ongoing exploration of computer vision and generation techniques for traditional Kolam / Rangoli patterns.',
      approach: [
        'OpenCV and TensorFlow for pattern analysis',
        'Symmetry and structure extraction experiments',
        'Similarity detection across a pattern dataset',
        'Web interface for dataset exploration',
      ],
      contribution: 'An experimental pipeline and interface for documenting and generating traditional patterns.',
      recognition: 'No publication or conference acceptance is claimed until documentation is supplied.',
      link: 'https://github.com/samarthdarak24-cpu/kolam-design',
    },
  ],
}
