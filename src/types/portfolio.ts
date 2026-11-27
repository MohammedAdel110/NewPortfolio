export interface ArchitectureNode {
  id: string;
  layer: string;
  title: string;
  detail: string;
}

export interface EngineeringDecision {
  title: string;
  rationale: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  repoUrl?: string;
  deploymentNote: string;
  summary: string;
  problemStatement: string;
  architecturePattern: string;
  architectureOverview: string;
  architectureNodes: ArchitectureNode[];
  engineeringDecisions: EngineeringDecision[];
  uxCraftNote: string;
  metrics: { label: string; value: string }[];
  stack: {
    backend: string[];
    frontend: string[];
    infrastructure: string[];
  };
  schematicType:
    | 'bidding-cqrs'
    | 'dispatch-rbac'
    | 'realtime-ai'
    | 'commerce-ledger'
    | 'concurrency-lock'
    | 'multitier-api';
}

export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  highlights: string[];
}

export interface EducationEntry {
  period: string;
  credential: string;
  institution: string;
  distinction: string;
  focus: string;
}

export interface CapabilityGroup {
  code: string;
  domain: string;
  statement: string;
  items: {
    name: string;
    context: string;
  }[];
}
