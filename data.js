/* ===== EDIT YOUR DETAILS HERE (used by every page) ===== */
const PROFILE = {
  name: 'Daneshwari K Soppinamath',
  role: 'Computer Science Engineering Student',
  email: 'daneshwarisoppinamath4@gmail.com',
  linkedin: 'https://www.linkedin.com/in/your-linkedin-id',   // TODO: put your real LinkedIn ID here
  github: 'https://github.com/Daneshwari01X',
  photo: 'images/profile.jpg'   // put your photo in the images folder with this name
};

// c = category heading, v = level %, d = text shown on hover
// SAMPLE VALUES BELOW: replace with your real skills
const SKILLS = [
  { c: 'Languages', n: 'HTML & CSS', v: 75, d: 'Semantic, accessible layouts with Grid, Flexbox and animation.' },
  { c: 'Languages', n: 'JavaScript', v: 60, d: 'ES6+, DOM, async code and performance-minded interactions.' },
  { c: 'Languages', n: 'Python', v: 60, d: 'Scripting, automation and data handling for coursework.' },
  { c: 'Languages', n: 'Java', v: 55, d: 'Object-oriented projects and data-structure practice.' },
  { c: 'Languages', n: 'PHP', v: 50, d: 'Server-side scripting and dynamic web pages.' },
  { c: 'Frameworks', n: 'React', v: 80, d: 'Component-driven UIs, hooks and state management.' },
  { c: 'Languages', n: 'SQL & DBMS', v: 70, d: 'Relational database design and queries for project back ends.' },
  { c: 'Languages', n: 'Artificial Intelligence', v: 60, d: 'Machine learning and deep learning concepts for AI projects.' },
  { c: 'Languages', n: 'Cybersecurity', v: 66, d: 'Network security basics, threats and safe coding practices.' },
  { c: 'Frameworks', n: 'Node.js', v: 70, d: 'REST services and tooling for small full-stack apps.' },
  { c: 'Frameworks', n: 'Tailwind CSS', v: 85, d: 'Rapid, consistent styling with utility classes.' },
  { c: 'Tools & Design', n: 'Git & GitHub', v: 85, d: 'Branching, pull requests and open-source collaboration.' },
  { c: 'Tools & Design', n: 'Figma', v: 85, d: 'Wireframes, prototypes and design systems.' },
  { c: 'Tools & Design', n: 'REST APIs', v: 75, d: 'Designing and consuming JSON APIs.' },
  { c: 'Tools & Design', n: 'UI/UX', v: 70, d: 'User-friendly layouts, wireframes and clean visual design.' },
  { c: 'Tools & Design', n: 'Accessibility', v: 80, d: 'Keyboard support, contrast and screen-reader friendly markup.' }
];

// img = reference photo (screenshot) saved in the images folder
// Edit these cards: t = title, d = description, s = tags, live = project link (leave '' to hide the button), code = GitHub link
const PROJECTS = [
  { t: 'Library Management System', e: '📚', img: 'images/project1.jpg', d: 'A system to manage a library: keeping track of books, members and records.', s: ['Project'], g: 'linear-gradient(135deg,#7c3aed,#3b82f6)', live: '', code: 'https://github.com/Daneshwari01X' },
  { t: 'Smart Helmet & Child Safety Tracking', e: '🪖', img: 'images/project2.jpg', d: 'Smart helmet and child safety tracking idea built for the NAIN 2.0 event.', s: ['NAIN 2.0','Safety'], g: 'linear-gradient(135deg,#3b82f6,#22d3ee)', live: '', code: 'https://github.com/Daneshwari01X' },
  { t: 'VARSHINI PRESENTS: Glam of India', e: '🌐', img: 'images/project3.jpg', d: 'Worked on the website for VARSHINI PRESENTS: Glam of India.', s: ['Web Development'], g: 'linear-gradient(135deg,#a855f7,#ec4899)', live: '', code: 'https://github.com/Daneshwari01X' },
  { t: 'Bus Pass & Route Management System', e: '🚌', img: 'images/project4.jpg', d: 'Mini project to manage bus passes and bus routes.', s: ['Mini Project'], g: 'linear-gradient(135deg,#22d3ee,#7c3aed)', live: '', code: 'https://github.com/Daneshwari01X' },
  { t: 'Smart Footpath Energy Generator', e: '⚡', img: 'images/project5.jpg', d: 'An idea for generating energy from footsteps on a footpath.', s: ['Idea','Clean Energy'], g: 'linear-gradient(135deg,#7c3aed,#ec4899)', live: '', code: 'https://github.com/Daneshwari01X' }
];

const TYPED = ['Interactive Experiences.', 'Clean Interfaces.', 'Real Products.'];
