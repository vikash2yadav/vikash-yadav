import React from "react";
import CallIcon from "@mui/icons-material/Call";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import MailIcon from "@mui/icons-material/Mail";
import LanguageIcon from "@mui/icons-material/Language";
import InstagramIcon from "@mui/icons-material/Instagram";

export const profileInfo = {
  name: "Vikash Yadav",
  initials: "VY",
  roleTitles: [
    "Full-Stack Web Developer",
    "MERN Stack Engineer",
    "React & Node.js Developer",
    "UI-Focused Builder",
  ],
  headline: "Building clean, scalable web applications from interface to API.",
  summary:
    "I'm a Full-Stack Developer based in Ahmedabad, Gujarat, focused on turning ideas into fast, maintainable products with React, Node.js, Express, and modern databases.",
  availability: "Open to Full-Stack & Frontend Opportunities",
  location: "Ahmedabad, Gujarat, India",
  fullAddress:
    "Ahmedabad, Gujarat",
  phone: "+91 76986 61812",
  rawPhone: "7698661812",
  email: "vikash9412077@gmail.com",
  website: "https://vikash-yadav-khaki.vercel.app/",
  github: "https://github.com/vikash2yadav",
  instagram: "https://www.instagram.com/vikash_tech_brilliant/?hl=en",
  cvPath: "/Hire_me.pdf",
  cvFilename: "Vikash_Yadav_Resume.pdf",
};

export const aboutHighlights = [
  {
    title: "Engineering Approach",
    description:
      "I focus on readable architecture, responsive layouts, and reliable API design—bridging intuitive frontend interfaces with structured backend systems.",
  },
  {
    title: "End-to-End Ownership",
    description:
      "From database schema design and REST API integration to component polish and deployment on Vercel or Render, I enjoy owning the full delivery lifecycle.",
  },
  {
    title: "Continuous Growth",
    description:
      "Completed my Master of Computer Applications (M.C.A.), I build real-world full-stack applications and sharpen my fundamentals in JavaScript, TypeScript, and system design.",
  },
];

export const educationDetails = [
  {
    period: "2023 – 2026",
    degree: "Master of Computer Applications (M.C.A.)",
    institution: "Sabarmati University, Ahmedabad",
    score: "7.8 SGPA",
    detail:
      "Deepening expertise in software engineering, distributed web systems, databases, and full-stack application architecture.",
  },
  {
    period: "2020 – 2023",
    degree: "Bachelor of Computer Applications (B.C.A.)",
    institution: "Navgujarat College of Computer Applications, Ahmedabad",
    score: "7.5 SGPA",
    detail:
      "Built a strong foundation in programming, data structures, relational databases, and web technologies.",
  },
  {
    period: "2020",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Vivekanand Hindi High School, Ahmedabad",
    score: "81.50% (98.99 PR)",
    detail:
      "Graduated with distinction and strong analytical performance in higher secondary board examinations.",
  },
  {
    period: "2018",
    degree: "Secondary School Certificate (SSC)",
    institution: "Shivam Vidhyalaya, Ahmedabad",
    score: "80.50% (96.25 PR)",
    detail:
      "Achieved top percentile standing, establishing early discipline in problem-solving and academics.",
  },
];

export const skillCategories = [
  {
    category: "Frontend Development",
    description: "Crafting accessible, responsive, component-driven interfaces.",
    skills: [
      { name: "React.js", level: "Core" },
      { name: "JavaScript (ES6+)", level: "Core" },
      { name: "TypeScript", level: "Proficient" },
      { name: "Tailwind CSS", level: "Core" },
      { name: "Material UI", level: "Core" },
      { name: "HTML5 & CSS3", level: "Core" },
    ],
  },
  {
    category: "Backend & APIs",
    description: "Designing structured server logic, auth, and RESTful services.",
    skills: [
      { name: "Node.js", level: "Core" },
      { name: "Express.js", level: "Core" },
      { name: "REST APIs", level: "Core" },
      { name: "Swagger / OpenAPI", level: "Core" },
      { name: "JWT & Auth Flows", level: "Proficient" },
    ],
  },
  {
    category: "Databases & Tooling",
    description: "Managing application data, version control, and cloud deploys.",
    skills: [
      { name: "MongoDB", level: "Core" },
      { name: "MySQL", level: "Core" },
      { name: "Git & GitHub", level: "Core" },
      { name: "Vercel & Render", level: "Core" },
      { name: "Postman", level: "Core" },
    ],
  },
];

