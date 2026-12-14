export type DomainCategory =
  | "Robotics"
  | "UAV Engineering"
  | "AI/ML"
  | "Embedded Systems"
  | "Mechanical Design"
  | "Agriculture"
  | "Assistive Technology"
  | "Manufacturing";

export interface ProfileData {
  name: string;
  headline: string;
  tagline: string;
  heroSummary: string;
  location: string;
  degree: string;
  institution: string;
  educationPeriod: string;
  cgpa: string;
  academicStatus: string;
  expectedGraduation: string;
  githubUrl: string;
  linkedinUrl: string;
  emailPlaceholder: string;
  emailConfirmed: boolean;
  engineeringDomains: {
    code: string;
    title: string;
    summary: string;
    capabilities: string[];
  }[];
  aboutNarrative: {
    academicBackground: string;
    engineeringPhilosophy: string;
    integrationApproach: string;
    researchAndProductFocus: string;
  };
}

export interface CompanyProject {
  title: string;
  context?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  verificationNote?: string;
}

export interface ExperienceRole {
  title: string;
  responsibilities: string[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  period: string;
  department?: string;
  location?: string;
  roles: ExperienceRole[];
  projects: CompanyProject[];
  manufacturingExposure?: {
    operated: string[];
    assistedOrObserved: string[];
  };
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export type MediaCategory =
  | "Prototype"
  | "CAD & Mechanical"
  | "Circuit & Wiring"
  | "Architecture & Flow"
  | "Testing & Results";

export interface CategorizedMediaItem {
  url: string;
  caption: string;
  category: MediaCategory;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  featured: boolean;
  organizationContext?: string;
  categories: DomainCategory[];
  status: string;
  statusTone: "verified" | "testing" | "caution";
  repoUrl: string;
  liveUrl?: string;
  summary: string;
  problemStatement: string;
  systemOverview: string;
  roleAndContribution: {
    ownershipType: "Individual" | "Team" | "Joint Hardware & Software" | "Internship Project";
    individualContribution: string;
    teamOrAttribution?: string;
  };
  hardwareAndElectronics: string[];
  mechanicalAndCad: string[];
  softwareAndAi: string[];
  implementedFeatures: string[];
  plannedOrConceptual: string[];
  manufacturingSequence?: {
    stage: string;
    detail: string;
  }[];
  testingAndValidation?: {
    observedResults: string[];
    challenges: string[];
    limitations: string[];
  };
  engineeringTradeoffs?: {
    challenge: string;
    rootCause: string;
    resolution: string;
  }[];
  powerAndBom?: {
    subsystem: string;
    component: string;
    railOrSpec: string;
    notes: string;
  }[];
  stlModel?: {
    url: string;
    label: string;
    repoPath: string;
    parts?: { url: string; matrix: number[] }[];
  };
  specs: ProjectSpec[];
  architectureNodes: {
    layer: string;
    components: string[];
  }[];
  media: {
    primaryImage?: string;
    primaryVideo?: string;
    videos?: { url: string; caption: string; label?: string }[];
    gallery?: { url: string; caption: string; category?: MediaCategory }[];
    diagramNote?: string;
  };
  disclaimer?: string;
}

export interface ArchiveRepoItem {
  title: string;
  repoUrl: string;
  liveUrl?: string;
  stack: string[];
  summary: string;
  status: string;
}

export interface ManufacturingStage {
  code: string;
  title: string;
  exposureLevel: string;
  scope: string;
  processesAndTools: string[];
  materialsAndTolerances: string;
  linkedProjects: { label: string; href: string }[];
}

export interface ResearchDirection {
  code: string;
  title: string;
  problem: string;
  approach: string;
  hardware: string[];
  aiComponents: string[];
  priorPreparation: string;
  evaluationPlan: string;
}

export type CertificationDomain =
  | "Robotics, Control & Simulation"
  | "AI, Cloud & Data Science"
  | "IoT & Embedded Systems"
  | "Programming & Foundations";

export interface AchievementItem {
  title: string;
  category: "Competition / Hackathon" | "Mentoring / Workshop" | "Certification / Training";
  domain?: CertificationDomain;
  issuer?: string;
  issued?: string;
  credentialId?: string;
  status:
    | "Verified via LinkedIn"
    | "Documented on CV"
    | "Pending Confirmation"
    | "Listed in Brief — Needs Verification";
  notes: string;
  evidenceLinks?: { label: string; url: string }[];
}
