export type ProjectFilterCategory =
  | 'All Projects'
  | 'Full-Stack'
  | 'Backend'
  | 'AI & Innovation'
  | 'DevOps'
  | 'Academic';

export type ProjectGalleryGroup =
  | 'Featured Projects'
  | 'Academic Projects'
  | 'Hackathon & Innovation Projects'
  | 'DevOps & Technical Projects';

export type ProjectVisualKind =
  | 'meddelivery'
  | 'ecotrace'
  | 'link'
  | 'parksphere'
  | 'devops'
  | 'securenet'
  | 'generic';

export interface ArchitectureNode {
  layer: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  galleryGroup: ProjectGalleryGroup;
  filterCategories: Exclude<ProjectFilterCategory, 'All Projects'>[];
  featured?: boolean;
  programBadge?: string;
  contextNote?: string;
  summary: string;
  problemStatement: string;
  proposedSolution: string;
  systemArchitecture: string;
  architectureNodes: ArchitectureNode[];
  keyFeatures: string[];
  technologies: string[];
  myContributions: string[];
  visualKind: ProjectVisualKind;
  screenshotUrl?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  type: string;
  period?: string;
  location?: string;
  summary: string;
  highlights: string[];
  technologies?: string[];
  relatedProjectId?: string;
  relatedProjectLabel?: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  date: string;
  focus: string;
  credentialUrl?: string;
  certificateImageUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduated: string;
  coursework?: string[];
}

export interface StrengthItem {
  id: string;
  title: string;
  description: string;
}
