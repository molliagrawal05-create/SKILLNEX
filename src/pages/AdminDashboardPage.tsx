import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { AdminLayout } from '../layouts/AdminLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppState } from '../context/AppStateContext';

type AdminTab = 'overview' | 'students' | 'roles' | 'resources' | 'assessments';

export const AdminDashboardPage: React.FC = () => {
  const {
    adminStudents,
    careerRoles,
    resources,
    assessments,
    categories,
    upsertCareerRole,
    deleteCareerRole,
    addLearningResource,
    deleteLearningResource,
    addCategory,
    addAssessmentQuestion,
    toggleStudentActive,
    notify,
  } = useAppState();

  const [tab, setTab] = useState<AdminTab>('overview');

  // New Role form
  const [roleName, setRoleName] = useState('');
  const [roleDesc, setRoleDesc] = useState('');
  const [roleSource, setRoleSource] = useState('Admin Curated Competency Matrix');

  // New Category form
  const [newCategory, setNewCategory] = useState('');

  // New Resource form
  const [resTitle, setResTitle] = useState('');
  const [resSkill, setResSkill] = useState('Python');
  const [resProvider, setResProvider] = useState('');
  const [resUrl, setResUrl] = useState('');
  const [resHours, setResHours] = useState(6);

  // New Assessment Question form
  const [targetAssessmentId, setTargetAssessmentId] = useState(assessments[0]?.id ?? '');
  const [qTopic, setQTopic] = useState('');
  const [qPrompt, setQPrompt] = useState('');
  const [qOptionA, setQOptionA] = useState('');
  const [qOptionB, setQOptionB] = useState('');
  const [qOptionC, setQOptionC] = useState('');
  const [qCorrectIdx, setQCorrectIdx] = useState(0);
  const [qExplanation, setQExplanation] = useState('');

  const handleAddRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleName.trim() || !roleDesc.trim()) return;
    const id = roleName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    upsertCareerRole({
      id,
      name: roleName.trim(),
      shortTag: 'Custom Admin Role',
      description: roleDesc.trim(),
      dataSource: roleSource.trim(),
      lastUpdated: new Date().toISOString().slice(0, 10),
      requiredSkills: [
        {
          id: `${id}-core`,
          skillName: 'Python',
          normalizedName: 'python',
          category: 'Programming Languages',
          requiredProficiency: 75,
          importance: 'Critical',
          weight: 4,
          prerequisites: [],
          whyRequired: 'Foundational programming requirement.',
        },
      ],
    });
    setRoleName('');
    setRoleDesc('');
    notify({ type: 'success', title: `Career role "${roleName.trim()}" added` });
  };

  const handleAddResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resTitle.trim() || !resUrl.trim()) return;
    try {
      const parsed = new URL(resUrl.trim());
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        throw new Error('Invalid URL');
      }
    } catch {
      notify({ type: 'error', title: 'Enter a valid http/https resource URL' });
      return;
    }

    addLearningResource({
      id: `res-${Date.now()}`,
      skillName: resSkill.trim() || 'General',
      title: resTitle.trim(),
      provider: resProvider.trim() || 'Official Docs',
      url: resUrl.trim(),
      difficulty: 'Beginner',
      estimatedHours: resHours,
    });
    setResTitle('');
    setResProvider('');
    setResUrl('');
    notify({ type: 'success', title: 'Learning resource added' });
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qPrompt.trim() || !qOptionA.trim() || !qOptionB.trim()) return;
    const options = [qOptionA.trim(), qOptionB.trim(), qOptionC.trim()].filter(Boolean);
    addAssessmentQuestion(targetAssessmentId, {
      id: `q-${Date.now()}`,
      assessmentId: targetAssessmentId,
      topic: qTopic.trim() || 'Core Concepts',
      prompt: qPrompt.trim(),
      options,
      correctIndex: Math.min(qCorrectIdx, options.length - 1),
      explanation: qExplanation.trim() || 'Reviewed and curated by platform administrator.',
    });
    setQTopic('');
    setQPrompt('');
    setQOptionA('');
    setQOptionB('');
    setQOptionC('');
    setQExplanation('');
    notify({ type: 'success', title: 'Assessment question added' });
  };

  return (
    <AdminLayout title="Platform Administration">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg w-fit">
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'students', label: 'Students' },
              { id: 'roles', label: 'Career Roles & Categories' },
              { id: 'resources', label: 'Learning Resources' },
              { id: 'assessments', label: 'Assessments' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                tab === item.id
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Card padding="md">
              <p className="text-xs text-slate-500">Registered Students</p>
              <p className="font-mono tabular-nums text-3xl font-bold text-[#0F172A] mt-2">
                {adminStudents.length}
              </p>
            </Card>
            <Card padding="md">
              <p className="text-xs text-slate-500">Industry Career Roles</p>
              <p className="font-mono tabular-nums text-3xl font-bold text-[#0F172A] mt-2">
                {careerRoles.length}
              </p>
            </Card>
            <Card padding="md">
              <p className="text-xs text-slate-500">Curated Resources</p>
              <p className="font-mono tabular-nums text-3xl font-bold text-[#0F172A] mt-2">
                {resources.length}
              </p>
            </Card>
            <Card padding="md">
              <p className="text-xs text-slate-500">Skill Assessments</p>
              <p className="font-mono tabular-nums text-3xl font-bold text-[#0F172A] mt-2">
                {assessments.length}
              </p>
            </Card>
          </div>
        )}

        {tab === 'students' && (
          <Card padding="none">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="font-display text-base font-semibold text-[#0F172A]">
                Registered Student Accounts
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3 font-medium">Student</th>
                    <th className="px-6 py-3 font-medium">College</th>
                    <th className="px-6 py-3 font-medium">Target Role</th>
                    <th className="px-6 py-3 font-medium text-right">Readiness</th>
                    <th className="px-6 py-3 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {adminStudents.map((stu) => (
                    <tr key={stu.id}>
                      <td className="px-6 py-3">
                        <p className="font-medium text-[#0F172A]">{stu.fullName}</p>
                        <p className="text-xs text-slate-500">{stu.email}</p>
                      </td>
                      <td className="px-6 py-3 text-slate-600">{stu.collegeName}</td>
                      <td className="px-6 py-3 text-slate-600">{stu.preferredRoleName}</td>
                      <td className="px-6 py-3 text-right font-mono tabular-nums">
                        {stu.readinessScore}/100
                      </td>
                      <td className="px-6 py-3 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleStudentActive(stu.id)}
                        >
                          {stu.active ? 'Active (Disable)' : 'Disabled (Enable)'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {tab === 'roles' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-5" padding="md">
              <h2 className="font-display text-base font-semibold text-[#0F172A] mb-4">
                Add Career Role
              </h2>
              <form onSubmit={handleAddRole} className="space-y-3">
                <input
                  type="text"
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  placeholder="Role name (e.g., Cloud Engineer)"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <textarea
                  rows={3}
                  value={roleDesc}
                  onChange={(e) => setRoleDesc(e.target.value)}
                  placeholder="Role description and responsibilities"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <input
                  type="text"
                  value={roleSource}
                  onChange={(e) => setRoleSource(e.target.value)}
                  placeholder="Industry data source"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <Button type="submit" variant="primary" size="sm">
                  <Plus className="w-4 h-4" />
                  Add Role
                </Button>
              </form>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <h3 className="font-display text-sm font-semibold text-[#0F172A] mb-2">
                  Skill Categories ({categories.length})
                </h3>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="New category"
                    className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-300"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      addCategory(newCategory);
                      setNewCategory('');
                    }}
                  >
                    Add
                  </Button>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{categories.join(' · ')}</p>
              </div>
            </Card>

            <Card className="lg:col-span-7" padding="none">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="font-display text-base font-semibold text-[#0F172A]">
                  Configured Career Roles ({careerRoles.length})
                </h2>
              </div>
              <div className="divide-y divide-slate-100">
                {careerRoles.map((r) => (
                  <div key={r.id} className="px-6 py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">{r.name}</p>
                      <p className="text-xs text-slate-500">
                        {r.requiredSkills.length} required skills · Updated {r.lastUpdated}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        deleteCareerRole(r.id);
                        notify({ type: 'info', title: `Removed ${r.name}` });
                      }}
                      aria-label={`Delete ${r.name}`}
                      className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {tab === 'resources' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-4" padding="md">
              <h2 className="font-display text-base font-semibold text-[#0F172A] mb-4">
                Add Learning Resource
              </h2>
              <form onSubmit={handleAddResource} className="space-y-3">
                <input
                  type="text"
                  value={resTitle}
                  onChange={(e) => setResTitle(e.target.value)}
                  placeholder="Resource title"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <input
                  type="text"
                  value={resSkill}
                  onChange={(e) => setResSkill(e.target.value)}
                  placeholder="Skill name (e.g., Python)"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <input
                  type="text"
                  value={resProvider}
                  onChange={(e) => setResProvider(e.target.value)}
                  placeholder="Provider (e.g., MDN Web Docs)"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <input
                  type="url"
                  value={resUrl}
                  onChange={(e) => setResUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={resHours}
                  onChange={(e) => setResHours(Number(e.target.value) || 6)}
                  className="w-28 px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300"
                />
                <Button type="submit" variant="primary" size="sm" className="w-full">
                  <Plus className="w-4 h-4" />
                  Save Resource
                </Button>
              </form>
            </Card>

            <Card className="lg:col-span-8" padding="none">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="font-display text-base font-semibold text-[#0F172A]">
                  Verified Resource Catalog ({resources.length})
                </h2>
              </div>
              <div className="divide-y divide-slate-100">
                {resources.map((res) => (
                  <div key={res.id} className="px-6 py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#0F172A] truncate">{res.title}</p>
                      <p className="text-xs text-slate-500 truncate">
                        {res.skillName} · {res.provider} · {res.estimatedHours}h
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteLearningResource(res.id)}
                      aria-label={`Delete ${res.title}`}
                      className="p-2 text-slate-400 hover:text-red-600 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {tab === 'assessments' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-5" padding="md">
              <h2 className="font-display text-base font-semibold text-[#0F172A] mb-4">
                Add Assessment Question
              </h2>
              <form onSubmit={handleAddQuestion} className="space-y-3">
                <select
                  value={targetAssessmentId}
                  onChange={(e) => setTargetAssessmentId(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                >
                  {assessments.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={qTopic}
                  onChange={(e) => setQTopic(e.target.value)}
                  placeholder="Topic tag (e.g., Dictionaries)"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <textarea
                  rows={2}
                  value={qPrompt}
                  onChange={(e) => setQPrompt(e.target.value)}
                  placeholder="Question prompt"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <input
                  type="text"
                  value={qOptionA}
                  onChange={(e) => setQOptionA(e.target.value)}
                  placeholder="Option A"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <input
                  type="text"
                  value={qOptionB}
                  onChange={(e) => setQOptionB(e.target.value)}
                  placeholder="Option B"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <input
                  type="text"
                  value={qOptionC}
                  onChange={(e) => setQOptionC(e.target.value)}
                  placeholder="Option C (optional)"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <select
                  value={qCorrectIdx}
                  onChange={(e) => setQCorrectIdx(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                >
                  <option value={0}>Correct: Option A</option>
                  <option value={1}>Correct: Option B</option>
                  <option value={2}>Correct: Option C</option>
                </select>
                <textarea
                  rows={2}
                  value={qExplanation}
                  onChange={(e) => setQExplanation(e.target.value)}
                  placeholder="Answer explanation"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
                <Button type="submit" variant="primary" size="sm" className="w-full">
                  <Plus className="w-4 h-4" />
                  Add Question
                </Button>
              </form>
            </Card>

            <Card className="lg:col-span-7" padding="none">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="font-display text-base font-semibold text-[#0F172A]">
                  Question Banks ({assessments.length})
                </h2>
              </div>
              <div className="divide-y divide-slate-100">
                {assessments.map((a) => (
                  <div key={a.id} className="px-6 py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">{a.title}</p>
                      <p className="text-xs text-slate-500">
                        {a.skillName} · {a.difficulty}
                      </p>
                    </div>
                    <span className="font-mono tabular-nums text-xs text-slate-600">
                      {a.questions.length} questions
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
