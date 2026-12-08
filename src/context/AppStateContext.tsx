import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';
import {
  CAREER_ROLES,
  LEARNING_RESOURCES,
  SKILL_ASSESSMENTS,
  SKILL_CATEGORIES,
  buildPersonalizedRoadmap,
  computeSkillGapReport,
  normalizeSkillName,
} from '../data/industryCatalog';
import type {
  AdminStudentSummary,
  AssessmentAttempt,
  AuthUser,
  CareerRole,
  LearningResource,
  LearningTask,
  ProgressSnapshot,
  ResumeRecord,
  SkillAssessment,
  SkillGapReport,
  StudentProfile,
  StudentSkill,
} from '../types';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}

interface AppStateContextValue {
  user: AuthUser | null;
  profile: StudentProfile;
  skills: StudentSkill[];
  resume: ResumeRecord | null;
  careerRoles: CareerRole[];
  resources: LearningResource[];
  assessments: SkillAssessment[];
  categories: string[];
  completedTaskIds: string[];
  attempts: AssessmentAttempt[];
  progressHistory: ProgressSnapshot[];
  selectedRole: CareerRole;
  gapReport: SkillGapReport;
  roadmap: LearningTask[];
  toasts: ToastMessage[];
  adminStudents: AdminStudentSummary[];
  isSamplePreview: boolean;
  notify: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  signInDemoStudent: (name: string, email: string, college?: string, educationLevel?: string) => void;
  signInDemoAdmin: (email: string) => void;
  signOut: () => void;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  completeOnboarding: (data: StudentProfile) => void;
  setPreferredRole: (roleId: string) => void;
  saveResumeExtraction: (record: ResumeRecord, confirmedSkills: string[]) => void;
  addManualSkill: (skillName: string, selfLevel?: number) => void;
  removeSkill: (skillId: string) => void;
  toggleRoadmapTask: (taskId: string) => void;
  recordAssessmentAttempt: (attempt: AssessmentAttempt) => void;
  loadSampleStudentPreview: () => void;
  resetStudentData: () => void;
  // Admin management actions (Module 1 interactive state, wired to RBAC API in Modules 3-6)
  upsertCareerRole: (role: CareerRole) => void;
  deleteCareerRole: (roleId: string) => void;
  addLearningResource: (resource: LearningResource) => void;
  deleteLearningResource: (resourceId: string) => void;
  addCategory: (name: string) => void;
  addAssessmentQuestion: (assessmentId: string, question: SkillAssessment['questions'][number]) => void;
  toggleStudentActive: (studentId: string) => void;
}

