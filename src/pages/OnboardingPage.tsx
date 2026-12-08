import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, X, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppState } from '../context/AppStateContext';
import type { ProjectItem } from '../types';

const SUGGESTED_LANGUAGES = ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'SQL'];
const SUGGESTED_SKILLS = [
  'HTML',
  'CSS',
  'React',
  'Git',
  'Data Processing',
  'Statistics',
  'Machine Learning',
  'Backend Fundamentals',
];

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { profile, careerRoles, completeOnboarding, notify } = useAppState();

  const [step, setStep] = useState(1);
  const [error, setError] = useState('');

  const [fullName, setFullName] = useState(profile.fullName);
  const [collegeName, setCollegeName] = useState(profile.collegeName);
  const [degree, setDegree] = useState(profile.degree || 'B.Tech');
  const [branch, setBranch] = useState(profile.branch || 'Computer Science & Engineering');
  const [academicYear, setAcademicYear] = useState(profile.academicYear || '3rd Year');
  const [graduationYear, setGraduationYear] = useState(profile.graduationYear || '2027');

  const [programmingLanguages, setProgrammingLanguages] = useState<string[]>(
    profile.programmingLanguages
  );
  const [langInput, setLangInput] = useState('');

  const [technicalSkills, setTechnicalSkills] = useState<string[]>(profile.technicalSkills);
  const [skillInput, setSkillInput] = useState('');

  const [projects, setProjects] = useState<ProjectItem[]>(profile.projects);
  const [projTitle, setProjTitle] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projTech, setProjTech] = useState('');

  const [certifications, setCertifications] = useState<string[]>(profile.certifications);
  const [certInput, setCertInput] = useState('');
  const [internships, setInternships] = useState(profile.internships);

  const [preferredCareerRoleId, setPreferredCareerRoleId] = useState(
    profile.preferredCareerRoleId || careerRoles[0].id
  );
  const [weeklyHoursGoal, setWeeklyHoursGoal] = useState(profile.weeklyHoursGoal || 8);

  const toggleToken = (list: string[], setList: (v: string[]) => void, value: string) => {
    const exists = list.some((i) => i.toLowerCase() === value.toLowerCase());
    if (exists) {
      setList(list.filter((i) => i.toLowerCase() !== value.toLowerCase()));
    } else {
      setList([...list, value]);
    }
  };

  const addCustomToken = (
    input: string,
    setInput: (v: string) => void,
    list: string[],
    setList: (v: string[]) => void
  ) => {
    const clean = input.trim();
    if (!clean) return;
    if (!list.some((i) => i.toLowerCase() === clean.toLowerCase())) {
      setList([...list, clean]);
    }
    setInput('');
  };

  const handleAddProject = () => {
    if (!projTitle.trim()) return;
    setProjects((prev) => [
      ...prev,
      {
        id: `proj-${Date.now()}`,
        title: projTitle.trim(),
        description: projDesc.trim() || 'Academic or personal engineering project.',
        technologies: projTech
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      },
    ]);
    setProjTitle('');
    setProjDesc('');
    setProjTech('');
  };

  const handleNext = () => {
    setError('');
    if (step === 1) {
      if (!fullName.trim() || !collegeName.trim() || !degree.trim() || !branch.trim()) {
        setError('Please complete your name, college, degree, and branch before continuing.');
        return;
      }
    }
    if (step === 2) {
      if (programmingLanguages.length === 0 && technicalSkills.length === 0) {
        setError('Select or add at least one programming language or technical skill.');
        return;
      }
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handleFinish = () => {
    completeOnboarding({
      ...profile,
      fullName: fullName.trim(),
      collegeName: collegeName.trim(),
      degree: degree.trim(),
      branch: branch.trim(),
      academicYear,
      graduationYear,
      programmingLanguages,
      technicalSkills,
      projects,
      certifications,
      internships: internships.trim(),
      preferredCareerRoleId,
      weeklyHoursGoal,
      onboardingCompleted: true,
    });
    notify({
      type: 'success',
      title: 'Profile saved',
      description: 'Your initial skill gap analysis and personalized roadmap are ready.',
    });
    navigate('/dashboard');
  };

  const steps = ['Academic Info', 'Skills & Languages', 'Projects & Experience', 'Career Goal'];

  return (
    <DashboardLayout title="Student Onboarding" breadcrumb="Onboarding">
      <div className="max-w-3xl mx-auto">
        {/* Stepper */}
        <div className="mb-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {steps.map((label, idx) => {
            const num = idx + 1;
            const active = step === num;
            const done = step > num;
            return (
              <div
                key={label}
                className={`p-3 rounded-lg border text-xs font-medium flex items-center gap-2 ${
                  active
                    ? 'bg-white border-[#1D4ED8] text-[#0F172A]'
                    : done
                      ? 'bg-teal-50/60 border-teal-200 text-[#0F766E]'
                      : 'bg-white border-slate-200 text-slate-500'
                }`}
              >
                <span className="font-mono tabular-nums font-semibold">
                  {done ? <Check className="w-3.5 h-3.5" /> : `0${num}`}
                </span>
                <span className="truncate">{label}</span>
              </div>
            );
          })}
        </div>

        <Card padding="lg">
          {error && (
            <div
              role="alert"
              className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700"
            >
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0F172A]">
                  Academic Background
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Tell us about your degree program so we can contextualize your career timeline.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    College / University
                  </label>
                  <input
                    type="text"
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    placeholder="e.g., National Institute of Technology"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Degree</label>
                  <input
                    type="text"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    placeholder="e.g., B.Tech, BCA, B.Sc"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Branch / Major
                  </label>
                  <input
                    type="text"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    placeholder="e.g., Computer Science"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Current Academic Year
                  </label>
                  <select
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    <option>1st Year</option>
                    <option>2nd Year</option>
                    <option>3rd Year</option>
                    <option>4th Year</option>
                    <option>Final Year / Graduating</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Graduation Year
                  </label>
                  <select
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    <option>2026</option>
                    <option>2027</option>
                    <option>2028</option>
                    <option>2029</option>
                    <option>2030</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0F172A]">
                  Programming Languages & Technical Skills
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Select your current baseline skills. Self-reported skills will be verified through
                  practical assessments later.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Programming Languages
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {SUGGESTED_LANGUAGES.map((lang) => {
                    const active = programmingLanguages.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() =>
                          toggleToken(programmingLanguages, setProgrammingLanguages, lang)
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0F172A] text-white border-[#0F172A]'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={langInput}
                    onChange={(e) => setLangInput(e.target.value)}
                    placeholder="Add another language (e.g., Go, R)"
                    className="flex-1 px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={() =>
                      addCustomToken(
                        langInput,
                        setLangInput,
                        programmingLanguages,
                        setProgrammingLanguages
                      )
                    }
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </Button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Technical Skills & Frameworks
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {SUGGESTED_SKILLS.map((sk) => {
                    const active = technicalSkills.includes(sk);
                    return (
                      <button
                        key={sk}
                        type="button"
                        onClick={() => toggleToken(technicalSkills, setTechnicalSkills, sk)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {sk}
                      </button>
                    );
                  })}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="Add another skill (e.g., Docker, Pandas)"
                    className="flex-1 px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={() =>
                      addCustomToken(skillInput, setSkillInput, technicalSkills, setTechnicalSkills)
                    }
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </Button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0F172A]">
                  Projects, Certifications & Experience
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Optional details that strengthen your student profile (or upload a PDF resume next).
                </p>
              </div>

              <div className="p-4 rounded-lg border border-slate-200 bg-slate-50 space-y-3">
                <p className="text-sm font-medium text-[#0F172A]">Add a Project</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={projTitle}
                    onChange={(e) => setProjTitle(e.target.value)}
                    placeholder="Project title"
                    className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                  />
                  <input
                    type="text"
                    value={projTech}
                    onChange={(e) => setProjTech(e.target.value)}
                    placeholder="Technologies (comma-separated)"
                    className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                  />
                </div>
                <input
                  type="text"
                  value={projDesc}
                  onChange={(e) => setProjDesc(e.target.value)}
                  placeholder="Brief summary of what you built"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                />
                <Button type="button" variant="outline" size="sm" onClick={handleAddProject}>
                  <Plus className="w-3.5 h-3.5" />
                  Save Project to List
                </Button>

                {projects.length > 0 && (
                  <ul className="pt-2 divide-y divide-slate-200 text-sm">
                    {projects.map((p) => (
                      <li key={p.id} className="py-2 flex items-center justify-between gap-2">
                        <div>
                          <span className="font-medium text-[#0F172A]">{p.title}</span>
                          {p.technologies.length > 0 && (
                            <span className="text-xs text-slate-500 ml-2">
                              ({p.technologies.join(', ')})
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setProjects((prev) => prev.filter((x) => x.id !== p.id))}
                          aria-label="Remove project"
                          className="text-slate-400 hover:text-red-600 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Certifications
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={certInput}
                    onChange={(e) => setCertInput(e.target.value)}
                    placeholder="e.g., Coursera Machine Learning Specialization"
                    className="flex-1 px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={() =>
                      addCustomToken(certInput, setCertInput, certifications, setCertifications)
                    }
                  >
                    Add
                  </Button>
                </div>
                {certifications.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-600">
                    {certifications.map((c) => (
                      <span key={c} className="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded">
                        {c}
                        <button
                          type="button"
                          onClick={() =>
                            setCertifications((prev) => prev.filter((x) => x !== c))
                          }
                          className="text-slate-400 hover:text-red-600 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Internship Experience (if any)
                </label>
                <textarea
                  rows={3}
                  value={internships}
                  onChange={(e) => setInternships(e.target.value)}
                  placeholder="Describe any internships, lab assistantships, or write 'None yet'."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0F172A]">
                  Select Your Target Career Role
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  We will compare your current skills against this industry competency profile. You
                  can switch roles anytime.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {careerRoles.map((role) => {
                  const active = preferredCareerRoleId === role.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setPreferredCareerRoleId(role.id)}
                      className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1D4ED8] bg-blue-50/40'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <p className="font-display text-sm font-semibold text-[#0F172A]">
                        {role.name}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">{role.shortTag}</p>
                      <p className="font-mono tabular-nums text-xs text-slate-500 mt-2">
                        {role.requiredSkills.length} required skills
                      </p>
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Weekly Study Commitment (Hours / Week)
                </label>
                <input
                  type="number"
                  min={2}
                  max={40}
                  value={weeklyHoursGoal}
                  onChange={(e) => setWeeklyHoursGoal(Number(e.target.value) || 8)}
                  className="w-32 px-3.5 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300"
                />
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
            {step > 1 ? (
              <Button variant="outline" size="md" onClick={() => setStep((s) => s - 1)}>
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            ) : (
              <span />
            )}

            {step < 4 ? (
              <Button variant="primary" size="md" onClick={handleNext}>
                Continue
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button variant="primary" size="md" onClick={handleFinish}>
                Complete Profile & View Dashboard
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};
