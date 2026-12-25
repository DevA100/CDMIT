import { placeholder, supplied } from "@/types/editable";
import type { Programme } from "@/types/programme";
import type { DepartmentId } from "./departments";

type Identity = Pick<Programme, "slug" | "name" | "division"> & Partial<Programme>;

/**
 * Builds a programme. Fields not yet confirmed (level, duration, delivery, fee, projects,
 * audience, instructor) stay as placeholders; the UI hides them or shows an enquiry prompt.
 */
function programme(p: Identity): Programme {
  return {
    summary: placeholder(),
    skillAreas: placeholder(),
    topics: placeholder(),
    level: placeholder(),
    duration: placeholder(),
    format: placeholder(),
    overview: placeholder(),
    audience: placeholder(),
    prerequisites: placeholder(),
    outcomes: placeholder(),
    curriculum: placeholder(),
    tools: placeholder(),
    projects: placeholder(),
    instructor: placeholder(),
    tuition: placeholder(),
    payment: placeholder(),
    faqs: placeholder(),
    ...p,
  };
}

type Row = [slug: string, name: string, dept: DepartmentId, summary: string, topics: string[], outcome: string];

const proRows: Row[] = [
  ["frontend-development", "Frontend Development", "software-engineering",
    "Learn to create responsive, interactive websites and user interfaces.",
    ["HTML", "CSS", "JavaScript", "Responsive design", "React", "API integration", "Git", "Deployment"],
    "Build and deploy functional web interfaces."],
  ["backend-development", "Backend Development", "software-engineering",
    "Learn to develop server-side applications, APIs and business logic.",
    ["Programming fundamentals", "C#/.NET or Python", "REST APIs", "Databases", "Authentication", "Security", "Testing", "Deployment"],
    "Build functional backend services."],
  ["fullstack-development", "Fullstack Development", "software-engineering",
    "Learn to build complete web applications from frontend to backend.",
    ["HTML", "CSS", "JavaScript", "React", "Backend development", "APIs", "Databases", "Authentication", "Git", "Deployment"],
    "Develop and deploy a complete web application."],
  ["database-administration", "Database Administration", "software-engineering",
    "Learn to design, manage, secure and maintain databases.",
    ["SQL", "Relational database design", "PostgreSQL or SQL Server", "Queries", "Indexing", "Backup and recovery", "Access control", "Performance optimisation"],
    "Manage reliable database systems."],
  ["qa-testing", "QA Testing", "software-engineering",
    "Learn how to test software, identify defects and improve product quality.",
    ["Software testing fundamentals", "Test planning", "Manual testing", "Test cases", "Bug reporting", "API testing", "Regression testing", "Introductory automation"],
    "Execute and document software testing activities."],
  ["devops", "DevOps", "software-engineering",
    "Learn how development and operations practices support reliable software delivery.",
    ["Linux fundamentals", "Git", "CI/CD", "Docker", "Deployment", "Cloud fundamentals", "Monitoring", "Infrastructure basics"],
    "Build and manage a basic software delivery pipeline."],
  ["cybersecurity", "Cybersecurity", "cybersecurity-cloud",
    "Understand how to protect systems, networks, applications and data.",
    ["Security fundamentals", "Threats", "Vulnerabilities", "Access management", "Network security", "Incident response", "Risk management", "Security best practices"],
    "Understand and apply foundational defensive security practices."],
  ["ethical-hacking", "Ethical Hacking", "cybersecurity-cloud",
    "Learn authorised security assessment and vulnerability identification in controlled environments.",
    ["Networking", "Linux", "Reconnaissance", "Vulnerability assessment", "Web application security", "Penetration-testing methodology", "Reporting"],
    "Conduct basic authorised security assessments in lab environments."],
  ["cloud-computing", "Cloud Computing", "cybersecurity-cloud",
    "Understand cloud infrastructure and how organisations deploy and manage applications online.",
    ["Cloud concepts", "Virtual machines", "Storage", "Networking", "Identity and access management", "Deployment", "Security", "Cost awareness"],
    "Deploy and manage basic cloud resources."],
  ["data-analysis", "Data Analysis", "data-product-project",
    "Learn to collect, clean, analyse and interpret data for decision-making.",
    ["Excel", "SQL", "Data cleaning", "Python fundamentals", "Data visualisation", "Dashboards", "Analytical storytelling"],
    "Analyse datasets and present actionable insights."],
  ["product-design-ui-ux", "Product Design (UI/UX)", "data-product-project",
    "Learn to design useful, accessible and engaging digital products.",
    ["User research", "Personas", "User journeys", "Wireframing", "Prototyping", "Interface design", "Usability testing", "Figma"],
    "Create a portfolio-ready digital product design."],
  ["project-management", "Project Management", "data-product-project",
    "Learn to plan, coordinate and deliver projects effectively.",
    ["Project lifecycle", "Scope", "Scheduling", "Budgeting", "Risk", "Stakeholder management", "Agile", "Scrum", "Documentation", "Project tools"],
    "Develop and manage a structured project plan."],
  ["graphic-design", "Graphic Design", "creative-media",
    "Develop visual communication skills for brands and businesses.",
    ["Design principles", "Typography", "Colour", "Composition", "Branding", "Social media graphics", "Canva or Adobe applications"],
    "Create a professional design portfolio."],
  ["video-editing", "Video Editing", "creative-media",
    "Learn to produce engaging video content for digital platforms and businesses.",
    ["Editing principles", "Storytelling", "Transitions", "Sound", "Colour correction", "Captions", "Export formats"],
    "Edit and produce finished video content."],
  ["social-media-management", "Social Media Management", "creative-media",
    "Learn to manage social media accounts strategically for individuals and organisations.",
    ["Platform strategy", "Content planning", "Community management", "Analytics", "Engagement", "Reporting", "Campaign coordination"],
    "Develop a practical social media management plan."],
  ["digital-marketing", "Digital Marketing", "creative-media",
    "Learn to promote products, services and businesses through digital channels.",
    ["Digital strategy", "SEO", "Content marketing", "Social media advertising", "Email marketing", "Campaign planning", "Analytics", "Conversion optimisation"],
    "Design and evaluate a digital marketing campaign."],
  ["virtual-assistant-training", "Virtual Assistant Training", "digital-business",
    "Develop the administrative, communication and digital skills required to support businesses remotely.",
    ["Email and calendar management", "Documentation", "Research", "Customer support", "Productivity tools", "Task management", "Professional communication"],
    "Develop a virtual assistance portfolio and service workflow."],
  ["it-fundamentals", "IT Fundamentals", "digital-business",
    "Build a foundation in information technology and digital literacy.",
    ["Computer hardware", "Operating systems", "Software", "Networking", "Internet concepts", "Cybersecurity awareness", "Troubleshooting", "Productivity applications"],
    "Understand and confidently use essential IT systems."],
  ["blockchain-and-cryptocurrency-training", "Blockchain and Cryptocurrency Training", "emerging-tech-finance",
    "Understand blockchain technology, distributed ledgers, digital assets, wallets, smart contracts and the broader blockchain ecosystem. Includes responsible digital asset awareness, security and risk education.",
    ["Blockchain technology", "Distributed ledgers", "Digital assets", "Wallets", "Smart contracts", "The blockchain ecosystem", "Responsible digital asset awareness", "Security and risk education"],
    "Understand blockchain applications and associated risks."],
  ["forex-training", "Forex Training", "emerging-tech-finance",
    "Learn the fundamentals of the foreign exchange market and how currency trading works.",
    ["Currency pairs", "Pips", "Spreads", "Market structure", "Technical and fundamental analysis", "Risk management", "Trading psychology"],
    "Understand forex markets and responsible risk management."],
];