const EMPTY_PROFILE: StudentProfile = {
  fullName: '',
  email: '',
  collegeName: '',
  educationLevel: 'Undergraduate (B.Tech / B.E.)',
  degree: '',
  branch: '',
  academicYear: '3rd Year',
  graduationYear: '2027',
  programmingLanguages: [],
  technicalSkills: [],
  projects: [],
  certifications: [],
  internships: '',
  preferredCareerRoleId: 'ai-ml-engineer',
  onboardingCompleted: false,
  weeklyHoursGoal: 8,
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<StudentProfile>(EMPTY_PROFILE);
  const [skills, setSkills] = useState<StudentSkill[]>([]);
  const [resume, setResume] = useState<ResumeRecord | null>(null);
  const [careerRoles, setCareerRoles] = useState<CareerRole[]>(CAREER_ROLES);
  const [resources, setResources] = useState<LearningResource[]>(LEARNING_RESOURCES);
  const [assessments, setAssessments] = useState<SkillAssessment[]>(SKILL_ASSESSMENTS);
  const [categories, setCategories] = useState<string[]>([...SKILL_CATEGORIES]);
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>([]);
  const [attempts, setAttempts] = useState<AssessmentAttempt[]>([]);
  const [progressHistory, setProgressHistory] = useState<ProgressSnapshot[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isSamplePreview, setIsSamplePreview] = useState(false);

  const [adminStudents, setAdminStudents] = useState<AdminStudentSummary[]>([
    {
      id: 'sample-stu-1',
      fullName: 'Sample Student (Preview)',
      email: 'student.preview@university.edu',
      collegeName: 'National Institute of Engineering',
      role: 'student',
      preferredRoleName: 'AI/ML Engineer',
      readinessScore: 54,
      assessmentsCount: 2,
      active: true,
      joinedAt: '2026-11-28',
    },
  ]);

  const notify = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const selectedRole = useMemo(() => {
    return (
      careerRoles.find((r) => r.id === profile.preferredCareerRoleId) ||
      careerRoles[0]
    );
  }, [careerRoles, profile.preferredCareerRoleId]);

  const gapReport = useMemo(() => {
    return computeSkillGapReport(selectedRole, skills, profile);
  }, [selectedRole, skills, profile]);

  const roadmap = useMemo(() => {
    return buildPersonalizedRoadmap(gapReport, completedTaskIds, attempts);
  }, [gapReport, completedTaskIds, attempts]);

  const signInDemoStudent = useCallback(
    (name: string, email: string, college = '', educationLevel = 'Undergraduate (B.Tech / B.E.)') => {
      const cleanName = name.trim() || email.split('@')[0];
      setUser({
        id: `stu-${Date.now()}`,
        fullName: cleanName,
        email: email.trim(),
        role: 'student',
        emailVerified: true,
        createdAt: new Date().toISOString(),
      });
      setProfile((prev) => ({
        ...prev,
        fullName: prev.fullName || cleanName,
        email: email.trim(),
        collegeName: prev.collegeName || college,
        educationLevel: prev.educationLevel || educationLevel,
      }));
    },
    []
  );

  const signInDemoAdmin = useCallback((email: string) => {
    setUser({
      id: 'admin-1',
      fullName: 'Platform Administrator',
      email: email.trim(),
      role: 'admin',
      emailVerified: true,
      createdAt: new Date().toISOString(),
    });
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    setIsSamplePreview(false);
  }, []);

  const updateProfile = useCallback((patch: Partial<StudentProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const completeOnboarding = useCallback(
    (data: StudentProfile) => {
      const completed: StudentProfile = { ...data, onboardingCompleted: true };
      setProfile(completed);
      setIsSamplePreview(false);

      const initialSkills: StudentSkill[] = [
        ...data.programmingLanguages,
        ...data.technicalSkills,
      ]
        .filter((s) => s.trim().length > 0)
        .map((raw) => {
          const norm = normalizeSkillName(raw);
          return {
            id: `skill-${norm}-${Math.random().toString(36).slice(2, 6)}`,
            name: raw.trim(),
            normalizedName: norm,
            category: 'Confirmed via Onboarding',
            source: 'profile',
            selfReportedLevel: 55,
            assessedLevel: null,
          };
        });

      // Deduplicate normalized names
      const uniqueMap = new Map<string, StudentSkill>();
      for (const item of initialSkills) {
        if (!uniqueMap.has(item.normalizedName)) {
          uniqueMap.set(item.normalizedName, item);
        }
      }
      const deduped = Array.from(uniqueMap.values());
      setSkills(deduped);

      const role =
        careerRoles.find((r) => r.id === completed.preferredCareerRoleId) ||
        careerRoles[0];
      const initialReport = computeSkillGapReport(role, deduped, completed);
      setProgressHistory([
        {
          id: `snap-${Date.now()}`,
          dateLabel: 'Initial Profile',
          readinessScore: initialReport.readinessScore,
          completedTasks: 0,
          averageAssessmentScore: 0,
        },
      ]);
    },
    [careerRoles]
  );

  const setPreferredRole = useCallback((roleId: string) => {
    setProfile((prev) => ({ ...prev, preferredCareerRoleId: roleId }));
  }, []);

  const saveResumeExtraction = useCallback(
    (record: ResumeRecord, confirmedSkills: string[]) => {
      setResume({ ...record, confirmed: true });
      setSkills((prev) => {
        const next = [...prev];
        for (const raw of confirmedSkills) {
          const norm = normalizeSkillName(raw);
          if (!norm) continue;
          const existing = next.find((s) => s.normalizedName === norm);
          if (!existing) {
            next.push({
              id: `res-skill-${norm}-${Math.random().toString(36).slice(2, 6)}`,
              name: raw.trim(),
              normalizedName: norm,
              category: 'Extracted from Resume',
              source: 'resume',
              selfReportedLevel: 55,
              assessedLevel: null,
            });
          }
        }
        return next;
      });
    },
    []
  );

  const addManualSkill = useCallback((skillName: string, selfLevel = 55) => {
    const trimmed = skillName.trim();
    if (!trimmed) return;
    const norm = normalizeSkillName(trimmed);
    setSkills((prev) => {
      if (prev.some((s) => s.normalizedName === norm)) return prev;
      return [
        ...prev,
        {
          id: `manual-${norm}-${Date.now()}`,
          name: trimmed,
          normalizedName: norm,
          category: 'Added by Student',
          source: 'profile',
          selfReportedLevel: selfLevel,
          assessedLevel: null,
        },
      ];
    });
  }, []);

  const removeSkill = useCallback((skillId: string) => {
    setSkills((prev) => prev.filter((s) => s.id !== skillId));
  }, []);

  const toggleRoadmapTask = useCallback(
    (taskId: string) => {
      setCompletedTaskIds((prev) => {
        const exists = prev.includes(taskId);
        const next = exists ? prev.filter((id) => id !== taskId) : [...prev, taskId];
        setProgressHistory((hist) => [
          ...hist,
          {
            id: `snap-${Date.now()}`,
            dateLabel: `Task ${next.length} Update`,
            readinessScore: gapReport.readinessScore,
            completedTasks: next.length,
            averageAssessmentScore:
              attempts.length > 0
                ? Math.round(
                    attempts.reduce((a, b) => a + b.scorePercent, 0) / attempts.length
                  )
                : 0,
          },
        ]);
        return next;
      });
    },
    [gapReport.readinessScore, attempts]
  );

  const recordAssessmentAttempt = useCallback(
    (attempt: AssessmentAttempt) => {
      setAttempts((prev) => [attempt, ...prev]);

      const normSkill = normalizeSkillName(attempt.skillName);
      setSkills((prevSkills) => {
        const existingIdx = prevSkills.findIndex((s) => s.normalizedName === normSkill);
        const updatedSkill: StudentSkill =
          existingIdx >= 0
            ? {
                ...prevSkills[existingIdx],
                source: 'assessed',
                assessedLevel: attempt.scorePercent,
                lastAssessedAt: attempt.completedAt,
              }
            : {
                id: `assessed-${normSkill}-${Date.now()}`,
                name: attempt.skillName,
                normalizedName: normSkill,
                category: 'Practically Assessed',
                source: 'assessed',
                selfReportedLevel: attempt.scorePercent,
                assessedLevel: attempt.scorePercent,
                lastAssessedAt: attempt.completedAt,
              };

        const nextSkills =
          existingIdx >= 0
            ? prevSkills.map((s, idx) => (idx === existingIdx ? updatedSkill : s))
            : [...prevSkills, updatedSkill];

        const updatedReport = computeSkillGapReport(selectedRole, nextSkills, profile);
        setProgressHistory((hist) => [
          ...hist,
          {
            id: `snap-${Date.now()}`,
            dateLabel: `${attempt.skillName} Quiz`,
            readinessScore: updatedReport.readinessScore,
            completedTasks: completedTaskIds.length,
            averageAssessmentScore: attempt.scorePercent,
          },
        ]);
        return nextSkills;
      });
    },
    [selectedRole, profile, completedTaskIds.length]
  );

  const loadSampleStudentPreview = useCallback(() => {
    setIsSamplePreview(true);
    const sampleProfile: StudentProfile = {
      fullName: 'Aarav Sharma (Sample Preview)',
      email: 'aarav.preview@college.edu',
      collegeName: 'Institute of Technology & Engineering',
      educationLevel: 'Undergraduate (B.Tech / B.E.)',
      degree: 'B.Tech',
      branch: 'Computer Science & Engineering',
      academicYear: '3rd Year',
      graduationYear: '2027',
      programmingLanguages: ['Python', 'SQL'],
      technicalSkills: ['HTML', 'CSS', 'Git'],
      projects: [
        {
          id: 'proj-sample-1',
          title: 'Campus Attendance Tracker',
          description: 'Built a Python + SQLite command-line utility for section attendance records.',
          technologies: ['Python', 'SQL'],
        },
      ],
      certifications: ['Python Programming Foundations'],
      internships: 'Summer Academic Web Project (4 weeks)',
      preferredCareerRoleId: 'ai-ml-engineer',
      onboardingCompleted: true,
      weeklyHoursGoal: 10,
    };
    setProfile(sampleProfile);
    setUser((prev) =>
      prev ?? {
        id: 'preview-student',
        fullName: sampleProfile.fullName,
        email: sampleProfile.email,
        role: 'student',
        emailVerified: true,
        createdAt: new Date().toISOString(),
      }
    );
    setSkills([
      {
        id: 'sp-python',
        name: 'Python',
        normalizedName: 'python',
        category: 'Programming Languages',
        source: 'assessed',
        selfReportedLevel: 70,
        assessedLevel: 80,
        lastAssessedAt: '2026-12-01T10:00:00Z',
      },
      {
        id: 'sp-sql',
        name: 'SQL',
        normalizedName: 'sql',
        category: 'Databases & SQL',
        source: 'resume',
        selfReportedLevel: 50,
        assessedLevel: null,
      },
      {
        id: 'sp-html',
        name: 'HTML',
        normalizedName: 'html',
        category: 'Frontend & UI',
        source: 'profile',
        selfReportedLevel: 55,
        assessedLevel: null,
      },
      {
        id: 'sp-css',
        name: 'CSS',
        normalizedName: 'css',
        category: 'Frontend & UI',
        source: 'profile',
        selfReportedLevel: 50,
        assessedLevel: null,
      },
    ]);
    setAttempts([
      {
        id: 'att-sample-1',
        assessmentId: 'assess-python',
        assessmentTitle: 'Python Core & Data Structures',
        skillName: 'Python',
        scorePercent: 80,
        correctCount: 4,
        totalQuestions: 5,
        weakTopics: ['Functions & Scope'],
        completedAt: '2026-12-01T10:00:00Z',
        answers: [],
      },
    ]);
    setProgressHistory([
      { id: 'h1', dateLabel: 'Onboarding', readinessScore: 22, completedTasks: 0, averageAssessmentScore: 0 },
      { id: 'h2', dateLabel: 'Resume Scan', readinessScore: 29, completedTasks: 1, averageAssessmentScore: 0 },
      { id: 'h3', dateLabel: 'Python Quiz', readinessScore: 37, completedTasks: 2, averageAssessmentScore: 80 },
    ]);
    setCompletedTaskIds(['task-ai-ml-engineer-mathematics']);
  }, []);

  const resetStudentData = useCallback(() => {
    setProfile(EMPTY_PROFILE);
    setSkills([]);
    setResume(null);
    setCompletedTaskIds([]);
    setAttempts([]);
    setProgressHistory([]);
    setIsSamplePreview(false);
  }, []);

  const upsertCareerRole = useCallback((role: CareerRole) => {
    setCareerRoles((prev) => {
      const exists = prev.some((r) => r.id === role.id);
      return exists ? prev.map((r) => (r.id === role.id ? role : r)) : [...prev, role];
    });
  }, []);

  const deleteCareerRole = useCallback((roleId: string) => {
    setCareerRoles((prev) => prev.filter((r) => r.id !== roleId));
  }, []);

  const addLearningResource = useCallback((resource: LearningResource) => {
    setResources((prev) => [resource, ...prev]);
  }, []);

  const deleteLearningResource = useCallback((resourceId: string) => {
    setResources((prev) => prev.filter((r) => r.id !== resourceId));
  }, []);

  const addCategory = useCallback((name: string) => {
    const clean = name.trim();
    if (!clean) return;
    setCategories((prev) => (prev.includes(clean) ? prev : [...prev, clean]));
  }, []);

  const addAssessmentQuestion = useCallback(
    (assessmentId: string, question: SkillAssessment['questions'][number]) => {
      setAssessments((prev) =>
        prev.map((a) =>
          a.id === assessmentId ? { ...a, questions: [...a.questions, question] } : a
        )
      );
    },
    []
  );

  const toggleStudentActive = useCallback((studentId: string) => {
    setAdminStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, active: !s.active } : s))
    );
  }, []);

  const value: AppStateContextValue = {
    user,
    profile,
    skills,
    resume,
    careerRoles,
    resources,
    assessments,
    categories,
    completedTaskIds,
    attempts,
    progressHistory,
    selectedRole,
    gapReport,
    roadmap,
    toasts,
    adminStudents,
    isSamplePreview,
    notify,
    dismissToast,
    signInDemoStudent,
    signInDemoAdmin,
    signOut,
    updateProfile,
    completeOnboarding,
    setPreferredRole,
    saveResumeExtraction,
    addManualSkill,
    removeSkill,
    toggleRoadmapTask,
    recordAssessmentAttempt,
    loadSampleStudentPreview,
    resetStudentData,
    upsertCareerRole,
    deleteCareerRole,
    addLearningResource,
    deleteLearningResource,
    addCategory,
    addAssessmentQuestion,
    toggleStudentActive,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
