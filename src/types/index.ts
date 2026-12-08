export type UserRole = 'student' | 'admin';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  emailVerified: boolean;
  createdAt: string;
}

export type SkillSource = 'profile' | 'resume' | 'assessed';

export interface StudentSkill {
  id: string;
  name: string;
  normalizedName: string;
  category: string;
  source: SkillSource;
  selfReportedLevel: number; // 0-100
  assessedLevel: number | null; // null if never practically assessed
  lastAssessedAt?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
}

export interface StudentProfile {
  fullName: string;
  email: string;
  collegeName: string;
  educationLevel: string;
  degree: string;
  branch: string;
  academicYear: string;
  graduationYear: string;
  programmingLanguages: string[];
  technicalSkills: string[];
  projects: ProjectItem[];
  certifications: string[];
  internships: string;
  preferredCareerRoleId: string;
  onboardingCompleted: boolean;
  weeklyHoursGoal: number;
}

export interface ResumeRecord {
  id: string;
  fileName: string;
  fileSizeBytes: number;
  uploadedAt: string;
  extractedText: string;
  extractedSkills: string[];
  extractedLanguages: string[];
  extractedEducation: string[];
  extractedProjects: string[];
  extractedCertifications: string[];
  extractedExperience: string[];
  confirmed: boolean;
  analysisMode: 'ai' | 'deterministic-fallback' | 'client-preview';
}

export interface RequiredSkill {
  id: string;
  skillName: string;
  normalizedName: string;
  category: string;
  requiredProficiency: number; // 0-100
  importance: 'Critical' | 'High' | 'Recommended';
  weight: number; // 1-5
  prerequisites: string[];
  whyRequired: string;
}

export interface CareerRole {
  id: string;
  name: string;
  shortTag: string;
  description: string;
  dataSource: string;
  lastUpdated: string;
  requiredSkills: RequiredSkill[];
}

export type GapStatus = 'available' | 'needs_practice' | 'missing';

export interface SkillGapItem {
  skillName: string;
  category: string;
  importance: 'Critical' | 'High' | 'Recommended';
  requiredProficiency: number;
  currentEvidenceScore: number;
  source: SkillSource | 'none';
  status: GapStatus;
  prerequisites: string[];
  whyRequired: string;
  recommendation: string;
}

export interface SkillGapReport {
  roleId: string;
  roleName: string;
  readinessScore: number; // 0-100 evidence-weighted estimate
  availableCount: number;
  needsPracticeCount: number;
  missingCount: number;
  items: SkillGapItem[];
  summaryExplanation: string;
  generatedAt: string;
}

export interface LearningResource {
  id: string;
  skillName: string;
  title: string;
  provider: string;
  url: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedHours: number;
}

export interface LearningTask {
  id: string;
  stepNumber: number;
  skillName: string;
  topicTitle: string;
  objective: string;
  stage: 'Beginner' | 'Intermediate' | 'Advanced';
  priority: 'High' | 'Medium' | 'Foundational';
  estimatedHours: number;
  practiceTask: string;
  resources: LearningResource[];
  completed: boolean;
  completedAt?: string;
  reasonSuggested: string;
}

export interface AssessmentQuestion {
  id: string;
  assessmentId: string;
  topic: string;
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SkillAssessment {
  id: string;
  title: string;
  skillName: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  description: string;
  questions: AssessmentQuestion[];
}

export interface AssessmentAnswerRecord {
  questionId: string;
  topic: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string;
  prompt: string;
  options: string[];
}

export interface AssessmentAttempt {
  id: string;
  assessmentId: string;
  assessmentTitle: string;
  skillName: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  weakTopics: string[];
  completedAt: string;
  answers: AssessmentAnswerRecord[];
}

export interface ProgressSnapshot {
  id: string;
  dateLabel: string;
  readinessScore: number;
  completedTasks: number;
  averageAssessmentScore: number;
}

export interface AdminStudentSummary {
  id: string;
  fullName: string;
  email: string;
  collegeName: string;
  role: UserRole;
  preferredRoleName: string;
  readinessScore: number;
  assessmentsCount: number;
  active: boolean;
  joinedAt: string;
}
