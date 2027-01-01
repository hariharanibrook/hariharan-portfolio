import {
  Code2,
  Database,
  Globe2,
  Layers3,
  Smartphone,
  Workflow,
} from 'lucide-react';

export const profile = {
  name: 'Hariharan V',
  role: 'Full Stack Developer',
  tagline: 'Web, Mobile & Desktop Engineering',
  location: 'India',
  email: 'harivengatesan74@gmail.com',
  phone: '+91 76391 10331',
  linkedin: 'https://www.linkedin.com/in/hariharan-vengatesan',
  resumeUrl: `${import.meta.env.BASE_URL}Hariharan-Resume.pdf`,
  summary:
    'Full Stack Developer experienced in building scalable web and mobile applications using React.js, Flutter (Android & iOS), and Node.js. Skilled in frontend architecture, workflow automation (n8n), e-learning solutions, and performance optimization.',
};

export const education = [
  {
    degree: "Master's Degree",
    title: 'MCA · CGPA 8.70',
    institution: 'Nehru College of Management, Coimbatore',
    period: '2020 — 2022',
  },
  {
    degree: "Bachelor's Degree",
    title: 'BCA · CGPA 7.20',
    institution: 'AVVM Sri Pushpam College, Thanjavur',
    period: '2017 — 2020',
  },
];

export const philosophy = [
  {
    index: '01',
    title: 'Clean, Scalable Architecture',
    description:
      'Designing maintainable frontend and backend systems that stay predictable as product requirements grow.',
  },
  {
    index: '02',
    title: 'Performance & Reliability',
    description:
      'Focused on debugging, database query optimization, offline-first mobile sync, and responsive UI execution.',
  },
  {
    index: '03',
    title: 'Cross-Functional Craft',
    description:
      'Collaborating closely across product, design, and engineering in Agile teams to ship practical, real-world software.',
  },
];

export const exploring = [
  {
    label: 'Automation',
    title: 'n8n Workflow Automation',
    detail: 'Connecting APIs, webhooks, and operational pipelines to reduce manual overhead.',
  },
  {
    label: 'Architecture',
    title: 'Cross-Platform Systems',
    detail: 'Unifying Flutter mobile, React web, and Node.js backend services under shared domain models.',
  },
  {
    label: 'Optimization',
    title: 'Database & Query Tuning',
    detail: 'Improving real-time dashboard responsiveness across PostgreSQL, MongoDB, and Dgraph.',
  },
];

export const skillGroups = [
  {
    icon: Code2,
    title: 'Languages',
    subtitle: 'Core syntax & querying',
    items: ['JavaScript', 'Python', 'Dart', 'HTML', 'CSS', 'SQL'],
  },
  {
    icon: Globe2,
    title: 'Frontend',
    subtitle: 'Web & cross-platform UI',
    items: ['React.js', 'TypeScript', 'Flutter'],
  },
  {
    icon: Layers3,
    title: 'Backend & Automation',
    subtitle: 'APIs & workflow orchestration',
    items: ['Node.js', 'REST API', 'n8n'],
  },
  {
    icon: Database,
    title: 'Databases',
    subtitle: 'Relational & NoSQL stores',
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    icon: Workflow,
    title: 'Cloud & DevOps',
    subtitle: 'Deployment & storage',
    items: ['Docker', 'AWS S3', 'CloudFront'],
  },
  {
    icon: Smartphone,
    title: 'Platforms & Tools',
    subtitle: 'Targets & version control',
    items: ['Web', 'Android', 'iOS', 'Desktop (EXE)', 'Git', 'GitHub', 'Bitbucket'],
  },
];

