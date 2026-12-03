export type EducationStage =
  | 'class-10'
  | 'class-12'
  | 'early-college'
  | 'late-college';

export type ProblemInterest =
  | 'software-systems'
  | 'data-patterns'
  | 'visual-design'
  | 'hardware-robotics'
  | 'business-product'
  | 'biology-health';

export type LearningStyle =
  | 'hands-on-building'
  | 'structured-analysis'
  | 'creative-storytelling'
  | 'research-discovery';

export type ImmediatePriority =
  | 'choose-stream'
  | 'pick-career'
  | 'build-projects'
  | 'hackathons-internships'
  | 'land-first-job';

export type CareerTrackId =
  | 'software-engineering'
  | 'data-ai'
  | 'product-design'
  | 'embedded-robotics'
  | 'product-fintech'
  | 'biotech-health';

export type StreamId =
  | 'science-pcm'
  | 'science-pcb'
  | 'science-pcmb'
  | 'commerce-math'
  | 'commerce-general'
  | 'humanities';

export type NavSection =
  | 'compass'
  | 'streams'
  | 'roadmap'
  | 'opportunities'
  | 'tracker';

export type MilestoneStatus = 'not-started' | 'in-progress' | 'completed';

export type ApplicationStatus =
  | 'saved'
  | 'preparing'
  | 'applied'
  | 'interviewing';

export type OpportunityCategory =
  | 'course'
  | 'hackathon'
  | 'internship'
  | 'job';

export interface RoadmapMilestone {
  id: string;
  title: string;
  summary: string;
  durationWeeks: number;
  resourceName: string;
  resourceUrl: string;
  cost: 'Free' | 'Free Audit' | 'Paid';
  deliverable: string;
  bestForStages: EducationStage[];
}

export interface ProjectBrief {
  id: string;
  tier: 'Starter' | 'Intermediate' | 'Capstone';
  title: string;
  problemStatement: string;
  tools: string[];
  estimatedWeeks: number;
  deliverables: string[];
  recruiterSignal: string;
}

export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  title: string;
  goal: string;
  stageAdvice: Record<EducationStage, string>;
  milestones: RoadmapMilestone[];
}

export interface CareerTrack {
  id: CareerTrackId;
  title: string;
  shortTitle: string;
  tagline: string;
  dayInTheLife: string;
  image?: string;
  imageAlt?: string;
  primaryInterests: ProblemInterest[];
  bestLearningStyles: LearningStyle[];
  recommendedStreams: StreamId[];
  bridgeStreams: StreamId[];
  commonDegrees: string[];
  entranceExams: string[];
  entryRoles: string[];
  indiaSalaryRange: string;
  globalSalaryRange: string;
  firstJobPlaybook: {
    resumeFocus: string[];
    interviewBreakdown: string[];
    coldEmailSubject: string;
    coldEmailBody: string;
  };
  projects: ProjectBrief[];
  phases: RoadmapPhase[];
}

export interface StreamOption {
  id: StreamId;
  name: string;
  shortName: string;
  coreSubjects: string[];
  popularElectives: string[];
  summary: string;
  whoItFits: string;
  keyEntranceExams: string[];
  popularDegrees: string[];
  mythBuster: string;
  careerAccess: Record<CareerTrackId, 'direct' | 'bridge' | 'restricted'>;
}

export interface OpportunityItem {
  id: string;
  category: OpportunityCategory;
  title: string;
  organization: string;
  trackIds: CareerTrackId[];
  eligibleStages: EducationStage[];
  format: 'Online' | 'Hybrid' | 'In-Person';
  compensationOrCost: string;
  timeline: string;
  summary: string;
  prerequisite: string;
  url: string;
}

export interface SavedOpportunity {
  opportunityId: string;
  status: ApplicationStatus;
  note: string;
  savedAt: string;
}

export interface StudentProfile {
  stage: EducationStage;
  interest: ProblemInterest | null;
  learningStyle: LearningStyle | null;
  priority: ImmediatePriority | null;
  selectedTrackId: CareerTrackId;
  hasCompletedCompass: boolean;
}

export interface ReadinessItem {
  id: string;
  title: string;
  category: string;
  detail: string;
}

export interface PersistedStudentState {
  profile: StudentProfile;
  milestoneStatuses: Record<string, MilestoneStatus>;
  completedProjectIds: string[];
  savedOpportunities: SavedOpportunity[];
  readinessCompletedIds: string[];
}