export const servicesData = [
  {
    id: "web-dev",
    title: "Full-Stack Web Development",
    description:
      "End-to-end web applications engineered with React, Node.js, Express, and MongoDB/MySQL—built for speed, maintainability, and clean UX.",
    highlights: [
      "Component-based React frontends",
      "RESTful APIs & database modeling",
      "Production deployment & optimization",
    ],
  },
  {
    id: "ui-design",
    title: "Responsive Frontend & UI",
    description:
      "Pixel-clean, mobile-first user interfaces using Tailwind CSS and Material UI with thoughtful layout hierarchy and smooth interactions.",
    highlights: [
      "Mobile-first responsive layouts",
      "Accessible forms & validation",
      "Consistent design systems",
    ],
  },
  {
    id: "ecommerce",
    title: "Custom Business & E-Commerce Apps",
    description:
      "Tailored dashboards, expense/task trackers, and e-commerce workflows with user authentication, role-based views, and clean reporting.",
    highlights: [
      "Authentication & user accounts",
      "Admin dashboards & CRUD workflows",
      "Secure backend integrations",
    ],
  },
];

export const projectDetail = [
  {
    image: "/task_manage.png",
    title: "Task & Finance Manager",
    status: "Live Production",
    category: "Full-Stack Web App",
    link: "https://task-web-hcsi.onrender.com/",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    description:
      "A full-stack personal finance and task management web application allowing users to create accounts and track daily earnings, expenses, and savings in one structured workspace.",
  },
  {
    image: "/portfolio.png",
    title: "Developer Portfolio Platform",
    status: "Live",
    category: "Frontend Architecture",
    link: "https://my-portfolio-ten-delta-12.vercel.app/",
    tech: ["React", "Tailwind CSS", "EmailJS", "Material UI"],
    description:
      "A modern personal developer portfolio featuring responsive layout engineering, an interactive article reader, EmailJS contact delivery, and an integrated Q&A assistant.",
  },
];

export const projectDetailInfo = [
  {
    title: "Projects Delivered",
    value: "4+",
    numericValue: 4,
    suffix: "+",
  },
  {
    title: "Client Engagements",
    value: "3",
    numericValue: 3,
    suffix: "",
  },
  {
    title: "Academic Honors",
    value: "2",
    numericValue: 2,
    suffix: "",
  },
  {
    title: "M.C.A. Class",
    value: "2026",
    numericValue: 2026,
    suffix: "",
  },
];

export const blogsData = [
  {
    id: "react-getting-started",
    date: "August 20, 2020",
    readTime: "4 min read",
    fields: "Frontend Engineering",
    title: "Getting Started with React.js: Thinking in Components",
    image: "/reactjs.png",
    description:
      "An introduction to React.js covering component composition, JSX, props, and state management fundamentals for building maintainable user interfaces.",
    content: [
      "React changed how modern frontend interfaces are structured by shifting focus from imperative DOM manipulation to declarative, reusable UI components.",
      "When starting a React project, the most impactful habit you can build is breaking screens into small, single-responsibility components. Instead of keeping an entire page's markup and state in one file, isolate cards, forms, modals, and navigation bars so each piece is easy to reason about and test.",
      "Understanding unidirectional data flow—passing data down via props and lifting shared state only as high as necessary—prevents subtle UI bugs and keeps applications predictable as they scale.",
    ],
  },
  {
    id: "js-es6-features",
    date: "September 10, 2020",
    readTime: "5 min read",
    fields: "JavaScript",
    title: "Essential JavaScript ES6+ Features for Cleaner Code",
    image: "/jse6.png",
    description:
      "A practical walkthrough of modern JavaScript patterns including arrow functions, destructuring, spread syntax, and ES modules.",
    content: [
      "Modern JavaScript (ES6 and beyond) introduced expressive syntax that dramatically reduces boilerplate and makes asynchronous and functional code much easier to read.",
      "Object and array destructuring paired with default parameters let you extract only what a function needs while avoiding repetitive property lookups. Combined with the spread operator, updating React state immutably becomes concise and clear.",
      "Finally, adopting async/await over deeply nested promise chains makes API requests and error handling linear, readable, and easier to debug in production applications.",
    ],
  },
  {
    id: "rest-apis-nodejs",
    date: "October 5, 2021",
    readTime: "6 min read",
    fields: "Backend Development",
    title: "Building Structured REST APIs with Node.js and Express",
    image: "/restapi.png",
    description:
      "How to organize routes, middleware, input validation, and centralized error handling when building Express.js REST services.",
    content: [
      "A reliable REST API starts with predictable resource naming, clear HTTP status codes, and clean separation between routes, controllers, and database logic.",
      "Using Express middleware for authentication, request logging, and schema validation keeps route handlers slim and focused on business logic. Centralized error-handling middleware ensures clients always receive consistent JSON error payloads rather than unhandled stack traces.",
      "Documenting endpoints early with Swagger/OpenAPI also helps frontend and backend workflows stay aligned without guesswork.",
    ],
  },
  {
    id: "react-node-integration",
    date: "November 2, 2021",
    readTime: "5 min read",
    fields: "Full-Stack",
    title: "Connecting a React Frontend to a Node.js Backend",
    image: "/reactnode.png",
    description:
      "A practical guide to integrating React client apps with Express APIs—handling CORS, loading states, and clean API service layers.",
    content: [
      "Connecting React and Node.js smoothly requires more than firing a fetch call inside a component. Organizing API calls into dedicated service modules keeps endpoints, headers, and base URLs centralized.",
      "On the server side, configuring CORS explicitly for trusted origins and returning clear validation messages makes integration straightforward. On the frontend, modeling loading, empty, and error states ensures users always get immediate, accurate feedback.",
    ],
  },
  {
    id: "client-project-lessons",
    date: "January 30, 2022",
    readTime: "4 min read",
    fields: "Engineering Practice",
    title: "Lessons from Delivering Live Client Web Applications",
    image: "/live.avif",
    description:
      "Practical takeaways from working on live client deliverables: requirement clarity, iterative feedback, and shipping reliable React & Node.js features.",
    content: [
      "Building software for real clients quickly teaches you that technical implementation is only half the job—clear communication and expectation alignment matter just as much.",
      "Breaking deliverables into small, demonstrable milestones prevents misunderstandings early, while testing edge cases on mobile viewports and real network conditions avoids surprises at launch.",
    ],
  },
];

