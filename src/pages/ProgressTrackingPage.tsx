import React from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { EmptyState } from '../components/ui/EmptyState';
import { useAppState } from '../context/AppStateContext';

export const ProgressTrackingPage: React.FC = () => {
  const {
    profile,
    selectedRole,
    gapReport,
    roadmap,
    attempts,
    progressHistory,
  } = useAppState();

  if (!profile.onboardingCompleted) {
    return (
      <DashboardLayout title="My Progress" breadcrumb="Progress Tracking">
        <EmptyState
          title="Start Onboarding to Track Your Progress"
          description="Your readiness trajectory, assessment improvements, and roadmap milestones appear once you complete your student profile."
          action={
            <Link to="/onboarding">
              <Button variant="primary" size="md">
                Start Student Onboarding
              </Button>
            </Link>
          }
        />
      </DashboardLayout>
    );
  }

  const completedTasks = roadmap.filter((t) => t.completed);
  const remainingTasks = roadmap.filter((t) => !t.completed);
  const roadmapPct =
    roadmap.length > 0 ? Math.round((completedTasks.length / roadmap.length) * 100) : 0;

  const initialAttempt = attempts.length > 0 ? attempts[attempts.length - 1] : null;
  const latestAttempt = attempts.length > 0 ? attempts[0] : null;

  return (
    <DashboardLayout title="My Progress" breadcrumb="Progress Tracking">
      <div className="space-y-6">
        <Card padding="md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                Evidence-Based Readiness & Learning Trajectory ({selectedRole.name})
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Readiness scores reflect verified assessments and roadmap progress; they serve as a
                learning benchmark rather than an employment guarantee.
              </p>
            </div>
            <span className="font-mono tabular-nums text-2xl font-bold text-[#0D9488] shrink-0">
              {gapReport.readinessScore}/100
            </span>
          </div>
          <div className="mt-4">
            <ProgressBar value={roadmapPct} label="Learning Roadmap Completion" tone="teal" />
          </div>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Card padding="md">
            <p className="text-xs text-slate-500">Initial Assessment Score</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-[#0F172A] mt-2">
              {initialAttempt ? `${initialAttempt.scorePercent}%` : '—'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {initialAttempt ? initialAttempt.skillName : 'No attempts yet'}
            </p>
          </Card>

          <Card padding="md">
            <p className="text-xs text-slate-500">Latest Assessment Score</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-[#0D9488] mt-2">
              {latestAttempt ? `${latestAttempt.scorePercent}%` : '—'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {latestAttempt ? latestAttempt.skillName : 'Take a quiz to record'}
            </p>
          </Card>

          <Card padding="md">
            <p className="text-xs text-slate-500">Skills Verified</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-[#0F172A] mt-2">
              {gapReport.availableCount}/{gapReport.items.length}
            </p>
            <p className="text-xs text-slate-500 mt-1">Meet role target</p>
          </Card>

          <Card padding="md">
            <p className="text-xs text-slate-500">Remaining Gaps</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-[#0F172A] mt-2">
              {gapReport.missingCount + gapReport.needsPracticeCount}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {remainingTasks.length} roadmap tasks open
            </p>
          </Card>
        </div>

        <Card padding="md">
          <h3 className="font-display text-base font-semibold text-[#0F172A] mb-4">
            Progress History Over Time
          </h3>
          {progressHistory.length > 0 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={progressHistory} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="dateLabel" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#475569' }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line
                    type="monotone"
                    dataKey="readinessScore"
                    name="Readiness Score"
                    stroke="#1D4ED8"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="averageAssessmentScore"
                    name="Assessment Score (%)"
                    stroke="#0D9488"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-sm text-slate-500 py-10 text-center">
              History snapshots appear as you complete tasks and assessments.
            </p>
          )}
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card padding="md">
            <h3 className="font-display text-base font-semibold text-[#0F172A] mb-3">
              Skills Needing More Practice
            </h3>
            {gapReport.items.filter((i) => i.status !== 'available').length === 0 ? (
              <p className="text-sm text-[#0D9488]">All target skills meet baseline requirements.</p>
            ) : (
              <ul className="divide-y divide-slate-100 text-sm">
                {gapReport.items
                  .filter((i) => i.status !== 'available')
                  .map((i) => (
                    <li key={i.skillName} className="py-2.5 flex items-center justify-between gap-2">
                      <span className="font-medium text-[#0F172A]">{i.skillName}</span>
                      <span className="font-mono tabular-nums text-xs text-slate-600">
                        {i.currentEvidenceScore}% / {i.requiredProficiency}%
                      </span>
                    </li>
                  ))}
              </ul>
            )}
          </Card>

          <Card padding="md">
            <h3 className="font-display text-base font-semibold text-[#0F172A] mb-3">
              Remaining Learning Tasks
            </h3>
            {remainingTasks.length === 0 ? (
              <p className="text-sm text-[#0D9488]">All roadmap tasks completed.</p>
            ) : (
              <ul className="divide-y divide-slate-100 text-sm">
                {remainingTasks.slice(0, 5).map((t) => (
                  <li key={t.id} className="py-2.5 flex items-center justify-between gap-2">
                    <span className="text-[#0F172A] truncate">{t.topicTitle}</span>
                    <span className="font-mono tabular-nums text-xs text-slate-500 shrink-0">
                      {t.estimatedHours}h
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};