export const projects = [
  {
    no: '01',
    title: 'SpaceRivers Mobile App',
    category: 'Mobile',
    type: 'MOBILE · WORKFORCE',
    role: 'Full Stack / Mobile App Developer',
    description:
      'Cross-platform Android & iOS workforce attendance and timesheet application for construction teams. Supports GPS geofencing, photo verification, offline synchronization, overtime calculation, and shift management.',
    outcome:
      'Enabled reliable field clock-in/clock-out workflows with offline sync and payroll-integrated timesheets.',
    stack: ['Flutter (Dart)', 'Node.js', 'Firebase', 'PostgreSQL', 'REST API'],
    visual: 'mobile',
    highlights: [
      'GPS geofencing & photo verification',
      'Offline synchronization for field sites',
      'Overtime calculation & shift management',
      'Real-time attendance & timesheet workflows',
    ],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.spacerivers.construct&hl=en-US',
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/spacerivers/id6760681931',
      },
    ],
  },
  {
    no: '02',
    title: 'SpaceRivers Web Application',
    category: 'Web',
    type: 'WEB · WORKFORCE & PAYROLL',
    role: 'Full Stack Developer',
    description:
      'Workforce and payroll management platform built for construction and project-based organizations with attendance monitoring, shift scheduling, overtime configuration, payroll export, approval workflows, and audit tracking.',
    outcome:
      'Streamlined workforce operations, compliance tracking, and automated payroll processing.',
    stack: ['React.js / Angular', 'Node.js', 'PostgreSQL', 'Firebase', 'REST API'],
    visual: 'web',
    highlights: [
      'Attendance monitoring & shift scheduling',
      'Overtime configuration & payroll export',
      'Multi-step approval workflows',
      'Reporting dashboards & audit tracking',
    ],
    links: [
      { label: 'QA Portal', href: 'https://qa.spacerivers.com/' },
      { label: 'QA Web App', href: 'https://qa.app.spacerivers.com/' },
      { label: 'Documentation', href: 'https://docs.spacerivers.com/' },
    ],
  },
  {
    no: '03',
    title: 'SpaceRivers EXE Application',
    category: 'Desktop',
    type: 'DESKTOP · ENTERPRISE',
    role: 'Application Developer',
    description:
      'Desktop enterprise application for administrative management of workforce operations, payroll configurations, labor rate management, and attendance approvals with role-based access and ERP/payroll integration.',
    outcome:
      'Delivered offline-capable desktop operations for large-scale employee data handling.',
    stack: ['.NET / Electron*', 'Node.js', 'PostgreSQL', 'Windows Desktop'],
    visual: 'desktop',
    highlights: [
      'Payroll configuration & labor rate management',
      'Role-based access control',
      'Large-scale employee data handling',
      'ERP and payroll integration',
    ],
  },
  {
    no: '04',
    title: 'iBrook CRM Application',
    category: 'Web',
    type: 'WEB · CRM',
    role: 'Full Stack Developer',
    description:
      'Customizable CRM for managing client data, communication, and workflows. Integrated a drag-and-drop template builder with GrapesJS for creating dynamic email templates and forms without coding.',
    outcome:
      'Empowered teams to build custom email templates and forms directly inside the CRM.',
    stack: ['React.js', 'Node.js', 'GrapesJS', 'PostgreSQL', 'MongoDB'],
    visual: 'crm',
    highlights: [
      'Client data & communication management',
      'Customizable business workflows',
      'GrapesJS drag-and-drop email builder',
      'Dynamic form builder & UI/UX',
    ],
  },
  {
    no: '05',
    title: 'iBrook ERP Application',
    category: 'Web',
    type: 'WEB · ERP',
    role: 'Full Stack Developer',
    description:
      'Enterprise resource planning solution spanning inventory, finance, HR, and project management, featuring scalable backend services, interactive dashboards, and database performance optimization.',
    outcome:
      'Improved real-time operational insights and automation across core business modules.',
    stack: ['React.js', 'Node.js', 'Golang', 'Dgraph'],
    visual: 'erp',
    highlights: [
      'Inventory, finance, HR & project modules',
      'Interactive analytics dashboards',
      'Scalable backend services',
      'Database performance optimization',
    ],
  },
  {
    no: '06',
    title: 'Mobile Audit App',
    category: 'Mobile',
    type: 'MOBILE · AUDIT',
    role: 'App Developer',
    description:
      'Cross-platform Android & iOS application that digitizes field audits, enabling agents to capture structured audit data and generate instant reports for operational efficiency and compliance tracking.',
    outcome:
      'Replaced manual audit paperwork with instant digital reporting and compliance logs.',
    stack: ['Flutter (Dart)', 'Node.js API', 'Firebase', 'PostgreSQL'],
    visual: 'audit',
    highlights: [
      'Field audit data capture',
      'Digital audit workflows',
      'Instant report generation',
      'Compliance tracking',
    ],
  },
  {
    no: '07',
    title: 'Vincore',
    category: 'Web',
    type: 'WEB · SUBSCRIPTION MANAGEMENT',
    role: 'Full Stack Developer',
    description:
      'Subscription management product featuring a public product site, development application, and product documentation.',
    outcome:
      'Unified product presence, application login flow, and developer documentation.',
    stack: ['Web Application', 'Product Documentation'],
    visual: 'erp',
    highlights: ['Subscription management platform', 'Public site & documentation'],
    links: [
      { label: 'Product Site', href: 'https://vincore.io/' },
      { label: 'Dev App', href: 'https://dev.app.vincore.io/login' },
      { label: 'Documentation', href: 'https://docs.vincore.io/' },
    ],
  },
];

export const experience = [
  {
    role: 'Full Stack Developer with Flutter',
    company: 'Kanivin Private Limited',
    place: 'Chennai, Tamil Nadu',
    date: 'Oct 2025 — Present',
    detail:
      'Building cross-platform Flutter (Android & iOS) applications, Web UX interfaces with React.js, and RESTful backend services with Node.js.',
  },
  {
    role: 'Full Stack Developer with Flutter',
    company: 'IBrook Infotech',
    place: 'Chennai, Tamil Nadu',
    date: 'Dec 2024 — Oct 2025',
    detail:
      'Developed full-stack web and mobile products using Flutter, React.js, and Node.js REST APIs, including CRM and ERP platforms.',
  },
  {
    role: 'Mobile Developer',
    company: 'Precede Systems Pvt. Ltd.',
    place: 'Bangalore, Karnataka',
    date: 'Feb 2024 — Nov 2024',
    detail:
      'Focused on Flutter Android & iOS mobile application development and responsive Web UX engineering.',
  },
  {
    role: 'Python Developer Intern',
    company: 'Besant Technologies',
    place: 'Chennai, Tamil Nadu',
    date: 'Oct 2022 — Dec 2022',
    detail: 'Completed core Python programming internship and foundational backend exercises.',
  },
];

export const additionalWork = [
  {
    title: 'Spacerivers Help Documentation',
    role: 'Storyboard Developer',
    stack: 'Articulate · Rise360 · Canva',
  },
  {
    title: 'DMRC Learning Management System',
    role: 'Storyboard Developer',
    stack: 'Articulate · Rise360 · Canva',
  },
  {
    title: 'School Website UI Development',
    role: 'Front-End Developer',
    stack: 'React.js · TypeScript · HTML · CSS · Bootstrap',
  },
  {
    title: 'Marketing Landing Pages',
    role: 'Front-End Developer',
    stack: 'HTML · CSS · JavaScript · React.js · MUI · SLDS · Tailwind CSS',
  },
];
