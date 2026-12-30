export type ProjectCategory = "All" | "E-Commerce" | "Real-Time";

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  category: Exclude<ProjectCategory, "All">;
  period: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  pattern: "grid" | "bars";
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  icon: "code" | "layers" | "database" | "wrench" | "cpu" | "users";
  items: string[];
}

export interface TrainingItem {
  period: string;
  title: string;
  highlights: string[];
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
}

export interface ActivityItem {
  title: string;
  detail: string;
  date: string;
  highlight?: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  score: string;
  location: string;
  period: string;
}

export const SITE_CONFIG = {
  name: "Aryan Patidar",
  firstName: "ARYAN",
  lastName: "PATIDAR",
  brand: "ARYAN",
  role: "Full Stack Developer · B.Tech CSE",
  tagline:
    "Computer Science student at Lovely Professional University building full-stack web applications, real-time platforms, and modern interactive experiences.",
  availability: "Open to Internships & Full-Stack Roles",
  location: "Phagwara, Punjab · Khandwa, MP",
  email: "aryanpatidar467952@gmail.com",
  phone: "+91-6266619499",
  phoneHref: "tel:+916266619499",
  portfolioUrl: "https://new-portfolio-six-sigma-67.vercel.app/",
  socials: {
    github: "https://github.com/Aryanpatidar1",
    linkedin: "https://www.linkedin.com/in/aryanpatidar2/",
  },
  stats: [
    { value: "2", label: "Live Full-Stack Apps" },
    { value: "6", label: "Programming Languages" },
    { value: "3", label: "Verified Certificates" },
    { value: "Top 3", label: "Binary Blitz Hackathon" },
  ],
};

export const MARQUEE_ITEMS = [
  "REACT.JS",
  "TYPESCRIPT",
  "NODE.JS",
  "EXPRESS.JS",
  "SOCKET.IO",
  "MONGODB",
  "POSTGRESQL",
  "MYSQL",
  "TAILWIND CSS",
  "RAZORPAY",
  "JWT AUTH",
  "JAVA & PYTHON",
];

