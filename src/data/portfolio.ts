// Single source of truth for all site content. Edit here, not in components.

export const profile = {
  name: 'Reza Nugraha',
  className: 'Fullstack Developer',
  role: 'Junior Programmer at Nusantara Sakti Group',
  tagline: 'Building the full picture, front to back.',
  bio: "I build web apps and internal tools, mostly with Laravel, Flask and React. At work I handle ERP features, SQL reports and dashboards. Before this, I built the backend of an HR system during my internship at Maritim Muda Nusantara.",
  about: [
    'I enjoy the parts of a project people tend to skip: designing the database, getting the API right, and making sure only the right people can see the right data.',
    "I'm currently learning Next.js. If you have a project or a role in mind, I'm happy to talk.",
  ],
  photo: '/assets/profile.webp',
  cv: '/assets/CV_Fullstack_Developer_Reza_Nugraha.pdf',
  facts: [
    { k: 'Status', v: 'Open to Hire', hi: true },
    { k: 'Location', v: 'Bogor, Indonesia' },
    { k: 'Focus', v: 'Fullstack Web' },
    { k: 'Degree', v: 'S.Kom · 3.73 GPA' },
    { k: 'Language', v: 'ID (Native) · EN (Professional)' },
  ],
  learning: 'React & Next.js',
};

export const lore = [
  {
    head: 'Where it started',
    body: "I didn't fall into code. I ran toward it. From the moment I wrote my first function and watched the browser respond, I was hooked. There's something deeply satisfying about turning an idea into something interactive, something real, something other people can actually use. That feeling never gets old.",
    quote: "I don't just want to write code. I want to build systems that solve real problems, for real people, reliably.",
  },
  {
    head: 'The fullstack obsession',
    body: 'I studied Informatics Engineering at Indraprasta PGRI University in Jakarta, graduating with a 3.73 GPA while simultaneously grinding through bootcamps at DBS Foundation and Bangkit Academy (led by Google). I never wanted to be just a "frontend person" or just a "backend person." I wanted to own the whole thing: the database schema, the API contract, the component tree, the deployment. Fullstack isn\'t a job title to me. It\'s how I think.',
  },
  {
    head: 'Tested in the real world',
    body: 'My internship at Maritim Muda Nusantara (Kemnaker) put me under real pressure. I was architecting a microservices HRIS from scratch while maintaining a live production platform, all as one of only two engineers on the web team. Then came freelance work with WWGI Impor: a real client, real deadlines, real business stakes. Every project has made me sharper, faster, and more deliberate about the decisions I make.',
  },
  {
    head: 'Always leveling up',
    body: "I'm currently deepening my React and Next.js skills because I know the market demands modern frontend fluency, and I want to be genuinely excellent at it, not just familiar. Long-term, my goal is to work on a product team where I can contribute across the full stack and grow alongside people who care deeply about what they build.",
  },
];

export const quests = [
  {
    company: 'Nusantara Sakti Group',
    role: 'Junior Programmer',
    date: 'Jun 2026 – Present',
    type: 'Full-time · Current role',
    summary: "I'm part of the DLP (Distribution Logistic Parts) division. I work with the business development team to build what they need inside our ERP, and I built the DLP website.",
    objectives: [
      { text: 'Build ERP features in KSystem based on requests from business developers.' },
      { text: 'Write SQL reports in BIRT and build data dashboards in Apache Superset.' },
      { text: 'Built the DLP website with React and SQL, including live chat over Socket.io, a Gemini chatbot and a CMS to manage it.' },
      { text: 'Helped build the KSystem APIs used by the DLP mobile app.' },
    ],
    rewards: ['KSystem ERP', 'SQL', 'BIRT', 'Apache Superset', 'React', 'Socket.io', 'WebSocket', 'Gemini API', 'REST API'],
  },
  {
    company: 'Maritim Muda Nusantara',
    role: 'Fullstack Web Developer · Jakarta, Indonesia',
    date: 'Nov 2025 – May 2026',
    type: 'Internship · Kemnaker',
    summary: "One of two web engineers in a 13-person team. I maintained the company's live Laravel platform and built the backend of a new HR system from scratch.",
    objectives: [
      { text: 'Designed and built the HRIS backend with Python Flask microservices and PostgreSQL, including the data models and REST API contracts.' },
      { text: 'Added JWT authentication and role-based access to the BizDev and Finance modules.' },
      { text: 'Delivered 2 of 5 core modules and 5 to 8 feature updates for Maritim Muda Hub (Laravel).' },
      { text: 'Handled maintenance and bug fixes on the live platform together with the frontend team.' },
    ],
    rewards: ['Laravel MVC', 'Python Flask', 'Microservices', 'PostgreSQL', 'JWT', 'REST API', 'OOP', 'Fullstack'],
  },
  {
    company: 'WWGI Impor',
    role: 'Freelance Fullstack Developer · Remote, Indonesia',
    date: 'Feb 2026 – Mar 2026',
    type: 'Freelance',
    summary: 'Freelance work in a team of three, adding features to a CodeIgniter 4 system used by an import business.',
    objectives: [
      { text: 'Added 4 to 6 features the client asked for: a blog, product catalog, RMB exchange-rate tracker and announcement board.' },
      { text: 'Built one-time access links so packing lists and insurance documents stay private.' },
      { text: 'Built the importer dashboard and connected it to the backend API.' },
      { text: 'Redesigned the landing page so it works well on mobile.' },
    ],
    rewards: ['CodeIgniter 4', 'Bootstrap', 'MySQL', 'Responsive Design', 'Auth & Authorization', 'Dashboard'],
  },
];

