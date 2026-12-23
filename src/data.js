export const profile = {
  name: 'Shitanshu Shekhar',
  email: 'shekharshitanshu8@gmail.com',
  phone: '+91 8210925990',
  location: 'Ara, Bihar, India',
  github: 'https://github.com/Shitanshu-Shekhar',
  linkedin: 'https://www.linkedin.com/in/shitanshu-shekhar-52a170333/',
  leetcode: 'https://leetcode.com/u/Shitanshu_1234/',
  codeforces: 'https://codeforces.com/profile/Shitanshu_Shekhar',
  geeksforgeeks: 'https://www.geeksforgeeks.org/profile/shitanshu1234',
};

export const resumeUrl = '/assets/Shitanshu_Shekhar_Resume.pdf';

export const opportunityEmail = `mailto:${profile.email}?subject=Opportunity%20for%20Shitanshu%20Shekhar&body=Hello%20Shitanshu%2C%0A%0AI%20would%20like%20to%20discuss%20an%20opportunity%20with%20you.`;

export const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Portfolio', 'projects'],
  ['Journey', 'journey'],
  ['Certifications', 'certifications'],
  ['Achievements', 'achievements'],
  ['Contact', 'contact'],
];

export const skills = [
  { title: 'Languages', icon: '01', items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'C++'] },
  { title: 'Frontend', icon: '02', items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { title: 'Backend', icon: '03', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Databases', icon: '04', items: ['MongoDB', 'MySQL', 'SQLite'] },
  { title: 'Computer science', icon: '05', items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] },
  { title: 'Tools', icon: '06', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'npm', 'Vercel'] },
];

export const projects = [
  {
    id: 'cinema',
    number: '01',
    category: 'FULL-STACK APPLICATION',
    title: 'CinemaHub Lite',
    description: 'A full-stack movie ticket booking platform with interactive seat selection, authentication, an admin dashboard, payment processing, and a rewards system.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    features: ['Interactive seat selection', 'User authentication', 'Role-based admin dashboard', 'Payment processing and rewards system'],
    url: 'https://cinema-hub-black.vercel.app/',
  },
  {
    id: 'code2hire',
    number: '02',
    category: 'AI-POWERED PLACEMENT PLATFORM',
    title: 'Code2Hire — AI Placement Prep',
    description: 'An AI-powered placement preparation workspace that brings DSA practice, company checklists, resume feedback, mock interviews, and coding contest schedules together with private student progress tracking.',
    stack: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Gemini AI', 'REST APIs'],
    features: ['90 curated LeetCode problems across 15 DSA topics with search, company tags, notes, and solution links', 'Private JWT-secured student accounts and MongoDB-backed progress analytics', 'Eight company preparation tracks with interactive checklists', 'AI resume analysis with PDF text extraction, skill gap detection, and bullet-level suggestions', 'Interactive AI mock interviews across nine technical and behavioral categories with rubric feedback', 'Live contest calendar for LeetCode, Codeforces, and CodeChef'],
    url: 'https://code2-hire-bn55.vercel.app/',
  },
  {
    id: 'meshpay',
    number: '03',
    category: 'OFFLINE PAYMENT DEMONSTRATION',
    title: 'MeshPay',
    description: 'An offline payment demonstration exploring how payment instructions can be queued during network loss and settled after backend verification.',
    stack: ['Offline payment flow', 'Browser-local queue', 'Backend verification'],
    features: ['Wallet dashboard with demo balances and ledger activity', 'Offline mode with a browser-local payment queue', 'Mesh devices and transaction activity views', 'Live demo presents queued payments as pending until backend verification'],
    url: 'https://upi-offline-mesh-demo-s2ar.onrender.com/',
  },
  {
    id: 'hirewave',
    number: '04',
    category: 'FULL-STACK RECRUITMENT PLATFORM',
    title: 'HireWave',
    description: 'A full-stack recruitment platform with distinct Applicant, Recruiter, and Admin workflows for managing job discovery, applications, resumes, and hiring operations.',
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'GridFS'],
    features: ['Role-based Applicant, Recruiter, and Admin workflows', 'JWT authentication and protected REST API routes', 'Job posting, filtered search, applications, and status tracking', 'Validated resume uploads stored in MongoDB GridFS', 'Recruiters can access applicants for their own jobs', 'Admin dashboard for platform metrics, users, jobs, and applications'],
    url: 'https://recruitment-management-client-ao01.onrender.com/',
  },
  {
    id: 'filmophile',
    number: '05',
    category: 'AI-POWERED DISCOVERY PLATFORM',
    title: 'FILMOPHILE',
    label: 'SOLO PROJECT',
    tagline: 'Where Every Mood Finds Its Movie.',
    role: 'Full-Stack Developer & AI Engineer (Solo Project)',
    description: 'A full-stack AI-powered movie and web series discovery platform with mood-based Gemini recommendations, Indian OTT availability tracking, and a rights-verified free YouTube movie catalog.',
    cardStack: ['React 18', 'Vite 6', 'Tailwind CSS 3', 'Node.js', 'Express 4', 'MongoDB Atlas', 'Gemini API', 'TMDB'],
    stack: ['React 18', 'Vite 6', 'Tailwind CSS 3', 'React Router DOM 7', 'Framer Motion', 'Recharts', 'Node.js', 'Express 4', 'MongoDB Atlas', 'Mongoose', 'JWT', 'bcrypt', 'Zod', 'Google Gemini API', 'TMDB', 'YouTube Data API v3', 'OMDb', 'Vercel', 'Node.js Test Runner'],
    features: ['AI-powered mood-based movie recommendations', 'Bollywood and Hollywood movie discovery', 'Indian OTT availability tracking', 'Movie and web series discovery', 'Rights-verified free YouTube movie catalog', 'Official YouTube IFrame Player integration'],
    url: 'https://filmophile-ivory.vercel.app',
    repository: 'https://github.com/Shitanshu-Shekhar/FILMOPHILE',
  },
];

