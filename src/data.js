export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export const HERO = {
  tag: 'Software Developer',
  greeting: "Hi, I'm",
  name: 'Halvin Wijaya Sutanto',
  tagline: 'I build things for ',
  taglineAccent: 'the web.',
  bio: "I'm a passionate Full Stack Developer who builds enterprise-level applications with clean code and great user experience. Specializing in .NET, C#, React, and SQL-based systems.",
  code: `const developer = {
  name: 'Halvin Wijaya Sutanto',
  role: 'Full Stack Developer',
  skills: ['.NET', 'C#', 'React', 'JavaScript'],
  passion: 'Building impactful digital solutions',
};

function createSolution(idea) {
  return {
    idea,
    strategy: 'Clean Code',
    design: 'Modern UI/UX',
    development: 'Scalable & Efficient',
    result: 'User Satisfaction',
  };
}

// Let's build something amazing 🚀`,
}

export const ABOUT = {
  tag: 'ABOUT ME',
  title: 'Get to know me',
  bio: "I'm an IT professional with hands-on experience in full-stack development, application support, and system analysis. I specialise in building, maintaining, and optimizing enterprise-level applications across the complete software development lifecycle — from requirement analysis to production support.",
  traits: [
    { icon: 'code', label: 'Clean & Efficient Code' },
    { icon: 'lightbulb', label: 'Problem Solver' },
    { icon: 'monitor', label: 'Responsive Design' },
    { icon: 'zap', label: 'Performance Focused' },
  ],
  stats: [
    { num: '3+', label: 'Years Experience' },
    { num: '10+', label: 'Projects Completed' },
    { num: '5+', label: 'Happy Clients' },
    { num: '100%', label: 'Commitment' },
  ],
}

export const SKILLS = [
  { name: 'C# / .NET', letter: 'C#', bg: 'rgba(155,89,182,0.15)', color: '#c084fc' },
  { name: 'ASP.NET MVC', letter: 'MVC', bg: 'rgba(99,102,241,0.15)', color: '#818cf8' },
  { name: 'React', letter: '⚛', bg: 'rgba(97,218,251,0.12)', color: '#67e8f9' },
  { name: 'JavaScript', letter: 'JS', bg: 'rgba(247,223,30,0.12)', color: '#fde047' },
  { name: 'TypeScript', letter: 'TS', bg: 'rgba(49,120,198,0.15)', color: '#60a5fa' },
  { name: 'Java', letter: 'Ja', bg: 'rgba(231,111,0,0.15)', color: '#fb923c' },
  { name: 'SQL Server', letter: 'SQL', bg: 'rgba(204,41,39,0.15)', color: '#f87171' },
  { name: 'PostgreSQL', letter: 'PG', bg: 'rgba(51,103,145,0.15)', color: '#7dd3fc' },
  { name: 'Git', letter: 'Git', bg: 'rgba(240,80,50,0.15)', color: '#f97316' },
  { name: 'Docker', letter: '🐳', bg: 'rgba(36,150,237,0.15)', color: '#38bdf8' },
  { name: 'Azure DevOps', letter: 'Az', bg: 'rgba(0,120,212,0.15)', color: '#60a5fa' },
  { name: 'REST API', letter: 'API', bg: 'rgba(34,211,238,0.12)', color: '#22d3ee' },
]

export const PROJECTS = [
  {
    title: 'HR Management Platform',
    desc: 'Full-stack HR application handling employee lifecycle management, payroll integration, and reporting dashboards. Serving hundreds of users daily.',
    stack: ['ASP.NET MVC', 'React', 'SQL Server'],
    type: 'Enterprise',
    img: null,
    href: null,
  },
  {
    title: 'Production Monitoring System',
    desc: 'Real-time production tracking for a manufacturing environment, integrating with ERP systems. Reduced downtime visibility lag by 60% through performance optimizations.',
    stack: ['C#', '.NET', 'PostgreSQL', 'REST API'],
    type: 'Manufacturing',
    img: null,
    href: null,
  },
  {
    title: 'BI Analytics Dashboard',
    desc: 'Centralized analytics dashboard aggregating data from multiple enterprise systems, providing real-time KPIs and custom report generation for management.',
    stack: ['React', 'JavaScript', 'SQL Server'],
    type: 'Internal Tool',
    img: null,
    href: null,
  },
]

export const EXPERIENCE = [
  {
    period: '2022 – Present',
    role: 'Full Stack Developer / IT Analyst',
    company: 'Enterprise Technology Division · On-site',
    desc: 'Building scalable enterprise applications using .NET, C#, and React. Collaborating with cross-functional and multinational teams to deliver high-quality, production-ready solutions. Conducting root cause analysis and optimizing SQL query performance.',
    active: true,
    icon: '💼',
  },
  {
    period: '2021 – 2022',
    role: 'Application Support Engineer',
    company: 'IT Solutions · Multinational',
    desc: 'Provided Level 2/3 support for enterprise applications. Root cause analysis, incident management, and process improvement in a high-impact environment with strict SLAs.',
    active: false,
    icon: '🔧',
  },
  {
    period: '2020 – 2021',
    role: 'Junior Software Developer',
    company: 'Software Development Team · Remote',
    desc: 'Contributed to full SDLC on internal business applications. Built backend modules, implemented responsive frontend features, and participated in Agile sprints and code reviews.',
    active: false,
    icon: '💻',
  },
]

export const TESTIMONIALS = [
  {
    quote: 'Working with Halvin was a great experience. The project was delivered on time with excellent quality and attention to detail.',
    name: 'Jane Doe',
    title: 'CEO, Acme Inc.',
    avatar: 'JD',
    color: 'bg-purple-500',
  },
  {
    quote: 'Halvin brings both technical depth and strong communication skills — a rare combination in enterprise development.',
    name: 'John Smith',
    title: 'CTO, TechCorp',
    avatar: 'JS',
    color: 'bg-indigo-500',
  },
  {
    quote: 'Incredibly reliable and solution-oriented. Delivered a complex analytics dashboard ahead of schedule.',
    name: 'Sarah Lee',
    title: 'Product Manager, FinTech Co.',
    avatar: 'SL',
    color: 'bg-cyan-500',
  },
]

export const CONTACT = {
  email: 'halvin@email.com',
  linkedin: 'https://linkedin.com/in/halvin-wijaya-sutanto',
  github: 'https://github.com/halvinwijaya',
  cv: '/cv-halvin.pdf',
}
