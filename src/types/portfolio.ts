export type ProjectCategory = "IoT & Mobile" | "Full-Stack Web" | "AI & Games";

export interface ProfileData {
  name: string;
  handle: string;
  degree: string;
  institution: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  portraitSrc: string;
  statusBadge: string;
  bio: string;
  careerObjective: string;
  fallbackPublicRepos: number;
  reference: {
    name: string;
    title: string;
    email: string;
  };
  personalSkills: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  role: string;
  year: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  repoFullName: string;
  githubUrl: string;
  fallbackStars: number;
  accentColor: string;
  logoSrc?: string;
  featured: boolean;
}

export interface EnrichedProject extends ProjectItem {
  stars: number;
  updatedAt?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  context: string;
  period: string;
  highlights: string[];
  technologies: string[];
}

export type CertificationIssuerKey = "sap" | "google" | "oracle" | "adbi" | "cisco" | "ibm";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuerKey: CertificationIssuerKey;
  issued: string;
  expires?: string;
  credentialTrack?: string;
  verifyUrl?: string;
  badgeImage?: string;
}

export interface SeminarItem {
  id: string;
  title: string;
  organizer: string;
  date: string;
  location: string;
}

export type TechIconKey =
  | "typescript"
  | "javascript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "framer"
  | "html5"
  | "css3"
  | "flutter"
  | "dart"
  | "reactnative"
  | "expo"
  | "esp32"
  | "arduino"
  | "nodejs"
  | "express"
  | "python"
  | "php"
  | "java"
  | "csharp"
  | "postgresql"
  | "mysql"
  | "supabase"
  | "firebase"
  | "mongodb"
  | "gemini"
  | "paddleocr"
  | "unity"
  | "git"
  | "github"
  | "vscode"
  | "ml"
  | "iotsensors"
  | "googleoauth"
  | "paypal"
  | "sql"
  | "r"
  | "cpp"
  | "mariadb"
  | "firestore"
  | "realtimedb"
  | "androidstudio"
  | "eclipse"
  | "figma"
  | "vercel"
  | "canva"
  | "googledrive"
  | "googledocs"
  | "gmail"
  | "xampp"
  | "weka"
  | "rapidminer"
  | "virtualbox"
  | "kalilinux"
  | "oracle"
  | "anaconda";

export interface StackTool {
  name: string;
  icon: TechIconKey;
}

export interface StackCategory {
  id: string;
  label: string;
  items: StackTool[];
}

export interface GithubRepoStats {
  stars: number;
  language?: string | null;
  updatedAt?: string;
}

export interface GithubSyncPayload {
  publicRepos: number;
  followers: number;
  fallback: boolean;
  fetchedAt: string;
  reposByFullName: Record<string, GithubRepoStats>;
}