export const contactDetailsData = [
  {
    icon: <MailIcon fontSize="small" />,
    title: "Email",
    value: "vikash9412077@gmail.com",
    href: "mailto:vikash9412077@gmail.com",
    hint: "Best for project & job inquiries",
  },
  {
    icon: <CallIcon fontSize="small" />,
    title: "Phone / WhatsApp",
    value: "+91 76986 61812",
    href: "tel:+917698661812",
    hint: "Available Mon–Sat, 9 AM – 6 PM IST",
  },
  {
    icon: <LocationOnIcon fontSize="small" />,
    title: "Location",
    value: "Ahmedabad, Gujarat, India",
    href: null,
    hint: "Open to remote & on-site roles",
  },
  {
    icon: <LanguageIcon fontSize="small" />,
    title: "Website",
    value: "vikash-yadav-khaki.vercel.app",
    href: "https://vikash-yadav-khaki.vercel.app/",
    hint: "Live portfolio domain",
  },
  {
    icon: <InstagramIcon fontSize="small" />,
    title: "Instagram",
    value: "@vikash_tech_brilliant",
    href: "https://www.instagram.com/vikash_tech_brilliant/?hl=en",
    hint: "Tech updates & developer content",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery & Scope",
    description:
      "Clarifying goals, core user flows, technical constraints, and success criteria before writing a single line of code.",
    deliverable: "Clear Requirements & Milestones",
  },
  {
    step: "02",
    title: "Architecture & UI",
    description:
      "Structuring database schemas, REST API endpoints, and clean responsive component layouts for predictable scaling.",
    deliverable: "Data Model & Component Plan",
  },
  {
    step: "03",
    title: "Full-Stack Build",
    description:
      "Implementing modular React interfaces and Node.js/Express backend logic with clean state handling and validation.",
    deliverable: "Tested Frontend & API Code",
  },
  {
    step: "04",
    title: "Review & Launch",
    description:
      "Verifying cross-device responsiveness, edge cases, and production builds before deploying to Vercel or Render.",
    deliverable: "Live Production Deployment",
  },
];

export const faqData = [
  {
    question: "What roles or opportunities are you currently open to?",
    answer:
      "I am open to Full-Stack Developer and Frontend Developer roles (full-time, internships, or freelance engagements) working primarily with React.js, Node.js, Express, and MongoDB/MySQL.",
  },
  {
    question: "Are you available for remote work or relocation?",
    answer:
      "I am based in Ahmedabad, Gujarat, India, and am available for on-site/hybrid opportunities locally as well as remote collaboration with distributed teams across IST or overlapping time zones.",
  },
  {
    question: "What is your typical tech stack for a new web project?",
    answer:
      "For most modern web applications, I build the frontend with React, JavaScript/TypeScript, and Tailwind CSS, paired with a Node.js + Express REST API backed by MongoDB or MySQL, and deploy via Vercel or Render.",
  },
  {
    question: "How do you approach freelance or client web projects?",
    answer:
      "I start by aligning on features, timeline, and priorities, then share iterative progress at each milestone so feedback is incorporated early before final deployment.",
  },
  {
    question: "What is the fastest way to reach you?",
    answer:
      "You can submit the contact form below, email me directly at vikash9412077@gmail.com, or message me on WhatsApp at +91 76986 61812. I usually respond within 24 hours.",
  },
];