type Rarity = 'legendary' | 'epic' | 'rare';
type Chip = { name: string; icon?: string; color?: string };

export const items: {
  title: string; rarity: Rarity; kicker: string; context: string;
  image?: string; challenge: string; built: string[]; stack: Chip[]; github?: string;
}[] = [
  {
    title: 'Turbines HRIS',
    rarity: 'legendary',
    kicker: 'Internship · Maritim Muda Nusantara · Team of 13',
    context: 'Backend Developer · Nov 2025 – May 2026',
    image: '/assets/turbines_homepage.webp',
    challenge: 'An internal HR system for Maritim Muda Nusantara (Kemnaker) that keeps employee data from different business units in one place. I built the backend.',
    built: [
      'Designed and implemented the full backend using Python Flask with microservices architecture and PostgreSQL',
      'Built 2 core modules (BizDev and Finance) using OOP design patterns and clear service boundaries',
      'Engineered all data models and RESTful API contracts for secure internal employee data management',
      'Implemented JWT-based authentication and role-based authorization for audit-compliant access control',
    ],
    stack: [
      { name: 'Python Flask', icon: 'devicon-python-plain', color: '#f5c518' },
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain', color: '#60a5fa' },
      { name: 'Microservices' }, { name: 'JWT Auth' }, { name: 'REST API' }, { name: 'OOP' },
    ],
  },
  {
    title: 'DLP Website',
    rarity: 'epic',
    kicker: 'Work project · Nusantara Sakti Group',
    context: 'Junior Programmer · Current',
    image: '/assets/dlp_landingpage.webp',
    challenge: "The DLP (Distribution Logistic Parts) website at Nusantara Sakti Group, with live chat, an AI chatbot and a CMS behind it.",
    built: [
      'React frontend backed by SQL',
      'Real-time live chat over Socket.io (WebSocket)',
      'Chatbot powered by Google Gemini',
      'CMS with a REST API to manage site content, the product catalog, customer service and the Gemini bot settings',
    ],
    stack: [
      { name: 'React', icon: 'devicon-react-original', color: '#61dafb' },
      { name: 'Socket.io', icon: 'devicon-socketio-original', color: '#e4e4e7' },
      { name: 'SQL' }, { name: 'Gemini API' }, { name: 'WebSocket' }, { name: 'REST API' },
    ],
  },
  {
    title: 'MakanYuk',
    rarity: 'epic',
    kicker: 'Undergraduate Thesis · Solo Project',
    context: 'Fullstack Developer · Jul – Aug 2025',
    image: '/assets/makanyuk_landingpage.webp',
    challenge: 'My undergraduate thesis. A food review site where people can find restaurants, write reviews and see places on a map. I built it alone, from the database to the UI.',
    built: [
      'RESTful API with Hapi.js covering full CRUD operations for restaurants and reviews',
      'Interactive map visualization with Leaflet.js showing restaurant locations geographically',
      'Responsive, data-rich UI built with Tailwind CSS and modular component structure',
      'PostgreSQL database design with normalized relational schema for reviews, users, and places',
    ],
    stack: [
      { name: 'Hapi.js', icon: 'devicon-nodejs-plain', color: '#84cc16' },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain', color: '#22d3ee' },
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain', color: '#60a5fa' },
      { name: 'Leaflet.js' }, { name: 'REST API' }, { name: 'MVC' },
    ],
    github: 'https://github.com/rezanugraha105/MakanyukApp',
  },
  {
    title: 'Tabir: Tangan Bicara',
    rarity: 'epic',
    kicker: 'Capstone · DBS Foundation · Team of 6',
    context: 'Frontend Developer · Jun – Jul 2025',
    image: '/assets/tabir_landingpage.webp',
    challenge: 'A web app that turns sign language gestures into text in real time. I was the frontend developer in a team of six for the DBS Foundation capstone.',
    built: [
      'Responsive, accessible UI using HTML, CSS, and JavaScript for real-time sign language detection',
      'Seamless integration with backend REST APIs to stream ML model results into the UI in real time',
      'Collaborated with ML engineers to embed TensorFlow model predictions into the frontend flow',
      'Applied modular JS patterns for clean separation of concerns across components',
    ],
    stack: [
      { name: 'JavaScript', icon: 'devicon-javascript-plain', color: '#f5c518' },
      { name: 'CSS3', icon: 'devicon-css3-plain', color: '#60a5fa' },
      { name: 'HTML5', icon: 'devicon-html5-plain', color: '#f97316' },
      { name: 'REST API' }, { name: 'Machine Learning' }, { name: 'TensorFlow.js' },
    ],
    github: 'https://github.com/CC25CF093',
  },
];

