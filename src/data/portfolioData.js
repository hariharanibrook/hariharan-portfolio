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
    'I build web and mobile applications using React.js, Flutter (Android & iOS), and Node.js. I focus on clean frontend architecture, reliable REST APIs, and practical performance improvements.',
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
    title: 'Maintainable Code',
    description:
      'I write clear, modular code that other developers can easily read, debug, and extend.',
  },
  {
    index: '02',
    title: 'Real-World Reliability',
    description:
      'From offline mobile sync to database query tuning, I focus on keeping apps fast and dependable.',
  },
  {
    index: '03',
    title: 'Team Collaboration',
    description:
      'I work closely with designers, backend engineers, and product teams to ship features on time.',
  },
];

export const exploring = [
  {
    label: 'Integrations',
    title: 'API & Webhook Workflows',
    detail: 'Connecting third-party services and automating repetitive backend tasks.',
  },
  {
    label: 'Architecture',
    title: 'Shared Domain Models',
    detail: 'Keeping Flutter mobile, React web, and Node.js APIs consistent across platforms.',
  },
  {
    label: 'Performance',
    title: 'Database Query Tuning',
    detail: 'Speeding up reporting dashboards and heavy queries in PostgreSQL and MongoDB.',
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
    items: ['React.js', 'TypeScript', 'Flutter', 'Tailwind CSS'],
  },
  {
    icon: Layers3,
    title: 'Backend & APIs',
    subtitle: 'Services & integrations',
    items: ['Node.js', 'REST API', 'Postman'],
  },
  {
    icon: Database,
    title: 'Databases',
    subtitle: 'Relational & NoSQL stores',
    items: ['PostgreSQL', 'MySQL', 'SQL Server (SSMS)', 'MongoDB'],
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
    items: ['Web', 'Android', 'iOS', 'Desktop (EXE)', 'Inno Setup', 'Git', 'GitHub', 'Bitbucket'],
  },
  {
    icon: Code2,
    title: 'Design & Visuals',
    subtitle: 'Posters & product assets',
    items: ['Canva'],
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
  {
    no: '05',
    title: 'Vincore Mobile Application',
    category: 'Mobile',
    type: 'MOBILE · SUBSCRIPTION MANAGEMENT',
    role: 'Full Stack / Mobile App Developer',
    description:
      'Cross-platform mobile application for Vincore subscription management, enabling users to manage subscriptions, track billing, and access account workflows on Android and iOS.',
    outcome:
      'Extended the Vincore subscription platform to mobile devices with a responsive, cross-platform experience.',
    stack: ['Flutter (Dart)', 'Node.js', 'REST API'],
    visual: 'mobile',
    highlights: [
      'Subscription management on mobile',
      'Cross-platform Android & iOS UI',
      'REST API integration',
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
    title: 'Cross-Platform Mobile Apps',
    role: 'Android & iOS Delivery',
    stack: 'Flutter · Dart · Offline Sync · GPS Geofencing',
  },
  {
    title: 'Full-Stack Web Platforms',
    role: 'Frontend & API Architecture',
    stack: 'React.js · TypeScript · Node.js · REST APIs',
  },
  {
    title: 'Database & Performance',
    role: 'Data Modeling & Optimization',
    stack: 'PostgreSQL · MySQL · MongoDB · Query Tuning',
  },
  {
    title: 'Cloud & DevOps',
    role: 'Deployment & Integrations',
    stack: 'Docker · AWS S3 · CloudFront',
  },
];
