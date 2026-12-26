/**
 * Each project below can have these optional extras. Anything left empty is hidden.
 *
 *   live:    the working website, e.g. "https://my-app.vercel.app"
 *   github:  the repository, e.g. "https://github.com/you/my-app"
 *   note:    a short line shown with the buttons, e.g. "Code is private"
 *   screenshots: put images in public/projects/<id>/. Any file name without
 *            a # works. They show in name order, with one called "cover" first.
 *
 * To add a project, copy one of these objects and change it.
 * `featured: true` shows it in full at the top; the rest go in the smaller grid.
 */

const projects = [
  {
    id: "linkhub",
    title: "LinkHub",
    live: "",
    github: "",
    note: "Code is private",
    subtitle: "Campaign manager for online sellers",
    featured: true,
    description:
      "I helped build this platform. Sellers use it to set up, schedule and run their promotional campaigns, and to pick which products go in them.",
    technologies: ["Node.js", "Express.js", "TypeScript", "MongoDB", "Redis", "JWT"],
    highlights: [
      "Added Redis caching for product data. Repeated requests came back an estimated 40 to 60% faster.",
      "Added an AI feature that looks at a product photo and writes the description. Sellers save an estimated 70% of the time they used to spend on it.",
      "Built the JWT-protected APIs for creating and scheduling campaigns, plus presets that sellers can edit and reuse.",
    ],
  },
  {
    id: "equilife-healthcare-platform",
    title: "EquiLife",
    live: "",
    github: "https://github.com/Usama-Rasheed1/EquiLife-FYP",
    note: "Final year project, built as a team",
    subtitle: "Wellness tracking app",
    featured: true,
    description:
      "A web app where people track their wellness and get an early look at where their health is heading.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Python", "Tailwind CSS", "JWT"],
    highlights: [
      "Connected a machine learning model that predicts mental health trends and shows the results to users.",
      "Protected the REST APIs with JWT login and role-based access control (RBAC).",
    ],
  },
  {
    id: "bug-tracking-system",
    title: "Bug Tracking System",
    live: "",
    github: "https://github.com/TayyabNawaz111/Bug-Tracking-App",
    subtitle: "Issue tracker for software teams",
    featured: true,
    description:
      "A ticket system for software teams. Each bug is reported, assigned, fixed and checked in one place.",
    technologies: ["React.js", "Node.js", "Express.js", "PostgreSQL", "JWT"],
    highlights: [
      "Designed the PostgreSQL database with normalized tables, so data stays correct and queries stay fast.",
      "Added JWT login, with different permissions for admins, developers and reporters.",
      "Built a ticket dashboard with search, filters and priority tags.",
    ],
  },
  {
    id: "b2b-distribution-management",
    title: "B2B Distribution Management System",
    live: "",
    github: "",
    description:
      "Manufacturers, distributors and retailers use this system to manage orders and stock. Each one gets their own dashboard.",
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "REST APIs", "JWT"],
    status: "In Production",
    year: "2025",
    role: "Full Stack Developer",
    highlights: [
      "Separate dashboards for manufacturers, distributors and retailers",
      "Stock levels that update in real time across several warehouses",
      "Order tracking from start to finish, with automatic status updates",
      "JWT login, with permissions based on each user's role",
    ],
  },
  {
    id: "ai-stock-crypto-analysis",
    title: "AI Stock and Crypto Analysis",
    live: "",
    github: "",
    description:
      "A web app that shows live stock and crypto prices, and uses AI to point out trends and risks.",
    technologies: ["React", "Python", "FastAPI", "PostgreSQL", "REST APIs"],
    status: "Completed",
    year: "2024",
    role: "Full Stack Developer",
    highlights: [
      "AI signals for price trends and market sentiment",
      "FastAPI backend that prepares market data for the React frontend",
      "Interactive charts with past and live prices",
      "Cached API responses to keep the app fast",
    ],
  },
  {
    id: "ai-endpoint-protection-poc",
    title: "AI Endpoint Protection PoC",
    live: "",
    github: "",
    description:
      "A proof of concept that uses AI to find and fix security problems on Windows PCs. Every fix is checked against a set of rules and approved by a person before it runs.",
    technologies: ["React", "Vite", "FastAPI", "Python", "PowerShell", "Security"],
    status: "Proof of Concept",
    year: "2025",
    role: "Full Stack & Security Engineer",
    highlights: [
      "Five steps: inspect, diagnose, approve, execute and verify",
      "An AI model writes the PowerShell fix, then a rule-based checker reviews it",
      "Nothing runs on the system until a person approves it",
      "React (Vite) frontend with a FastAPI backend",
    ],
  },
  {
    id: "react-dashboard-deployment",
    title: "React Dashboard Deployment Pipeline",
    live: "",
    github: "",
    description:
      "An automated setup that builds, tests and deploys a React dashboard to AWS every time new code is merged.",
    technologies: ["React", "Docker", "AWS", "Nginx", "GitHub Actions", "CI/CD"],
    status: "Completed",
    year: "2024",
    role: "DevOps / Frontend Engineer",
    highlights: [
      "Multi-stage Docker build that keeps the final image small",
      "Nginx in front of the app for caching and gzip compression",
      "GitHub Actions runs linting, build, tests and deployment",
      "New versions go live on AWS with no downtime",
    ],
  },
];

export default projects;