/** 20 Professional Development programmes. Blockchain and Forex carry a risk disclosure. */
export const professionalProgrammes: Programme[] = proRows.map(([slug, name, departmentId, summary, topics, outcome]) =>
  programme({
    slug, name, departmentId, division: "professional",
    summary: supplied(summary),
    topics: supplied(topics),
    outcomes: supplied([outcome]),
    regulatedFinance: departmentId === "emerging-tech-finance",
  }),
);

/** 3 Young Learners programmes. Only confirmed content is filled in. */
export const youngLearnerProgrammes: Programme[] = [
  programme({
    slug: "creative-coding-with-scratch",
    name: "Creative Coding with Scratch",
    division: "young-learners",
    summary: supplied("Children explore technology, develop creative thinking and build their first games, animations and digital projects."),
    topics: supplied([
      "Creative coding with Scratch",
      "Introduction to programming logic",
      "Interactive game development",
      "Animation and digital storytelling",
      "Creative problem-solving through technology",
    ]),
  }),
  programme({ slug: "it-fundamentals", name: "IT Fundamentals", division: "young-learners" }),
  programme({ slug: "basic-programming", name: "Basic Programming", division: "young-learners" }),
];

export const pathways = [
  {
    id: "7-10",
    name: "Creative Coding Explorers",
    ages: "Ages 7–10",
    description:
      "Children are introduced to computers and coding concepts through Scratch. They explore sequences, events, loops, characters, animations, interactive stories and simple games.",
  },
  {
    id: "11-15",
    name: "Young Game Creators",
    ages: "Ages 11–15",
    description:
      "Learners develop programming logic through variables, conditions, loops, events, game mechanics, interactive storytelling, animation, debugging and project development.",
  },
] as const;

export const ageGroups = [
  { id: "7-10", label: "Ages 7–10" },
  { id: "11-15", label: "Ages 11–15" },
] as const;

export const programmesFor = (division: Programme["division"]) =>
  division === "professional" ? professionalProgrammes : youngLearnerProgrammes;

export const getProgramme = (division: Programme["division"], slug: string) =>
  programmesFor(division).find((p) => p.slug === slug);