export const ABOUT_PILLARS = [
  {
    index: "01",
    title: "Full-Stack Web Apps",
    description:
      "Building complete products with React.js, TypeScript, Node.js, Express.js, JWT authentication, and clean database schemas.",
  },
  {
    index: "02",
    title: "Real-Time & Payments",
    description:
      "Hands-on experience shipping Socket.io live updates, role-based access control, and Razorpay server-side verified checkout flows.",
  },
  {
    index: "03",
    title: "Strong CS Foundations",
    description:
      "Grounded in Data Structures & Algorithms, DBMS, Operating Systems, and Computer Networks alongside C, C++, Java, and Python.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "shop-now",
    index: "01",
    title: "Shop Now E-Commerce Website",
    tagline:
      "Full-stack storefront with JWT auth, guest-cart sync, and verified Razorpay checkout.",
    description:
      "A complete full-stack e-commerce storefront featuring a searchable, filterable product catalog, seamless guest and account-based shopping carts, server-side pricing and inventory checks, and transactional order tracking.",
    highlights: [
      "Built a full-stack e-commerce storefront with a searchable, filterable product catalog and guest and account-based shopping carts.",
      "Implemented JWT authentication, password hashing, guest-cart synchronization, and server-side cart pricing and inventory checks.",
      "Integrated Razorpay checkout with server-side payment verification; added transactional order processing, order history, and fulfillment tracking.",
    ],
    category: "E-Commerce",
    period: "Sep 26 – Oct 26",
    tech: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "SQLite",
      "JWT",
      "Razorpay",
      "Tailwind CSS",
    ],
    liveUrl: "https://shopnownew-phi.vercel.app/",
    githubUrl: "https://github.com/Aryanpatidar1",
    pattern: "grid",
  },
  {
    id: "online-polling-system",
    index: "02",
    title: "Online Polling System Website",
    tagline:
      "Real-time polling platform with role-based JWT auth and live Socket.io result charts.",
    description:
      "A full-stack polling platform enabling users to create, manage, and participate in online polls with secure admin and voter roles, duplicate-vote prevention, and instant live vote synchronization.",
    highlights: [
      "Developed a full-stack polling platform enabling users to create, manage, and participate in online polls.",
      "Implemented role-based authentication using JWT for secure admin and voter access, with duplicate-vote prevention.",
      "Integrated Socket.io for real-time vote count updates and dynamic percentage-based result visualization.",
    ],
    category: "Real-Time",
    period: "Aug 25 – Nov 25",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Socket.io",
      "JWT",
    ],
    liveUrl: "https://onlinepolling.vercel.app/",
    githubUrl: "https://github.com/Aryanpatidar1",
    pattern: "bars",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    subtitle: "Core programming languages",
    icon: "code",
    items: ["C", "C++", "Java", "JavaScript", "Python", "PHP"],
  },
  {
    title: "Frameworks & Libraries",
    subtitle: "Full-stack web development",
    icon: "layers",
    items: ["HTML5", "CSS", "NodeJS", "ReactJS", "Express", "Tailwind CSS"],
  },
  {
    title: "Databases",
    subtitle: "Relational & NoSQL storage",
    icon: "database",
    items: ["MySQL", "MongoDB", "PostgreSQL"],
  },
  {
    title: "Tools & Platforms",
    subtitle: "Development & environment workflow",
    icon: "wrench",
    items: ["Git & GitHub", "Postman", "XAMPP", "Linux"],
  },
  {
    title: "Core CS Fundamentals",
    subtitle: "Computer science foundations",
    icon: "cpu",
    items: [
      "Operating System",
      "DBMS",
      "Computer Networks",
      "DSA",
    ],
  },
  {
    title: "Soft Skills",
    subtitle: "Teamwork & execution",
    icon: "users",
    items: [
      "Leadership",
      "Time Management",
      "Adaptability",
      "Team Collaboration",
      "Problem Solving",
    ],
  },
];

export const TRAINING: TrainingItem[] = [
  {
    period: "June 25 – July 25",
    title: "Mastering JAVA for Application Development",
    highlights: [
      "Built strong foundational skills in Java programming and core application development concepts.",
      "Developed a solid understanding of Java workflows including modular code, error handling, and console-based applications.",
      "Strengthened structured coding discipline and efficiency in organizing Java applications.",
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    title: "Social Networks",
    issuer: "NPTEL Swayam",
    date: "May 2026",
  },
  {
    title: "Master Generative AI & Generative AI Tools",
    issuer: "Udemy",
    date: "July 2025",
  },
  {
    title: "Mastering JAVA for Application Development",
    issuer: "Certificate of Completion",
    date: "June 2025",
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    title: "Top 3 Rank — Web Hackathon",
    detail: "Secured a top 3 rank in the web hackathon conducted by Binary Blitz.",
    date: "June 2024",
    highlight: true,
  },
  {
    title: "AWS Workshop in AI/ML",
    detail: "Attended a hands-on AWS workshop focused on Artificial Intelligence and Machine Learning.",
    date: "July 2025",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Lovely Professional University",
    degree: "Bachelor of Technology — Computer Science and Engineering",
    score: "CGPA: 7.09",
    location: "Phagwara, Punjab",
    period: "Since August 2023",
  },
  {
    institution: "Bens Public School",
    degree: "Intermediate (Class XII)",
    score: "Percentage: 61.1%",
    location: "Khandwa, Madhya Pradesh",
    period: "April 2022 – March 2023",
  },
  {
    institution: "Sophia Convent School",
    degree: "Matriculation (Class X)",
    score: "Percentage: 76.4%",
    location: "Khandwa, Madhya Pradesh",
    period: "April 2020 – March 2021",
  },
];
