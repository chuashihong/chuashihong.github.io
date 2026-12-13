export const links = {
  github: "https://github.com/chuashihong",
  linkedin: "https://www.linkedin.com/in/chua-shi-hong-62742a222/",
  resume: "/resume.pdf",
};

export const experience = [
  {
    role: "Software Engineer",
    org: "Lucence",
    time: "May 2025 – Present",
    points: [
      "Developing a new procurement system for Finance (accounts payable and receivable), integrated with company-wide inventory.",
      "Developing a new laboratory system that tracks sample status and processing stages.",
      "Built the React frontend of an OCR order-intake app and rolled it out within about two months of joining, ahead of schedule, reducing manual data entry and errors.",
      "Delivered frontend upgrades and fixes for internal sample-tracking platforms, supporting user acceptance testing and documentation.",
      "Automated team-lead reporting with Google Apps Script, including Notion card creation and a weekly newsletter.",
      "Work with AWS (Lambda, API Gateway, S3, Cognito, IAM, CloudWatch) and the Serverless Framework.",
    ],
  },
  {
    role: "Database Engineer",
    org: "TP-Link",
    time: "Jul 2024 – Dec 2024",
    points: [
      "Built a restore workflow with Archery, with a potential 40% cut in restore time.",
      "Designed a dashboard for tracing database backups.",
      "Containerised and deployed applications with Docker and Kubernetes.",
    ],
  },
  {
    role: "Teaching Assistant, Database Systems",
    org: "National University of Singapore",
    time: "Aug 2023 – May 2024",
    points: ["Led two classes of 25 students on SQL, ER modelling and normalisation."],
  },
  {
    role: "Software Developer Intern",
    org: "The Software Practice",
    time: "May 2022 – Oct 2022",
    points: ["Built early-stage frontend for a government agency case management system with .NET, Tailwind CSS and Alpine.js."],
  },
];

export const projects = [
  {
    name: "Static Program Analyzer",
    time: "2024",
    text: "A team project built in two-week sprints. I reviewed code and refactored the codebase using design patterns.",
    tags: ["Design patterns", "PlantUML", "Jira"],
  },
  {
    name: "Dental Software",
    time: "2023",
    text: "Patient records management for dental clinics. I built the frontend and worked with the backend team on API integration.",
    tags: ["React", "Tailwind CSS", "Firebase"],
    image: "/dental.png",
  },
  {
    name: "Saviour of Savour",
    time: "2021",
    text: "Food delivery for an NUS residential area, where students deliver canteen food to their neighbours.",
    tags: ["Vue.js", "HTML", "CSS"],
    image: "/sos.png",
    url: "https://saviour-of-savour.web.app/",
  },
];

export const skills = {
  "Languages": ["Java", "Python", "C++", "C#", "JavaScript", "SQL"],
  "Databases": ["PostgreSQL", "MySQL", "MongoDB"],
  "Cloud and DevOps": ["AWS Lambda", "API Gateway", "S3", "IAM", "Cognito", "Serverless", "Docker", "Kubernetes"],
  "Web": ["React", "MobX", "Ant Design", "Tailwind CSS", "Django", ".NET"],
};