export const education = [
  { date: '2024 — 2028', title: 'B.E. Computer Science Engineering', institution: 'Chandigarh University', result: 'CGPA 8.32', current: true },
  { date: '2023', title: 'Class XII', institution: 'Bihar School Examination Board', result: '79%' },
  { date: '2021', title: 'Class X', institution: 'Central Board of Secondary Education', result: '94.2%' },
];

export const certifications = [
  { title: 'Object-Oriented Python: Inheritance and Encapsulation', issuer: 'Codio · Coursera', date: 'Feb 1, 2025', image: '/assets/certificates/codio-python-inheritance.png' },
  { title: 'Introduction to Machine Learning', issuer: 'NPTEL · IIT Madras · SWAYAM', date: 'Course term · Jan–Apr 2026', image: '/assets/certificates/nptel-machine-learning.jpg' },
  { title: 'Practice Java', issuer: 'CodeChef', date: 'Aug 18, 2026', image: '/assets/certificates/codechef-practice-java.jpeg' },
  { title: 'GenAI Powered Data Analytics Job Simulation', issuer: 'Tata · Forage', date: 'Jun 25, 2026', image: '/assets/certificates/forage-genai-analytics.jpeg' },
  { title: 'Object-Oriented Programming and Functions', issuer: 'Packt · Coursera', date: 'Feb 22, 2026', image: '/assets/certificates/packt-oop.png' },
  { title: 'AI Foundations: Prompt Engineering with ChatGPT', issuer: 'Arizona State University · Coursera', date: 'Dec 24, 2025', image: '/assets/certificates/asu-prompt-engineering.jpg' },
  { title: 'Using Databases with Python', issuer: 'University of Michigan · Coursera', date: 'Oct 2, 2025', image: '/assets/certificates/michigan-python-databases.jpg' },
  { title: 'Python Data Analytics', issuer: 'Meta · Coursera', date: 'Sep 25, 2025', image: '/assets/certificates/meta-python-analytics.jpg' },
  { title: 'Python for Data Science & AI: Hands-On Development', issuer: 'IBM · Coursera', date: 'Sep 16, 2024', image: '/assets/certificates/ibm-python-ai.jpg' },
];
