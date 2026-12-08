import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { useAppState } from '../context/AppStateContext';

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    user,
    profile,
    careerRoles,
    updateProfile,
    resetStudentData,
    notify,
  } = useAppState();

  const [weeklyHoursGoal, setWeeklyHoursGoal] = useState(profile.weeklyHoursGoal || 8);
  const [preferredCareerRoleId, setPreferredCareerRoleId] = useState(
    profile.preferredCareerRoleId
  );
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ weeklyHoursGoal, preferredCareerRoleId });
    notify({
      type: 'success',
      title: 'Account preferences saved',
    });
  };

  const handleConfirmReset = () => {
    resetStudentData();
    setConfirmResetOpen(false);
    notify({
      type: 'info',
      title: 'Student workspace reset',
      description: 'You can start fresh with Onboarding anytime.',
    });
    navigate('/onboarding');
  };

  return (
    <DashboardLayout title="Account Settings" breadcrumb="Settings">
      <div className="max-w-2xl space-y-6">
        <Card padding="lg">
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">Account Identity</h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-slate-500">Signed-in Email</p>
              <p className="font-medium text-[#0F172A] mt-0.5">
                {user?.email || profile.email || 'Not signed in'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Account Role</p>
              <p className="font-medium text-[#0F172A] mt-0.5 capitalize">
                {user?.role || 'student'}
              </p>
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">
            Learning Preferences
          </h2>
          <form onSubmit={handleSaveSettings} className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Default Target Career Role
              </label>
              <select
                value={preferredCareerRoleId}
                onChange={(e) => setPreferredCareerRoleId(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              >
                {careerRoles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Weekly Study Hours Goal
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

            <Button type="submit" variant="primary" size="md">
              Save Preferences
            </Button>
          </form>
        </Card>

        <Card padding="lg">
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">
            Reset Workspace Data
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Clears your current onboarding answers, resume skills, and assessment preview data.
          </p>
          <div className="mt-4">
            <Button variant="danger" size="sm" onClick={() => setConfirmResetOpen(true)}>
              Reset Student Workspace
            </Button>
          </div>
        </Card>
      </div>

      <Modal
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        title="Reset Student Workspace?"
        description="This will clear your current skills, roadmap completion, and assessment history from the workspace."
      >
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="outline" size="sm" onClick={() => setConfirmResetOpen(false)}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" onClick={handleConfirmReset}>
            Yes, Reset Data
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
};
