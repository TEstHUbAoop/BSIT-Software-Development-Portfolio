import type {
  ExperienceItem,
  FactItem,
  NavItem,
  Project,
  ProjectCategory,
  SkillGroup,
} from "@/types/portfolio";

export const PROFILE = {
  initials: "RC",
  name: "Rick Cabugnason",
  tagline: "BSIT · Software Development",
  practicumBadge: "486-Hour BSIT Practicum (Traditional Track)",
  availabilityBadge: "Available for a 486-hour practicum",
  headlineStart: "Software Development student with",
  headlineHighlight: "remote operations experience.",
  summary:
    "Final-year BSIT student at MMCL/MMDC on the Latin honors track—combining AWS deployment, Apps Script automation, and 3+ years of U.S. operations experience.",
  email: "lr.rcabugnason@mmdc.mcl.edu.ph",
  phone: "+63 994 601 2923",
  phoneHref: "tel:+639946012923",
  studentId: "2023170053",
  linkedinUrl: "https://linkedin.com/in/rick-cabugnason-959059257",
  linkedinHandle: "rick-cabugnason-959059257",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const HERO_FACTS: FactItem[] = [
  { label: "Education", value: "BSIT (2027)" },
  { label: "Standing", value: "Latin Honors" },
  { label: "Cloud", value: "AWS Amplify / IAM / SES" },
  { label: "Location", value: "Iloilo City, PH" },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Cloud & Web",
  "Systems",
  "Automation",
];

export const PROJECTS: Project[] = [
  {
    title: "KaBarangayConnect",
    meta: "Capstone 2",
    description:
      "A web-based barangay management and incident reporting application deployed through AWS.",
    tags: ["AWS Amplify", "IAM", "SES"],
    category: "Cloud & Web",
  },
  {
    title: "FinMark",
    meta: "Group project",
    description:
      "A microservice-based subscription and operations portal featuring role-based admin workflows, service catalog management, order approvals, and KPI analytics.",
    tags: ["Microservices", "Admin UI", "Approval Workflows", "KPI Analytics"],
    category: "Systems",
    image: `${import.meta.env.BASE_URL}assets/finmark-dashboard.jpg`,
    imageAlt:
      "FinMark Corporation Admin Dashboard showing Overview, Services, Orders, Manage services, total subscriptions, revenue collected, and pending approvals",
    highlights: [
      "Multi-view workspace across Overview, Services, Orders, and Manage services",
      "Real-time KPI cards tracking subscriptions, revenue collected, and pending approvals",
      "Admin role controls, account switching, and approval queue workflows",
    ],
  },
  {
    title: "Smart Tracking System",
    meta: "Group project",
    description:
      "An asset tracking concept connecting IoT data, blockchain records, and Tableau dashboards.",
    tags: ["IoT", "Blockchain", "Tableau"],
    category: "Systems",
  },
  {
    title: "ChillBites",
    meta: "Web project",
    description:
      "A responsive food website built with core web technologies and published through GitHub.",
    tags: ["HTML", "CSS", "GitHub"],
    category: "Cloud & Web",
  },
  {
    title: "Billing Automation",
    meta: "HealEx",
    description:
      "Redesigned an Excel billing workflow, repaired Apps Script automation, and documented an AdvancedMD SOP.",
    tags: ["Apps Script", "Excel", "AdvancedMD"],
    category: "Automation",
  },
  {
    title: "NationalOn Proposal",
    meta: "Web proposal",
    description: "A website structure and content direction deck prepared for nationalon.com.au.",
    tags: ["Information architecture", "Web", "Deck"],
    category: "Cloud & Web",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "HealEx / SMI",
    role: "Billing Specialist",
    date: "2026 — Present",
    location: "Remote",
    detail: "EDI/ERA workflows, Apps Script troubleshooting, and operational SOP development.",
  },
  {
    company: "Lab Testing Solutions",
    role: "Virtual Assistant",
    date: "Jul 2025 — Feb 2026",
    location: "Remote",
    detail: "Managed portal operations and SOPs supporting a network of 10,000+ testing sites.",
  },
  {
    company: "Carelon",
    role: "Insurance Verification",
    date: "Apr 2023 — Jun 2025",
    detail: "Handled insurance verification in Salesforce with zero HIPAA violations.",
  },
  {
    company: "Panasiatic",
    role: "Customer Service Representative",
    date: "Mar 2022 — Mar 2023",
    detail: "Supported customers for a U.S. telecommunications account.",
  },
  {
    company: "Danny's Hardware",
    role: "Branch Manager",
    date: "Feb 2016 — Jan 2022",
    detail: "Led daily branch operations and managed a team of 8–10 staff.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: "01",
    title: "Web / Cloud",
    skills: ["HTML", "CSS", "JavaScript", "Apps Script", "AWS Amplify", "IAM", "SES"],
  },
  {
    number: "02",
    title: "Data",
    skills: ["Excel", "Tableau", "Salesforce"],
  },
  {
    number: "03",
    title: "Operations",
    skills: ["AdvancedMD", "EDI / ERA", "SOP development"],
  },
  {
    number: "04",
    title: "Remote setup",
    skills: ["100 Mbps fiber", "UPS backup"],
  },
];
