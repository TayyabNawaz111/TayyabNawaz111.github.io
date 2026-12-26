/**
 * Newest first. `start` and `end` are "YYYY-MM" and drive both the dates shown
 * and the hero timeline. Leave `end` out for a current job.
 */
const experience = [
  {
    id: "velosi",
    company: "Velosi Asset Integrity",
    role: "Software Engineer",
    start: "2026-10",
    points: [
      "I build and maintain features for live systems, using .NET on the backend and Angular on the frontend.",
      "I write REST APIs in .NET and the Angular screens that use them.",
      "I follow secure coding practices and take part in code reviews. The team is Agile and uses Git.",
    ],
    stack: [".NET", "Angular", "REST APIs", "Git"],
  },
  {
    id: "netsol",
    company: "NETSOL Technologies",
    role: "Software Developer Intern",
    team: "Information Security Department",
    start: "2026-07",
    end: "2026-08",
    points: [
      "Built backend microservices in Python and FastAPI that can each be deployed on their own.",
      "Built and tested REST APIs with proper request validation and error handling, so fewer bad requests caused failures.",
      "Designed PostgreSQL tables and wrote the create, read, update and delete (CRUD) operations for them.",
      "Protected services against common attacks such as injection and broken authentication.",
      "Joined sprint planning and code reviews with the rest of the team.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Microservices", "REST APIs"],
  },
  {
    id: "iifa",
    company: "IIFA Tech",
    role: "MERN Stack Developer Intern",
    start: "2025-05",
    end: "2025-11",
    points: [
      "Built full web applications with MongoDB, Express.js, React.js and Node.js, from the screens to the database.",
      "Wrote REST APIs and connected them to the frontend.",
      "Designed React.js pages that work well on phones, tablets and desktops.",
      "Wrote the server-side logic in Node.js and Express.",
      "Worked with both MongoDB and SQL databases.",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "SQL"],
  },
];

export default experience;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function label(ym) {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

export function period({ start, end }) {
  return `${label(start)} to ${end ? label(end) : "Present"}`;
}