export const skillBook: { label: string; skills: Chip[] }[] = [
  {
    label: 'Use daily',
    skills: [
      { name: 'Laravel', icon: 'devicon-laravel-plain', color: '#f55247' },
      { name: 'Python Flask', icon: 'devicon-flask-original', color: '#e4e4e7' },
      { name: 'Node.js', icon: 'devicon-nodejs-plain', color: '#84cc16' },
      { name: 'React', icon: 'devicon-react-original', color: '#61dafb' },
      { name: 'Socket.io', icon: 'devicon-socketio-original', color: '#e4e4e7' },
      { name: 'CodeIgniter 4', icon: 'devicon-codeigniter-plain', color: '#f55a00' },
      { name: 'PHP', icon: 'devicon-php-plain', color: '#a78bfa' },
      { name: 'Python', icon: 'devicon-python-plain', color: '#f5c518' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain', color: '#f5c518' },
      { name: 'HTML/CSS', icon: 'devicon-html5-plain', color: '#f97316' },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain', color: '#22d3ee' },
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain', color: '#60a5fa' },
      { name: 'MySQL', icon: 'devicon-mysql-plain', color: '#f59e0b' },
      { name: 'Git', icon: 'devicon-git-plain', color: '#f97316' },
      { name: 'Postman', icon: 'devicon-postman-plain', color: '#f97316' },
      { name: 'KSystem ERP' },
      { name: 'BIRT' },
      { name: 'Apache Superset' },
      { name: 'Gemini API' },
    ],
  },
  {
    label: 'Have used before',
    skills: [
      { name: 'Kotlin', icon: 'devicon-kotlin-plain', color: '#a855f7' },
      { name: 'Java', icon: 'devicon-java-plain', color: '#f97316' },
      { name: 'Android Studio', icon: 'devicon-androidstudio-plain', color: '#84cc16' },
      { name: 'Webpack', icon: 'devicon-webpack-plain', color: '#60a5fa' },
    ],
  },
];

export const passives = ['MVC Design Pattern', 'OOP Principles', 'Microservices', 'RESTful API Design', 'JWT Authentication', 'OAuth Authorization', 'Responsive Design', 'Database Modeling', 'Real-time (WebSocket)', 'BI Reporting & Dashboards', 'LLM Integration'];
export const support = ['Cross-functional Collaboration', 'Technical Documentation', 'Problem Solving', 'Client Communication'];

export const guild = {
  school: 'Indraprasta PGRI University',
  program: 'Informatics Engineering · Jakarta, Indonesia',
  date: 'Sep 2021 – Aug 2025',
  gpa: '3.73 / 4.00',
  coursework: 'Core Programming (Java/OOP), Web Development, Database Systems.',
  bootcamps: [
    'Coding Camp by DBS Foundation (Frontend & Backend)',
    'Bangkit Academy led by Google, GoTo & Traveloka (Mobile Development)',
  ],
};

export const certs = [
  'Mobile Developer Training · Bangkit Academy led by Google, GoTo & Traveloka',
  'Frontend & Backend Developer · Coding Camp powered by DBS Foundation',
  'Android & Web Learning Paths · Dicoding Indonesia',
  'English for Business Communication · TBI Certification',
];

export const award = {
  label: 'Award · 2025',
  title: 'Distinction Graduate, Coding Camp powered by DBS Foundation',
  desc: 'Granted to top cohort graduates who demonstrate outstanding technical skill, project quality, and dedication throughout the Frontend & Backend Developer program.',
};

export const contacts = [
  { k: 'Email', v: 'rezanugraha105@gmail.com', href: 'mailto:rezanugraha105@gmail.com' },
  { k: 'WhatsApp', v: '+62 857-1488-9897', href: 'https://wa.me/6285714889897' },
  { k: 'LinkedIn', v: 'linkedin.com/in/rezanugraha105', href: 'https://linkedin.com/in/rezanugraha105' },
  { k: 'GitHub', v: 'github.com/rezanugraha105', href: 'https://github.com/rezanugraha105' },
  { k: 'Location', v: 'Bogor, Indonesia' },
];

export const formAction = 'https://formspree.io/f/mqewgwao';
