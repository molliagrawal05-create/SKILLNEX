import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ClipboardCheck, FileText, Map, Target } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { EmptyState } from '../components/ui/EmptyState';
import { useAppState } from '../context/AppStateContext';

export const DashboardPage: React.FC = () => {
  const {
    profile,
    selectedRole,
    gapReport,
    roadmap,
    attempts,
    progressHistory,
    loadSampleStudentPreview,
    notify,
  } = useAppState();

  const completedCount = roadmap.filter((t) => t.completed).length;
  const roadmapPct = roadmap.length > 0 ? Math.round((completedCount / roadmap.length) * 100) : 0;
  const nextTask = roadmap.find((t) => !t.completed) || roadmap[0];

  if (!profile.onboardingCompleted) {
    return (
      <DashboardLayout title="Student Dashboard" breadcrumb="Dashboard">
        <div className="py-6 space-y-6">
          <EmptyState
            title="Complete Your Student Profile to Unlock Real Skill Analysis"
            description="We never show fabricated readiness numbers for new accounts. Finish the 4-step onboarding form or upload your PDF resume to generate your evidence-based skill gap report and personalized roadmap."
            action={
              <Link to="/onboarding">
                <Button variant="primary" size="lg">
                  Start Student Onboarding
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            }
            secondaryAction={
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  loadSampleStudentPreview();
                  notify({
                    type: 'info',
                    title: 'Sample Preview Loaded',
                    description: 'You are viewing labeled demonstration data.',
                  });
                }}
              >
                Explore Sample Preview
              </Button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            <Card padding="md">
              <FileText className="w-5 h-5 text-[#1D4ED8] mb-3" />
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                01. Upload Resume
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Extract existing skills, projects, and education with review before saving.
              </p>
              <Link to="/resume" className="inline-block mt-3 text-xs font-medium text-[#1D4ED8] hover:underline">
                Go to Resume Analysis →
              </Link>
            </Card>
            <Card padding="md">
              <Target className="w-5 h-5 text-[#0D9488] mb-3" />
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                02. Pick Career Role
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Compare against AI/ML Engineer, Web Developer, Data Analyst, and more.
              </p>
              <Link to="/careers" className="inline-block mt-3 text-xs font-medium text-[#1D4ED8] hover:underline">
                Browse Career Roles →
              </Link>
            </Card>
            <Card padding="md">
              <ClipboardCheck className="w-5 h-5 text-[#0F172A] mb-3" />
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                03. Take Skill Assessment
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Verify practical proficiency in Python, SQL, ML, or React.
              </p>
              <Link to="/assessments" className="inline-block mt-3 text-xs font-medium text-[#1D4ED8] hover:underline">
                Start an Assessment →
              </Link>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Student Dashboard" breadcrumb="Dashboard">
      <div className="space-y-6">
        {/* Welcome & Career Goal Banner */}
        <Card padding="md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500">
                Welcome back{profile.fullName ? `, ${profile.fullName}` : ''}
                {profile.collegeName ? ` · ${profile.collegeName}` : ''}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] mt-1">
                Target Career Goal: {selectedRole.name}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Readiness score is an evidence-weighted estimate based on your profile and assessments, not an employment guarantee.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link to="/careers">
                <Button variant="outline" size="sm">
                  Change Goal
                </Button>
              </Link>
              <Link to="/skill-gap">
                <Button variant="primary" size="sm">
                  Full Skill Gap Report
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        {/* Core KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Card padding="md">
            <p className="text-xs font-medium text-slate-500">Skill Readiness Estimate</p>
            <p className="font-mono tabular-nums text-3xl font-bold text-[#0F172A] mt-2">
              {gapReport.readinessScore}
              <span className="text-base font-normal text-slate-400">/100</span>
            </p>
            <div className="mt-3">
              <ProgressBar value={gapReport.readinessScore} tone="teal" showPercent={false} />
            </div>
          </Card>

          <Card padding="md">
            <p className="text-xs font-medium text-slate-500">Verified Target Skills</p>
            <p className="font-mono tabular-nums text-3xl font-bold text-[#0F172A] mt-2">
              {gapReport.availableCount}
              <span className="text-base font-normal text-slate-400">
                /{gapReport.items.length}
              </span>
            </p>
            <p className="text-xs text-slate-500 mt-3">
              {gapReport.needsPracticeCount} need practice · {gapReport.missingCount} missing
            </p>
          </Card>

          <Card padding="md">
            <p className="text-xs font-medium text-slate-500">Roadmap Progress</p>
            <p className="font-mono tabular-nums text-3xl font-bold text-[#0F172A] mt-2">
              {roadmapPct}%
            </p>
            <p className="text-xs text-slate-500 mt-3">
              <span className="font-mono tabular-nums">{completedCount}</span> of{' '}
              <span className="font-mono tabular-nums">{roadmap.length}</span> tasks completed
            </p>
          </Card>

          <Card padding="md">
            <p className="text-xs font-medium text-slate-500">Assessments Completed</p>
            <p className="font-mono tabular-nums text-3xl font-bold text-[#0F172A] mt-2">
              {attempts.length}
            </p>
            <p className="text-xs text-slate-500 mt-3">
              {attempts.length > 0
                ? `Latest: ${attempts[0].skillName} (${attempts[0].scorePercent}%)`
                : 'No quiz evidence recorded yet'}
            </p>
          </Card>
        </div>

        {/* Recommended Next Task + Continue Learning & Progress Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-5 flex flex-col justify-between" padding="md">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="font-display text-base font-semibold text-[#0F172A]">
                  Recommended Next Learning Task
                </h3>
                <Map className="w-4 h-4 text-[#1D4ED8]" />
              </div>

              {nextTask ? (
                <div className="space-y-3">
                  <div className="text-xs text-slate-500">
                    Step {nextTask.stepNumber} · {nextTask.stage} · {nextTask.priority} Priority ·{' '}
                    <span className="font-mono tabular-nums">{nextTask.estimatedHours}h</span>
                  </div>
                  <h4 className="font-display text-lg font-semibold text-[#0F172A]">
                    {nextTask.topicTitle}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{nextTask.reasonSuggested}</p>
                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-xs font-medium text-[#0F172A]">Practice Action:</p>
                    <p className="text-xs text-slate-600 mt-1">{nextTask.practiceTask}</p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-600">All roadmap tasks completed.</p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/roadmap">
                <Button variant="primary" size="md">
                  Continue Learning
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/assessments">
                <Button variant="outline" size="md">
                  Verify With Quiz
                </Button>
              </Link>
            </div>
          </Card>

          <Card className="lg:col-span-7" padding="md">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="font-display text-base font-semibold text-[#0F172A]">
                  Readiness Trend
                </h3>
                <p className="text-xs text-slate-500">
                  Tracks real changes as you complete assessments and learning tasks
                </p>
              </div>
              <Link to="/progress" className="text-xs font-medium text-[#1D4ED8] hover:underline">
                View Full Progress →
              </Link>
            </div>

            {progressHistory.length > 0 ? (
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={progressHistory} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="dateLabel" tick={{ fontSize: 11, fill: '#475569' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#475569' }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="readinessScore"
                      name="Readiness Score"
                      stroke="#1D4ED8"
                      fill="#1D4ED8"
                      fillOpacity={0.12}
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-sm text-slate-500 py-12 text-center">
                Complete your first assessment or roadmap task to start tracking trend snapshots.
              </p>
            )}
          </Card>
        </div>

        {/* Existing vs Missing Summary + Recent Assessments */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-7" padding="md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-base font-semibold text-[#0F172A]">
                Skills Summary for {selectedRole.name}
              </h3>
              <Link to="/skill-gap" className="text-xs font-medium text-[#1D4ED8] hover:underline">
                Detailed Breakdown →
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {gapReport.items.slice(0, 6).map((item) => (
                <div key={item.skillName} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#0F172A] truncate">{item.skillName}</p>
                    <p className="text-xs text-slate-500">
                      {item.category} ·{' '}
                      {item.status === 'available'
                        ? 'Available (Verified)'
                        : item.status === 'needs_practice'
                          ? 'Needs Practice / Assessment'
                          : 'Missing'}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono tabular-nums text-xs font-medium text-[#0F172A]">
                      {item.currentEvidenceScore}% / {item.requiredProficiency}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="lg:col-span-5" padding="md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-base font-semibold text-[#0F172A]">
                Recent Assessment Results
              </h3>
              <Link to="/assessments/results" className="text-xs font-medium text-[#1D4ED8] hover:underline">
                History →
              </Link>
            </div>

            {attempts.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-slate-600">No practical assessments completed yet.</p>
                <Link to="/assessments" className="inline-block mt-3">
                  <Button variant="outline" size="sm">
                    Take Your First Quiz
                  </Button>
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {attempts.slice(0, 4).map((att) => (
                  <li key={att.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#0F172A] truncate">
                        {att.assessmentTitle}
                      </p>
                      <p className="text-xs text-slate-500">
                        {att.weakTopics.length > 0
                          ? `Weak topics: ${att.weakTopics.join(', ')}`
                          : 'Strong across all tested topics'}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums text-sm font-semibold text-[#0D9488]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {att.scorePercent}%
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
