import type { CertificationItem, ExperienceItem, SeminarItem } from "@/types/portfolio";

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "furfeel-lead",
    role: "Main Developer & Academic Project Team Leader — FurFeel",
    organization: "Technological Institute of the Philippines – Quezon City",
    context: "Capstone Project & Partner Organization Collaboration",
    period: "2026",
    highlights: [
      "Led and coordinated cross-functional team members, delegating engineering tasks and tracking milestones.",
      "Integrated wearable ESP32 biometric/behavioral sensor technology with a Flutter owner mobile app and React veterinary web dashboard.",
      "Implemented Supabase database workflows and machine learning-based canine stress classification in coordination with a partner organization.",
    ],
    technologies: ["ESP32", "Flutter", "React", "Supabase", "IoT Sensors", "Machine Learning"],
  },
  {
    id: "jayjef-dev",
    role: "Main Developer — Inventory Management System",
    organization: "JayJef Auto Parts & Supplies",
    context: "Industry / Business Software Engagement",
    period: "2026",
    highlights: [
      "Developed a web-based inventory management platform supporting stock monitoring, inventory workflows, and business reporting.",
      "Integrated a Python PaddleOCR microservice to scan and extract line items from supplier receipts.",
      "Designed relational PostgreSQL schemas and Node.js/Express APIs tailored to daily operations.",
    ],
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "Python", "PaddleOCR"],
  },
  {
    id: "aws-student-org",
    role: "Member — AWS Student Organization",
    organization: "Technological Institute of the Philippines – Quezon City",
    context: "Extra & Co-Curricular Engagement",
    period: "2026",
    highlights: [
      "Active member participating in campus cloud computing workshops, developer communities, and student tech initiatives.",
    ],
    technologies: ["Cloud Foundations", "Community"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "sap-genai-abap",
    title: "SAP Certified – SAP Generative AI Developer – ABAP Cloud",
    issuer: "SAP",
    issued: "October 2026",
    expires: "October 2027",
  },
  {
    id: "sap-backend-abap",
    title: "SAP Certified – Back-End Developer – ABAP Cloud",
    issuer: "SAP",
    issued: "October 2026",
    expires: "October 2027",
  },
  {
    id: "gemini-k12",
    title: "Gemini Certification for Students (K12)",
    issuer: "Google Gemini",
    issued: "October 2026",
    expires: "October 2029",
  },
  {
    id: "oci-dev-pro",
    title: "Oracle Cloud Infrastructure 2025 Certified Developer Professional",
    issuer: "Oracle",
    issued: "September 2025",
    expires: "September 2027",
  },
  {
    id: "oci-ai-foundations",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    issued: "September 2025",
    expires: "September 2027",
  },
  {
    id: "oci-foundations",
    title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    issuer: "Oracle",
    issued: "September 2025",
    expires: "September 2027",
  },
  {
    id: "adbi-cybersecurity",
    title: "Cybersecurity – Asian Development Bank Institute (ADBI)",
    issuer: "Asian Development Bank Institute (ADBI)",
    issued: "November 2026",
  },
];

export const SEMINARS: SeminarItem[] = [
  {
    id: "tip-techx-2026",
    title: "T.I.P. TechX Summit 2026: Creating What's Next",
    organizer: "Technological Institute of the Philippines",
    date: "October 15, 2026",
    location: "Quezon City",
  },
  {
    id: "acm-ai-2025",
    title: "Shaping the Future with AI: Machine Learning to Deep Learning",
    organizer: "Association for Computer Machinery – TIP QC Chapter",
    date: "September 16, 2025",
    location: "Quezon City",
  },
  {
    id: "computing-tour-2025",
    title: "Current Trends and Issues in Computing Tour",
    organizer: "Technological Institute of the Philippines",
    date: "May 9, 2025",
    location: "Subic, Zambales",
  },
  {
    id: "pdcp-analytics-2025",
    title: "Data Analytics in the New Innovation of 21st Century Technology",
    organizer: "Programming Development Center Philippines (PDCP)",
    date: "March 1, 2025",
    location: "Anastacio Madrilejo Heritage Building, Quezon City",
  },
];
