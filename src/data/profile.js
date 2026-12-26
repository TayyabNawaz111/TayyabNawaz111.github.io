/** Everything about you that isn't a job or a project. */

export const profile = {
  name: "Muhammad Tayyab Nawaz",
  title: "Full stack software engineer",
  // Shown under your title and in Contact. Set to "" to hide it.
  availability: "Available for freelance work",
  location: "Lahore, Pakistan",
  email: "m.tayyab33600@gmail.com",
  phone: "+92 320 4099106",
  github: "https://github.com/TayyabNawaz111",
  linkedin: "https://www.linkedin.com/in/muhammad-tayyab-nawaz-8a451b324/",
  resume: "/resume/Muhammad-Tayyab-Nawaz-Resume.pdf",
  summary:
    "I build web applications, from the screens people use to the APIs and databases behind them. Right now I work with .NET and Angular at Velosi. Before that I used Python and FastAPI at NETSOL, and the MERN stack at IIFA Tech.",
  coreStack: [".NET", "Angular", "React", "Node.js", "FastAPI", "PostgreSQL", "MongoDB", "Redis"],
};

export const education = {
  degree: "BS Software Engineering",
  fullDegree: "Bachelor of Science in Software Engineering",
  school: "University of Central Punjab",
  cgpa: "3.8",
  startYear: 2022,
  endYear: 2026,
};

export const activities = [
  "Volunteered in a flood awareness campaign and helped organize support for affected communities.",
  "Joined tech meetups and coding workshops at university.",
];

export const securityStudy = [
  { title: "DevSecOps", body: "Adding security checks to the deployment process." },
  { title: "SIEM and Wazuh", body: "Monitoring computers and setting up alerts in a VirtualBox lab." },
  { title: "Secure development", body: "OWASP basics and checking user input in APIs." },
  { title: "AWS", body: "Cloud basics, and giving each service only the access it needs." },
];

export const skills = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "Python", "C++", "SQL", "PHP"] },
  {
    title: "Backend and APIs",
    items: ["Node.js", "Express.js", "FastAPI", ".NET", "RESTful API design", "Microservices"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Angular", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  { title: "Databases", items: ["PostgreSQL", "MongoDB", "Redis (caching)", "MySQL"] },
  {
    title: "Security",
    items: [
      "JWT authentication",
      "Role-based access control (RBAC)",
      "Secure coding practices",
      "Information security fundamentals",
      "OWASP basics",
      "SIEM, EDR, Wazuh",
    ],
  },
  { title: "DevOps", items: ["CI/CD", "GitHub Actions", "Docker", "Nginx", "Linux", "AWS (learning)"] },
  {
    title: "Tools and practices",
    items: ["Git and GitHub", "Agile/Scrum", "Postman", "API testing", "VS Code", "WSL"],
  },
];
