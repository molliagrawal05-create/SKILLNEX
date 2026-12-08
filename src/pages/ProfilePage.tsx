import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Save } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppState } from '../context/AppStateContext';

export const ProfilePage: React.FC = () => {
  const {
    profile,
    skills,
    careerRoles,
    updateProfile,
    addManualSkill,
    removeSkill,
    notify,
  } = useAppState();

  const [fullName, setFullName] = useState(profile.fullName);
  const [collegeName, setCollegeName] = useState(profile.collegeName);
  const [degree, setDegree] = useState(profile.degree);
  const [branch, setBranch] = useState(profile.branch);
  const [academicYear, setAcademicYear] = useState(profile.academicYear);
  const [graduationYear, setGraduationYear] = useState(profile.graduationYear);
  const [internships, setInternships] = useState(profile.internships);
  const [preferredCareerRoleId, setPreferredCareerRoleId] = useState(
    profile.preferredCareerRoleId
  );
  const [newSkill, setNewSkill] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim(),
      collegeName: collegeName.trim(),
      degree: degree.trim(),
      branch: branch.trim(),
      academicYear,
      graduationYear,
      internships: internships.trim(),
      preferredCareerRoleId,
      onboardingCompleted: true,
    });
    notify({
      type: 'success',
      title: 'Profile updated',
      description: 'Changes saved and reflected in your skill gap baseline.',
    });
  };

  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    addManualSkill(newSkill.trim());
    notify({ type: 'success', title: `Added ${newSkill.trim()}` });
    setNewSkill('');
  };

  return (
    <DashboardLayout title="My Profile" breadcrumb="My Profile">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7" padding="lg">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                Academic & Career Information
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Keep your college details and target role up to date.
              </p>
            </div>
            {!profile.onboardingCompleted && (
              <Link to="/onboarding">
                <Button variant="outline" size="sm">
                  Open Onboarding Wizard
                </Button>
              </Link>
            )}
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  College Name
                </label>
                <input
                  type="text"
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Degree</label>
                <input
                  type="text"
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Branch</label>
                <input
                  type="text"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Academic Year
                </label>
                <select
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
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
                <input
                  type="text"
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Preferred Career Role
              </label>
              <select
                value={preferredCareerRoleId}
                onChange={(e) => setPreferredCareerRoleId(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              >
                {careerRoles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Internship Experience
              </label>
              <textarea
                rows={3}
                value={internships}
                onChange={(e) => setInternships(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
              />
            </div>

            <Button type="submit" variant="primary" size="md">
              <Save className="w-4 h-4" />
              Save Profile Changes
            </Button>
          </form>
        </Card>

        <Card className="lg:col-span-5" padding="lg">
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">Confirmed Skills</h2>
          <p className="text-xs text-slate-500 mt-0.5 mb-4">
            Skills marked as &ldquo;Practically Assessed&rdquo; carry verified assessment evidence.
          </p>

          <div className="flex gap-2 mb-5">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add skill (e.g., Statistics)"
              className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300"
            />
            <Button type="button" variant="outline" size="md" onClick={handleAddSkill}>
              <Plus className="w-4 h-4" />
              Add
            </Button>
          </div>

          {skills.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center border border-dashed border-slate-200 rounded-lg">
              No skills added yet. Add skills above or upload your PDF resume.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {skills.map((s) => (
                <li key={s.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#0F172A] truncate">{s.name}</p>
                    <p className="text-xs text-slate-500">
                      {s.assessedLevel !== null
                        ? `Practically Assessed · ${s.assessedLevel}%`
                        : `Self-reported / ${s.source} · Needs assessment`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSkill(s.id)}
                    aria-label={`Remove ${s.name}`}
                    className="p-1.5 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};
